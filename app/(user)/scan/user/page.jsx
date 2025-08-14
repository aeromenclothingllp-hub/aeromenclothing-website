"use client";
import React, { useRef, useState, useEffect } from "react";
import SolidHeader from "@/components/shared/SolidHeader";
import Footer from "@/components/shared/Footer";
import QuickEnquiry from "@/components/shared/QuickEnquiry";
import { FaCamera } from "react-icons/fa";
import { useRouter } from "next/navigation";

// Install this library: npm install quagga
import Quagga from "quagga";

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

  const router = useRouter();

  // Fetch all products on mount
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("/api/products");
        const data = await res.json();
        const products = data.products || [];
        const productMap = new Map();
        products.forEach((product) => {
          if (product.itemCode || product.id) {
            productMap.set(product.itemCode || product.id, product);
          }
        });
        setProductsMap(productMap);
      } catch (error) {
        setProductsMap(new Map());
      }
    };
    fetchProducts();
  }, []);

  // Validate product in DB
  const validateProductInDB = (itemCode) => {
    if (productsMap.has(itemCode)) {
      return { found: true, product: productsMap.get(itemCode) };
    }
    return { found: false, product: null };
  };

  // Optimized scanner initialization with better performance settings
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
              facingMode: "environment", // Use back camera
              aspectRatio: { ideal: 1.777778 }, // 16:9 aspect ratio
            },
            singleChannel: false, // Use color processing for better accuracy
          },
          locator: {
            patchSize: "large", // Changed from medium to large for better detection
            halfSample: true, // Enable half sampling for faster processing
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
            alert(
              "Failed to initialize barcode scanner. Please check camera permissions and ensure you're using HTTPS."
            );
            return;
          }
          console.log("Quagga initialization finished. Ready to start");
          Quagga.start();
          setScanning(true);
        }
      );

      // Instant detection and redirect on first valid scan
      Quagga.onDetected((result) => {
        const code = result.codeResult.code;
        const format = result.codeResult.format;

        console.log("Code detected:", code, "Format:", format);

        // Prevent duplicate scans of the same code within 2 seconds
        const currentTime = Date.now();
        if (
          lastDetectedCode === code &&
          currentTime - lastDetectionTime < 2000
        ) {
          console.log("Duplicate scan prevented:", code);
          return;
        }

        // Validate barcode and redirect immediately if valid
        if (isValidBarcode(code, format)) {
          setScannedCode(code);
          setLastDetectedCode(code);
          setLastDetectionTime(currentTime);

          // Validate in DB
          const productValidation = validateProductInDB(code);

          if (!productValidation.found) {
            setScanStatus("❌ Product not found in database");
            setLastScannedCode(`${code} - Not found`);
            setTimeout(() => {
              setScanStatus("");
              setLastScannedCode("");
            }, 2000);
            return;
          }

          setScanStatus("✅ Product found!");
          setLastScannedCode(`${code} - Product found`);
          setTimeout(() => {
            setScanStatus("");
            setLastScannedCode("");
            // Redirect if you want, or just show status
            router.push(`/ProductPage/${code}`);
          }, 1000);

          Quagga.stop();
          setScanning(false);
        } else {
          setScanStatus("Invalid barcode, continuing scan...");
        }
      });

      // Additional event listener for processed frames to improve performance
      Quagga.onProcessed((result) => {
        if (result) {
          // Optional: Add visual feedback for processing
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

  // Enhanced barcode validation with better pattern recognition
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

    // Reject obviously invalid patterns
    // All same digits
    if (/^(\d)\1+$/.test(cleanCode)) {
      console.log(`Invalid pattern: all same digits`);
      return false;
    }

    // Sequential patterns (123456... or 987654...)
    if (isSequentialPattern(cleanCode)) {
      console.log(`Invalid pattern: sequential digits`);
      return false;
    }

    // Common test patterns
    const invalidPatterns = [
      "000000000000",
      "0000000000000",
      "00000000000000",
      "000000000000000",
      "123456789012",
      "1234567890123",
      "12345678901234",
      "123456789012345",
      "12345678",
      "00000000",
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

  // Open camera with enhanced error handling
  const handleOpenCamera = async () => {
    try {
      setCameraOpen(true);
      setScannedCode("");
      setLastDetectedCode("");
      setLastDetectionTime(0);
      // setDetectionAttempts({});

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

  // Stop camera with cleanup
  const handleCloseCamera = () => {
    setCameraOpen(false);
    setScanning(false);
    setScannedCode("");
    setLastDetectedCode("");
    setLastDetectionTime(0);

    try {
      if (Quagga) {
        Quagga.stop();
      }
    } catch (e) {
      console.warn("Quagga stop error:", e);
    }
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (Quagga) {
        Quagga.stop();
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

          {!cameraOpen ? (
            <div className="flex flex-col items-center">
              <button
                onClick={handleOpenCamera}
                className="bg-[#021137] hover:bg-[#021137]/80 text-white rounded-full p-6 mb-4 shadow-lg transition-colors transform hover:scale-105"
                aria-label="Open Camera"
              >
                <FaCamera className="w-10 h-10" />
              </button>
              <p className="text-[#021137] text-center">
                Tap to open camera and scan product barcode
              </p>
              <div className="mt-4 text-xs text-gray-600 text-center">
                <p>• Hold your device steady</p>
                <p>• Ensure good lighting</p>
                <p>• Position barcode in frame</p>
              </div>
            </div>
          ) : (
            <div className="w-full flex flex-col items-center mb-4">
              {/* Enhanced scanner container */}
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
                {scanning && !scannedCode && (
                  <div className="text-[#021137] font-semibold">
                    <div className="flex items-center justify-center gap-2">
                      <div className="animate-spin w-5 h-5 border-2 border-[#021137] border-t-transparent rounded-full"></div>
                      <span>Scanning for barcode...</span>
                    </div>
                  </div>
                )}

                {scanStatus && (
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
