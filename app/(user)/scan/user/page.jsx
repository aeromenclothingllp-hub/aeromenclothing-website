"use client";
import React, { useRef, useState, useEffect } from "react";
import SolidHeader from "@/components/shared/SolidHeader";
import Footer from "@/components/shared/Footer";
import QuickEnquiry from "@/components/shared/QuickEnquiry";
import { FaCamera } from "react-icons/fa";
import { useRouter } from "next/navigation";

// Install this library: npm install quagga
import Quagga from "quagga";

// Simplified barcode validation (same as bulk scan page)
const isValidBarcode = (code, format) => {
  const cleanCode = code.trim().replace(/[^0-9]/g, "");

  // Basic length check (12-15 digits) - same as bulk scan
  if (!cleanCode || cleanCode.length < 12 || cleanCode.length > 15) {
    console.log(`Invalid length: ${cleanCode.length} digits`);
    return false;
  }

  // Must be all digits
  if (!/^\d+$/.test(cleanCode)) {
    console.log(`Invalid format: contains non-numeric characters`);
    return false;
  }

  // Reject only obvious test patterns (simplified list)
  const invalidPatterns = [
    "000000000000",
    "0000000000000",
    "00000000000000",
    "000000000000000",
    "123456789012",
    "1234567890123",
    "12345678901234",
    "123456789012345",
  ];

  if (invalidPatterns.includes(cleanCode)) {
    console.log(`Invalid pattern: test barcode`);
    return false;
  }

  return true;
};

