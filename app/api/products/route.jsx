import { NextResponse } from "next/server";
import {
  DynamoDBClient,
  ScanCommand,
  QueryCommand,
} from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient } from "@aws-sdk/lib-dynamodb";
import { NodeHttpHandler } from "@smithy/node-http-handler";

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
        connectionTimeout: 5000,
        socketTimeout: 15000,
        keepAlive: true,
      }),
    });
    docClient = DynamoDBDocumentClient.from(dynamoClient);
  }
  return docClient;
};

// Cache for products (in-memory cache with TTL)
let productsCache = null;
let cacheTimestamp = 0;
const CACHE_TTL = 5 * 60 * 1000; // 5 minutes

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

// Optimized product enhancement with memoization
const categoryCache = new Map();
const sleeveCache = new Map();
const colorCache = new Map();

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

  // Extract potential barcode - check if itemCode is a 12-15 digit number
  const barcode = /^\d{12,15}$/.test(itemCode) ? itemCode : null;

  // Look for barcode in other fields too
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
    image: `/api/images/${itemCode}`,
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

// Get ALL products (for Collections page and backwards compatibility)
const getAllProducts = async () => {
  const client = initializeClient();
  let allItems = [];
  let lastEvaluatedKey = null;

  try {
    // Check cache first
    const now = Date.now();
    if (productsCache && now - cacheTimestamp < CACHE_TTL) {
      console.log("🎯 Returning cached products");
      return productsCache;
    }

    console.log("🔄 Fetching fresh products from DynamoDB");

    // Fetch ALL products from DynamoDB
    do {
      const params = {
        TableName: process.env.AWS_DYNAMODB_PRODUCTS_TABLE,
        Limit: 1000, // Increased batch size for efficiency
      };

      if (lastEvaluatedKey) {
        params.ExclusiveStartKey = lastEvaluatedKey;
      }

      const result = await client.send(new ScanCommand(params));

      if (result.Items?.length > 0) {
        allItems = allItems.concat(result.Items);
      }

      lastEvaluatedKey = result.LastEvaluatedKey;
    } while (lastEvaluatedKey);

    console.log(`📦 Fetched ${allItems.length} raw items from DynamoDB`);

    // Enhance all products
    const enhancedProducts = allItems.map(enhanceProductData);

    // Update cache
    productsCache = enhancedProducts;
    cacheTimestamp = now;

    console.log(`✅ Enhanced and cached ${enhancedProducts.length} products`);
    return enhancedProducts;
  } catch (error) {
    console.error("Error fetching all products:", error);
    throw error;
  }
};

// Paginated fetch function (for future use)
const fetchPaginatedProducts = async (page = 1, limit = 50) => {
  const allProducts = await getAllProducts();
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  const paginatedProducts = allProducts.slice(startIndex, endIndex);

  return {
    products: paginatedProducts,
    pagination: {
      currentPage: page,
      totalPages: Math.ceil(allProducts.length / limit),
      totalProducts: allProducts.length,
      hasNext: endIndex < allProducts.length,
      hasPrev: page > 1,
      limit,
    },
    fromCache: productsCache && Date.now() - cacheTimestamp < CACHE_TTL,
  };
};

// Enhanced product search function for barcode lookups
const findProductByBarcode = async (barcode) => {
  const products = await getAllProducts();

  // Multiple search strategies for barcode matching
  const searchStrategies = [
    // 1. Exact itemCode match
    (p) => p.itemCode === barcode,
    // 2. Exact barcode field match
    (p) => p.barcode === barcode,
    // 3. Exact id match
    (p) => p.id === barcode,
    // 4. Contains in itemCode
    (p) => p.itemCode && p.itemCode.includes(barcode),
    // 5. Contains in name
    (p) => p.itemName && p.itemName.includes(barcode),
    // 6. Contains in any string field
    (p) => {
      const searchString = `${p.itemCode} ${p.itemName} ${p.name} ${
        p.barcode || ""
      }`.toLowerCase();
      return searchString.includes(barcode.toLowerCase());
    },
  ];

  // Try each strategy until we find a match
  for (const strategy of searchStrategies) {
    const found = products.find(strategy);
    if (found) {
      console.log(
        `Found product using strategy: ${strategy
          .toString()
          .substring(0, 50)}...`
      );
      return found;
    }
  }

  return null;
};

