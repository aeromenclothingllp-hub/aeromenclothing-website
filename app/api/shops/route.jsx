// app/api/shops/route.js
import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, ScanCommand } from "@aws-sdk/lib-dynamodb";
import { NextResponse } from "next/server";
import { Redis } from "@upstash/redis";

const client = new DynamoDBClient({
    region: process.env.AWS_REGION || "ap-south-1",
    credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID,
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
    },
});

const docClient = DynamoDBDocumentClient.from(client);

// Redis client
let redis = null;
try {
    redis = new Redis({
        url: process.env.UPSTASH_REDIS_REST_URL,
        token: process.env.UPSTASH_REDIS_REST_TOKEN,
    });
} catch (error) {
    console.error("Failed to initialize Redis:", error);
}

// Cache config
const CACHE_KEY = "shops:all";
const CACHE_TTL = 3600; // 1 hour (shops don't change often)

// Safe Redis operations
async function safeRedisGet(key) {
    if (!redis) return null;
    try {
        return await Promise.race([
            redis.get(key),
            new Promise((_, reject) => setTimeout(() => reject(new Error("Redis timeout")), 3000))
        ]);
    } catch (error) {
        console.error("Redis GET error:", error.message);
        return null;
    }
}

async function safeRedisSet(key, value, ttl) {
    if (!redis) return;
    try {
        await Promise.race([
            redis.set(key, value, { ex: ttl }),
            new Promise((_, reject) => setTimeout(() => reject(new Error("Redis timeout")), 5000))
        ]);
    } catch (error) {
        console.error("Redis SET error:", error.message);
    }
}

export async function GET(request) {
    try {
        // Try Redis cache first
        const cached = await safeRedisGet(CACHE_KEY);
        if (cached) {
            console.log("✅ Shops cache HIT");
            return NextResponse.json(cached);
        }

        console.log("🔍 Fetching shops from DynamoDB...");

        const command = new ScanCommand({
            TableName: "aeromen-shops",
        });

        const response = await docClient.send(command);

        console.log(`✅ Found ${response.Items?.length || 0} shops`);

        // Transform the data to match your form structure
        const shops = (response.Items || []).map(item => ({
            shopName: item.shop_name,
            ownerName: item.owner_name || "",
            gstNumber: item.gst_number || "",
            address: item.address || "",
            apartment: item.apartment || "",
            city: item.city || "",
            pinCode: item.pin_code || "",
            phone: item.phone_number || "",
            phone2: item.phone_number_2 || "",
            referenceSource: item.reference || "",
            transport: item.transport || "",
        }));

        const result = {
            success: true,
            shops: shops,
            count: shops.length,
        };

        // Cache the result
        await safeRedisSet(CACHE_KEY, result, CACHE_TTL);
        console.log("✅ Shops cached in Redis");

        return NextResponse.json(result);
    } catch (error) {
        console.error("❌ Error fetching shops:", error);
        return NextResponse.json(
            {
                success: false,
                error: error.message,
                shops: [],
            },
            { status: 500 }
        );
    }
}

export async function OPTIONS(request) {
    return new Response(null, {
        status: 200,
        headers: {
            "Access-Control-Allow-Origin": "*",
            "Access-Control-Allow-Methods": "GET, OPTIONS",
            "Access-Control-Allow-Headers": "Content-Type",
        },
    });
}