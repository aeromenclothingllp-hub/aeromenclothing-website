import { NextRequest, NextResponse } from "next/server";
import { DynamoDBClient, ScanCommand } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient } from "@aws-sdk/lib-dynamodb";
import { NodeHttpHandler } from "@smithy/node-http-handler";

const dynamoClient = new DynamoDBClient({
  region: process.env.NEXT_PUBLIC_AWS_REGION,
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  },
  maxAttempts: 3,
  requestHandler: new NodeHttpHandler({
    connectionTimeout: 5000,
    socketTimeout: 10000,
    // keepAlive is enabled by default for connection pooling
  }),
});

const docClient = DynamoDBDocumentClient.from(dynamoClient);

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category");
    const sleeve = searchParams.get("sleeve");
    const minPrice = searchParams.get("minPrice");
    const maxPrice = searchParams.get("maxPrice");
    const sizes = searchParams.get("sizes");

    // Remove any limits - fetch ALL products from AWS

    // For scanning all items, we need to handle pagination
    let allItems = [];
    let lastEvaluatedKey = null;
    let scanCount = 0;

    do {
      const params = {
        TableName: process.env.AWS_DYNAMODB_PRODUCTS_TABLE,
        // No Limit parameter - let DynamoDB return as many as it can per scan
      };

      // Add pagination key if we have one
      if (lastEvaluatedKey) {
        params.ExclusiveStartKey = lastEvaluatedKey;
      }

      const command = new ScanCommand(params);
      const result = await docClient.send(command);

     

      if (result.Items && result.Items.length > 0) {
        allItems = allItems.concat(result.Items);
      }

      lastEvaluatedKey = result.LastEvaluatedKey;
      scanCount++;

    } while (lastEvaluatedKey); // Continue until we've scanned all items


    if (!allItems || allItems.length === 0) {
      return NextResponse.json({
        success: true,
        products: [],
        count: 0,
        total: 0,
        message: "No products found in database",
      });
    }

    // Transform and enhance the data
    const products = allItems
      .map((item) => {
        const product = enhanceProductData(item);
        return product;
      })
      .filter((product) => {
        // Apply server-side filters if needed
        let matches = true;

        if (category && category !== "all") {
          matches =
            matches &&
            product.category.toLowerCase().includes(category.toLowerCase());
        }

        if (sleeve && sleeve !== "all") {
          matches = matches && product.sleeve === sleeve;
        }

        if (minPrice) {
          matches = matches && product.price >= parseFloat(minPrice);
        }

        if (maxPrice) {
          matches = matches && product.price <= parseFloat(maxPrice);
        }

        if (sizes) {
          const requestedSizes = Array.isArray(sizes) ? sizes : [sizes];
          matches =
            matches &&
            requestedSizes.some((size) => product.sizes.includes(size));
        }

        return matches;
      });

    // Generate filter metadata
    const filterData = generateFilterMetadata(allItems);


    return NextResponse.json({
      success: true,
      products,
      count: products.length,
      total: allItems.length,
      filters: filterData,
      scansPerformed: scanCount,
    });
  } catch (error) {
    return NextResponse.json(
      {
        error: "Failed to fetch products",
        details: error.message,
        stack: error.stack,
      },
      { status: 500 }
    );
  }
}

// Helper to extract DynamoDB AttributeValue
function getDynamoValue(val) {
  if (val && typeof val === "object") {
    if ("S" in val) return val.S;
    if ("N" in val) return Number(val.N);
    if ("BOOL" in val) return val.BOOL;
    if ("L" in val) return val.L.map(getDynamoValue);
    if ("M" in val) {
      const obj = {};
      for (const k in val.M) obj[k] = getDynamoValue(val.M[k]);
      return obj;
    }
  }
  return val;
}

