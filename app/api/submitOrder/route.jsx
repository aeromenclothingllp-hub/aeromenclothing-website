// app/api/submitOrder/route.js
import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";
import {
  sendWhatsAppMessage,
  sendWhatsAppWithPDF,
  generateOrderMessage,
  ADMIN_PHONE_NUMBER,
} from "@/lib/aisensyService";
import { generateOrderPDFBuffer } from "@/lib/alternativePDFGenerator";
import { uploadPDFToSupabase } from "@/lib/pdfStorageService";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey =
  process.env.SUPABASE_SERVICE_ROLE_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error("Missing Supabase environment variables");
}

const supabase = createClient(supabaseUrl, supabaseKey);

export async function POST(request) {
  try {
    console.log("🚀 API called - parsing request body...");

    const body = await request.json();
    console.log(
      "📥 Full request body received:",
      JSON.stringify(body, null, 2)
    );

    const {
      cart,
      form,
      subtotal,
      retailersDiscount = 0,
      total,
      unavailableItems = [],
    } = body;

    console.log("🔍 Extracted unavailable items from request:");
    console.log("Type:", typeof unavailableItems);
    console.log("Array?", Array.isArray(unavailableItems));
    console.log("Length:", unavailableItems.length);
    console.log("Content:", JSON.stringify(unavailableItems, null, 2));

    // Validate required fields
    if (!form) {
      console.error("❌ Form data is missing");
      return NextResponse.json(
        { message: "Form data is required" },
        { status: 400 }
      );
    }

    if (!form.shop || !form.city || !form.phone) {
      console.error("❌ Missing required fields:", {
        shop: form.shop,
        city: form.city,
        phone: form.phone,
      });
      return NextResponse.json(
        {
          message:
            "Missing required fields: shop name, city, and phone are required",
        },
        { status: 400 }
      );
    }

    if (!cart || !Array.isArray(cart) || cart.length === 0) {
      console.error("❌ Cart is empty or invalid:", cart);
      return NextResponse.json(
        { message: "Cart is empty or invalid" },
        { status: 400 }
      );
    }

    // Prepare order data
    console.log("📝 Preparing order data with unavailable items...");

    // Get current IST time
    // Calculate IST time by adding 5 hours 30 minutes to UTC
    const now = new Date();
    const istOffset = 5.5 * 60 * 60 * 1000; // 5.5 hours in milliseconds
    const istTime = new Date(now.getTime() + istOffset);

    const orderData = {
      form_type: "Order Form",
      business_name: form.shop,
      name: form.owner || null,
      email: form.email || "",
      message: form.requirements || null,
      status: "New",
      created_at: istTime.toISOString(),
      additional_requirements: form.requirements,

      cart_items: cart.map((item) => ({
        ...item,
        item_name:
          item.item_name ||
          item.inventory_name ||
          item.itemName ||
          item.name ||
          item.title ||
          item.website ||
          item.itemCode ||
          item.id,
        itemCode: item.itemCode || item.id,
        title: item.title || item.website,
        website: item.website || item.title,
        status: item.status || "Unknown",
      })),
      subtotal: parseFloat(subtotal) || 0,
      retailers_discount: parseFloat(retailersDiscount) || 0,
      total_amount: parseFloat(total) || 0,
      shop_name: form.shop,
      owner_name: form.owner || null,
      gst_number: form.gst || null,
      address: form.address || null,
      apartment: form.apartment || null,
      city: form.city,
      pin_code: form.pin || null,
      phone: form.phone,
      phone_2: form.phone2 || null, // Store second phone number
      reference_source: form.reference || null,
      transport: form.transport || null,
      unavailable_items: unavailableItems,
    };

    console.log("📊 Prepared order data:");
    console.log("Cart items count:", orderData.cart_items.length);
    console.log("Phone 1:", orderData.phone);
    console.log("Phone 2:", orderData.phone_2);
    console.log(
      "Unavailable items field:",
      JSON.stringify(orderData.unavailable_items, null, 2)
    );

    // Insert into Supabase
    console.log("💾 Inserting into Supabase...");
    const { data, error } = await supabase
      .from("form_responses")
      .insert([orderData])
      .select();

    if (error) {
      console.error("❌ Supabase error:", error);
      return NextResponse.json(
        {
          message: "Failed to submit order",
          error: error.message,
        },
        { status: 500 }
      );
    }

    console.log("✅ Order inserted successfully!");
    console.log("📋 Inserted data ID:", data[0]?.id);

    const bookingId = `BK${String(data[0]?.id).padStart(6, "0")}`;
    const orderDate = new Date(data[0].created_at).toLocaleDateString("en-IN");

    // Prepare complete order data for PDF and WhatsApp
    const completeOrderData = {
      ...data[0],
      bookingId: bookingId,
    };

    // Fixed phone number that should always receive PDF
    // Track WhatsApp sending status for all numbers
    let whatsappResults = {
      phone1: { sent: false, messageId: null },
      phone2: { sent: false, messageId: null },
      fixedPhone: { sent: false, messageId: null },
    };

    try {
      // 1. Generate professional PDF
      console.log("📄 Generating PDF...");
      const pdfBuffer = await generateOrderPDFBuffer(completeOrderData);
      const fileName = `order-${bookingId}-${Date.now()}.pdf`;

      // 2. Upload PDF to storage
      console.log("☁️ Uploading PDF to storage...");
      const uploadResult = await uploadPDFToSupabase(pdfBuffer, fileName);

      if (uploadResult.success) {
        console.log("✅ PDF uploaded successfully:", uploadResult.url);

        // 3. Send WhatsApp message with PDF to PRIMARY phone number
        console.log("📱 Sending WhatsApp to PRIMARY phone:", form.phone);
        const whatsappResult1 = await sendWhatsAppWithPDF(
          form.phone,
          form.shop,
          bookingId,
          orderDate,
          uploadResult.url,
          `AEROMEN-Order-${bookingId}.pdf`
        );

        whatsappResults.phone1 = {
          sent: whatsappResult1.success,
          messageId: whatsappResult1.messageId,
        };

        if (whatsappResult1.success) {
          console.log("✅ WhatsApp sent to PRIMARY phone successfully");
        } else {
          console.error(
            "❌ Failed to send WhatsApp to PRIMARY phone:",
            whatsappResult1.error
          );
        }

        // ADD DELAY HERE (1-1.5 seconds)
        await new Promise(resolve => setTimeout(resolve, 1500));

        // 4. Send WhatsApp message with PDF to SECONDARY phone number (if provided)
        if (form.phone2 && form.phone2.trim()) {
          console.log("📱 Sending WhatsApp to SECONDARY phone:", form.phone2);
          const whatsappResult2 = await sendWhatsAppWithPDF(
            form.phone2,
            form.shop,
            bookingId,
            orderDate,
            uploadResult.url,
            `AEROMEN-Order-${bookingId}.pdf`
          );

          whatsappResults.phone2 = {
            sent: whatsappResult2.success,
            messageId: whatsappResult2.messageId,
          };

          if (whatsappResult2.success) {
            console.log("✅ WhatsApp sent to SECONDARY phone successfully");
          } else {
            console.error(
              "❌ Failed to send WhatsApp to SECONDARY phone:",
              whatsappResult2.error
            );
          }
        }

        // ADD ANOTHER DELAY HERE
        await new Promise(resolve => setTimeout(resolve, 1500));

        // 5. Always send WhatsApp message with PDF to FIXED phone number
        console.log("📱 Sending WhatsApp to FIXED phone:", ADMIN_PHONE_NUMBER);
        const whatsappResultFixed = await sendWhatsAppWithPDF(
          ADMIN_PHONE_NUMBER,
          form.shop,
          bookingId,
          orderDate,
          uploadResult.url,
          `AEROMEN-Order-${bookingId}.pdf`
        );

        whatsappResults.fixedPhone = {
          sent: whatsappResultFixed.success,
          messageId: whatsappResultFixed.messageId,
        };

        if (whatsappResultFixed.success) {
          console.log("✅ WhatsApp sent to FIXED phone successfully");
        } else {
          console.error(
            "❌ Failed to send WhatsApp to FIXED phone:",
            whatsappResultFixed.error
          );
        }

        // Update database with PDF URL and WhatsApp status
        await supabase
          .from("form_responses")
          .update({
            pdf_url: uploadResult.url,
            whatsapp_sent:
              whatsappResults.phone1.sent || whatsappResults.phone2.sent,
            whatsapp_message_id: whatsappResults.phone1.messageId,
            whatsapp_message_id_2: whatsappResults.phone2.messageId,
            pdf_file_name: fileName,
          })
          .eq("id", data[0].id);
      } else {
        console.error("❌ Failed to upload PDF:", uploadResult.error);

        // Still try to send WhatsApp message without PDF (fallback)
        console.log("📱 Sending WhatsApp messages without PDF...");

        // Send to primary phone
        const whatsappResult1 = await sendWhatsAppMessage(
          form.phone,
          form.shop,
          bookingId,
          orderDate
        );
        whatsappResults.phone1 = {
          sent: whatsappResult1.success,
          messageId: whatsappResult1.messageId,
        };

        // Send to secondary phone if provided
        if (form.phone2 && form.phone2.trim()) {
          const whatsappResult2 = await sendWhatsAppMessage(
            form.phone2,
            form.shop,
            bookingId,
            orderDate
          );
          whatsappResults.phone2 = {
            sent: whatsappResult2.success,
            messageId: whatsappResult2.messageId,
          };
        }

        // Always send to fixed phone number (even without PDF)
        const whatsappResultFixed = await sendWhatsAppMessage(
          ADMIN_PHONE_NUMBER,
          form.shop,
          bookingId,
          orderDate
        );
        whatsappResults.fixedPhone = {
          sent: whatsappResultFixed.success,
          messageId: whatsappResultFixed.messageId,
        };

        if (
          whatsappResults.phone1.sent ||
          whatsappResults.phone2.sent ||
          whatsappResults.fixedPhone.sent
        ) {
          console.log("✅ WhatsApp message(s) sent (without PDF)");
          await supabase
            .from("form_responses")
            .update({
              whatsapp_sent: true,
              whatsapp_message_id: whatsappResults.phone1.messageId,
              whatsapp_message_id_2: whatsappResults.phone2.messageId,
              pdf_error: uploadResult.error,
            })
            .eq("id", data[0].id);
        } else {
          console.error("❌ Failed to send WhatsApp messages");
          await supabase
            .from("form_responses")
            .update({
              whatsapp_sent: false,
              pdf_error: uploadResult.error,
            })
            .eq("id", data[0].id);
        }
      }
    } catch (whatsappError) {
      console.error("❌ WhatsApp/PDF service error:", whatsappError);

      // Update database to record the error
      await supabase
        .from("form_responses")
        .update({
          whatsapp_sent: false,
          whatsapp_error: whatsappError.message,
        })
        .eq("id", data[0].id);

      // Don't fail the order if WhatsApp/PDF fails
    }

    // Return response with unavailable items count
    const response = {
      message: "Order submitted successfully",
      orderId: data[0]?.id,
      bookingId: bookingId,
      created_at: data[0]?.created_at,
      unavailableItemsCount: unavailableItems.length,
      success: true,
      whatsappSent:
        whatsappResults.phone1.sent ||
        whatsappResults.phone2.sent ||
        whatsappResults.fixedPhone.sent,
      whatsappSentToPrimary: whatsappResults.phone1.sent,
      whatsappSentToSecondary: whatsappResults.phone2.sent,
      whatsappSentToFixed: whatsappResults.fixedPhone.sent,
    };

    console.log("🎉 Final API response:", response);
    console.log(
      "📊 Unavailable items that should be in admin:",
      JSON.stringify(unavailableItems, null, 2)
    );

    return NextResponse.json(response);
  } catch (error) {
    console.error("❌ API error:", error);
    return NextResponse.json(
      {
        message: "Internal server error",
        error: error.message,
        success: false,
      },
      { status: 500 }
    );
  }
}

// Handle OPTIONS request for CORS
export async function OPTIONS(request) {
  return new Response(null, {
    status: 200,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    },
  });
}
