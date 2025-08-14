"use client";
import React, { useRef, useState, useEffect } from "react";
import SolidHeader from "@/components/shared/SolidHeader";
import Footer from "@/components/shared/Footer";
import QuickEnquiry from "@/components/shared/QuickEnquiry";
import { FaCamera, FaTrash } from "react-icons/fa";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/components/shared/CartContext";

// Install this library: npm install quagga
import Quagga from "quagga";

const SIZES = ["S", "M", "L", "XL", "2XL", "3XL", "4XL", "5XL"];

// Toast notification component
const Toast = ({ message, type = "success", onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 4000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div
      className={`fixed top-4 right-4 z-50 p-4 rounded-lg shadow-lg text-white max-w-sm ${
        type === "success"
          ? "bg-green-500"
          : type === "warning"
          ? "bg-orange-500"
          : "bg-red-500"
      }`}
    >
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium">{message}</span>
        <button
          onClick={onClose}
          className="ml-3 text-white hover:text-gray-200"
        >
          ×
        </button>
      </div>
    </div>
  );
};

// Enhanced barcode validation with 12-15 digit support
const isValidBarcode = (code, format) => {
  // Remove any whitespace and special characters
  const cleanCode = code.trim().replace(/[^0-9]/g, "");

  // Accept barcodes with 12, 13, 14, or 15 digits only
  if (!cleanCode || cleanCode.length < 12 || cleanCode.length > 15) {
    console.log(`Invalid length: ${cleanCode.length} digits`);
    return false;
  }

  // Check if it contains only digits
  if (!/^\d+$/.test(cleanCode)) {
    console.log(`Invalid format: contains non-numeric characters`);
    return false;
  }

  // Reject obviously invalid patterns (all same digits)
  if (/^(\d)\1+$/.test(cleanCode)) {
    console.log(`Invalid pattern: all same digits`);
    return false;
  }

  // Sequential patterns (123456... or 987654...)
  if (isSequentialPattern(cleanCode)) {
    console.log(`Invalid pattern: sequential digits`);
    return false;
  }

  // Common test patterns for different lengths
  const invalidPatterns = [
    "000000000000", // 12 digits
    "0000000000000", // 13 digits
    "00000000000000", // 14 digits
    "000000000000000", // 15 digits
    "123456789012", // 12 digits
    "1234567890123", // 13 digits
    "12345678901234", // 14 digits
    "123456789012345", // 15 digits
    "12345678", // 8 digits
    "00000000", // 8 digits
  ];

  if (invalidPatterns.includes(cleanCode)) {
    console.log(`Invalid pattern: test barcode`);
    return false;
  }

  // Additional format-specific validation
  if (format === "ean_13" || format === "ean_reader") {
    return validateEAN13(cleanCode);
  } else if (format === "upc_a" || format === "upc_reader") {
    return validateUPCA(cleanCode);
  } else if (format === "ean_8" || format === "ean_8_reader") {
    return validateEAN8(cleanCode);
  }

  return true;
};

// Helper function to detect sequential patterns
const isSequentialPattern = (code) => {
  for (let i = 0; i < code.length - 2; i++) {
    const a = parseInt(code[i]);
    const b = parseInt(code[i + 1]);
    const c = parseInt(code[i + 2]);

    if ((b === a + 1 && c === b + 1) || (b === a - 1 && c === b - 1)) {
      let sequentialCount = 3;
      for (let j = i + 3; j < code.length; j++) {
        const next = parseInt(code[j]);
        const prev = parseInt(code[j - 1]);
        if (Math.abs(next - prev) === 1) {
          sequentialCount++;
        } else {
          break;
        }
      }
      if (sequentialCount >= code.length * 0.7) {
        return true;
      }
    }
  }
  return false;
};

// EAN-13 checksum validation
const validateEAN13 = (code) => {
  if (code.length !== 13) return false;

  const digits = code.split("").map(Number);
  const checkDigit = digits[12];

  let sum = 0;
  for (let i = 0; i < 12; i++) {
    sum += digits[i] * (i % 2 === 0 ? 1 : 3);
  }

  const calculatedCheck = (10 - (sum % 10)) % 10;
  return calculatedCheck === checkDigit;
};

