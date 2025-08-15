// Temporary debug version of app/api/products/[itemCode]/route.js
// Replace your current file with this to debug the issue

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
  }),
});

const docClient = DynamoDBDocumentClient.from(dynamoClient);

export async function GET(request, { params }) {
  try {
    const { itemCode } = await params; // <-- Await params here

    if (!itemCode) {
      return NextResponse.json(
        { 
          found: false,
          product: null,
          error: "Item code is required" 
        },
        { status: 400 }
      );
    }

    console.log(`🔍 Searching for product with item code: ${itemCode}`);

    // Scan ALL products (same as your ProductPage does)
    let allItems = [];
    let lastEvaluatedKey = null;

    do {
      const scanParams = {
        TableName: process.env.AWS_DYNAMODB_PRODUCTS_TABLE,
      };

      if (lastEvaluatedKey) {
        scanParams.ExclusiveStartKey = lastEvaluatedKey;
      }

      const scanCommand = new ScanCommand(scanParams);
      const result = await docClient.send(scanCommand);

      if (result.Items && result.Items.length > 0) {
        allItems = allItems.concat(result.Items);
      }

      lastEvaluatedKey = result.LastEvaluatedKey;
    } while (lastEvaluatedKey);

    console.log(`📊 Total items scanned: ${allItems.length}`);

    if (!allItems || allItems.length === 0) {
      return NextResponse.json({
        found: false,
        product: null,
        message: "No products found in database"
      });
    }

    // Transform all products first (same as your ProductPage)
    const products = allItems.map((item) => {
      const product = enhanceProductData(item);
      return product;
    });

    // Find product using the SAME LOGIC as your ProductPage
    const found = products.find(
      (p) => (p.itemCode || p.id) === itemCode
    );

    if (!found) {
      // Debug: Show what item codes we actually have
      const availableCodes = products.slice(0, 10).map(p => ({
        itemCode: p.itemCode,
        id: p.id,
        item_name: p.item_name
      }));

      return NextResponse.json({
        found: false,
        product: null,
        message: `Product with code ${itemCode} not found`,
        debug: {
          searchedCode: itemCode,
          totalProductsInDB: products.length,
          sampleCodes: availableCodes
        }
      });
    }

    console.log(`✅ Product found: ${found.item_name}`);

    return NextResponse.json({
      found: true,
      product: found,
      success: true
    });

  } catch (error) {
    console.error("❌ Error fetching product:", error);
    return NextResponse.json(
      {
        found: false,
        product: null,
        error: "Failed to fetch product",
        details: error.message,
        stack: error.stack
      },
      { status: 500 }
    );
  }
}

// Helper function to extract DynamoDB AttributeValue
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

// Copy the enhanceProductData and other helper functions from your existing products API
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
    item_name: itemName,
    itemName: itemName,
    name: itemName,
    title: website,
    website: website || "",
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

// Add all other helper functions here (copy from your existing products API)
function determineCategoryFromName(itemName) {
  if (!itemName || typeof itemName !== "string") return "Casual Shirts";
  const name = itemName.toLowerCase();
  const upperName = itemName.toUpperCase();
  if (/\bL\d+/.test(upperName)) return "Luxury Shirts";
  if (/\bS\d+/.test(upperName)) return "Casual Shirts";
  if (name.includes("check") || name.includes("c/c")) return "Checked Shirts";
  if (name.includes("print") || name.includes("p/s") || name.includes("printed")) return "Printed Shirts";
  if (name.includes("solid") || name.includes("plain")) return "Plain Shirts";
  if (name.includes("stripe") || name.includes("striped") || name.includes("lining")) return "Striped Shirts";
  return "Plain Shirts";
}

function detectSleeveType(itemName) {
  if (!itemName || typeof itemName !== "string") return "Full Sleeves";
  const name = itemName.toUpperCase();
  if (name.includes("F/S") || name.includes("FULL SLEEVE")) return "Full Sleeves";
  if (name.includes("H/S") || name.includes("HALF SLEEVE")) return "Half Sleeves";
  if (name.includes("C/C") || name.includes("CHINESE COLLAR")) return "Chinese Collar";
  if (name.includes("B/D") || name.includes("BUTTON DOWN")) return "Button Down";
  if (name.includes("D/C") || name.includes("CUFF")) return "Double Cuff";
  return "Full Sleeves";
}

function extractSizesFromProduct(item) {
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
    const stock = parseInt(getDynamoValue(item[key])) || 0;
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

function detectColorsFromName(itemName) {
  if (!itemName || typeof itemName !== "string") return [];
  const name = itemName.toLowerCase();
  const colors = [];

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

function isNewProduct(createdAt) {
  if (!createdAt) return false;

  const created = new Date(createdAt);
  const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);

  return created > thirtyDaysAgo;
}

function calculateTotalStock(item) {
  const sizeColumns = ["s", "m", "l", "xl", "2xl", "3xl", "4xl", "5xl"];

  return sizeColumns.reduce((total, size) => {
    return total + (parseInt(getDynamoValue(item[size])) || 0);
  }, 0);
}

function generateSearchKeywords(itemName, category, sleeve, colors) {
  const keywords = [];

  if (itemName && typeof itemName === "string") keywords.push(itemName.toLowerCase());
  if (category && typeof category === "string") keywords.push(category.toLowerCase());
  if (sleeve && typeof sleeve === "string") keywords.push(sleeve.toLowerCase());
  if (Array.isArray(colors)) {
    colors.forEach((color) => {
      if (color && typeof color === "string") keywords.push(color.toLowerCase());
    });
  }

  return keywords
}