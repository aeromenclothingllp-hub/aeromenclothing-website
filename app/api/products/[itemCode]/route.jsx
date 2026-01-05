import { NextResponse } from "next/server";
import { DynamoDBClient, ScanCommand } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient } from "@aws-sdk/lib-dynamodb";
import { NodeHttpHandler } from "@smithy/node-http-handler";
import { Redis } from "@upstash/redis";
import pako from "pako";

// CloudFront domain for images
const CLOUDFRONT_DOMAIN = process.env.NEXT_PUBLIC_CLOUDFRONT_DOMAIN;

// Initialize Upstash Redis client
const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL,
  token: process.env.UPSTASH_REDIS_REST_TOKEN,
});

// Singleton pattern for database client
let docClient = null;

const initializeClient = () => {
  if (!docClient) {
    const dynamoClient = new DynamoDBClient({
      region: process.env.NEXT_PUBLIC_AWS_REGION,
      credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID,
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
      },
      maxAttempts: 3,
      requestHandler: new NodeHttpHandler({
        connectionTimeout: 3000,
        socketTimeout: 10000,
        keepAlive: true,
        maxSockets: 50,
      }),
    });
    docClient = DynamoDBDocumentClient.from(dynamoClient);
  }
  return docClient;
};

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

// Redis cache keys
const CACHE_KEYS = {
  ALL_PRODUCTS: "products:all",
  PRODUCT_BY_CODE: (code) => `product:${code}`,
  PRODUCT_NOT_FOUND: (code) => `product:notfound:${code}`,
};

// Cache TTL in seconds
const CACHE_TTL = 604800; // 7 days
const NOT_FOUND_TTL = 300; // 5 minutes for not found items

// Reusable caches to avoid repeated operations
const categoryCache = new Map();
const sleeveCache = new Map();
const colorCache = new Map();

// Helper to extract DynamoDB values (optimized)
const getDynamoValue = (val) => {
  if (!val || typeof val !== "object") return val;

  if (val.S !== undefined) return val.S;
  if (val.N !== undefined) return Number(val.N);
  if (val.BOOL !== undefined) return val.BOOL;
  if (val.L !== undefined) return val.L.map(getDynamoValue);
  if (val.M !== undefined) {
    const obj = {};
    for (const k in val.M) obj[k] = getDynamoValue(val.M[k]);
    return obj;
  }

  return val;
};

const determineCategoryFromName = (itemName) => {
  if (!itemName || typeof itemName !== "string") return "Casual Shirts";

  if (categoryCache.has(itemName)) return categoryCache.get(itemName);

  const upperName = itemName.toUpperCase();
  let category;

  if (/\bL\d+/.test(upperName)) category = "Luxury Shirts";
  else if (/\bS\d+/.test(upperName)) category = "Casual Shirts";
  else if (upperName.includes("CHECK") || upperName.includes("C/C"))
    category = "Checked Shirts";
  else if (
    upperName.includes("PRINT") ||
    upperName.includes("P/S") ||
    upperName.includes("PRINTED")
  )
    category = "Printed Shirts";
  else if (upperName.includes("SOLID") || upperName.includes("PLAIN"))
    category = "Plain Shirts";
  else if (
    upperName.includes("STRIPE") ||
    upperName.includes("STRIPED") ||
    upperName.includes("LINING")
  )
    category = "Striped Shirts";
  else category = "Plain Shirts";

  categoryCache.set(itemName, category);
  return category;
};

const detectSleeveType = (itemName) => {
  if (!itemName || typeof itemName !== "string") return "Full Sleeves";

  if (sleeveCache.has(itemName)) return sleeveCache.get(itemName);

  const upperName = itemName.toUpperCase();
  let sleeve;

  if (upperName.includes("F/S") || upperName.includes("FULL SLEEVE"))
    sleeve = "Full Sleeves";
  else if (upperName.includes("H/S") || upperName.includes("HALF SLEEVE"))
    sleeve = "Half Sleeves";
  else if (upperName.includes("C/C") || upperName.includes("CHINESE COLLAR"))
    sleeve = "Chinese Collar";
  else if (upperName.includes("B/D") || upperName.includes("BUTTON DOWN"))
    sleeve = "Button Down";
  else if (upperName.includes("D/C") || upperName.includes("CUFF"))
    sleeve = "Double Cuff";
  else sleeve = "Full Sleeves";

  sleeveCache.set(itemName, sleeve);
  return sleeve;
};