// UPC-A checksum validation
const validateUPCA = (code) => {
  if (code.length !== 12) return false;

  const digits = code.split("").map(Number);
  const checkDigit = digits[11];

  let sum = 0;
  for (let i = 0; i < 11; i++) {
    sum += digits[i] * (i % 2 === 0 ? 3 : 1);
  }

  const calculatedCheck = (10 - (sum % 10)) % 10;
  return calculatedCheck === checkDigit;
};

// EAN-8 checksum validation
const validateEAN8 = (code) => {
  if (code.length !== 8) return false;

  const digits = code.split("").map(Number);
  const checkDigit = digits[7];

  let sum = 0;
  for (let i = 0; i < 7; i++) {
    sum += digits[i] * (i % 2 === 0 ? 3 : 1);
  }

  const calculatedCheck = (10 - (sum % 10)) % 10;
  return calculatedCheck === checkDigit;
};

export default function ScanPage() {
  const videoRef = useRef(null);
  const scannerRef = useRef(null);
  const { addToCart } = useCart();
  const [cameraOpen, setCameraOpen] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [stream, setStream] = useState(null);
  const [scannedItems, setScannedItems] = useState([]);
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [sizeQuantities, setSizeQuantities] = useState({});
  const [lastScannedCode, setLastScannedCode] = useState("");
  const [scanCooldown, setScanCooldown] = useState(false);
  const [lastDetectedCode, setLastDetectedCode] = useState("");
  const [lastDetectionTime, setLastDetectionTime] = useState(0);
  const [allProducts, setAllProducts] = useState([]); // Store all products for reference
  const [productsMap, setProductsMap] = useState(new Map()); // Fast lookup map
  const [toast, setToast] = useState(null);
  const [scanStatus, setScanStatus] = useState(""); // New state for scan status
  const router = useRouter();

  // Function to show toast
  const showToast = (message, type = "success") => {
    setToast({ message, type });
  };

  // Function to close toast
  const closeToast = () => {
    setToast(null);
  };

  // Fetch all products on component mount and create fast lookup map
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        console.log("Fetching products for fast lookup...");
        const res = await fetch("/api/products");
        const data = await res.json();
        const products = data.products || [];
        setAllProducts(products);

        // Create fast lookup map for instant product detection
        const productMap = new Map();
        products.forEach((product) => {
          if (product.itemCode || product.id) {
            productMap.set(product.itemCode || product.id, product);
          }
        });
        setProductsMap(productMap);
        console.log(`Loaded ${products.length} products for scanning`);
      } catch (error) {
        console.error("Error fetching products:", error);
        setAllProducts([]);
        setProductsMap(new Map());
      }
    };
    fetchProducts();
  }, []);

  // Fast product validation function
  const validateProductInDB = async (itemCode) => {
    // First check in-memory map for instant response
    if (productsMap.has(itemCode)) {
      const product = productsMap.get(itemCode);
      console.log(
        `✅ Product found in memory: ${product.title || product.website}`
      );
      return { found: true, product };
    }

    console.log(`❌ Product not found: ${itemCode}`);
    return { found: false, product: null };
  };

  // Function to get real size availability and stock info for a product
  const getSizeAvailabilityInfo = (itemCode, size, requestedQuantity) => {
    const product = productsMap.get(itemCode);

    if (!product || !product.sizes) {
      return {
        available: false,
        stock: 0,
        message: "Product not found",
        hasIssue: true,
      };
    }

    // Filter out XS and 6XL sizes (same as product page)
    const availableSize = product.sizes.find(
      (s) => s.label === size && s.label !== "XS" && s.label !== "6XL"
    );

    if (!availableSize) {
      return {
        available: false,
        stock: 0,
        message: `Size ${size} not available`,
        hasIssue: true,
      };
    }

    const currentStock = availableSize.stock || 0;

    if (currentStock === 0) {
      return {
        available: false,
        stock: 0,
        message: `Size ${size} is out of stock`,
        hasIssue: true,
      };
    }

    if (requestedQuantity > currentStock) {
      return {
        available: false, // Changed to false since we can't fulfill the full request
        stock: currentStock,
        message: `Only ${currentStock} available in size ${size}, you requested ${requestedQuantity}`,
        hasIssue: true,
      };
    }

    return {
      available: true,
      stock: currentStock,
      message: null, // No issues
      hasIssue: false,
    };
  };

  // Optimized scanner initialization for faster and more accurate scanning
  const initializeScanner = () => {
    if (scannerRef.current) {
      Quagga.init(
        {
          inputStream: {
            name: "Live",
            type: "LiveStream",
            target: scannerRef.current,
            constraints: {
              width: { min: 640, ideal: 1280, max: 1920 },
              height: { min: 480, ideal: 720, max: 1080 },
              facingMode: "environment",
              aspectRatio: { ideal: 1.777778 }, // 16:9 aspect ratio
            },
            singleChannel: false, // Use color processing for better accuracy
          },
          locator: {
            patchSize: "large", // Increased for better detection
            halfSample: true, // Enable for faster processing
          },
          numOfWorkers: navigator.hardwareConcurrency || 4, // Use available CPU cores
          frequency: 20, // Increased from 10 to 20 for faster scanning
          decoder: {
            readers: [
              "ean_reader", // EAN-13 (most common)
              "ean_8_reader", // EAN-8
              "code_128_reader", // Code 128
              "code_39_reader", // Code 39
              "upc_reader", // UPC-A/UPC-E
              "upc_e_reader", // UPC-E specifically
              "i2of5_reader", // Interleaved 2 of 5
            ],
            multiple: false,
          },
          locate: true,
          debug: {
            drawBoundingBox: false,
            showFrequency: false,
            drawScanline: false,
            showPattern: false,
          },
        },
        (err) => {
          if (err) {
            console.error("Error initializing Quagga:", err);
            showToast(
              "Failed to initialize barcode scanner. Please check camera permissions.",
              "error"
            );
            return;
          }
          console.log("Quagga initialization finished. Ready to start");
          Quagga.start();
          setScanning(true);
          setScanStatus("Scanning for barcodes...");
        }
      );

      // Enhanced detection with instant product validation
      Quagga.onDetected(async (result) => {
        const code = result.codeResult.code;
        const format = result.codeResult.format;

        console.log(`Detected code: ${code}, Format: ${format}`);

        // Prevent scanning during cooldown period
        if (scanCooldown) {
          console.log("Scan blocked due to cooldown");
          return;
        }

        // Prevent rapid duplicate scans
        const currentTime = Date.now();
        if (
          lastDetectedCode === code &&
          currentTime - lastDetectionTime < 1500
        ) {
          console.log("Duplicate scan prevented:", code);
          return;
        }

        // Enhanced validation: Accept 12-15 digit barcodes
        if (!isValidBarcode(code, format)) {
          console.log("❌ Invalid barcode format detected:", code);
          setScanStatus("Invalid barcode format");
          setTimeout(() => {
            setScanStatus("Scanning for barcodes...");
          }, 2000);
          return;
        }

        // Set detection time and code
        setLastDetectedCode(code);
        setLastDetectionTime(currentTime);
        setScanStatus("Validating product...");

        // Instant product validation
        const productValidation = await validateProductInDB(code);

        if (!productValidation.found) {
          console.log("❌ Product not found in database:", code);
          setLastScannedCode(`${code} - Product not found`);
          setScanStatus("Product not found in database");
          setTimeout(() => {
            setLastScannedCode("");
            setScanStatus("Scanning for barcodes...");
          }, 2000);
          return;
        }

        // Use callback to get current state and prevent race conditions
        setScannedItems((currentItems) => {
          // Check if product already exists in current state
          const existingItem = currentItems.find(
            (item) => item.itemCode === code
          );
          if (existingItem) {
            console.log("Product already scanned:", code);
            setLastScannedCode(`${code} (already in list)`);
            setScanStatus("Product already in list");
            setTimeout(() => {
              setLastScannedCode("");
              setScanStatus("Scanning for barcodes...");
            }, 2000);
            return currentItems;
          }

          console.log(
            `✅ Valid product found: ${
              productValidation.product.title ||
              productValidation.product.website
            }`
          );
          setLastScannedCode(code);
          setScanStatus("Product found! Adding to list...");

          // Shorter cooldown for faster scanning
          setScanCooldown(true);
          setTimeout(() => setScanCooldown(false), 1000);

          // Create new item with product details
          const newItem = {
            id: `${Date.now()}-${Math.random()}`,
            itemCode: code,
            productDetails: productValidation.product,
          };

          console.log("Successfully added new item:", code);

          // Clear the status after success
          setTimeout(() => {
            setLastScannedCode("");
            setScanStatus("Scanning for barcodes...");
          }, 2000);

          return [...currentItems, newItem];
        });
      });

      // Add visual feedback for processing
      Quagga.onProcessed((result) => {
        if (result) {
          const drawingCtx = Quagga.canvas.ctx.overlay;
          const drawingCanvas = Quagga.canvas.dom.overlay;

          if (result.boxes) {
            drawingCtx.clearRect(
              0,
              0,
              parseInt(drawingCanvas.getAttribute("width")),
              parseInt(drawingCanvas.getAttribute("height"))
            );
            result.boxes
              .filter((box) => box !== result.box)
              .forEach((box) => {
                Quagga.ImageDebug.drawPath(box, { x: 0, y: 1 }, drawingCtx, {
                  color: "green",
                  lineWidth: 2,
                });
              });
          }

          if (result.box) {
            Quagga.ImageDebug.drawPath(result.box, { x: 0, y: 1 }, drawingCtx, {
              color: "blue",
              lineWidth: 2,
            });
          }

          if (result.codeResult && result.codeResult.code) {
            Quagga.ImageDebug.drawPath(
              result.line,
              { x: "x", y: "y" },
              drawingCtx,
              { color: "red", lineWidth: 3 }
            );
          }
        }
      });
    }
  };

  // Remove item from scanned list
  const handleRemoveItem = (itemId) => {
    setScannedItems((prev) => prev.filter((item) => item.id !== itemId));
  };

  // Toggle size selection globally
  const handleSizeToggle = (size) => {
    setSelectedSizes((prev) => {
      if (prev.includes(size)) {
        // Remove size and its quantity
        setSizeQuantities((q) => {
          const newQ = { ...q };
          delete newQ[size];
          return newQ;
        });
        return prev.filter((s) => s !== size);
      } else {
        setSizeQuantities((q) => ({ ...q, [size]: 1 }));
        return [...prev, size];
      }
    });
  };

  // Increment quantity for a size
  const handleIncrement = (size) => {
    setSizeQuantities((prev) => ({ ...prev, [size]: (prev[size] || 1) + 1 }));
  };

  // Decrement quantity for a size (min 1)
  const handleDecrement = (size) => {
    setSizeQuantities((prev) => {
      if (!prev[size] || prev[size] <= 1) return prev;
      return { ...prev, [size]: prev[size] - 1 };
    });
  };

  // Open camera with enhanced error handling
  const handleOpenCamera = async () => {
    try {
      setCameraOpen(true);
      setLastScannedCode("");
      setScanStatus("");

      // Check for camera permissions
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
      });
      stream.getTracks().forEach((track) => track.stop()); // Stop the test stream

      // Initialize scanner after successful permission check
      setTimeout(() => {
        initializeScanner();
      }, 100);
    } catch (error) {
      console.error("Camera access denied:", error);
      showToast(
        "Camera access is required for barcode scanning. Please enable camera permissions.",
        "error"
      );
      setCameraOpen(false);
    }
  };

  // Stop camera and scanner with cleanup
  const handleCloseCamera = () => {
    setCameraOpen(false);
    setScanning(false);
    setLastScannedCode("");
    setScanStatus("");

    try {
      if (Quagga && typeof Quagga.stop === "function") {
        Quagga.stop();
      }
    } catch (error) {
      console.error("Error stopping Quagga:", error);
    }

    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
      setStream(null);
    }
  };

  const handleAddToCart = async () => {
    if (!scannedItems.length) {
      showToast("No items to add!", "error");
      return;
    }

    if (!selectedSizes.length) {
      showToast("Please select at least one size!", "error");
      return;
    }

    const unavailableItems = [];
    const notFoundItems = [];
    let totalItemsAdded = 0;
    const addedItems = [];

    try {
      // Process each scanned item
      for (const item of scannedItems) {
        const productDetails = item.productDetails;

        if (!productDetails) {
          console.warn(`Product not found for itemCode: ${item.itemCode}`);
          notFoundItems.push({
            itemCode: item.itemCode,
            reason: "Product not found in our inventory",
          });
          continue;
        }

        // Create selectedSizes object for this product - ADD ALL SIZES REGARDLESS OF AVAILABILITY
        const selectedSizesForProduct = {};

        selectedSizes.forEach((size) => {
          const requestedQuantity = sizeQuantities[size] || 1;
          const sizeInfo = getSizeAvailabilityInfo(
            item.itemCode,
            size,
            requestedQuantity
          );

          // Add to cart regardless of availability
          selectedSizesForProduct[size] = requestedQuantity;
          totalItemsAdded += requestedQuantity;
          addedItems.push({
            itemCode: item.itemCode,
            title: productDetails.title || productDetails.website,
            size,
            quantity: requestedQuantity,
            available: sizeInfo.available && !sizeInfo.hasIssue,
          });

          // Track unavailable items for warning message
          if (!sizeInfo.available || sizeInfo.hasIssue) {
            unavailableItems.push({
              itemCode: item.itemCode,
              title: productDetails.title || productDetails.website,
              size: size,
              quantity: requestedQuantity,
              reason: sizeInfo.message,
            });
          }
        });

        // Add to cart - now always adding since we include all sizes
        if (Object.keys(selectedSizesForProduct).length > 0) {
          addToCart(productDetails, selectedSizesForProduct);
        }
      }

      // Show appropriate toasts based on what happened
      if (notFoundItems.length > 0 && totalItemsAdded === 0) {
        // All items were not found
        showToast(
          `${notFoundItems.length} scanned products not found in inventory. Please check item codes.`,
          "error"
        );
        return;
      } else if (totalItemsAdded > 0) {
        // Items were added (regardless of not found items)
        showToast(
          `Successfully added ${totalItemsAdded} items to cart!`,
          "success"
        );
      }

      // Clear everything after adding to cart (only if some items were added)
      if (totalItemsAdded > 0) {
        setScannedItems([]);
        setSelectedSizes([]);
        setSizeQuantities({});

        // Redirect to cart page
        setTimeout(() => {
          router.push("/cart");
        }, 2000);
      } else {
        // If no items were added, just remove the not found items from the list
        setScannedItems((prev) =>
          prev.filter(
            (item) => !notFoundItems.some((nf) => nf.itemCode === item.itemCode)
          )
        );
      }
    } catch (error) {
      console.error("Error adding bulk items to cart:", error);
      showToast("Error adding items to cart. Please try again.", "error");
    }
  };

  // Reset duplicate detection timer
  useEffect(() => {
    const timer = setTimeout(() => {
      setLastDetectedCode("");
      setLastDetectionTime(0);
    }, 5000);

    return () => clearTimeout(timer);
  }, [lastDetectedCode]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      try {
        if (Quagga && typeof Quagga.stop === "function") {
          Quagga.stop();
        }
      } catch (error) {
        console.error("Error stopping Quagga during cleanup:", error);
      }

      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
    };
  }, [stream]);

  return (
    <div className="bg-[#F8F8F8] min-h-screen flex flex-col font-montserrat">
      <SolidHeader />

      {/* Toast notification */}
      {toast && (
        <Toast message={toast.message} type={toast.type} onClose={closeToast} />
      )}

      <main className="flex-1 flex flex-col items-center w-full px-1 sm:px-4 pt-4 sm:pt-6 pb-8 sm:pb-10">
        <div className="w-full max-w-xs sm:max-w-2xl bg-yellow-100 border-l-4 border-yellow-500 text-yellow-900 p-2 sm:p-4 mb-4 sm:mb-6 rounded text-xs sm:text-base">
          <strong>Note:</strong> This scan page is for salespersons only. If you
          are a user, please use the{" "}
          <Link href="/scan/user" className="underline text-blue-700">
            User Scan Page
          </Link>
          .
        </div>

        <div className="w-full max-w-xs sm:max-w-2xl bg-white rounded-xl shadow-lg p-2 sm:p-8 flex flex-col items-center fade-in-up">
          <h1 className="text-base sm:text-2xl md:text-3xl font-bold mb-2 sm:mb-4 text-center text-[#021137] tracking-tight">
            Scan Products for Bulk Order
          </h1>

          {/* Products loaded indicator */}
          {/* {allProducts.length > 0 && (
            <div className="w-full max-w-xs sm:max-w-md mb-4 p-2 bg-green-50 border border-green-200 rounded text-center">
              <p className="text-green-700 text-sm">
                ✅ {allProducts.length} products loaded for instant scanning
              </p>
            </div>
          )} */}

          {/* Camera Section */}
          {!cameraOpen ? (
            <div className="flex flex-col items-center mb-6">
              <button
                onClick={handleOpenCamera}
                className="bg-[#021137] hover:bg-[#021137]/80 text-white rounded-full p-4 mb-2 shadow-lg transition-colors"
                aria-label="Open Camera"
              >
                <FaCamera className="w-8 h-8" />
              </button>
              <p className="text-gray-600 text-center text-sm">
                Tap to start scanning barcodes
              </p>
            </div>
          ) : (
            <div className="w-full flex flex-col items-center mb-6">
              {/* Scanner container */}
              <div className="relative w-full max-w-xs sm:max-w-md">
                <div
                  ref={scannerRef}
                  className="w-full h-64 bg-black rounded-lg overflow-hidden border-2 border-gray-300"
                />

                {/* Enhanced scanning overlay with corner guides */}
                <div className="absolute inset-0 rounded-lg pointer-events-none">
                  {/* Corner guides */}
                  <div className="absolute top-4 left-4 w-6 h-6 border-l-3 border-t-3 border-green-400"></div>
                  <div className="absolute top-4 right-4 w-6 h-6 border-r-3 border-t-3 border-green-400"></div>
                  <div className="absolute bottom-4 left-4 w-6 h-6 border-l-3 border-b-3 border-green-400"></div>
                  <div className="absolute bottom-4 right-4 w-6 h-6 border-r-3 border-b-3 border-green-400"></div>

                  {/* Center scanning area */}
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 h-20">
                    <div className="border-2 border-red-500 w-full h-full animate-pulse rounded"></div>
                    <p className="text-white text-center mt-2 text-xs bg-black bg-opacity-70 rounded px-2 py-1">
                      Position barcode in the red frame
                    </p>
                  </div>
                </div>
              </div>

              {/* Enhanced scanner status */}
              <div className="mt-3 text-center">
                {scanning && !scanCooldown && scanStatus && (
                  <p className="text-blue-600 font-semibold text-sm flex items-center justify-center gap-2">
                    <span className="animate-spin w-3 h-3 border-2 border-blue-600 border-t-transparent rounded-full"></span>
                    {scanStatus}
                  </p>
                )}

                {scanCooldown && (
                  <p className="text-orange-600 font-semibold text-sm">
                    ⏳ Processing scan...
                  </p>
                )}

                {lastScannedCode && (
                  <p
                    className={`font-semibold text-sm mt-1 ${
                      lastScannedCode.includes("already") ||
                      lastScannedCode.includes("not found")
                        ? "text-red-600"
                        : "text-green-600"
                    }`}
                  >
                    {lastScannedCode.includes("already") ||
                    lastScannedCode.includes("not found")
                      ? "❌ " + lastScannedCode
                      : "✅ Added: " + lastScannedCode}
                  </p>
                )}
              </div>

              {/* Close camera button */}
              <button
                onClick={handleCloseCamera}
                className="bg-[#021137] hover:bg-[#021137]/80 text-white px-4 py-2 rounded-lg shadow font-semibold transition-colors mt-3"
              >
                Close Camera
              </button>
            </div>
          )}

          {/* Size Multi-Select Area */}
          <div className="w-full max-w-xs sm:max-w-md mb-6">
            <p className="mb-3 font-medium text-[#021137]">
              Select sizes for bulk order:
            </p>
            <div className="flex flex-wrap gap-2 mb-3">
              {SIZES.map((size) => {
                const selected = selectedSizes.includes(size);
                return (
                  <button
                    key={size}
                    type="button"
                    className={`w-12 h-9 border rounded text-sm font-medium transition-colors duration-150 ${
                      selected
                        ? "border-[#021137] bg-[#021137] text-white"
                        : "border-[#021137] bg-white text-[#021137] hover:bg-[#021137]/10"
                    }`}
                    onClick={() => handleSizeToggle(size)}
                  >
                    {size}
                  </button>
                );
              })}
            </div>

            {/* Per-size quantity counters */}
            {selectedSizes.length > 0 && (
              <div className="flex flex-wrap gap-3 items-center">
                {selectedSizes.map((size) => (
                  <div
                    key={size}
                    className="flex items-center gap-1 bg-gray-100 rounded px-2 py-1"
                  >
                    <span className="font-semibold text-[#021137] mr-1">
                      {size}
                    </span>
                    <button
                      type="button"
                      className="w-7 h-7 rounded bg-[#021137] hover:bg-[#021137]/80 text-white text-lg font-bold flex items-center justify-center"
                      onClick={() => handleDecrement(size)}
                      aria-label="Decrease quantity"
                    >
                      -
                    </button>
                    <span className="w-5 text-center text-[#021137]">
                      {sizeQuantities[size]}
                    </span>
                    <button
                      type="button"
                      className="w-7 h-7 rounded bg-[#021137] hover:bg-[#021137]/80 text-white text-lg font-bold flex items-center justify-center"
                      onClick={() => handleIncrement(size)}
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Scanned Items List */}
          <div className="w-full max-w-xs sm:max-w-md bg-[#F8F8F8] rounded-lg shadow-inner p-4 mb-6">
            <h2 className="text-lg font-semibold mb-3 text-[#021137]">
              Scanned Items ({scannedItems.length})
            </h2>
            {scannedItems.length === 0 ? (
              <p className="text-gray-500 text-center py-4">
                No items scanned yet.
              </p>
            ) : (
              <ul className="flex flex-col gap-3 max-h-60 overflow-y-auto">
                {scannedItems.map((item) => (
                  <li
                    key={item.id}
                    className="bg-white rounded p-3 shadow-sm border"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex flex-col">
                        <span className="font-medium text-[#021137] text-sm">
                          {item.itemCode}
                        </span>
                        {item.productDetails && (
                          <span className="text-xs text-gray-600 mt-1">
                            {item.productDetails.title ||
                              item.productDetails.website}
                          </span>
                        )}
                        {/* Show product found status */}
                        {/* <span className="text-xs text-green-600 mt-1 flex items-center">
                          ✅ Product verified in database
                        </span> */}
                      </div>
                      <button
                        onClick={() => handleRemoveItem(item.id)}
                        className="text-[#021137] hover:text-[#021137]/70 p-1"
                        aria-label="Remove item"
                      >
                        <FaTrash className="w-3 h-3" />
                      </button>
                    </div>

                    {/* Show message when no sizes selected */}
                    {selectedSizes.length === 0 && (
                      <div className="text-xs text-gray-500 mt-2">
                        Select sizes above to proceed with bulk order
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Add to Cart Button */}
          <button
            onClick={handleAddToCart}
            disabled={!scannedItems.length || !selectedSizes.length}
            className={`w-full max-w-xs sm:max-w-md px-6 py-3 rounded-lg font-semibold shadow transition-colors text-lg ${
              scannedItems.length && selectedSizes.length
                ? "bg-[#021137] hover:bg-[#021137]/80 text-white"
                : "bg-gray-300 text-gray-500 cursor-not-allowed"
            }`}
          >
            Add Bulk Order to Cart
          </button>

          {(!scannedItems.length || !selectedSizes.length) && (
            <p className="text-gray-500 text-xs mt-2 text-center">
              {!scannedItems.length
                ? "Scan items first"
                : "Select at least one size for the bulk order"}
            </p>
          )}
        </div>
      </main>
      <Footer />
      <QuickEnquiry />
    </div>
  );
}
