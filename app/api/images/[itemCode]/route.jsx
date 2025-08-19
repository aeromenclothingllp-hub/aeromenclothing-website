import { NextRequest, NextResponse } from "next/server";
import { S3Client, GetObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner"; // <-- Add this import

const CLOUDFRONT_DOMAIN = process.env.NEXT_PUBLIC_CLOUDFRONT_DOMAIN;

const s3Client = new S3Client({
  region: process.env.NEXT_PUBLIC_AWS_REGION,
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  },
});

// In-memory cache for image metadata (not the actual images)
const imageCache = new Map();
const CACHE_TTL = 24 * 60 * 60 * 1000; // 24 hours

export async function GET(request, context) {
  try {
    const params = context.params ? await context.params : {};
    const itemCode = params.itemCode;

    if (!itemCode) {
      return new NextResponse(null, { status: 404 });
    }

    // Check if S3 bucket is empty or image doesn't exist
    const extensions = ["jpg", "JPG", "png", "PNG", "jpeg", "JPEG"];
    let foundExt = null;

    for (const ext of extensions) {
      try {
        const command = new GetObjectCommand({
          Bucket: process.env.AWS_S3_BUCKET_IMAGES,
          Key: `${itemCode}.${ext}`,
        });

        await s3Client.send(command);
        foundExt = ext;
        break;
      } catch (error) {
        // Image doesn't exist, continue checking other extensions
        continue;
      }
    }

    if (!foundExt) {
      // Return 404 instead of trying other sources
      return new NextResponse(null, { status: 404 });
    }

    // If image is found in S3, generate a presigned URL for direct access
    const command = new GetObjectCommand({
      Bucket: process.env.AWS_S3_BUCKET_IMAGES,
      Key: `${itemCode}.${foundExt}`,
    });

    const url = await getSignedUrl(s3Client, command, {
      expiresIn: 3600, // 1 hour
    });

    return NextResponse.redirect(url, {
      status: 301,
      headers: {
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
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
