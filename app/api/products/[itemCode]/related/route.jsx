// app/api/products/[itemCode]/related/route.js
import { NextResponse } from "next/server";
import { Redis } from "@upstash/redis";

// Initialize Redis
const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL,
  token: process.env.UPSTASH_REDIS_REST_TOKEN,
});

// Safe Redis operations with timeout handling
async function safeRedisGet(key, timeoutMs = 5000) {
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

// Cache configuration
const CACHE_KEY = (itemCode) => `related:${itemCode}`;
const CACHE_TTL = 3600; // 1 hour

// CloudFront domain
const CLOUDFRONT_DOMAIN = process.env.NEXT_PUBLIC_CLOUDFRONT_DOMAIN;

// Helper function to generate CloudFront image URL
// Images are stored as itemCode-1.jpg, itemCode-2.jpg, etc.
const getImageUrl = (itemCode) => {
  if (CLOUDFRONT_DOMAIN) {
    return `https://${CLOUDFRONT_DOMAIN}/${itemCode}-1.jpg`;
  }
  return `/api/images/${itemCode}`;
};

/**
 * Generate related product patterns from item name
 * Optimized server-side version
 */
function generateRelatedPatterns(itemName) {
  if (!itemName || typeof itemName !== "string") return [];

  const parts = itemName.trim().split(" ");
  if (parts.length < 2) return [];

  const patterns = new Set();

  // Base pattern (everything except last word)
  const basePattern = parts.slice(0, -1).join(" ");
  patterns.add(basePattern);

  const baseParts = basePattern.split(" ");

  // Only process if we have enough parts
  if (baseParts.length >= 3) {
    const [year, variablePart, ...restParts] = baseParts;
    const style = restParts.join(" ");

    const isVariable = /^[A-Z0-9]{1,2}$/i.test(variablePart);

    if (isVariable) {
      // Add letter variations (A-Z)
      for (let i = 65; i <= 90; i++) {
        patterns.add(`${year} ${String.fromCharCode(i)} ${style}`);
      }

      // Add number variations (1-99)
      for (let num = 1; num <= 99; num++) {
        patterns.add(`${year} ${num} ${style}`);
        if (num < 10) {
          patterns.add(`${year} 0${num} ${style}`);
        }
      }
    }
  }

  // Check for variable parts in other positions
  if (baseParts.length >= 4) {
    for (let i = 1; i < baseParts.length; i++) {
      const part = baseParts[i];
      const isVariable = /^[A-Z0-9]{1,2}$/i.test(part);

      if (isVariable) {
        const beforeParts = baseParts.slice(0, i);
        const afterParts = baseParts.slice(i + 1);

        // Add variations
        for (let charCode = 65; charCode <= 90; charCode++) {
          patterns.add(
            [...beforeParts, String.fromCharCode(charCode), ...afterParts].join(
              " "
            )
          );
        }

        for (let num = 1; num <= 99; num++) {
          patterns.add(
            [...beforeParts, num.toString(), ...afterParts].join(" ")
          );
          if (num < 10) {
            patterns.add([...beforeParts, `0${num}`, ...afterParts].join(" "));
          }
        }
      }
    }
  }

  return Array.from(patterns);
}

/**
 * Find related products based on pattern matching
 */
function findRelatedProducts(allProducts, currentProduct, limit = 8) {
  if (!currentProduct?.item_name) return [];

  const patterns = generateRelatedPatterns(currentProduct.item_name);
  const related = [];
  const currentId = currentProduct.id || currentProduct.itemCode;

  for (const product of allProducts) {
    // Skip current product
    if (product.id === currentId || product.itemCode === currentId) {
      continue;
    }

    const productItemName = product.item_name || product.itemName || "";

    // Check if product matches any pattern
    const matches = patterns.some((pattern) =>
      productItemName.includes(pattern)
    );

    if (matches) {
      const productItemCode = product.itemCode || product.id;
      related.push({
        id: product.id || product.itemCode,
        itemCode: productItemCode,
        item_name: product.item_name || product.itemName,
        title: product.title || product.website,
        // Always generate image URL from itemCode to ensure consistency
        image: getImageUrl(productItemCode),
        price: product.price,
        colors: product.colors || [],
      });

      // Stop when we have enough
      if (related.length >= limit) break;
    }
  }

  return related;
}

/**
 * GET /api/products/[itemCode]/related
 * Returns related/similar products based on naming patterns
 */
export async function GET(request, { params }) {
  try {
    const { itemCode } = await params;

    if (!itemCode) {
      return NextResponse.json(
        { success: false, error: "Item code is required" },
        { status: 400 }
      );
    }

    console.log(`🔍 Finding related products for: ${itemCode}`);

    // Check Redis cache first
    const cacheKey = CACHE_KEY(itemCode);
    const cached = await safeRedisGet(cacheKey);

    if (cached) {
      console.log(
        `✅ Cache HIT - Returning cached related products for ${itemCode}`
      );
      return NextResponse.json(
        {
          success: true,
          relatedProducts: cached,
          count: cached.length,
          cached: true,
        },
        {
          headers: {
            "Cache-Control":
              "public, s-maxage=600, stale-while-revalidate=1200",
          },
        }
      );
    }

    console.log(`❌ Cache MISS - Computing related products for ${itemCode}`);

    // Get current product details
    const productRes = await fetch(
      `${request.nextUrl.origin}/api/products/${itemCode}`
    );

    if (!productRes.ok) {
      return NextResponse.json(
        { success: false, error: "Product not found" },
        { status: 404 }
      );
    }

    const productData = await productRes.json();

    if (!productData.found || !productData.product) {
      return NextResponse.json(
        { success: false, error: "Product not found" },
        { status: 404 }
      );
    }

    const currentProduct = productData.product;

    // Get all products (from cache if available)
    const allProductsRes = await fetch(
      `${request.nextUrl.origin}/api/products`
    );

    if (!allProductsRes.ok) {
      throw new Error("Failed to fetch products");
    }

    const allProductsData = await allProductsRes.json();

    if (!allProductsData.success || !allProductsData.products) {
      throw new Error("Invalid products response");
    }

    // Find related products (limit to 8)
    const relatedProducts = findRelatedProducts(
      allProductsData.products,
      currentProduct,
      8
    );

    console.log(
      `✅ Found ${relatedProducts.length} related products for ${itemCode}`
    );

    // Cache the results
    if (relatedProducts.length > 0) {
      await safeRedisSet(cacheKey, relatedProducts, CACHE_TTL);
      console.log(`💾 Cached related products for ${itemCode}`);
    }

    return NextResponse.json(
      {
        success: true,
        relatedProducts,
        count: relatedProducts.length,
        cached: false,
      },
      {
        headers: {
          "Cache-Control": "public, s-maxage=600, stale-while-revalidate=1200",
        },
      }
    );
  } catch (error) {
    console.error("❌ Error finding related products:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch related products",
        relatedProducts: [],
        count: 0,
      },
      { status: 500 }
    );
  }
}
