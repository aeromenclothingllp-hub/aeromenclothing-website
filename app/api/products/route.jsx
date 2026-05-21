import { NextResponse } from "next/server";
import { DynamoDBClient, ScanCommand } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient } from "@aws-sdk/lib-dynamodb";
import { NodeHttpHandler } from "@smithy/node-http-handler";
import { Redis } from "@upstash/redis";
import pako from "pako";

// Environment-conditional logger to reduce stdout I/O overhead in production
const devLog = (...args) => {
  if (process.env.NODE_ENV !== "production") {
    console.log(...args);
  }
};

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
  RANDOM_PRODUCTS: (count) => `products:random:${count}`,
};

// Cache TTL in seconds (reduced for faster updates when new products are imported)
const CACHE_TTL = {
  ALL_PRODUCTS: 300,         // 5 minutes (auto-refresh frequently)
  SINGLE_PRODUCT: 604800,    // 7 days
  NOT_FOUND: 300,            // 5 minutes
  RANDOM: 7200,              // 2 hours
};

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

  if (categoryCache.size >= 1000) categoryCache.clear();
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

  if (sleeveCache.size >= 1000) sleeveCache.clear();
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

  if (colorCache.size >= 1000) colorCache.clear();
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

// Get all products with Redis caching
const getAllProducts = async (options = {}) => {
  const { forceRefresh = false } = options;
  const client = initializeClient();

  try {
    // Check if force refresh is requested (skip cache)
    if (!forceRefresh) {
      const cachedProducts = await safeRedisGet(CACHE_KEYS.ALL_PRODUCTS);

      if (cachedProducts) {
        try {
          let products;
          if (typeof cachedProducts === 'string' && cachedProducts.length > 100) {
            const buffer = Buffer.from(cachedProducts, 'base64');
            const decompressed = pako.inflate(buffer, { to: 'string' });
            products = JSON.parse(decompressed);
          } else {
            products = cachedProducts;
          }
          
          return products.map(p => ({
            ...p,
            image: getImageUrl(p.itemCode || p.id),
            images: [getImageUrl(p.itemCode || p.id)]
          }));
        } catch (e) {
          devLog("⚠️ Cache decompression failed");
          const products = Array.isArray(cachedProducts) ? cachedProducts : [];
          return products.map(p => ({
            ...p,
            image: getImageUrl(p.itemCode || p.id),
            images: [getImageUrl(p.itemCode || p.id)]
          }));
        }
      }
    }
    const startTime = Date.now();

    // Fetch all items
    const firstBatch = await client.send(
      new ScanCommand({
        TableName: process.env.AWS_DYNAMODB_PRODUCTS_TABLE,
        Limit: 1000,
      })
    );

    let allItems = firstBatch.Items || [];
    let lastEvaluatedKey = firstBatch.LastEvaluatedKey;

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

    devLog(`📦 Fetched ${allItems.length} raw items from DynamoDB`);

    // Enhanced error tracking
    const enhancedProducts = [];
    const skippedProducts = [];
    const errors = [];

    // Enhance all products with error tracking
    allItems.forEach((item, index) => {
      try {
        const itemCode = getDynamoValue(item.item_code);
        const itemName = getDynamoValue(item.item_name);
        
        // Skip items without essential fields
        if (!itemCode) {
          skippedProducts.push({
            index,
            reason: 'Missing item_code',
            itemName: itemName || 'N/A',
            rawItem: Object.keys(item).join(', ')
          });
          return;
        }

        if (!itemName) {
          skippedProducts.push({
            index,
            reason: 'Missing item_name',
            itemCode: itemCode,
            rawItem: Object.keys(item).join(', ')
          });
          return;
        }

        const enhanced = enhanceProductData(item);
        
        // Verify the enhanced product has required fields
        if (!enhanced || !enhanced.itemCode || !enhanced.itemName) {
          skippedProducts.push({
            index,
            reason: 'Enhancement produced invalid product',
            itemCode: itemCode,
            itemName: itemName
          });
          return;
        }

        enhancedProducts.push(enhanced);
      } catch (error) {
        errors.push({
          index,
          itemCode: getDynamoValue(item.item_code) || 'unknown',
          error: error.message,
          stack: error.stack
        });
      }
    });

    // Log summary
    devLog(`✅ Enhanced ${enhancedProducts.length}/${allItems.length} products`);
    
    if (skippedProducts.length > 0) {
      const skipReasons = {};
      skippedProducts.forEach(skip => {
        skipReasons[skip.reason] = (skipReasons[skip.reason] || 0) + 1;
      });
      devLog(`⚠️ Skipped ${skippedProducts.length}:`, skipReasons);
    }
    
    if (errors.length > 0) {
      console.error(`❌ Errors: ${errors.length}`);
    }

    // Store in Redis
    const jsonString = JSON.stringify(enhancedProducts);
    const compressed = pako.deflate(jsonString);
    const base64 = Buffer.from(compressed).toString('base64');
    
    await safeRedisSet(
      CACHE_KEYS.ALL_PRODUCTS,
      base64,
      CACHE_TTL.ALL_PRODUCTS
    );

    const fetchTime = Date.now() - startTime;
    devLog(`✅ Cached ${enhancedProducts.length} products (${fetchTime}ms)`);

    return enhancedProducts;
  } catch (error) {
    console.error("❌ Error fetching products:", error);
    throw error;
  }
};

