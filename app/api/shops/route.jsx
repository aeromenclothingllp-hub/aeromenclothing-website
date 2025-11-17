// app/api/shops/route.js
import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, ScanCommand } from "@aws-sdk/lib-dynamodb";
import { NextResponse } from "next/server";

const client = new DynamoDBClient({
    region: process.env.AWS_REGION || "ap-south-1",
    credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID,
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
    },
});

const docClient = DynamoDBDocumentClient.from(client);

export async function GET(request) {
    try {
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
            phone2: item.phone_number_2 || "", // Additional phone number
            referenceSource: item.reference || "",
            transport: item.transport || "",
        }));

        return NextResponse.json({
            success: true,
            shops: shops,
            count: shops.length,
        });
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