const COLOR_MAP = {
  white: "#FFFFFF",
  black: "#000000",
  blue: "#1B4D89",
  navy: "#1B4D89",
  wine: "#722F37",
  brown: "#A0522D",
  green: "#008000",
  grey: "#3B3B3B",
  gray: "#3B3B3B",
  red: "#DC2626",
  yellow: "#EAB308",
  pink: "#EC4899",
  ivory: "#F6F6E9",
};

const detectColorsFromName = (itemName) => {
  if (!itemName || typeof itemName !== "string") return [];

  if (colorCache.has(itemName)) return colorCache.get(itemName);

  const lowerName = itemName.toLowerCase();
  const colors = [];

  for (const [color, hex] of Object.entries(COLOR_MAP)) {
    if (lowerName.includes(color)) colors.push(hex);
  }

  colorCache.set(itemName, colors);
  return colors;
};

// Optimized size extraction
const SIZE_MAP = [
  { key: "s", label: "S" },
  { key: "m", label: "M" },
  { key: "l", label: "L" },
  { key: "xl", label: "XL" },
  { key: "2xl", label: "2XL" },
  { key: "3xl", label: "3XL" },
  { key: "4xl", label: "4XL" },
  { key: "5xl", label: "5XL" },
];

const extractSizesFromProduct = (item) => {
  const mrp = parseFloat(getDynamoValue(item.mrp)) || 0;

  return SIZE_MAP.map(({ key, label }) => {
    const stock = parseInt(getDynamoValue(item[key])) || 0;
    let price = mrp;

    // Price multipliers for larger sizes
    if (label === "3XL") price = Math.round(mrp * 1.1);
    else if (label === "4XL") price = Math.round(mrp * 1.15);
    else if (label === "5XL") price = Math.round(mrp * 1.2);

    return { label, desc: `Size ${label} - ${stock}`, price, stock };
  });
};

// Helper function to generate CloudFront image URL
// Images are stored as itemCode-1.jpg, itemCode-2.jpg, etc.
const getImageUrl = (itemCode) => {
  if (CLOUDFRONT_DOMAIN) {
    return `https://${CLOUDFRONT_DOMAIN}/${itemCode}-1.jpg`;
  }
  return `/api/images/${itemCode}`;
};