// Enhanced product search function for barcode lookups
const findProductByBarcode = async (barcode) => {
  try {
    devLog(`🔍 Checking Redis for product/negative cache for barcode: ${barcode}`);
    
    // Check both cached product and negative cache in parallel
    const [cachedProduct, notFoundCache] = await Promise.all([
      safeRedisGet(CACHE_KEYS.PRODUCT_BY_CODE(barcode)),
      safeRedisGet(CACHE_KEYS.PRODUCT_NOT_FOUND(barcode)),
    ]);

    if (cachedProduct) {
      devLog(`✅ Cache HIT - Found product in Redis: ${barcode}`);
      return cachedProduct;
    }

    if (notFoundCache) {
      devLog(`⚠️ Product ${barcode} is cached as NOT FOUND`);
      return null;
    }

    // STRATEGY 3: Search through all products
    devLog(`❌ Cache MISS - Searching all products for: ${barcode}`);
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
        devLog(`✅ Found product using strategy for: ${barcode}`);

        // Cache this specific product concurrently
        await Promise.all([
          safeRedisSet(
            CACHE_KEYS.PRODUCT_BY_CODE(barcode),
            found,
            CACHE_TTL.SINGLE_PRODUCT
          ),
          barcode !== found.itemCode ? safeRedisSet(
            CACHE_KEYS.PRODUCT_BY_CODE(found.itemCode),
            found,
            CACHE_TTL.SINGLE_PRODUCT
          ) : Promise.resolve()
        ]);

        return found;
      }
    }

    // Cache not found
    devLog(`❌ Product not found: ${barcode} - Caching negative result`);
    await safeRedisSet(
      CACHE_KEYS.PRODUCT_NOT_FOUND(barcode),
      "not_found",
      CACHE_TTL.NOT_FOUND
    );

    return null;
  } catch (error) {
    console.error("❌ Error in findProductByBarcode:", error);
    return null;
  }
};

const generateFilterMetadata = (products) => {
  const categories = {};
  const sleeves = {};
  const colors = new Set();
  const statuses = {};
  let minPrice = Infinity;
  let maxPrice = 0;

  products.forEach((product) => {
    categories[product.category] = (categories[product.category] || 0) + 1;

    if (product.sleeve) {
      sleeves[product.sleeve] = (sleeves[product.sleeve] || 0) + 1;
    }

    if (product.status) {
      statuses[product.status] = (statuses[product.status] || 0) + 1;
    }

    product.colors.forEach((color) => colors.add(color));

    if (product.price > 0) {
      minPrice = Math.min(minPrice, product.price);
      maxPrice = Math.max(maxPrice, product.price);
    }
  });

  return {
    categories,
    sleeves,
    statuses,
    colors: Array.from(colors),
    priceRange:
      minPrice !== Infinity
        ? { minPrice, maxPrice }
        : { minPrice: 0, maxPrice: 2000 },
    totalProducts: products.length,
  };
};

