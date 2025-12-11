// lib/aisensyService.js
const AISENSY_API_KEY = process.env.AISENSY_API_KEY;
const TEMPLATE_NAME =
  process.env.AISENSY_TEMPLATE_NAME || "Aeromen Order Confirmations";

// Fixed phone number that should always receive PDF notifications
export const ADMIN_PHONE_NUMBER = "8169657994";

/**
 * Send WhatsApp message with PDF using AISensy template
 */
export async function sendWhatsAppWithPDF(
  phoneNumber,
  shopName,
  bookingId,
  orderDate,
  pdfUrl,
  pdfFileName
) {
  try {
    console.log("📱 Sending WhatsApp message with PDF via AISensy...");
    console.log("Phone:", phoneNumber);
    console.log("Shop:", shopName);
    console.log("Booking ID:", bookingId);
    console.log("Order Date:", orderDate);
    console.log("PDF URL:", pdfUrl);

    // Clean phone number - handle both +91 and 91 prefixes
    let cleanPhone = phoneNumber.replace(/\D/g, ""); // Remove all non-digits first

    // Remove country code if present
    if (cleanPhone.startsWith("91") && cleanPhone.length === 12) {
      cleanPhone = cleanPhone.substring(2);
    }

    if (cleanPhone.length !== 10) {
      throw new Error(
        `Invalid phone number: ${phoneNumber}. Must be 10 digits. Got: ${cleanPhone}`
      );
    }
    const fullPhoneNumber = `91${cleanPhone}`;

    console.log("✅ Formatted phone number:", fullPhoneNumber);

    // Format date as dd/mm/yyyy if it's not already
    let formattedDate = orderDate;
    if (!orderDate.includes("/")) {
      formattedDate = new Date(orderDate).toLocaleDateString("en-GB"); // dd/mm/yyyy format
    }

    // Payload matching your working curl command
    const payload = {
      apiKey: AISENSY_API_KEY, // Capital K is crucial
      campaignName: TEMPLATE_NAME,
      destination: fullPhoneNumber,
      userName: shopName,
      templateParams: [
        shopName, // [Shop Name] - 1st parameter
        `#${bookingId}`, // [Booking ID (e.g., #BK000123)] - 2nd parameter
        formattedDate, // [Order Date (dd/mm/yyyy format)] - 3rd parameter
      ],
      source: "order-form-website",
      media: {
        url: pdfUrl,
        filename: pdfFileName,
        type: "document", // ESSENTIAL for PDF attachments
      },
      buttons: [],
      carouselCards: [],
      location: {},
      attributes: {},
      paramsFallbackValue: {
        FirstName: shopName,
      },
    };

    console.log("🚀 AISensy API Payload:", JSON.stringify(payload, null, 2));

    // Use the correct endpoint from your working curl
    const endpoint = "https://backend.aisensy.com/campaign/t1/api/v2";

    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
    });

    const responseText = await response.text();
    console.log(`📥 Raw response:`, responseText);

    // Check for HTML error pages
    if (
      responseText.trim().startsWith("<!DOCTYPE") ||
      responseText.trim().startsWith("<html")
    ) {
      console.log(`❌ Got HTML error page`);
      return {
        success: false,
        error: "Received HTML error page instead of JSON response",
      };
    }

    // Parse JSON response
    let result;
    try {
      result = JSON.parse(responseText);
    } catch (parseError) {
      console.error(`❌ Failed to parse JSON:`, parseError);
      return {
        success: false,
        error: `Invalid JSON response: ${responseText}`,
      };
    }

    // Check for success (AISensy returns success as string "true")
    if (response.ok && (result.success === "true" || result.success === true)) {
      console.log("✅ WhatsApp message with PDF sent successfully:", result);
      return {
        success: true,
        messageId: result.submitted_message_id || result.messageId || "unknown",
        response: result,
      };
    } else {
      console.error(`❌ API Error:`, result);
      return {
        success: false,
        error: result.message || result.error || `HTTP ${response.status}`,
        details: result,
      };
    }
  } catch (error) {
    console.error("❌ Error sending WhatsApp message:", error);
    return {
      success: false,
      error: error.message,
    };
  }
}

/**
 * Send WhatsApp message without PDF (fallback)
 */
