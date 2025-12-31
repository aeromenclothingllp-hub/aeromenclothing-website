import { NextRequest, NextResponse } from "next/server";
import {
  S3Client,
  GetObjectCommand,
  HeadObjectCommand,
} from "@aws-sdk/client-s3";
import { Redis } from "@upstash/redis";

const CLOUDFRONT_DOMAIN = process.env.NEXT_PUBLIC_CLOUDFRONT_DOMAIN;

const s3Client = new S3Client({
  region: process.env.AWS_REGION || process.env.NEXT_PUBLIC_AWS_REGION,
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  },
});

// Initialize Upstash Redis client with error handling
let redis = null;
let redisEnabled = true;

try {
  if (
    process.env.UPSTASH_REDIS_REST_URL &&
    process.env.UPSTASH_REDIS_REST_TOKEN
  ) {
    redis = new Redis({
      url: process.env.UPSTASH_REDIS_REST_URL,
      token: process.env.UPSTASH_REDIS_REST_TOKEN,
    });
    console.log("✅ Redis client initialized");
  } else {
    console.warn("⚠️ Redis credentials missing, using in-memory cache only");
    redisEnabled = false;
  }
} catch (error) {
  console.error("❌ Failed to initialize Redis client:", error);
  redisEnabled = false;
}

// In-memory cache with size limit
const MAX_CACHE_SIZE = 1000;
const imageCache = new Map();
const CACHE_TTL = 24 * 60 * 60 * 1000; // 24 hours
const REDIS_CACHE_TTL = 86400; // 24 hours in seconds

// Redis cache keys
const CACHE_KEYS = {
  IMAGE: (code) => `image:${code}`,
  ALL_IMAGES: (code) => `images:all:${code}`,
};

// Helper to manage in-memory cache size
function setInMemoryCache(key, value) {
  if (imageCache.size >= MAX_CACHE_SIZE) {
    // Remove oldest entry (first inserted)
    const firstKey = imageCache.keys().next().value;
    imageCache.delete(firstKey);
  }
  imageCache.set(key, value);
}

// Safe Redis operations with timeout
async function safeRedisGet(key, timeoutMs = 5000) {
  if (!redisEnabled || !redis) return null;

  try {
    const timeoutPromise = new Promise((_, reject) =>
      setTimeout(() => reject(new Error("Redis timeout")), timeoutMs)
    );
    const result = await Promise.race([redis.get(key), timeoutPromise]);
    return result;
  } catch (error) {
    console.error(`Redis GET error for ${key}:`, error.message);
    return null;
  }
}

async function safeRedisSet(key, value, ttl, timeoutMs = 10000) {
  if (!redisEnabled || !redis) return false;

  try {
    const timeoutPromise = new Promise((_, reject) =>
      setTimeout(() => reject(new Error("Redis timeout")), timeoutMs)
    );
    await Promise.race([redis.setex(key, ttl, value), timeoutPromise]);
    return true;
  } catch (error) {
    console.error(`Redis SET error for ${key}:`, error.message);
    return false;
  }
}

export async function GET(request, context) {
  try {
    const params = context.params ? await context.params : {};
    const itemCode = params.itemCode;

    if (!itemCode) {
      return new NextResponse(null, { status: 404 });
    }

    const url = new URL(request.url);
    const getAll = url.searchParams.get("all") === "true";

    if (getAll) {
      return await getAllImages(itemCode);
    }

    return await getSingleImage(itemCode);
  } catch (error) {
    console.error("Error serving image:", error);
    return new NextResponse(null, { status: 500 });
  }
}

async function getAllImages(itemCode) {
  // Try Redis cache first
  const cachedImages = await safeRedisGet(CACHE_KEYS.ALL_IMAGES(itemCode));
  if (cachedImages) {
    console.log(`✅ Redis cache HIT for all images: ${itemCode}`);
    return NextResponse.json({ images: cachedImages });
  }

  // Fallback to in-memory cache
  const cacheKey = `images_all_${itemCode}`;
  const cached = imageCache.get(cacheKey);
  if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
    console.log(`✅ Memory cache HIT for all images: ${itemCode}`);
    return NextResponse.json({ images: cached.images });
  }

  console.log(`❌ Cache MISS for all images: ${itemCode}`);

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
  const foundImages = [];
  const bucketName =
    process.env.AWS_S3_BUCKET_IMAGES ||
    process.env.NEXT_PUBLIC_AWS_S3_BUCKET_IMAGES;

  // Check for itemcode-1, itemcode-2, itemcode-3, etc.
  for (let i = 1; i <= 10; i++) {
    const promises = extensions.map(async (ext) => {
      try {
        const key = `${itemCode}-${i}.${ext}`;
        const command = new HeadObjectCommand({
          Bucket: bucketName,
          Key: key,
        });

        await s3Client.send(command);
        return {
          found: true,
          key,
          url: CLOUDFRONT_DOMAIN
            ? `https://${CLOUDFRONT_DOMAIN}/${key}`
            : `/api/images/${itemCode}?index=${i}`,
        };
      } catch (error) {
        return { found: false };
      }
    });

    const results = await Promise.all(promises);
    const foundResult = results.find((r) => r.found);

    if (foundResult) {
      foundImages.push(foundResult.url);
    } else if (i > 1) {
      // Stop if no image found and not first image
      break;
    }
  }

  // Cache the result (always cache, even empty arrays)
  if (foundImages.length >= 0) {
    // Cache in Redis
    const redisSuccess = await safeRedisSet(
      CACHE_KEYS.ALL_IMAGES(itemCode),
      foundImages,
      REDIS_CACHE_TTL
    );

    if (redisSuccess) {
      console.log(
        `💾 Cached ${foundImages.length} images in Redis for: ${itemCode}`
      );
    } else {
      console.log(
        `⚠️ Failed to cache in Redis, using memory only for: ${itemCode}`
      );
    }

    // Always cache in-memory as fallback
    setInMemoryCache(cacheKey, {
      images: foundImages,
      timestamp: Date.now(),
    });
  }

  return NextResponse.json({ images: foundImages });
}

