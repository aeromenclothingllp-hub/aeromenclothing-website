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

// Environment-conditional logger to reduce stdout I/O overhead in production
const devLog = (...args) => {
  if (process.env.NODE_ENV !== "production") {
    console.log(...args);
  }
};

// Validate phone number format safely
const isValidPhoneNumber = (phone) => {
  if (!phone || typeof phone !== "string") return false;
  const clean = phone.replace(/\D/g, "");
  // Must be 10 digits, or 12 digits starting with 91, or 11 digits starting with 0
  return clean.length === 10 || (clean.length === 12 && clean.startsWith("91")) || (clean.length === 11 && clean.startsWith("0"));
};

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
    devLog("🚀 API called - parsing request body...");

    const body = await request.json();
    devLog(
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

    devLog("🔍 Extracted unavailable items from request:");
    devLog("Type:", typeof unavailableItems);
    devLog("Array?", Array.isArray(unavailableItems));
    devLog("Length:", unavailableItems.length);
    devLog("Content:", JSON.stringify(unavailableItems, null, 2));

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
    devLog("📝 Preparing order data with unavailable items...");

    // Get current IST time safely using Intl.DateTimeFormat (avoiding manual offsets)
    const now = new Date();
    const formatter = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Kolkata",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false
    });
    const parts = formatter.formatToParts(now);
    const partMap = {};
    parts.forEach(p => {
      partMap[p.type] = p.value;
    });
    const istTimeStr = `${partMap.year}-${partMap.month}-${partMap.day}T${partMap.hour}:${partMap.minute}:${partMap.second}+05:30`;

    const orderData = {
      form_type: "Order Form",
      business_name: form.shop,
      name: form.owner || null,
      email: form.email || "",
      message: form.requirements || null,
      status: "New",
      created_at: istTimeStr,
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

    devLog("📊 Prepared order data:");
    devLog("Cart items count:", orderData.cart_items.length);
    devLog("Phone 1:", orderData.phone);
    devLog("Phone 2:", orderData.phone_2);
    devLog(
      "Unavailable items field:",
      JSON.stringify(orderData.unavailable_items, null, 2)
    );

    // Insert into Supabase
    devLog("💾 Inserting into Supabase...");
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

    devLog("✅ Order inserted successfully!");
    devLog("📋 Inserted data ID:", data[0]?.id);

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
      devLog("📄 Generating PDF...");
      const pdfBuffer = await generateOrderPDFBuffer(completeOrderData);
      const fileName = `order-${bookingId}-${Date.now()}.pdf`;

      // 2. Upload PDF to storage
      devLog("☁️ Uploading PDF to storage...");
      const uploadResult = await uploadPDFToSupabase(pdfBuffer, fileName);

      if (uploadResult.success) {
        devLog("✅ PDF uploaded successfully:", uploadResult.url);

        const sendPromises = [];

        // 3. Send WhatsApp message with PDF to PRIMARY phone number
        if (form.phone && isValidPhoneNumber(form.phone)) {
          const sendToPrimary = async () => {
            devLog("📱 Sending WhatsApp to PRIMARY phone:", form.phone);
            const res = await sendWhatsAppWithPDF(
              form.phone,
              form.shop,
              bookingId,
              orderDate,
              uploadResult.url,
              `AEROMEN-Order-${bookingId}.pdf`
            );
            whatsappResults.phone1 = {
              sent: res.success,
              messageId: res.messageId,
            };
            if (res.success) {
              devLog("✅ WhatsApp sent to PRIMARY phone successfully");
            } else {
              console.error("❌ Failed to send WhatsApp to PRIMARY phone:", res.error);
            }
          };
          sendPromises.push(sendToPrimary());
        } else {
          console.error("❌ Invalid primary phone number:", form.phone);
          whatsappResults.phone1 = { sent: false, messageId: null };
        }

        // 4. Send WhatsApp message with PDF to SECONDARY phone number (if provided)
        if (form.phone2 && form.phone2.trim()) {
          if (isValidPhoneNumber(form.phone2)) {
            const sendToSecondary = async () => {
              devLog("📱 Sending WhatsApp to SECONDARY phone:", form.phone2);
              const res = await sendWhatsAppWithPDF(
                form.phone2,
                form.shop,
                bookingId,
                orderDate,
                uploadResult.url,
                `AEROMEN-Order-${bookingId}.pdf`
              );
              whatsappResults.phone2 = {
                sent: res.success,
                messageId: res.messageId,
              };
              if (res.success) {
                devLog("✅ WhatsApp sent to SECONDARY phone successfully");
              } else {
                console.error("❌ Failed to send WhatsApp to SECONDARY phone:", res.error);
              }
            };
            sendPromises.push(sendToSecondary());
          } else {
            console.error("❌ Invalid secondary phone number:", form.phone2);
            whatsappResults.phone2 = { sent: false, messageId: null };
          }
        }

        // 5. Always send WhatsApp message with PDF to FIXED phone number
        if (ADMIN_PHONE_NUMBER && isValidPhoneNumber(ADMIN_PHONE_NUMBER)) {
          const sendToFixed = async () => {
            devLog("📱 Sending WhatsApp to FIXED phone:", ADMIN_PHONE_NUMBER);
            const res = await sendWhatsAppWithPDF(
              ADMIN_PHONE_NUMBER,
              form.shop,
              bookingId,
              orderDate,
              uploadResult.url,
              `AEROMEN-Order-${bookingId}.pdf`
            );
            whatsappResults.fixedPhone = {
              sent: res.success,
              messageId: res.messageId,
            };
            if (res.success) {
              devLog("✅ WhatsApp sent to FIXED phone successfully");
            } else {
              console.error("❌ Failed to send WhatsApp to FIXED phone:", res.error);
            }
          };
          sendPromises.push(sendToFixed());
        } else {
          console.error("❌ Invalid fixed admin phone number:", ADMIN_PHONE_NUMBER);
          whatsappResults.fixedPhone = { sent: false, messageId: null };
        }

        // Await all sends in parallel (no blocking sequential delays)
        await Promise.all(sendPromises);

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
        devLog("📱 Sending WhatsApp messages without PDF...");
        const fallbackPromises = [];

        // Primary phone
        if (form.phone && isValidPhoneNumber(form.phone)) {
          const fallbackToPrimary = async () => {
            const res = await sendWhatsAppMessage(
              form.phone,
              form.shop,
              bookingId,
              orderDate
            );
            whatsappResults.phone1 = {
              sent: res.success,
              messageId: res.messageId,
            };
          };
          fallbackPromises.push(fallbackToPrimary());
        }

        // Secondary phone if provided
        if (form.phone2 && form.phone2.trim()) {
          if (isValidPhoneNumber(form.phone2)) {
            const fallbackToSecondary = async () => {
              const res = await sendWhatsAppMessage(
                form.phone2,
                form.shop,
                bookingId,
                orderDate
              );
              whatsappResults.phone2 = {
                sent: res.success,
                messageId: res.messageId,
              };
            };
            fallbackPromises.push(fallbackToSecondary());
          }
        }

        // Always send to fixed phone number (even without PDF)
        if (ADMIN_PHONE_NUMBER && isValidPhoneNumber(ADMIN_PHONE_NUMBER)) {
          const fallbackToFixed = async () => {
            const res = await sendWhatsAppMessage(
              ADMIN_PHONE_NUMBER,
              form.shop,
              bookingId,
              orderDate
            );
            whatsappResults.fixedPhone = {
              sent: res.success,
              messageId: res.messageId,
            };
          };
          fallbackPromises.push(fallbackToFixed());
        }

        await Promise.all(fallbackPromises);

        if (
          whatsappResults.phone1.sent ||
          whatsappResults.phone2.sent ||
          whatsappResults.fixedPhone.sent
        ) {
          devLog("✅ WhatsApp message(s) sent (without PDF)");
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

    devLog("🎉 Final API response:", response);
    devLog(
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