const enhanceProductData = (item) => {
  const itemName = getDynamoValue(item.item_name);
  const itemCode = getDynamoValue(item.item_code);
  const basicRate = getDynamoValue(item.basic_rate);
  const mrp = getDynamoValue(item.mrp);
  const company = getDynamoValue(item.company);
  const fabric = getDynamoValue(item.fabric);
  const website = getDynamoValue(item.website);
  const createdAt = getDynamoValue(item.created_at);
  const status = getDynamoValue(item.status);

  // Extract potential barcode
  const barcode = /^\d{12,15}$/.test(itemCode) ? itemCode : null;
  const barcodeFromName = itemName
    ? itemName.match(/\b\d{12,15}\b/)?.[0]
    : null;
  const finalBarcode = barcode || barcodeFromName || itemCode;

  const category = determineCategoryFromName(itemName);
  const sleeve = detectSleeveType(itemName);
  const sizes = extractSizesFromProduct(item);
  const colors = detectColorsFromName(itemName);

  const mrpValue = parseFloat(mrp) || 0;
  const preDiscountedPrice = mrpValue > 0 ? Math.round(mrpValue / 0.63) : 0;

  // Calculate total stock efficiently
  const totalStock = SIZE_MAP.reduce(
    (total, { key }) => total + (parseInt(getDynamoValue(item[key])) || 0),
    0
  );

  return {
    id: itemCode,
    itemCode,
    item_name: itemName,
    itemName,
    name: itemName,
    title: website,
    website: website || "",
    price: mrpValue,
    originalPrice: preDiscountedPrice,
    discount:
      preDiscountedPrice > mrpValue
        ? `${Math.round(
            ((preDiscountedPrice - mrpValue) / preDiscountedPrice) * 100
          )}%off`
        : null,
    category,
    sleeve,
    sizes,
    colors,
    company: company || "AEROMEN",
    fabric: fabric || "",
    status: status || "",
    image: getImageUrl(itemCode),
    images: [getImageUrl(itemCode)],
    isNew: createdAt
      ? new Date(createdAt) > new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
      : false,
    totalStock,
    available: totalStock > 0,
    searchKeywords: [
      itemName,
      category,
      sleeve,
      ...colors.map((c) => c.toLowerCase()),
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase(),
    mrp: mrpValue,
    barcode: finalBarcode,
  };
};

// Get all products with Redis caching (shared function)
const getAllProducts = async () => {
  const client = initializeClient();

  try {
    // Try to get from Redis cache first
    console.log("🔍 Checking Redis cache for all products...");
    const cachedProducts = await safeRedisGet(CACHE_KEYS.ALL_PRODUCTS);

    if (cachedProducts) {
      console.log("✅ Cache HIT - Returning cached products from Redis");
      try {
        // Decompress if data is compressed (base64 encoded)
        let products;
        if (typeof cachedProducts === 'string' && cachedProducts.length > 100) {
          const buffer = Buffer.from(cachedProducts, 'base64');
          const decompressed = pako.inflate(buffer, { to: 'string' });
          products = JSON.parse(decompressed);
        } else {
          products = cachedProducts;
        }
        
        // Always regenerate image URLs to ensure correct format (itemCode-1.jpg)
        return products.map(p => ({
          ...p,
          image: getImageUrl(p.itemCode || p.id),
          images: [getImageUrl(p.itemCode || p.id)]
        }));
      } catch (e) {
        // If decompression fails, assume it's uncompressed data
        console.log("⚠️ Decompression failed, returning raw data");
        const products = Array.isArray(cachedProducts) ? cachedProducts : [];
        return products.map(p => ({
          ...p,
          image: getImageUrl(p.itemCode || p.id),
          images: [getImageUrl(p.itemCode || p.id)]
        }));
      }
    }

    console.log("❌ Cache MISS - Fetching from DynamoDB");
    const startTime = Date.now();

    // Fetch first batch
    const firstBatch = await client.send(
      new ScanCommand({
        TableName: process.env.AWS_DYNAMODB_PRODUCTS_TABLE,
        Limit: 1000,
      })
    );

    let allItems = firstBatch.Items || [];
    let lastEvaluatedKey = firstBatch.LastEvaluatedKey;

    // Continue fetching if more items exist
    while (lastEvaluatedKey) {
      const result = await client.send(
        new ScanCommand({
          TableName: process.env.AWS_DYNAMODB_PRODUCTS_TABLE,
          Limit: 1000,
          ExclusiveStartKey: lastEvaluatedKey,
        })
      );

      if (result.Items?.length > 0) {
        allItems = allItems.concat(result.Items);
      }

      lastEvaluatedKey = result.LastEvaluatedKey;
    }

    console.log(`📦 Fetched ${allItems.length} raw items from DynamoDB`);

    // Enhance all products
    const enhancedProducts = allItems.map(enhanceProductData);

    // Store in Redis with TTL
    console.log(`💾 Caching ${enhancedProducts.length} products in Redis...`);
    await safeRedisSet(
      CACHE_KEYS.ALL_PRODUCTS,
      enhancedProducts,
      1800 // 30 minutes for all products
    );

    const fetchTime = Date.now() - startTime;
    console.log(`✅ Cached products in Redis. Total time: ${fetchTime}ms`);

    return enhancedProducts;
  } catch (error) {
    console.error("❌ Error fetching products:", error);
    throw error;
  }
};

// OPTIMIZED: Enhanced product search with Redis caching
const findProductByBarcode = async (barcode) => {
  try {
    // STRATEGY 1: Check if specific product is cached
    console.log(`🔍 [Strategy 1] Checking Redis for product: ${barcode}`);
    const cachedProduct = await safeRedisGet(CACHE_KEYS.PRODUCT_BY_CODE(barcode));

    if (cachedProduct) {
      console.log(`✅ Cache HIT - Found product in Redis: ${barcode}`);
      // Always regenerate image URL to ensure correct format (itemCode-1.jpg)
      const productItemCode = cachedProduct.itemCode || cachedProduct.id;
      cachedProduct.image = getImageUrl(productItemCode);
      cachedProduct.images = [getImageUrl(productItemCode)];
      return cachedProduct;
    }

    // STRATEGY 2: Check if we know this product doesn't exist (avoid repeated searches)
    const notFoundCache = await safeRedisGet(
      CACHE_KEYS.PRODUCT_NOT_FOUND(barcode)
    );
    if (notFoundCache) {
      console.log(`⚠️ Product ${barcode} is cached as NOT FOUND`);
      return null;
    }

    // STRATEGY 3: Search through all products
    console.log(`❌ Cache MISS - Searching all products for: ${barcode}`);
    const products = await getAllProducts();

    // Multiple search strategies for barcode matching
    const searchStrategies = [
      (p) => p.itemCode === barcode,
      (p) => p.barcode === barcode,
      (p) => p.id === barcode,
      (p) => p.itemCode && p.itemCode.includes(barcode),
      (p) => p.itemName && p.itemName.includes(barcode),
      (p) => {
        const searchString = `${p.itemCode} ${p.itemName} ${p.name} ${
          p.barcode || ""
        }`.toLowerCase();
        return searchString.includes(barcode.toLowerCase());
      },
    ];

    for (const strategy of searchStrategies) {
      const found = products.find(strategy);
      if (found) {
        console.log(`✅ Found product using strategy for: ${barcode}`);

        // Cache this specific product for 7 days
        await safeRedisSet(
          CACHE_KEYS.PRODUCT_BY_CODE(barcode),
          found,
          CACHE_TTL
        );

        // Also cache by actual itemCode for faster future lookups
        if (barcode !== found.itemCode) {
          await safeRedisSet(
            CACHE_KEYS.PRODUCT_BY_CODE(found.itemCode),
            found,
            CACHE_TTL
          );
        }

        return found;
      }
    }

    // Product not found - cache the negative result for 1 minute
    console.log(`❌ Product not found: ${barcode} - Caching negative result`);
    await safeRedisSet(
      CACHE_KEYS.PRODUCT_NOT_FOUND(barcode),
      "not_found",
      NOT_FOUND_TTL
    );

    return null;
  } catch (error) {
    console.error("❌ Error in findProductByBarcode:", error);
    return null;
  }
};

// API Route Handler
export async function GET(request, { params }) {
  try {
    const { itemCode } = await params;

    console.log(`🔍 Looking up product with code/barcode: ${itemCode}`);

    const product = await findProductByBarcode(itemCode);

    if (!product) {
      console.log(`❌ Product not found for: ${itemCode}`);
      return NextResponse.json(
        {
          found: false,
          product: null,
          error: `Product with code ${itemCode} not found`,
          searchedFor: itemCode,
        },
        { status: 404 }
      );
    }

    console.log(`✅ Product found: ${product.itemName}`);
    console.log(`🖼️ Product image served via CloudFront: ${product.image}`);

    return NextResponse.json(
      {
        found: true,
        product,
        success: true,
        searchedFor: itemCode,
        cached: true,
        cdn: {
          images: CLOUDFRONT_DOMAIN,
          enabled: !!CLOUDFRONT_DOMAIN,
        },
      },
      {
        headers: {
          "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
          "CDN-Cache-Control": "max-age=300",
        },
      }
    );
  } catch (error) {
    console.error("Error fetching product:", error);
    return NextResponse.json(
      { found: false, error: "Product not found" },
      { status: 500 }
    );
  }
}
