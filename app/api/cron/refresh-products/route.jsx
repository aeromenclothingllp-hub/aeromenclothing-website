import { NextResponse } from "next/server";
import { Redis } from "@upstash/redis";
import { DynamoDBClient, ScanCommand } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient } from "@aws-sdk/lib-dynamodb";
import { NodeHttpHandler } from "@smithy/node-http-handler";

// Initialize Redis
const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL,
  token: process.env.UPSTASH_REDIS_REST_TOKEN,
});

// Initialize DynamoDB client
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

// Cache namespace for environment
const CACHE_NAMESPACE =
  process.env.NEXT_PUBLIC_BASE_URL ||
  process.env.VERCEL_URL ||
  process.env.NODE_ENV ||
  "local";

const withNs = (key) => `${CACHE_NAMESPACE}:${key}`;

// Cache keys
const CACHE_KEYS = {
  ALL_PRODUCTS: withNs("products:all"),
};

export async function GET(request) {
  const startTime = Date.now();

  try {
    // Verify cron secret
    const { searchParams } = new URL(request.url);
    const secret = searchParams.get("secret");
    const cronSecret = process.env.CRON_SECRET;

    if (!cronSecret || secret !== cronSecret) {
      console.log("❌ Unauthorized cron refresh attempt");
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    console.log("🔄 Starting automated product cache refresh...");

    // Step 1: Delete old cache FIRST
    console.log("🗑️  Clearing Redis cache...");
    try {
      await redis.del(CACHE_KEYS.ALL_PRODUCTS);
      console.log("✅ Redis cache cleared");
    } catch (e) {
      console.error("⚠️ Error clearing cache:", e.message);
    }

    // Step 2: Fetch fresh data from DynamoDB
    console.log("📦 Scanning DynamoDB for all products...");
    const client = initializeClient();
    
    const firstBatch = await client.send(
      new ScanCommand({
        TableName: process.env.AWS_DYNAMODB_PRODUCTS_TABLE,
        Limit: 1000,
      })
    );

    let allItems = firstBatch.Items || [];
    let lastEvaluatedKey = firstBatch.LastEvaluatedKey;
    let batchCount = 1;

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
        batchCount++;
      }

      lastEvaluatedKey = result.LastEvaluatedKey;
    }

    console.log(`✅ Fetched ${allItems.length} items from DynamoDB in ${batchCount} batches`);

    // Step 3: Call the API with force-refresh parameter
    console.log("🔥 Warming products cache via API...");
    const baseUrl =
      process.env.NEXT_PUBLIC_BASE_URL ||
      (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");

    // ADD cache-bust parameter to force fresh processing
    const refreshResponse = await fetch(`${baseUrl}/api/products?force_refresh=true&_t=${Date.now()}`, {
      cache: "no-store",
      headers: {
        'Cache-Control': 'no-cache, no-store, must-revalidate'
      }
    });

    if (!refreshResponse.ok) {
      throw new Error(`Failed to refresh cache: ${refreshResponse.status}`);
    }

    const refreshData = await refreshResponse.json();
    const productCount = refreshData.meta?.totalProducts || 0;

    const duration = Date.now() - startTime;

    console.log(
      `✅ Product cache refresh completed in ${duration}ms. Total products: ${productCount}`
    );

    return NextResponse.json(
      {
        success: true,
        message: "Product cache refreshed successfully",
        productCount,
        dynamodbItems: allItems.length,
        missingProducts: allItems.length - productCount,
        duration: `${duration}ms`,
        timestamp: new Date().toISOString(),
        namespace: CACHE_NAMESPACE,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("❌ Cron refresh error:", error);
    const duration = Date.now() - startTime;

    return NextResponse.json(
      {
        success: false,
        error: "Failed to refresh product cache",
        details: error.message,
        duration: `${duration}ms`,
        timestamp: new Date().toISOString(),
      },
      { status: 500 }
    );
  }
}
