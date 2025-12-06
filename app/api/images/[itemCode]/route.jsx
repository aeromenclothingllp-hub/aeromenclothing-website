import { NextRequest, NextResponse } from "next/server";
import {
  S3Client,
  GetObjectCommand,
  HeadObjectCommand,
} from "@aws-sdk/client-s3";

const CLOUDFRONT_DOMAIN = process.env.NEXT_PUBLIC_CLOUDFRONT_DOMAIN;

const s3Client = new S3Client({
  region: process.env.AWS_REGION || process.env.NEXT_PUBLIC_AWS_REGION,
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  },
});

// In-memory cache for image metadata
const imageCache = new Map();
const CACHE_TTL = 24 * 60 * 60 * 1000; // 24 hours

export async function GET(request, context) {
  try {
    const params = context.params ? await context.params : {};
    const itemCode = params.itemCode;

    if (!itemCode) {
      return new NextResponse(null, { status: 404 });
    }

    // Check cache first
    const cacheKey = `image_${itemCode}`;
    const cached = imageCache.get(cacheKey);

    if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
      // ALWAYS redirect to CloudFront if available
      if (CLOUDFRONT_DOMAIN) {
        const cloudfrontUrl = `https://${CLOUDFRONT_DOMAIN}/${cached.s3Key}`;
        return NextResponse.redirect(cloudfrontUrl, {
          status: 302, // Use 302 for temporary redirect
          headers: {
            "Cache-Control": "public, max-age=31536000, immutable",
            "CDN-Cache-Control": "max-age=31536000",
          },
        });
      }
    }

    // Check if image exists in S3 with different extensions
    const extensions = [
      "jpg",
      "JPG",
      "png",
      "PNG",
      "jpeg",
      "JPEG",
      "webp",
      "WEBP",
    ];
    let foundKey = null;
    let foundExt = null;

    for (const ext of extensions) {
      try {
        const key = `${itemCode}.${ext}`;

        // Use HeadObject to check if file exists without downloading it
        const command = new HeadObjectCommand({
          Bucket:
            process.env.AWS_S3_BUCKET_IMAGES ||
            process.env.NEXT_PUBLIC_AWS_S3_BUCKET_IMAGES,
          Key: key,
        });

        await s3Client.send(command);
        foundKey = key;
        foundExt = ext;
        break;
      } catch (error) {
        // Image doesn't exist with this extension, continue
        continue;
      }
    }

    if (!foundKey) {
      return new NextResponse(null, { status: 404 });
    }

    // Cache the result
    imageCache.set(cacheKey, {
      s3Key: foundKey,
      extension: foundExt,
      timestamp: Date.now(),
    });

    // PRIORITY: Always redirect to CloudFront if configured
    if (CLOUDFRONT_DOMAIN) {
      const cloudfrontUrl = `https://${CLOUDFRONT_DOMAIN}/${foundKey}`;

      console.log(`🚀 Redirecting to CloudFront: ${cloudfrontUrl}`);

      return NextResponse.redirect(cloudfrontUrl, {
        status: 302,
        headers: {
          "Cache-Control": "public, max-age=31536000, immutable",
          "CDN-Cache-Control": "max-age=31536000",
        },
      });
    }

    // Fallback: serve directly from S3 (only if CloudFront is not configured)
    console.warn("⚠️ CloudFront not configured, serving from S3 directly");

    try {
      const command = new GetObjectCommand({
        Bucket:
          process.env.AWS_S3_BUCKET_IMAGES ||
          process.env.NEXT_PUBLIC_AWS_S3_BUCKET_IMAGES,
        Key: foundKey,
      });

      const response = await s3Client.send(command);
      const imageBuffer = await streamToBuffer(response.Body);

      return new NextResponse(imageBuffer, {
        status: 200,
        headers: {
          "Content-Type": getContentType(foundExt),
          "Cache-Control": "public, max-age=31536000, immutable",
          "Content-Length": imageBuffer.length.toString(),
        },
      });
    } catch (error) {
      console.error(`Error fetching from S3:`, error);
      return new NextResponse(null, { status: 500 });
    }
  } catch (error) {
    console.error("Error serving image:", error);
    return new NextResponse(null, { status: 500 });
  }
}

// Helper function to convert stream to buffer
async function streamToBuffer(stream) {
  const chunks = [];
  for await (const chunk of stream) {
    chunks.push(chunk);
  }
  return Buffer.concat(chunks);
}

// Helper function to get content type
function getContentType(extension) {
  const ext = extension.toLowerCase();
  switch (ext) {
    case "jpg":
    case "jpeg":
      return "image/jpeg";
    case "png":
      return "image/png";
    case "webp":
      return "image/webp";
    case "avif":
      return "image/avif";
    default:
      return "image/jpeg";
  }
}