// In your enhanceProductData function, add the inventory name:
function enhanceProductData(item) {
  const itemName = getDynamoValue(item.item_name);
  const itemCode = getDynamoValue(item.item_code);
  const basicRate = getDynamoValue(item.basic_rate);
  const mrp = getDynamoValue(item.mrp);
  const company = getDynamoValue(item.company);
  const fabric = getDynamoValue(item.fabric);
  const website = getDynamoValue(item.website);
  const imageUrl = getDynamoValue(item.image_url);
  const createdAt = getDynamoValue(item.created_at);

  const category = determineCategoryFromName(itemName);
  const sleeve = detectSleeveType(itemName);
  const sizes = extractSizesFromProduct(item);
  const colors = detectColorsFromName(itemName);

  const mrpValue = parseFloat(mrp) || 0;
  const preDiscountedPrice = mrpValue > 0 ? Math.round(mrpValue / 0.63) : 0;

  return {
    id: itemCode,
    itemCode: itemCode,

    // IMPORTANT: Add inventory name for admin
    item_name: itemName, // This is what admin should see (e.g., "AEROMEN 2024 A F/S WHITE")
    itemName: itemName, // Backup field
    name: itemName, // Another backup

    // Customer-facing names
    title: website, // Customer sees this (e.g., "Urban Slate Broadstripe Shirt")
    website: website || "", // Keep original website name

    price: mrpValue,
    originalPrice: preDiscountedPrice,
    discount: calculateDiscount(preDiscountedPrice, mrpValue),
    category,
    sleeve,
    sizes,
    colors,
    company: company || "AEROMEN",
    fabric: fabric || "",
    image: `/api/images/${itemCode}`,
    isNew: isNewProduct(createdAt),
    totalStock: calculateTotalStock(item),
    available: calculateTotalStock(item) > 0,
    searchKeywords: generateSearchKeywords(website, category, sleeve, colors),
    mrp: mrpValue,
  };
}

// Category detection from item name
function determineCategoryFromName(itemName) {
  // Ensure itemName is a string, otherwise default to "Casual Shirts"
  if (!itemName || typeof itemName !== "string") return "Casual Shirts";
  const name = itemName.toLowerCase();
  const upperName = itemName.toUpperCase();

  // Check for luxury items first (item codes starting with L followed by numbers)
  // This matches patterns like L101, L102, etc.
  if (/\bL\d+/.test(upperName)) {
    return "Luxury Shirts";
  }

  // Check for casual shirts (item codes starting with S followed by numbers)
  // This matches patterns like S101, S102, etc.
  if (/\bS\d+/.test(upperName)) {
    return "Casual Shirts";
  }

  // Check for other specific patterns in your data
  if (name.includes("check") || name.includes("c/c")) return "Checked Shirts";
  if (
    name.includes("print") ||
    name.includes("p/s") ||
    name.includes("printed")
  )
    return "Printed Shirts";
  if (name.includes("solid") || name.includes("plain")) return "Plain Shirts";
  if (
    name.includes("stripe") ||
    name.includes("striped") ||
    name.includes("lining")
  )
    return "Striped Shirts";

  return "Plain Shirts";
}

// Sleeve type detection
function detectSleeveType(itemName) {
  // Ensure itemName is a string, otherwise default to "Full Sleeves"
  if (!itemName || typeof itemName !== "string") return "Full Sleeves";
  const name = itemName.toUpperCase();

  if (name.includes("F/S") || name.includes("FULL SLEEVE"))
    return "Full Sleeves";
  if (name.includes("H/S") || name.includes("HALF SLEEVE"))
    return "Half Sleeves";
  if (name.includes("C/C") || name.includes("CHINESE COLLAR"))
    return "Chinese Collar";
  if (name.includes("B/D") || name.includes("BUTTON DOWN"))
    return "Button Down";
  if (name.includes("D/C") || name.includes("CUFF"))
    return "Double Cuff";

  return "Full Sleeves";
}

