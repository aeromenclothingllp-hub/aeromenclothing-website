// lib/pdfStorageService.js
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

const supabase = createClient(supabaseUrl, supabaseServiceKey);

/**
 * Upload PDF buffer to Supabase Storage
 * @param {Buffer} pdfBuffer - The PDF buffer
 * @param {string} fileName - The file name
 * @returns {Object} - Success status and URL
 */
export async function uploadPDFToSupabase(pdfBuffer, fileName) {
  try {
    console.log("☁️ Uploading PDF to Supabase Storage...");
    console.log("File name:", fileName);
    console.log("Buffer size:", pdfBuffer.length, "bytes");

    // Create orders bucket if it doesn't exist
    const { data: buckets } = await supabase.storage.listBuckets();
    const ordersBucket = buckets?.find((bucket) => bucket.name === "orders");

    if (!ordersBucket) {
      console.log("🪣 Creating orders bucket...");
      const { error: bucketError } = await supabase.storage.createBucket(
        "orders",
        {
          public: true,
          allowedMimeTypes: ["application/pdf"],
          fileSizeLimit: 10485760, // 10MB
        }
      );

      if (bucketError) {
        console.error("❌ Error creating bucket:", bucketError);
        throw bucketError;
      }
    }

    // Upload file
    const filePath = `pdfs/${fileName}`;

    const { data, error } = await supabase.storage
      .from("orders")
      .upload(filePath, pdfBuffer, {
        contentType: "application/pdf",
        upsert: true,
      });

    if (error) {
      console.error("❌ Upload error:", error);
      throw error;
    }

    console.log("✅ Upload successful:", data);

    // Get public URL
    const { data: publicUrlData } = supabase.storage
      .from("orders")
      .getPublicUrl(filePath);

    const publicUrl = publicUrlData.publicUrl;
    console.log("🔗 Public URL:", publicUrl);

    return {
      success: true,
      url: publicUrl,
      path: filePath,
      data: data,
    };
  } catch (error) {
    console.error("❌ Error uploading PDF:", error);
    return {
      success: false,
      error: error.message,
      details: error,
    };
  }
}