export default function UserScanPage() {
  const videoRef = useRef(null);
  const scannerRef = useRef(null);
  const [cameraOpen, setCameraOpen] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [scannedCode, setScannedCode] = useState("");
  const [lastDetectedCode, setLastDetectedCode] = useState("");
  const [lastDetectionTime, setLastDetectionTime] = useState(0);
  const [productsMap, setProductsMap] = useState(new Map());
  const [scanStatus, setScanStatus] = useState("");
  const [lastScannedCode, setLastScannedCode] = useState("");
  const [productsLoaded, setProductsLoaded] = useState(false);

  const router = useRouter();

  // Enhanced product fetching with better error handling and logging
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        console.log("🔄 Fetching products for user scanning...");
        console.log("Current URL:", window.location.href);
        console.log(
          "API URL will be:",
          `${window.location.origin}/api/products`
        );

        const res = await fetch("/api/products", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            "Cache-Control": "no-cache",
          },
        });

        console.log("API Response status:", res.status);
        console.log("API Response ok:", res.ok);

        if (!res.ok) {
          throw new Error(`API responded with status: ${res.status}`);
        }

        const data = await res.json();
        console.log("API Response data keys:", Object.keys(data));
        console.log("Products array length:", data.products?.length || 0);

        const products = data.products || [];
        const productMap = new Map();

        let mappedCount = 0;
        products.forEach((product, index) => {
          // More comprehensive product mapping
          const itemCode = product.itemCode || product.id || product._id;
          if (itemCode) {
            productMap.set(itemCode.toString(), product);
            productMap.set(itemCode, product); // Also store as original type
            mappedCount++;

            // Log first few products for debugging
            if (index < 3) {
              console.log(`Product ${index}:`, {
                itemCode: itemCode,
                title: product.title,
                website: product.website,
                id: product.id,
                _id: product._id,
              });
            }
          }
        });

        setProductsMap(productMap);
        setProductsLoaded(true);
        console.log(`✅ Successfully loaded ${products.length} products`);
        console.log(`✅ Mapped ${mappedCount} products with valid item codes`);
        console.log(
          "Sample mapped keys:",
          Array.from(productMap.keys()).slice(0, 5)
        );
      } catch (error) {
        console.error("❌ Error fetching products:", error);
        console.error("Error details:", error.message);
        setProductsMap(new Map());
        setProductsLoaded(false);

        // Show user-friendly error
        setScanStatus("⚠️ Error loading product database");
        setTimeout(() => {
          setScanStatus("Please refresh the page and try again");
        }, 2000);
      }
    };
    fetchProducts();
  }, []);

  // Enhanced product validation with better logging
  const validateProductInDB = (itemCode) => {
    console.log("🔍 PRODUCT VALIDATION DEBUG:");
    console.log("Searching for itemCode:", itemCode);
    console.log("ItemCode type:", typeof itemCode);
    console.log("Products loaded:", productsLoaded);
    console.log("ProductsMap size:", productsMap.size);

    // Try multiple variations of the itemCode
    const variations = [
      itemCode,
      itemCode.toString(),
      itemCode.trim(),
      itemCode.trim().toString(),
    ];

    for (const variation of variations) {
      if (productsMap.has(variation)) {
        const product = productsMap.get(variation);
        console.log(`✅ Product found with variation "${variation}":`, {
          title: product.title,
          website: product.website,
          itemCode: product.itemCode,
          id: product.id,
        });
        return { found: true, product };
      }
    }

    // Debug: Show some sample keys from the map
    const sampleKeys = Array.from(productsMap.keys()).slice(0, 10);
    console.log("Sample product keys in map:", sampleKeys);
    console.log(`❌ Product not found for any variation of: ${itemCode}`);

    return { found: false, product: null };
  };

  // Simplified scanner initialization (same settings as bulk scan page)
  const initializeScanner = () => {
    // Check if products are loaded before initializing
    if (!productsLoaded) {
      console.log("⏳ Products not loaded yet, waiting...");
      setScanStatus("Loading product database...");
      setTimeout(() => {
        if (productsLoaded) {
          initializeScanner();
        } else {
          setScanStatus("❌ Failed to load products. Please refresh.");
        }
      }, 2000);
      return;
    }

    if (scannerRef.current) {
      console.log(
        "🎯 Initializing scanner with",
        productsMap.size,
        "products loaded"
      );

      Quagga.init(
        {
          inputStream: {
            name: "Live",
            type: "LiveStream",
            target: scannerRef.current,
            constraints: {
              width: { min: 640, ideal: 1280, max: 1920 },
              height: { min: 480, ideal: 720, max: 1080 },
              facingMode: "environment", // Use back camera
              aspectRatio: { ideal: 1.777778 }, // 16:9 aspect ratio
            },
            singleChannel: false, // Use color processing for better accuracy
          },
          locator: {
            patchSize: "large", // Same as bulk scan
            halfSample: true, // Enable half sampling for faster processing
          },
          numOfWorkers: navigator.hardwareConcurrency || 4, // Use available CPU cores
          frequency: 20, // Same as bulk scan - increased for faster scanning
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
            alert(
              "Failed to initialize barcode scanner. Please check camera permissions and ensure you're using HTTPS."
            );
            return;
          }
          console.log("Quagga initialization finished. Ready to start");
          Quagga.start();
          setScanning(true);
          setScanStatus("Scanning for barcodes...");
        }
      );

      // Enhanced detection logic with better logging
      Quagga.onDetected((result) => {
        const code = result.codeResult.code;
        const format = result.codeResult.format;

        console.log("=== USER SCAN DEBUG ===");
        console.log("Code detected:", code, "Format:", format);
        console.log("Code type:", typeof code);
        console.log("Products loaded:", productsLoaded);
        console.log("Products map size:", productsMap.size);
        console.log("Direct map check:", productsMap.has(code));

        // Show first few keys for comparison
        const sampleKeys = Array.from(productsMap.keys()).slice(0, 5);
        console.log("Sample product keys:", sampleKeys);
        console.log("=======================");

        // Prevent duplicate scans of the same code within 2 seconds
        const currentTime = Date.now();
        if (
          lastDetectedCode === code &&
          currentTime - lastDetectionTime < 2000
        ) {
          console.log("Duplicate scan prevented:", code);
          return;
        }

        // Check if products are loaded
        if (!productsLoaded || productsMap.size === 0) {
          console.log("❌ Products not loaded or empty");
          setScanStatus("⚠️ Product database not ready");
          setTimeout(() => {
            setScanStatus("Scanning for barcodes...");
          }, 2000);
          return;
        }

        // Simplified validation (same as bulk scan)
        if (!isValidBarcode(code, format)) {
          console.log("❌ Invalid barcode format detected:", code);
          setScanStatus("Invalid barcode format");
          setTimeout(() => {
            setScanStatus("Scanning for barcodes...");
          }, 2000);
          return;
        }

        setScannedCode(code);
        setLastDetectedCode(code);
        setLastDetectionTime(currentTime);

        // Enhanced product validation with more logging
        console.log("🔍 Starting product validation for:", code);
        const productValidation = validateProductInDB(code);

        if (!productValidation.found) {
          console.log("❌ Product not found in database:", code);
          setScanStatus("❌ Product not found in database");
          setLastScannedCode(`${code} - Not found`);
          setTimeout(() => {
            setScanStatus("Scanning for barcodes...");
            setLastScannedCode("");
          }, 3000);
          return;
        }

        // Product found - show success and redirect after delay
        console.log(
          `✅ Valid product found: ${
            productValidation.product.title || productValidation.product.website
          }`
        );
        setScanStatus("✅ Product found! Redirecting...");
        setLastScannedCode(`${code} - Product found`);

        // Stop scanning immediately
        try {
          Quagga.stop();
          setScanning(false);
        } catch (e) {
          console.warn("Quagga stop error:", e);
        }

        // Redirect after showing success message
        setTimeout(() => {
          setScanStatus("");
          setLastScannedCode("");
          router.push(`/ProductPage/${code}`);
        }, 1500); // Reduced delay from 2000ms to 1500ms
      });

      // Visual feedback for processing (same as bulk scan page)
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

  // Enhanced camera opening with product loading check
  const handleOpenCamera = async () => {
    try {
      // Check if products are loaded first
      if (!productsLoaded || productsMap.size === 0) {
        alert(
          "Product database is still loading. Please wait a moment and try again."
        );
        return;
      }

      setCameraOpen(true);
      setScannedCode("");
      setLastDetectedCode("");
      setLastDetectionTime(0);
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
      alert(
        "Camera access is required for barcode scanning. Please enable camera permissions and try again."
      );
      setCameraOpen(false);
    }
  };

  // Stop camera with cleanup (same as bulk scan)
  const handleCloseCamera = () => {
    setCameraOpen(false);
    setScanning(false);
    setScannedCode("");
    setLastDetectedCode("");
    setLastDetectionTime(0);
    setScanStatus("");

    try {
      if (Quagga && typeof Quagga.stop === "function") {
        Quagga.stop();
      }
    } catch (e) {
      console.warn("Quagga stop error:", e);
    }
  };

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
    };
  }, []);

  return (
    <div className="bg-[#F8F8F8] min-h-screen flex flex-col font-montserrat">
      <SolidHeader />
      <main className="flex-1 flex flex-col items-center w-full px-2 sm:px-4 pt-6 pb-10">
        <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-6 flex flex-col items-center fade-in-up">
          <h1 className="text-2xl md:text-3xl font-bold mb-6 text-center text-[#021137] tracking-tight">
            Scan Product Barcode
          </h1>

          {/* Product loading status */}
          {!productsLoaded && (
            <div className="w-full p-4 mb-4 bg-blue-100 border border-blue-300 rounded-lg">
              <div className="flex items-center gap-2 text-blue-800">
                <div className="animate-spin w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full"></div>
                <span>Loading product database...</span>
              </div>
            </div>
          )}

          {/* {productsLoaded && (
            <div className="w-full p-2 mb-4 bg-green-100 border border-green-300 rounded-lg text-center">
              <span className="text-green-800 text-sm">
                ✅ {productsMap.size} products loaded and ready
              </span>
            </div>
          )} */}

          {!cameraOpen ? (
            <div className="flex flex-col items-center">
              <button
                onClick={handleOpenCamera}
                disabled={!productsLoaded}
                className={`rounded-full p-6 mb-4 shadow-lg transition-colors transform hover:scale-105 ${
                  productsLoaded
                    ? "bg-[#021137] hover:bg-[#021137]/80 text-white"
                    : "bg-gray-400 text-gray-600 cursor-not-allowed"
                }`}
                aria-label="Open Camera"
              >
                <FaCamera className="w-10 h-10" />
              </button>
              <p className="text-[#021137] text-center">
                {productsLoaded
                  ? "Tap to open camera and scan product barcode"
                  : "Please wait for products to load..."}
              </p>
              <div className="mt-4 text-xs text-gray-600 text-center">
                <p>• Hold your device steady</p>
                <p>• Ensure good lighting</p>
                <p>• Position barcode in frame</p>
              </div>
            </div>
          ) : (
            <div className="w-full flex flex-col items-center mb-4">
              {/* Scanner container (same as bulk scan) */}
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

              {/* Enhanced status indicators */}
              <div className="mt-4 text-center">
                {scanning && !scannedCode && scanStatus && (
                  <div className="text-[#021137] font-semibold">
                    <div className="flex items-center justify-center gap-2">
                      <div className="animate-spin w-5 h-5 border-2 border-[#021137] border-t-transparent rounded-full"></div>
                      <span>{scanStatus}</span>
                    </div>
                  </div>
                )}

                {scanStatus && (scannedCode || lastScannedCode) && (
                  <div className="text-[#021137] font-semibold">
                    <p
                      className={
                        scanStatus.startsWith("✅")
                          ? "text-green-600 text-lg"
                          : "text-red-600 text-lg"
                      }
                    >
                      {scanStatus}
                    </p>
                    {lastScannedCode && (
                      <p className="text-sm text-[#021137] font-mono bg-gray-100 p-2 rounded mt-2">
                        {lastScannedCode}
                      </p>
                    )}
                  </div>
                )}
              </div>

              {/* Control buttons */}
              <div className="flex gap-3 mt-4">
                <button
                  onClick={handleCloseCamera}
                  className="bg-gray-900 hover:bg-gray-700 text-white px-6 py-2 rounded-lg shadow font-semibold transition-colors"
                >
                  Close Camera
                </button>
              </div>
            </div>
          )}

          <div className="mt-6 text-center">
            <p className="text-[#021137] text-sm mb-2">
              Point your camera at the product barcode
            </p>
          </div>
        </div>
      </main>
      <Footer />
      <QuickEnquiry />
    </div>
  );
}
