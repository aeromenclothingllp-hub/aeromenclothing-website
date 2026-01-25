// lib/alternativePDFGenerator.js
import jsPDF from "jspdf";
import fs from "fs";
import path from "path";

export function generateOrderPDFBuffer(orderData) {
  return new Promise((resolve, reject) => {
    try {
      console.log("📄 Generating PDF for order:", orderData.bookingId);

      const doc = new jsPDF("p", "mm", "a4");
      const pageHeight = 297; // A4 height in mm
      const marginBottom = 15; // Bottom margin
      const maxY = pageHeight - marginBottom;

      // Load and convert logo to base64
      const logoPath = path.join(process.cwd(), "public", "bwaeromenlogo.jpg");
      const logoBase64 = fs.readFileSync(logoPath, { encoding: "base64" });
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
          // Reset line width to ensure consistency
          doc.setLineWidth(0.3);

          // Draw header background with light gray
          doc.setFillColor(240, 240, 240);
          doc.rect(startX, yPos, totalWidth, headerHeight, "FD"); // FD = Fill and Draw

          let currentX = startX;
          doc.setFontSize(8);
          doc.setFont("helvetica", "bold");

          // Draw header text and vertical lines
          headers.forEach((header, i) => {
            // Draw vertical lines for each column
            if (i > 0) {
              doc.setLineWidth(0.3);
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
            // Reset font after header redraw
            doc.setFont("helvetica", "normal");
            doc.setFontSize(8);
          }

          let currentX = startX;

          // Calculate row height based on Description of Goods text wrapping
          let dynamicRowHeight = rowHeight;
          if (row[1]) {
            // Index 1 is "Description of Goods"
            const descriptionLines = doc.splitTextToSize(
              row[1],
              colWidths[1] - 2
            );
            dynamicRowHeight = Math.max(
              rowHeight,
              descriptionLines.length * 4.2 + 2
            );
          }

          // Check if this is the Grand Total row
          const isGrandTotalRow = row[1] === "GRAND TOTAL";

          // Reset line width before drawing row border
          doc.setLineWidth(0.3);
          // Draw the row border
          doc.rect(startX, currentY, totalWidth, dynamicRowHeight);

          row.forEach((cell, i) => {
            // Draw vertical lines for each column
            if (i > 0) {
              doc.setLineWidth(0.3);
              doc.line(
                currentX,
                currentY,
                currentX,
                currentY + dynamicRowHeight
              );
            }

            const cellText = cell.toString();
            if (cellText) {
              let textX = currentX + 1;
              let align = "left";

              // Set font for Grand Total row
              if (isGrandTotalRow) {
                doc.setFont("helvetica", "bold");
              } else {
                doc.setFont("helvetica", "normal");
              }

              // Right align for numeric columns (Size columns, QTY, MRP, Taxable Value)
              if (i >= 3 && i <= 8) {
                textX = currentX + colWidths[i] - 1;
                align = "right";
              }

              // Right align for QTY column only
              if (i === 11) {
                textX = currentX + colWidths[i] - 1;
                align = "right";
              }

              // Center align for Sr.No and MRP
              if (i === 0 || i === 12) {
                textX = currentX + colWidths[i] / 2;
                align = "center";
              }

              // Handle "Grand" text in MRP column for total row
              if (cellText === "Total" && i === 9) {
                textX = currentX + colWidths[i] / 2;
                align = "center";
              }

              // Handle Description of Goods with text wrapping
              if (i === 1) {
                const descriptionLines = doc.splitTextToSize(
                  cellText,
                  colWidths[i] - 2
                );
                let textY = currentY + 4;
                descriptionLines.forEach((line) => {
                  doc.text(line, textX, textY, { align: align });
                  textY += 3.5;
                });
              } else {
                // For other cells, use default behavior
                const maxChars = Math.floor(colWidths[i] / 1.5);
                const displayText =
                  cellText.length > maxChars
                    ? cellText.substring(0, maxChars - 1) + "..."
                    : cellText;
                doc.text(displayText, textX, currentY + dynamicRowHeight / 2, {
                  align: align,
                });
              }
            }
            currentX += colWidths[i];
          });
          currentY += dynamicRowHeight;
        });

        return currentY;
      };

      // Header Section - tighter height
      const headerY = 10;
      const headerH = 25;
      doc.setLineWidth(0.3);
      doc.rect(15, headerY, 180, headerH);

      // Divide header into two sections with vertical line
      const dividerX = 65;
      doc.line(dividerX, headerY, dividerX, headerY + headerH); // Vertical divider line

      // Add logo in left section - CENTERED
      const logoWidth = 32;
      const logoHeight = 10;
      const leftSectionWidth = dividerX - 15; // Width of left container
      const logoX = 15 + (leftSectionWidth - logoWidth) / 2;
      const logoY = headerY + (headerH - logoHeight) / 2;
      doc.addImage(logoDataUrl, "JPEG", logoX, logoY, logoWidth, logoHeight);

      // Right section - Company details - CENTERED IN RIGHT CONTAINER
      const rightSectionX = dividerX + 1;
      const rightSectionWidth = 180 - (dividerX - 15);
      const centerX = rightSectionX + rightSectionWidth / 2 - 2;

      doc.setFontSize(10);
      doc.setFont("helvetica", "bold");
      doc.text("|| SHREE GANESHAY NAMAH ||", centerX, headerY + 6, {
        align: "center",
      });

      doc.setFontSize(14);
      doc.text("AEROMEN CLOTHING LLP", centerX, headerY + 12, {
        align: "center",
      });

      doc.setFontSize(7);
      doc.setFont("helvetica", "normal");
      const address1 =
        "C WING 17 & 18, 1ST FLOOR, SHREE BELLRAM INDUSTRIAL ESTATE, OPP. POLICE STATION,";
      const address2 =
        " S.V.ROAD, DAHISAR EAST MUMBAI 400068 , Contact : 9892391088";

      doc.text(address1, centerX, headerY + 18, {
        align: "center",
        maxWidth: 110,
      });
      doc.text(address2, centerX, headerY + 23, {
        align: "center",
        maxWidth: 110,
      });

      // Title Section - flush to header
      const titleY = headerY + headerH;
      const titleH = 10;
      doc.setLineWidth(0.3);
      doc.rect(15, titleY, 180, titleH);
      doc.setFillColor(245, 245, 245);
      doc.rect(15, titleY, 180, titleH, "F");
      doc.setFontSize(12);
      doc.setFont("helvetica", "bold");
      doc.text("SALE ORDER", 105, titleY + 7, { align: "center" });

      // Customer Info Section - flush to title, tighter lines
      const leftBoxY = titleY + titleH;
      const leftBoxH = 25;
      doc.setLineWidth(0.3);
      doc.rect(15, leftBoxY, 120, leftBoxH);

      doc.setFontSize(8);
      doc.setFont("helvetica", "bold");
      doc.text("Bill to :", 18, leftBoxY + 6);

      const shopName = orderData.shop_name || orderData.business_name || "N/A";
      const ownerName = orderData.owner_name || orderData.name || "";
      const address = orderData.address || "";
      const apartment = orderData.apartment || "";
      const city = orderData.city || "";
      const pinCode = orderData.pin_code || "";
      const gstNumber = orderData.gst_number || "";
      const phone = orderData.phone || "";

      doc.setFont("helvetica", "normal");
      const lineGap = 4;
      let leftY = leftBoxY + 11;

      doc.text(`${shopName} ${ownerName ? `(${ownerName})` : ""}`, 18, leftY);

      if (address) {
        leftY += lineGap;
        doc.text(`${address}${apartment ? `, ${apartment}` : ""}`, 18, leftY, {
          maxWidth: 115,
        });
      }

      if (city || pinCode) {
        leftY += lineGap;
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
        leftY += lineGap;
        doc.text(`GSTIN No.: ${gstNumber}`, 18, leftY);
      }

      if (phone) {
        leftY += lineGap;
        doc.text(`Mobile No: ${phone}`, 18, leftY);
      }

      // Right side info box - same height, flush
      doc.setLineWidth(0.3);
      doc.rect(135, leftBoxY, 60, leftBoxH);
      doc.setFontSize(8);

      // Sales Order No
      const orderNoText = `Sales Order No:${orderData.bookingId}`;
      doc.text(orderNoText, 138, leftBoxY + 6, { maxWidth: 55 });

      // Transport Name with wrapping
      doc.setFontSize(8);
      doc.text("Transport Name :", 138, leftBoxY + 11);

      doc.setFontSize(7); // Smaller font for transport value only
      const transportValue = orderData.transport || "";
      const transportValueLines = doc.splitTextToSize(transportValue, 55);
      let currentY = leftBoxY + 15;
      transportValueLines.forEach((line, index) => {
        doc.text(line, 138, currentY + index * 3.5);
      });

      // Reference with wrapping
      doc.setFontSize(8); // Reset to normal size
      const referenceText = `Reference :${orderData.reference_source}`;
      const referenceLines = doc.splitTextToSize(referenceText, 55);
      currentY = currentY + transportValueLines.length * 3.5 + 1;
      referenceLines.forEach((line, index) => {
        doc.text(line, 138, currentY + index * 4);
      });

      // Add Bill Date below Reference
      const billDate = new Date().toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      });
      currentY = currentY + referenceLines.length * 4;
      doc.text(`Order Date: ${billDate}`, 138, currentY);

      // Customer requirement section - flush to info boxes, dynamic height
      // FIXED FOR PRINTING ISSUES
      const reqY = leftBoxY + leftBoxH;
      const requirements =
        orderData.requirements || orderData.additional_requirements || "";
      const reqLines = requirements
        ? doc.splitTextToSize(requirements, 175)
        : [];
      const reqHeight = requirements
        ? Math.max(10, reqLines.length * 4.2 + 7)
        : 8;

      // Draw outer border
      doc.setLineWidth(0.3);
      doc.rect(15, reqY, 180, reqHeight);

      // Draw header background - shorter to not overlap text
      doc.setFillColor(245, 245, 245);
      doc.rect(15, reqY, 180, 7, "F");

      // Draw header text
      doc.setFontSize(9);
      doc.setFont("helvetica", "bold");
      doc.setTextColor(0, 0, 0);
      doc.text("Customer requirement:", 18, reqY + 5);

      // Draw requirements content with proper spacing
      if (requirements) {
        doc.setFontSize(8);
        doc.setFont("helvetica", "normal"); // Normal weight for content
        doc.setTextColor(0, 0, 0);
        let textY = reqY + 5; // Start on same line as header
        let isFirstLine = true;
        reqLines.forEach((line, index) => {
          if (textY < reqY + reqHeight - 1) {
            const textX = isFirstLine ? 55 : 18; // First line after colon (closer), subsequent lines from left
            const maxWidth = isFirstLine ? 120 : 170;
            doc.text(line, textX, textY, { maxWidth: maxWidth });
            textY += 4.2;
            isFirstLine = false;
          }
        });
      }

      // Reset text color for rest of document
      doc.setTextColor(0, 0, 0);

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
            normalPrice.toFixed(2),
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
              p.toFixed(2),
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
        "",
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
      ];
      const colWidths = [12, 35, 25, 8, 8, 8, 8, 9, 9, 9, 9, 12, 28];

      // Reduce gap between requirement and table
      const tableStartY = reqY + reqHeight - 1.5; // slight overlap for tighter fit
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
      finalTableY = checkPageBreak(finalTableY, 45);

      // Combined footer section with Bank, Note, Terms & QR Code - minimal gap
      const footerY = finalTableY + 1;
      const footerH = 33;
      doc.setLineWidth(0.3);
      doc.rect(15, footerY, 180, footerH);

      // Vertical divider line
      doc.line(130, footerY, 130, footerY + footerH);

      // Left side - Bank, Note, and Terms
      doc.setFontSize(7);
      doc.setFont("helvetica", "normal");
      doc.text(
        `Bank Name - Kotak Mahindra Bank, Account No -9321477780, IFSC- KKBK0001358`,
        18,
        footerY + 6
      );

      doc.setFontSize(6);
      doc.text("NOTE : This RATES are TENTATIVE.", 18, footerY + 11);

      doc.setFontSize(8);
      doc.setFont("helvetica", "bold");
      doc.text("Terms & Conditions :", 18, footerY + 17);

      const terms = [
        "1.Interest@24% p.a. will be charged if bill is not paid within 30 days.",
        "2.Goods Once sold will not be taken back.",
        "3.Once The Goods Are Despatched We are Not Responsible for any Claim.",
        "4.Subject to Mumbai Jurisdiction only.",
      ];

      doc.setFontSize(6);
      doc.setFont("helvetica", "normal");
      terms.forEach((term, i) => {
        doc.text(term, 18, footerY + 22 + i * 3, { maxWidth: 110 });
      });

      // Right side - Scanner QR Image
      const scannerPath = path.join(
        process.cwd(),
        "public",
        "scanneraeromen.jpg"
      );
      const scannerBase64 = fs.readFileSync(scannerPath, {
        encoding: "base64",
      });
      const scannerDataUrl = `data:image/jpeg;base64,${scannerBase64}`;

      const scannerSize = 22;
      const scannerX = 130 + (65 - scannerSize) / 2;
      const scannerY = footerY + 3;
      doc.addImage(
        scannerDataUrl,
        "JPEG",
        scannerX,
        scannerY,
        scannerSize,
        scannerSize
      );

      // Add "Scan to pay" text below scanner
      doc.setFontSize(7);
      doc.setFont("helvetica", "bold");
      doc.text("Scan to pay", 162.5, footerY + 29, { align: "center" });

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