async function getSingleImage(itemCode) {
  const bucketName =
    process.env.AWS_S3_BUCKET_IMAGES ||
    process.env.NEXT_PUBLIC_AWS_S3_BUCKET_IMAGES;

  // Try Redis cache first
  const cachedImage = await safeRedisGet(CACHE_KEYS.IMAGE(itemCode));
  if (cachedImage) {
    console.log(`✅ Redis cache HIT for image: ${itemCode}`);
    if (CLOUDFRONT_DOMAIN) {
      const cloudfrontUrl = `https://${CLOUDFRONT_DOMAIN}/${cachedImage.s3Key}`;
      return NextResponse.redirect(cloudfrontUrl, {
        status: 302,
        headers: {
          "Cache-Control": "public, max-age=31536000, immutable",
          "CDN-Cache-Control": "max-age=31536000",
        },
      });
    }
  }

  // Fallback to in-memory cache
  const cacheKey = `image_${itemCode}`;
  const cached = imageCache.get(cacheKey);
  if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
    console.log(`✅ Memory cache HIT for image: ${itemCode}`);
    if (CLOUDFRONT_DOMAIN) {
      const cloudfrontUrl = `https://${CLOUDFRONT_DOMAIN}/${cached.s3Key}`;
      return NextResponse.redirect(cloudfrontUrl, {
        status: 302,
        headers: {
          "Cache-Control": "public, max-age=31536000, immutable",
          "CDN-Cache-Control": "max-age=31536000",
        },
      });
    }
  }

  console.log(`❌ Cache MISS for image: ${itemCode}`);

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

  // PRIORITY 1: Check for itemCode-1
  const priority1Promises = extensions.map(async (ext) => {
    try {
      const key = `${itemCode}-1.${ext}`;
      const command = new HeadObjectCommand({
        Bucket: bucketName,
        Key: key,
      });

      await s3Client.send(command);
      return { key, ext };
    } catch (error) {
      return null;
    }
  });

  const priority1Results = await Promise.all(priority1Promises);
  const priority1Found = priority1Results.find((r) => r !== null);

  if (priority1Found) {
    foundKey = priority1Found.key;
    foundExt = priority1Found.ext;
  }

  // PRIORITY 2: Fallback to base itemCode
  if (!foundKey) {
    const priority2Promises = extensions.map(async (ext) => {
      try {
        const key = `${itemCode}.${ext}`;
        const command = new HeadObjectCommand({
          Bucket: bucketName,
          Key: key,
        });

        await s3Client.send(command);
        return { key, ext };
      } catch (error) {
        return null;
      }
    });

    const priority2Results = await Promise.all(priority2Promises);
    const priority2Found = priority2Results.find((r) => r !== null);

    if (priority2Found) {
      foundKey = priority2Found.key;
      foundExt = priority2Found.ext;
    }
  }

  if (!foundKey) {
    return new NextResponse(null, { status: 404 });
  }

  // Cache the result
  const imageData = {
    s3Key: foundKey,
    extension: foundExt,
    timestamp: Date.now(),
  };

  const redisSuccess = await safeRedisSet(
    CACHE_KEYS.IMAGE(itemCode),
    imageData,
    REDIS_CACHE_TTL
  );

  if (redisSuccess) {
    console.log(`💾 Cached image in Redis: ${itemCode} -> ${foundKey}`);
  }

  // Always cache in-memory as fallback
  setInMemoryCache(cacheKey, imageData);

  // Redirect to CloudFront if configured
  if (CLOUDFRONT_DOMAIN) {
    const cloudfrontUrl = `https://${CLOUDFRONT_DOMAIN}/${foundKey}`;
    return NextResponse.redirect(cloudfrontUrl, {
      status: 302,
      headers: {
        "Cache-Control": "public, max-age=31536000, immutable",
        "CDN-Cache-Control": "max-age=31536000",
      },
    });
  }

  // Fallback: serve directly from S3
  console.warn("⚠️ CloudFront not configured, serving from S3 directly");

  try {
    const command = new GetObjectCommand({
      Bucket: bucketName,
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
