// lib/alternativePDFGenerator.js
import jsPDF from "jspdf";
import fs from 'fs';
import path from 'path';

export function generateOrderPDFBuffer(orderData) {
  return new Promise((resolve, reject) => {
    try {
      console.log("📄 Generating PDF for order:", orderData.bookingId);

      const doc = new jsPDF("p", "mm", "a4");
      const pageHeight = 297; // A4 height in mm
      const marginBottom = 15; // Bottom margin
      const maxY = pageHeight - marginBottom;

      // Load and convert logo to base64
      const logoPath = path.join(process.cwd(), 'public', 'bwaeromenlogo.jpg');
      const logoBase64 = fs.readFileSync(logoPath, { encoding: 'base64' });
      const logoDataUrl = `data:image/jpeg;base64,${logoBase64}`;

      // Helper function to check if we need a new page
      const checkPageBreak = (currentY, requiredHeight) => {
        if (currentY + requiredHeight > maxY) {
          doc.addPage();
          return 15; // Return new Y position with top margin
        }
        return currentY;
      };

      // Helper function to draw bordered table with page break support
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
        const totalWidth = colWidths.reduce((a, b) => a + b, 0);

        // Check if we need a new page for the table start
        currentY = checkPageBreak(currentY, headerHeight + rowHeight * 2);

        // Draw table header
        const drawTableHeader = (yPos) => {
          // Draw header background
          doc.setFillColor(245, 245, 245);
          doc.rect(startX, yPos, totalWidth, headerHeight, "F");

          // Draw header borders
          doc.setLineWidth(0.5);
          doc.rect(startX, yPos, totalWidth, headerHeight);

          let currentX = startX;
          doc.setFontSize(8);
          doc.setFont("helvetica", "bold");

          // Draw header text and vertical lines
          headers.forEach((header, i) => {
            // Draw vertical lines for each column
            if (i > 0) {
              doc.line(currentX, yPos, currentX, yPos + headerHeight);
            }

            // Handle multi-line headers
            const textX = currentX + colWidths[i] / 2;
            if (header === "Taxable Value") {
              doc.text("Taxable", textX, yPos + 4, { align: "center" });
              doc.text("Value", textX, yPos + 7.5, { align: "center" });
            } else {
              doc.text(header, textX, yPos + 6, { align: "center" });
            }
            currentX += colWidths[i];
          });

          return yPos + headerHeight;
        };

        // Draw initial header
        currentY = drawTableHeader(currentY);

        // Draw data rows
        doc.setFont("helvetica", "normal");
        doc.setFontSize(8);

        data.forEach((row, rowIndex) => {
          // Check if we need a new page for this row
          if (currentY + rowHeight > maxY) {
            doc.addPage();
            currentY = 15; // Top margin on new page
            // Redraw header on new page
            currentY = drawTableHeader(currentY);
          }

          let currentX = startX;

          // Draw the row border
          doc.setLineWidth(0.5);
          doc.rect(startX, currentY, totalWidth, rowHeight);

          row.forEach((cell, i) => {
            // Draw vertical lines for each column
            if (i > 0) {
              doc.line(currentX, currentY, currentX, currentY + rowHeight);
            }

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

      // Divide header into two sections with vertical line
      // Left section for logo (60mm width)
      // Right section for company details
      doc.line(75, 10, 75, 55); // Vertical divider line

      // Add logo in left section (centered within left box)
      const logoWidth = 50;  // Increased width
      const logoHeight = 20; // Reduced height to maintain aspect ratio
      const logoX = 15 + (60 - logoWidth) / 2; // Center in left section
      const logoY = 10 + (45 - logoHeight) / 2; // Center vertically
      doc.addImage(logoDataUrl, "JPEG", logoX, logoY, logoWidth, logoHeight);

      // Right section - Company details
      doc.setFontSize(14);
      doc.setFont("helvetica", "bold");
      doc.text("|| SHREE GANESHAY NAMAH ||", 135, 20, { align: "center" });

      doc.setFontSize(16);
      doc.text("AEROMEN CLOTHING LLP.", 135, 28, { align: "center" });

      doc.setFontSize(8);
      doc.setFont("helvetica", "normal");
      const address1 =
        "C WING 17 & 18, 1ST FLOOR, SHREE BELLRAM INDUSTRIAL ESTATE, OPP. POLICE STATION, S.V.";
      const address2 =
        "ROAD, DAHISAR EAST MUMBAI 400068 , Contact : 9892391088";

      doc.text(address1, 135, 36, { align: "center", maxWidth: 115 });
      doc.text(address2, 135, 42, { align: "center", maxWidth: 115 });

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

      // New section: Date and Scanner Image
      const dateQRY = 120;
      doc.rect(15, dateQRY, 180, 30);
      
      // Vertical divider line
      doc.line(105, dateQRY, 105, dateQRY + 30);

      // Left side - Bill Date
      doc.setFontSize(10);
      doc.setFont("helvetica", "bold");
      doc.text("Bill Generated Date:", 18, dateQRY + 10);
      
      doc.setFont("helvetica", "normal");
      doc.setFontSize(9);
      const billDate = new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
      });
      doc.text(billDate, 18, dateQRY + 18);

      // Right side - Scanner QR Image
      const scannerPath = path.join(process.cwd(), 'public', 'scanneraeromen.jpg');
      const scannerBase64 = fs.readFileSync(scannerPath, { encoding: 'base64' });
      const scannerDataUrl = `data:image/jpeg;base64,${scannerBase64}`;
      
      // Add scanner image (centered in right section)
      const scannerSize = 25;
      const scannerX = 105 + (90 - scannerSize) / 2;
      const scannerY = dateQRY + 2.5;
      doc.addImage(scannerDataUrl, "JPEG", scannerX, scannerY, scannerSize, scannerSize);

      // Customer requirement section (adjusted Y position)
      const reqY = dateQRY + 35;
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
        totalQuantities.total += Object.values(sizeQuantities).reduce(
          (a, b) => a + b,
          0
        );
        grandTotal +=
          (normalQty > 0 ? normalTotal : 0) +
          ["3XL", "4XL", "5XL"].reduce(
            (sum, size) =>
              sum +
              (sizeQuantities[size] || 0) * parseFloat(sizes[size]?.price || 0),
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

      // Create table with page break support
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
      const colWidths = [12, 35, 25, 8, 8, 8, 8, 9, 9, 9, 9, 12, 12, 16];

      const tableStartY = reqY + reqHeight + 4;
      let finalTableY = drawBorderedTable(
        15,
        tableStartY,
        headers,
        tableData,
        colWidths,
        10,
        6
      );

      // Check if we need a new page for footer content
      finalTableY = checkPageBreak(finalTableY, 60); // Estimate needed space for footer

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

      // Check if we need a new page for terms & conditions
      let termsY = bankY + 18;
      termsY = checkPageBreak(termsY, 35); // Terms box height

      // Terms & Conditions box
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
        const textY = termsY + 15 + i * 5;
        if (textY < termsY + 30) {
          // Make sure text fits within the terms box
          doc.text(term, 18, textY, { maxWidth: 175 });
        }
      });

      // Convert to buffer
      const pdfOutput = doc.output("arraybuffer");
      const pdfBuffer = Buffer.from(pdfOutput);

      console.log(
        "✅ PDF generated successfully with page breaks, size:",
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