// Size extraction from stock columns
function extractSizesFromProduct(item) {
  // Map of size keys to display labels (lowercase keys to match Excel/DB)
  const sizeMap = [
    { key: "s", label: "S" },
    { key: "m", label: "M" },
    { key: "l", label: "L" },
    { key: "xl", label: "XL" },
    { key: "2xl", label: "2XL" },
    { key: "3xl", label: "3XL" },
    { key: "4xl", label: "4XL" },
    { key: "5xl", label: "5XL" },
  ];
  const mrp = parseFloat(getDynamoValue(item.mrp)) || 0;
  return sizeMap.map(({ key, label }) => {
    const stock = parseInt(item[key]?.N) || 0;
    let price = mrp;
    if (label === "3XL") price = Math.round(mrp * 1.1);
    if (label === "4XL") price = Math.round(mrp * 1.15);
    if (label === "5XL") price = Math.round(mrp * 1.2);
    return {
      label,
      desc: `Size ${label} - ${stock}`,
      price,
      stock,
    };
  });
}

// Color detection from item name
function detectColorsFromName(itemName) {
  // Ensure itemName is a string, otherwise return empty array
  if (!itemName || typeof itemName !== "string") return [];
  const name = itemName.toLowerCase();
  const colors = [];

  // Color mapping
  const colorMap = {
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

  Object.keys(colorMap).forEach((color) => {
    if (name.includes(color)) {
      colors.push(colorMap[color]);
    }
  });

  return colors;
}

// Calculate discount percentage
function calculateDiscount(mrp, salePrice) {
  const originalPrice = parseFloat(mrp);
  const currentPrice = parseFloat(salePrice);

  if (!originalPrice || !currentPrice || originalPrice <= currentPrice) {
    return null;
  }

  const discountPercent = Math.round(
    ((originalPrice - currentPrice) / originalPrice) * 100
  );
  return `${discountPercent}%off`;
}

// Check if product is new (within last 30 days)
function isNewProduct(createdAt) {
  if (!createdAt) return false;

  const created = new Date(createdAt);
  const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);

  return created > thirtyDaysAgo;
}

// Calculate total stock across all sizes
function calculateTotalStock(item) {
  const sizeColumns = ["s", "m", "l", "xl", "2xl", "3xl", "4xl", "5xl"];

  return sizeColumns.reduce((total, size) => {
    return total + (parseInt(item[size]) || 0);
  }, 0);
}

// Generate search keywords
function generateSearchKeywords(itemName, category, sleeve, colors) {
  const keywords = [];

  if (itemName && typeof itemName === "string")
    keywords.push(itemName.toLowerCase());
  if (category && typeof category === "string")
    keywords.push(category.toLowerCase());
  if (sleeve && typeof sleeve === "string") keywords.push(sleeve.toLowerCase());
  if (Array.isArray(colors)) {
    colors.forEach((color) => {
      if (color && typeof color === "string")
        keywords.push(color.toLowerCase());
    });
  }

  return keywords;
}

// Generate filter metadata for frontend
function generateFilterMetadata(allItems) {
  const categories = {};
  const sleeves = {};
  const colors = new Set();
  const priceRanges = { min: Infinity, max: 0 };

  allItems.forEach((item) => {
    // Category counts
    const category = determineCategoryFromName(item.item_name);
    categories[category] = (categories[category] || 0) + 1;

    // Sleeve counts
    const sleeve = detectSleeveType(item.item_name);
    if (sleeve) {
      sleeves[sleeve] = (sleeves[sleeve] || 0) + 1;
    }

    // Color collection
    const itemColors = detectColorsFromName(item.item_name);
    itemColors.forEach((color) => colors.add(color));

    // Price range
    const price = parseFloat(item.basic_rate) || 0;
    if (price > 0) {
      priceRanges.min = Math.min(priceRanges.min, price);
      priceRanges.max = Math.max(priceRanges.max, price);
    }
  });

  return {
    categories,
    sleeves,
    colors: Array.from(colors),
    priceRange:
      priceRanges.min !== Infinity ? priceRanges : { min: 0, max: 2000 },
    totalProducts: allItems.length,
  };
}