// Main GET handler - FIXED TO RETURN ALL PRODUCTS FOR COLLECTIONS PAGE
export async function GET(request, context) {
  try {
    const { pathname, searchParams } = new URL(request.url);
    const pathParts = pathname.split("/");
    const itemCode = pathParts[pathParts.length - 1];

    // Check if this is a specific product request
    const isSpecificProduct =
      itemCode && itemCode !== "products" && !pathname.endsWith("/products");

    if (isSpecificProduct) {
      console.log(`🔍 Looking up product with code/barcode: ${itemCode}`);

      // Enhanced single product lookup with barcode support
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
      return NextResponse.json({
        found: true,
        product,
        success: true,
        searchedFor: itemCode,
      });
    } else {
      // FIXED: Always return ALL products for Collections page
      console.log("📋 Collections page requesting all products");

      // Check if pagination is specifically requested
      const page = searchParams.get("page");
      const limit = searchParams.get("limit");
      const isPaginationRequested = page || limit;

      if (isPaginationRequested) {
        // Handle paginated request
        const pageNum = parseInt(page) || 1;
        const limitNum = parseInt(limit) || 50;
        const paginatedResult = await fetchPaginatedProducts(pageNum, limitNum);

        console.log(
          `📄 Returning paginated results: page ${pageNum}, ${paginatedResult.products.length} products`
        );

        return NextResponse.json({
          success: true,
          products: paginatedResult.products,
          count: paginatedResult.products.length,
          pagination: paginatedResult.pagination,
          filters: generateFilterMetadata(await getAllProducts()),
          meta: {
            fromCache: paginatedResult.fromCache,
            isPaginated: true,
          },
        });
      } else {
        // Return ALL products for Collections page
        const allProducts = await getAllProducts();

        // Apply any filters if provided
        let filteredProducts = allProducts;

        const category = searchParams.get("category");
        const sleeve = searchParams.get("sleeve");
        const minPrice = searchParams.get("minPrice");
        const maxPrice = searchParams.get("maxPrice");
        const sizes = searchParams.get("sizes");
        const statusFilter = searchParams.get("status");

        if (category && category !== "all") {
          filteredProducts = filteredProducts.filter((p) =>
            p.category.toLowerCase().includes(category.toLowerCase())
          );
        }

        if (sleeve && sleeve !== "all") {
          filteredProducts = filteredProducts.filter(
            (p) => p.sleeve === sleeve
          );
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

        // NEW: Filter by status
        if (statusFilter && statusFilter !== "all") {
          filteredProducts = filteredProducts.filter(
            (p) => p.status === statusFilter.toUpperCase()
          );
        }

        console.log(
          `📦 Returning ${filteredProducts.length} products out of ${allProducts.length} total`
        );

        return NextResponse.json({
          success: true,
          products: filteredProducts,
          count: filteredProducts.length,
          filters: generateFilterMetadata(allProducts),
          meta: {
            totalProducts: allProducts.length,
            filteredProducts: filteredProducts.length,
            fromCache: productsCache && Date.now() - cacheTimestamp < CACHE_TTL,
            isPaginated: false,
            cacheAge: Date.now() - cacheTimestamp,
          },
        });
      }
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

const generateFilterMetadata = (products) => {
  const categories = {};
  const sleeves = {};
  const colors = new Set();
  const statuses = {};
  let minPrice = Infinity;
  let maxPrice = 0;

  products.forEach((product) => {
    // Category counts
    categories[product.category] = (categories[product.category] || 0) + 1;

    // Sleeve counts
    if (product.sleeve) {
      sleeves[product.sleeve] = (sleeves[product.sleeve] || 0) + 1;
    }

    // Status counts
    if (product.status) {
      statuses[product.status] = (statuses[product.status] || 0) + 1;
    }

    // Color collection
    product.colors.forEach((color) => colors.add(color));

    // Price range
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