// Purge cache endpoint - protected by CRON_SECRET
export async function POST(request) {
  try {
    const { searchParams } = new URL(request.url);
    const secret = searchParams.get("secret");
    const expectedSecret = process.env.CRON_SECRET;

    // Verify secret
    if (!expectedSecret || secret !== expectedSecret) {
      devLog("❌ Unauthorized cache purge attempt");
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    devLog("🗑️ Purging product cache...");
    
    // Delete all product-related cache keys
    try {
      await redis.del(CACHE_KEYS.ALL_PRODUCTS);
      devLog("✅ Cleared all products cache");
    } catch (e) {
      console.error("⚠️ Error clearing cache:", e.message);
    }

    // Force fresh scan on next request
    const allProducts = await getAllProducts({ forceRefresh: true });

    devLog(`✅ Cache purged and refreshed. Now showing ${allProducts.length} products`);

    return NextResponse.json(
      {
        success: true,
        message: "Cache purged and refreshed",
        productCount: allProducts.length,
        cacheRefreshedAt: new Date().toISOString(),
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("❌ Cache purge error:", error);
    return NextResponse.json(
      {
        error: "Failed to purge cache",
        details: error.message,
      },
      { status: 500 }
    );
  }
}

export async function GET(request) {
  try {
    const { pathname, searchParams } = new URL(request.url);
    const pathParts = pathname.split("/");
    const itemCode = pathParts[pathParts.length - 1];
    
    // Check for force refresh parameter
    const forceRefresh = searchParams.get("force_refresh") === "true";

    const isSpecificProduct =
      itemCode && itemCode !== "products" && !pathname.endsWith("/products");

    if (isSpecificProduct) {
      devLog(`🔍 Looking up product with code/barcode: ${itemCode}`);

      const product = await findProductByBarcode(itemCode);

      if (!product) {
        devLog(`❌ Product not found for: ${itemCode}`);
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

      devLog(`✅ Product found: ${product.itemName}`);

      return NextResponse.json(
        {
          found: true,
          product,
          success: true,
          searchedFor: itemCode,
          cdn: {
            images: CLOUDFRONT_DOMAIN,
            enabled: !!CLOUDFRONT_DOMAIN,
          },
          cached: true,
        },
        {
          headers: {
            "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
            "CDN-Cache-Control": "max-age=300",
          },
        }
      );
    } else {
      // Get query parameters
      const category = searchParams.get("category");
      const sleeve = searchParams.get("sleeve");
      const minPrice = searchParams.get("minPrice");
      const maxPrice = searchParams.get("maxPrice");
      const sizes = searchParams.get("sizes");
      const statusFilter = searchParams.get("status");
      const random = searchParams.get("random");
      const limit = searchParams.get("limit");

      // Handle random products request (simple cache)
      if (random && limit) {
        const segment = searchParams.get("segment") || "";
        const cacheKey = `products:random:${limit}${segment ? ':' + segment : ''}`;
        const cached = await safeRedisGet(cacheKey);

        if (cached) {
          return NextResponse.json({ products: cached }, {
            headers: {
              "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=7200",
              "CDN-Cache-Control": "max-age=3600",
            },
          });
        }

        const allProducts = await getAllProducts();
        
        // Fisher-Yates shuffle
        const shuffled = [...allProducts];
        for (let i = shuffled.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }

        let selectedProducts;
        const limitNum = parseInt(limit);
        
        if (segment === "365days") {
          // Take the second batch of products to prevent overlap with toppicks
          selectedProducts = shuffled.slice(limitNum, limitNum * 2);
          // If we don't have enough products for a full second batch, fallback to the first batch
          if (selectedProducts.length < limitNum) {
            selectedProducts = shuffled.slice(0, limitNum);
          }
        } else {
          // For toppicks or other requests, take the first batch
          selectedProducts = shuffled.slice(0, limitNum);
        }

        await safeRedisSet(cacheKey, selectedProducts, CACHE_TTL.RANDOM);
        return NextResponse.json({ products: selectedProducts }, {
          headers: {
            "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=7200",
            "CDN-Cache-Control": "max-age=3600",
          },
        });
      }

      // Get all products with force refresh option
      const allProducts = await getAllProducts({ forceRefresh });
      let filteredProducts = allProducts;

      // Apply filters
      if (category && category !== "all") {
        filteredProducts = filteredProducts.filter((p) =>
          p.category.toLowerCase().includes(category.toLowerCase())
        );
      }

      if (sleeve && sleeve !== "all") {
        filteredProducts = filteredProducts.filter((p) => p.sleeve === sleeve);
      }

      if (minPrice) {
        filteredProducts = filteredProducts.filter(
          (p) => p.price >= parseFloat(minPrice)
        );
      }

      if (maxPrice) {
        filteredProducts = filteredProducts.filter(
          (p) => p.price <= parseFloat(maxPrice)
        );
      }

      if (sizes) {
        const requestedSizes = Array.isArray(sizes) ? sizes : [sizes];
        filteredProducts = filteredProducts.filter((p) =>
          requestedSizes.some((size) => p.sizes.some((s) => s.label === size))
        );
      }

      if (statusFilter && statusFilter !== "all") {
        filteredProducts = filteredProducts.filter(
          (p) => p.status === statusFilter.toUpperCase()
        );
      }

      // Apply limit with optional randomization
      if (limit) {
        const limitNum = parseInt(limit);
        
        // If random is not specified or false, just slice
        if (random !== "true") {
          filteredProducts = filteredProducts.slice(0, limitNum);
        } else {
          // Shuffle filtered products using Fisher-Yates
          const shuffled = [...filteredProducts];
          for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
          }
          filteredProducts = shuffled.slice(0, limitNum);
        }
      }

      devLog(
        `📦 Returning ${filteredProducts.length} products out of ${allProducts.length} total`
      );

      return NextResponse.json(
        {
          success: true,
          products: filteredProducts,
          count: filteredProducts.length,
          filters: generateFilterMetadata(allProducts),
          meta: {
            totalProducts: allProducts.length,
            filteredProducts: filteredProducts.length,
            cached: true,
            randomized: random === "true",
            cdn: {
              images: CLOUDFRONT_DOMAIN,
              enabled: !!CLOUDFRONT_DOMAIN,
            },
          },
        },
        {
          headers: {
            "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=7200",
            "CDN-Cache-Control": "max-age=3600",
            "Vercel-CDN-Cache-Control": "max-age=3600",
          },
        }
      );
    }
  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json(
      {
        error: "Failed to fetch products",
        details: error.message,
      },
      { status: 500 }
    );
  }
}