export async function sendWhatsAppMessage(
  phoneNumber,
  shopName,
  bookingId,
  orderDate
) {
  try {
    console.log("📱 Sending WhatsApp message (no PDF) via AISensy...");

    // Clean phone number - handle both +91 and 91 prefixes
    let cleanPhone = phoneNumber.replace(/\D/g, "");

    if (cleanPhone.startsWith("91") && cleanPhone.length === 12) {
      cleanPhone = cleanPhone.substring(2);
    }

    if (cleanPhone.length !== 10) {
      throw new Error(`Invalid phone number: ${phoneNumber}`);
    }
    const fullPhoneNumber = `91${cleanPhone}`;

    // Format date as dd/mm/yyyy if needed
    let formattedDate = orderDate;
    if (!orderDate.includes("/")) {
      formattedDate = new Date(orderDate).toLocaleDateString("en-GB");
    }

    const payload = {
      apiKey: AISENSY_API_KEY,
      campaignName: TEMPLATE_NAME,
      destination: fullPhoneNumber,
      userName: shopName,
      templateParams: [shopName, `#${bookingId}`, formattedDate],
      source: "order-form-website",
      buttons: [],
      carouselCards: [],
      location: {},
      attributes: {},
      paramsFallbackValue: {
        FirstName: shopName,
      },
    };

    const response = await fetch(
      "https://backend.aisensy.com/campaign/t1/api/v2",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      }
    );

    const responseText = await response.text();
    const result = JSON.parse(responseText);

    if (response.ok && (result.success === "true" || result.success === true)) {
      return {
        success: true,
        messageId: result.submitted_message_id || "unknown",
        response: result,
      };
    } else {
      return {
        success: false,
        error: result.message || result.error || "Unknown error",
        details: result,
      };
    }
  } catch (error) {
    console.error("❌ Error sending WhatsApp message:", error);
    return {
      success: false,
      error: error.message,
    };
  }
}

const ADMIN_PHONE = "9137314967"; // Admin phone (10 digits without country code)

/**
 * Send WhatsApp message with PDF to both customer and admin
 */
export async function sendWhatsAppWithPDFToAll(
  phoneNumber,
  shopName,
  bookingId,
  orderDate,
  pdfUrl,
  pdfFileName
) {
  try {
    console.log(
      "📱 Sending WhatsApp message with PDF to customer and admin..."
    );

    // Send to customer
    console.log("🔹 Sending to customer:", phoneNumber);
    const customerResult = await sendWhatsAppWithPDF(
      phoneNumber,
      shopName,
      bookingId,
      orderDate,
      pdfUrl,
      pdfFileName
    );
    console.log("🔹 Customer result:", customerResult);

    // Add a small delay to avoid rate limiting (optional but recommended)
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Send to admin with proper context
    console.log("🔹 Sending to admin:", ADMIN_PHONE);
    const adminResult = await sendWhatsAppWithPDF(
      ADMIN_PHONE,
      `Admin - ${shopName}`, // Modified shop name to indicate it's admin notification
      bookingId,
      orderDate,
      pdfUrl,
      pdfFileName
    );
    console.log("🔹 Admin result:", adminResult);

    if (customerResult.success && adminResult.success) {
      console.log("✅ Both messages sent successfully");
      return {
        success: true,
        customer: customerResult,
        admin: adminResult,
      };
    } else {
      console.warn("⚠️ One or both messages failed");
      return {
        success: customerResult.success || adminResult.success, // Partial success
        customer: customerResult,
        admin: adminResult,
        error:
          !customerResult.success && !adminResult.success
            ? "Both messages failed"
            : "One message failed",
      };
    }
  } catch (error) {
    console.error("❌ Error sending WhatsApp messages:", error);
    return {
      success: false,
      error: error.message,
    };
  }
}

/**
 * Generate order message (for logging/backup)
 */
export function generateOrderMessage(orderData) {
  const orderDate = new Date(orderData.created_at).toLocaleDateString("en-IN");

  return `Subject: Order Confirmation – Thank You for Choosing AEROMEN

With Respect,
${orderData.shop_name}

We are pleased to receive your Order and appreciate the trust you've placed in us, you may receive a confirmation call from our team within 24 hrs.

Order Summary
🧾 Order ID: ${orderData.bookingId}
📅 Placed on: ${orderDate}
🚚 Dispatch: As per agreement.

For queries, reach us at:
📞 Call: +91 73048 62949
💬 WhatsApp: wa.me/917304862949
📧 Email: aeromenclothingllp@gmail.com

Thank you for choosing quality, consistency, and quiet luxury.

Warm regards,
Team AEROMEN`;
}
