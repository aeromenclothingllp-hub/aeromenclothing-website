// lib/alternativePDFGenerator.js
import jsPDF from "jspdf";

export function generateOrderPDFBuffer(orderData) {
  return new Promise((resolve, reject) => {
    try {
      console.log("📄 Generating PDF for order:", orderData.bookingId);

      const doc = new jsPDF("p", "mm", "a4");

      // Helper function to draw bordered table
      const drawBorderedTable = (
        startX,
        startY,
        headers,
        data,
        colWidths,
        headerHeight = 10,
        rowHeight = 6
      ) => {
        let currentY = startY;

        // Draw outer border first
        const totalWidth = colWidths.reduce((a, b) => a + b, 0);
        const totalHeight = headerHeight + data.length * rowHeight;
        doc.setLineWidth(0.5);
        doc.rect(startX, currentY, totalWidth, totalHeight);

        // Draw headers with background
        doc.setFillColor(245, 245, 245);
        doc.rect(startX, currentY, totalWidth, headerHeight, "F");

        let currentX = startX;
        doc.setFontSize(8);
        doc.setFont("helvetica", "bold");

        // Draw header borders and text
        headers.forEach((header, i) => {
          // Draw vertical lines for each column
          if (i > 0)
            doc.line(currentX, currentY, currentX, currentY + totalHeight);

          // Handle multi-line headers
          const textX = currentX + colWidths[i] / 2;
          if (header === "Taxable Value") {
            doc.text("Taxable", textX, currentY + 4, { align: "center" });
            doc.text("Value", textX, currentY + 7.5, { align: "center" });
          } else {
            doc.text(header, textX, currentY + 6, { align: "center" });
          }
          currentX += colWidths[i];
        });

        currentY += headerHeight;

        // Draw horizontal line after header
        doc.line(startX, currentY, startX + totalWidth, currentY);

        // Draw data rows
        doc.setFont("helvetica", "normal");
        doc.setFontSize(8);

        data.forEach((row, rowIndex) => {
          currentX = startX;

          // Draw horizontal line for each row
          if (rowIndex < data.length - 1) {
            doc.line(
              startX,
              currentY + rowHeight,
              startX + totalWidth,
              currentY + rowHeight
            );
          }

          row.forEach((cell, i) => {
            // Draw vertical lines for each column
            if (i > 0)
              doc.line(currentX, startY, currentX, startY + totalHeight);

            const cellText = cell.toString();
            if (cellText) {
              let textX = currentX + 1;
              let align = "left";

              // Right align for numeric columns (Size columns, QTY, MRP, Taxable Value)
              if (i >= 3 && i <= 8) {
                // Size columns and QTY
                textX = currentX + colWidths[i] - 1;
                align = "right";
              }

              // Right align for MRP and Taxable Value
              if (i >= 9) {
                textX = currentX + colWidths[i] - 1;
                align = "right";
              }

              // Center align for Sr.No
              if (i === 0) {
                textX = currentX + colWidths[i] / 2;
                align = "center";
              }

              // Handle "Grand" text in MRP column for total row
              if (cellText === "Total" && i === 9) {
                textX = currentX + colWidths[i] / 2;
                align = "center";
              }

              const maxChars = Math.floor(colWidths[i] / 1.5);
              const displayText =
                cellText.length > maxChars
                  ? cellText.substring(0, maxChars - 1) + "..."
                  : cellText;
              doc.text(displayText, textX, currentY + 4, { align: align });
            }
            currentX += colWidths[i];
          });
          currentY += rowHeight;
        });

        return currentY;
      };

      // Header Section with border
      doc.rect(15, 10, 180, 45);

      doc.setFontSize(14);
      doc.setFont("helvetica", "bold");
      doc.text("|| SHREE GANESHAY NAMAH ||", 105, 20, { align: "center" });

      doc.setFontSize(16);
      doc.text("AEROMEN CLOTHING LLP.", 105, 28, { align: "center" });

      doc.setFontSize(8);
      doc.setFont("helvetica", "normal");
      const address1 =
        "C WING 17 & 18, 1ST FLOOR, SHREE BELLRAM INDUSTRIAL ESTATE, OPP. POLICE STATION, S.V.";
      const address2 =
        "ROAD, DAHISAR EAST MUMBAI 400068 , Contact : 9892391088";

      doc.text(address1, 105, 36, { align: "center" });
      doc.text(address2, 105, 42, { align: "center" });

      // Title Section
      doc.rect(15, 55, 180, 12);
      doc.setFillColor(245, 245, 245);
      doc.rect(15, 55, 180, 12, "F");
      doc.setFontSize(14);
      doc.setFont("helvetica", "bold");
      doc.text("SALE ORDER", 105, 63, { align: "center" });

      // Customer Info Section - Left side
      const leftBoxY = 70;
      doc.rect(15, leftBoxY, 120, 45);

      doc.setFontSize(9);
      doc.setFont("helvetica", "bold");
      doc.text("Bill to :", 18, leftBoxY + 8);

      const shopName = orderData.shop_name || orderData.business_name || "N/A";
      const ownerName = orderData.owner_name || orderData.name || "";
      const address = orderData.address || "";
      const apartment = orderData.apartment || "";
      const city = orderData.city || "";
      const pinCode = orderData.pin_code || "";
      const gstNumber = orderData.gst_number || "";
      const phone = orderData.phone || "";

      doc.setFont("helvetica", "normal");
      let leftY = leftBoxY + 15;

      doc.text(
        `${shopName.toUpperCase()} ${ownerName ? `(${ownerName})` : ""}`,
        18,
        leftY
      );

      if (address) {
        leftY += 5;
        doc.text(`${address}${apartment ? `, ${apartment}` : ""}`, 18, leftY, {
          maxWidth: 115,
        });
      }

      if (city || pinCode) {
        leftY += 5;
        doc.text(
          `${city}${
            city && pinCode
              ? `, Pin Code: ${pinCode}`
              : pinCode
              ? `Pin Code: ${pinCode}`
              : ""
          }`,
          18,
          leftY
        );
      }

      if (gstNumber) {
        leftY += 5;
        doc.text(`GSTIN No.: ${gstNumber}`, 18, leftY);
      }

      if (phone) {
        leftY += 5;
        doc.text(`Mobile No: ${phone}`, 18, leftY);
      }

      // Right side info box
      doc.rect(135, leftBoxY, 60, 45);
      doc.setFontSize(9);

      doc.text(`Sales Order No:${orderData.bookingId}`, 138, leftBoxY + 8);
      doc.text(`Transport Name :${orderData.transport}`, 138, leftBoxY + 15);
      doc.text(`Reference :${orderData.reference_source}`, 138, leftBoxY + 22, {
        maxWidth: 55,
      });

      // Customer requirement section
      const reqY = 120;
      const requirements =
        orderData.requirements || orderData.additional_requirements || "";
      const reqHeight = requirements
        ? Math.max(20, Math.ceil(requirements.length / 100) * 8 + 12)
        : 8;

      doc.rect(15, reqY, 180, reqHeight);
      doc.setFillColor(245, 245, 245);
      doc.rect(15, reqY, 180, 8, "F");
      doc.setFontSize(10);
      doc.setFont("helvetica", "bold");
      doc.text("Customer requirement:", 18, reqY + 6);

      if (requirements) {
        doc.setFontSize(9);
        doc.setFont("helvetica", "normal");
        const lines = doc.splitTextToSize(requirements, 170);
        let textY = reqY + 14;
        lines.forEach((line) => {
          if (textY < reqY + reqHeight - 2) {
            doc.text(line, 18, textY);
            textY += 4;
          }
        });
      }

      // Table data preparation
      const cartItems = orderData.cart_items || [];
      const tableData = [];
      let grandTotal = 0;
      let totalQuantities = {
        S: 0,
        M: 0,
        L: 0,
        XL: 0,
        "2XL": 0,
        "3XL": 0,
        "4XL": 0,
        "5XL": 0,
        total: 0,
      };

      cartItems.forEach((item, index) => {
        const itemName =
          item.item_name ||
          item.inventory_name ||
          item.title ||
          item.website ||
          "Unknown Item";
        const itemCode = item.itemCode || item.id || "N/A";

        const sizes = item.sizes || {};
        const sizeQuantities = {
          S: 0,
          M: 0,
          L: 0,
          XL: 0,
          "2XL": 0,
          "3XL": 0,
          "4XL": 0,
          "5XL": 0,
        };

        // Fill sizeQuantities
        Object.entries(sizes).forEach(([size, sizeData]) => {
          const quantity = parseInt(sizeData.quantity || 0);
          if (sizeQuantities.hasOwnProperty(size)) {
            sizeQuantities[size] = quantity;
          }
        });

        // 1. Row for S to 2XL (normal sizes)
        let normalQty = 0;
        let normalTotal = 0;
        let normalPrice = 0;
        ["S", "M", "L", "XL", "2XL"].forEach((size) => {
          const q = sizeQuantities[size] || 0;
          const p = parseFloat(sizes[size]?.price || 0);
          normalQty += q;
          normalTotal += q * p;
        });
        normalPrice = normalQty > 0 ? normalTotal / normalQty : 0;

        if (normalQty > 0) {
          tableData.push([
            (tableData.length + 1).toString(),
            itemName.substring(0, 25),
            itemCode,
            sizeQuantities.S || "",
            sizeQuantities.M || "",
            sizeQuantities.L || "",
            sizeQuantities.XL || "",
            sizeQuantities["2XL"] || "",
            "", // 3XL
            "", // 4XL
            "", // 5XL
            normalQty.toString(),
            normalPrice.toFixed(0),
            normalTotal.toFixed(2),
          ]);
        }

        // 2. Separate rows for 3XL, 4XL, 5XL
        ["3XL", "4XL", "5XL"].forEach((size) => {
          const q = sizeQuantities[size] || 0;
          const p = parseFloat(sizes[size]?.price || 0);
          if (q > 0) {
            tableData.push([
              (tableData.length + 1).toString(),
              itemName.substring(0, 25),
              itemCode,
              "", // S
              "", // M
              "", // L
              "", // XL
              "", // 2XL
              size === "3XL" ? q : "",
              size === "4XL" ? q : "",
              size === "5XL" ? q : "",
              q.toString(),
              p.toFixed(0),
              (q * p).toFixed(2),
            ]);
          }
        });

        // Update totals
        Object.keys(sizeQuantities).forEach((size) => {
          totalQuantities[size] += sizeQuantities[size];
        });
        totalQuantities.total +=
          Object.values(sizeQuantities).reduce((a, b) => a + b, 0);
        grandTotal +=
          (normalQty > 0 ? normalTotal : 0) +
          ["3XL", "4XL", "5XL"].reduce(
            (sum, size) =>
              sum +
              (sizeQuantities[size] || 0) *
                parseFloat(sizes[size]?.price || 0),
            0
          );
      });

      // Add grand total row
      tableData.push([
        "",
        "GRAND TOTAL",
        "",
        totalQuantities.S || "",
        totalQuantities.M || "",
        totalQuantities.L || "",
        totalQuantities.XL || "",
        totalQuantities["2XL"] || "",
        totalQuantities["3XL"] || "",
        totalQuantities["4XL"] || "",
        totalQuantities["5XL"] || "",
        totalQuantities.total.toString(),
        "Total",
        grandTotal.toFixed(2),
      ]);

      // Create table
      const headers = [
        "Sr.No",
        "Description of Goods",
        "ITEM CODE",
        "S",
        "M",
        "L",
        "XL",
        "2XL",
        "3XL",
        "4XL",
        "5XL",
        "QTY",
        "MRP",
        "Taxable Value",
      ];
      const colWidths = [12, 35, 25, 8, 8, 8, 8, 9, 9, 9, 9, 12, 12, 22];

      const tableStartY = reqY + reqHeight + 4; // Instead of 132
      const finalTableY = drawBorderedTable(
        15,
        tableStartY,
        headers,
        tableData,
        colWidths,
        10,
        6
      );

      // Bank details section
      const bankY = finalTableY + 10;
      doc.setFontSize(8);
      doc.setFont("helvetica", "normal");
      doc.text(
        `Bank Name - Kotak Mahindra Bank, Account No -9321477780, IFSC- KKBK0001358`,
        18,
        bankY
      );

      // Note section
      doc.setFontSize(7);
      doc.text(
        "NOTE : This RATES are TENTATIVE. (For bulk rates you may receive the call within 24 hr)",
        18,
        bankY + 8
      );

      // Terms & Conditions box
      const termsY = bankY + 18;
      doc.rect(15, termsY, 180, 35);

      doc.setFontSize(9);
      doc.setFont("helvetica");
      doc.text("Terms & Conditions :", 18, termsY + 8);

      const terms = [
        "1.Interest@24% p.a. will be charged if bill is not paid within 30 days.",
        "2.Goods Once sold will not be taken back.",
        "3.Once The Goods Are Despatched We are Not Responsible for any Claim of whatsoever Nature.",
        "2.Subject to Mumbai Jurisdiction only.",
      ];

      doc.setFontSize(7);
      doc.setFont("helvetica", "normal");
      terms.forEach((term, i) => {
        if (termsY + 15 + i * 5 < 280) {
          doc.text(term, 18, termsY + 15 + i * 5, { maxWidth: 175 });
        }
      });

      // Convert to buffer
      const pdfOutput = doc.output("arraybuffer");
      const pdfBuffer = Buffer.from(pdfOutput);

      console.log(
        "✅ PDF generated successfully with updated format, size:",
        pdfBuffer.length,
        "bytes"
      );
      resolve(pdfBuffer);
    } catch (error) {
      console.error("❌ Error generating PDF with jsPDF:", error);
      reject(error);
    }
  });
}
