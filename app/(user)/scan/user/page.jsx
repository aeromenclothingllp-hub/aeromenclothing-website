"use client";
import React, { useRef, useState, useEffect, useCallback } from "react";
import SolidHeader from "@/components/shared/SolidHeader";
import Footer from "@/components/shared/Footer";
import QuickEnquiry from "@/components/shared/QuickEnquiry";
import { FaCamera, FaCheckCircle, FaTimesCircle, FaExclamationTriangle } from "react-icons/fa";
import { useRouter } from "next/navigation";
import Quagga from "@ericblade/quagga2";
import { playScanSuccessFeedback } from "@/lib/scanFeedback";

// Precompiled patterns for faster validation
const INVALID_PATTERNS = new Set([
  "000000000000",
  "0000000000000",
  "00000000000000",
  "000000000000000",
  "123456789012",
  "1234567890123",
  "12345678901234",
  "123456789012345",
]);

const isValidBarcode = (code) => {
  const cleanCode = code.trim().replace(/[^0-9]/g, "");
  return (
    cleanCode.length >= 12 &&
    cleanCode.length <= 15 &&
    /^\d+$/.test(cleanCode) &&
    !INVALID_PATTERNS.has(cleanCode)
  );
};

// Optimized scanner configuration for Quagga2
const SCANNER_CONFIG = {
  inputStream: {
    name: "Live",
    type: "LiveStream",
    constraints: {
      width: { min: 480, ideal: 1280, max: 1920 },
      height: { min: 320, ideal: 720, max: 1080 },
      facingMode: "environment",
      aspectRatio: { ideal: 1.777778 },
    },
    singleChannel: false,
  },
  locator: {
    patchSize: "large",
    halfSample: true,
  },
  frequency: 30, // Increased for faster detection
  decoder: {
    readers: [
      "ean_reader", // Primary - most common
      "code_128_reader",
      "upc_reader",
      "ean_8_reader",
      "code_39_reader",
      "upc_e_reader",
    ],
    multiple: false,
  },
  locate: true,
  debug: false, // Disable debug for better performance
};

export default function UserScanPage() {
  const scannerRef = useRef(null);
  const detectionTimeoutRef = useRef(null);
  const lastDetection = useRef({ code: "", time: 0 });
  const isProcessingRef = useRef(false);
  const router = useRouter();

  const [cameraOpen, setCameraOpen] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [scanStatus, setScanStatus] = useState("");
  const [lastScannedCode, setLastScannedCode] = useState("");
  const [scanLocked, setScanLocked] = useState(false);

  // Product cache for instant lookups (background)
  const productCache = useRef(new Map());

  // Load all products on mount (background, no UI)
  useEffect(() => {
    const loadProducts = async () => {
      try {
        const res = await fetch("/api/products");
        const data = await res.json();
        if (data.success && data.products) {
          data.products.forEach((product) => {
            const itemCode = product.itemCode || product.id;
            if (itemCode) {
              productCache.current.set(itemCode, product);
            }
          });
        }
      } catch (error) {
        // Silent fail, no UI
      }
    };
    loadProducts();
  }, []);

  // Instant product validation using cache
  const validateProduct = useCallback((itemCode) => {
    if (productCache.current.has(itemCode)) {
      return { found: true, product: productCache.current.get(itemCode) };
    }
    return { found: false, product: null };
  }, []);

  // Optimized detection handler
  const handleDetection = useCallback(
    async (result) => {
      if (scanLocked || isProcessingRef.current) return;

      const code = result.codeResult.code;
      const currentTime = Date.now();

      // Prevent duplicate scans within 1.5 seconds
      if (
        lastDetection.current.code === code &&
        currentTime - lastDetection.current.time < 1500
      ) {
        return;
      }

      // Quick validation check
      if (!isValidBarcode(code)) {
        // setScanStatus("Invalid barcode"); // Don't show invalid barcode on UI
        // Optionally, you can keep scanning silently or add a subtle effect if needed
        return;
      }

      // Lock processing to prevent multiple concurrent validations
      isProcessingRef.current = true;
      lastDetection.current = { code, time: currentTime };

      // Instant validation using cache
      const validation = validateProduct(code);

      if (!validation.found) {
        setScanStatus("Product not found");
        setLastScannedCode(code);
        isProcessingRef.current = false;

        setTimeout(() => {
          setScanStatus("Scanning for barcodes...");
          setLastScannedCode("");
        }, 1500);
        return;
      }

      // Product found - immediate redirect
      playScanSuccessFeedback();
      setScanLocked(true);
      setScanStatus("Product found!");
      setLastScannedCode(`${code} - Redirecting...`);

      // Stop scanner immediately
      try {
        await Quagga.stop();
        setScanning(false);
      } catch (e) {
        console.warn("Scanner stop warning:", e);
      }

      // Quick redirect
      setTimeout(() => {
        router.push(`/ProductPage/${code}`);
      }, 2000); // Increased from 500ms to 2000ms
    },
    [scanLocked, validateProduct, router]
  );

  // Initialize scanner with optimized settings
  const initializeScanner = useCallback(() => {
    if (!scannerRef.current) return;

    // Clean up existing handlers
    try {
      Quagga.offDetected();
      Quagga.offProcessed();
    } catch (e) {
      // Ignore cleanup errors
    }

    const config = {
      ...SCANNER_CONFIG,
      inputStream: {
        ...SCANNER_CONFIG.inputStream,
        target: scannerRef.current,
      },
      numOfWorkers: Math.min(navigator.hardwareConcurrency || 2, 4),
    };

    Quagga.init(config)
      .then(() => {
        try {
          Quagga.start();
          setScanning(true);
          setScanStatus("Scanning for barcodes...");
          isProcessingRef.current = false;

          // Set up detection handler
          Quagga.onDetected(handleDetection);

          console.log("Scanner initialized successfully");
        } catch (startError) {
          console.error("Scanner start error:", startError);
          setScanStatus("Failed to start scanner");
        }
      })
      .catch((err) => {
        console.error("Scanner init error:", err);
        setScanStatus("Camera initialization failed");
      });
  }, [handleDetection]);

  // Open camera with permission check
  const handleOpenCamera = useCallback(async () => {
    try {
      setCameraOpen(true);
      setScanStatus("Initializing camera...");
      setLastScannedCode("");
      setScanLocked(false);
      isProcessingRef.current = false;

      // Quick permission test
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
      });
      stream.getTracks().forEach((track) => track.stop());

      // Initialize scanner immediately
      setTimeout(initializeScanner, 50);
    } catch (error) {
      console.error("Camera access error:", error);
      setCameraOpen(false);
      setScanStatus("Camera access required");

      setTimeout(() => {
        alert(
          "Camera access is required for barcode scanning. Please enable camera permissions and try again."
        );
        setScanStatus("");
      }, 100);
    }
  }, [initializeScanner]);

  // Clean shutdown
  const handleCloseCamera = useCallback(async () => {
    setCameraOpen(false);
    setScanning(false);
    setScanStatus("");
    setLastScannedCode("");
    setScanLocked(false);
    isProcessingRef.current = false;

    // Clear any pending timeouts
    if (detectionTimeoutRef.current) {
      clearTimeout(detectionTimeoutRef.current);
    }

    try {
      await Quagga.stop();
      Quagga.offDetected();
      Quagga.offProcessed();
    } catch (e) {
      // Ignore cleanup errors
    }
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      const cleanup = async () => {
        try {
          if (detectionTimeoutRef.current) {
            clearTimeout(detectionTimeoutRef.current);
          }
          await Quagga.stop();
          Quagga.offDetected();
          Quagga.offProcessed();
        } catch (error) {
          // Ignore cleanup errors
        }
      };
      cleanup();
    };
  }, []);

  return (
    <div className="bg-[#F8F8F8] min-h-screen flex flex-col font-montserrat">
      <SolidHeader />

      <main className="flex-1 flex flex-col items-center w-full px-2 sm:px-4 pt-6 pb-10">
        <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-6 flex flex-col items-center">
          <h1 className="text-2xl md:text-3xl font-bold mb-6 text-center text-[#021137] tracking-tight">
            Scan Product Barcode
          </h1>

          {!cameraOpen ? (
            <div className="flex flex-col items-center">
              <button
                onClick={handleOpenCamera}
                className="bg-[#021137] hover:bg-[#021137]/80 text-white rounded-full p-6 mb-4 shadow-lg transition-all transform hover:scale-105 active:scale-95"
                aria-label="Open Camera"
              >
                <FaCamera className="w-10 h-10" />
              </button>
              <p className="text-[#021137] text-center mb-4 font-medium">
                Tap to open camera and scan product barcode
              </p>
              <div className="mt-4 text-xs text-gray-600 text-center space-y-1 bg-gray-50 p-3 rounded-lg">
                <p>• Hold device steady</p>
                <p>• Ensure good lighting</p>
                <p>• Position barcode in red frame</p>
              </div>
            </div>
          ) : (
            <div className="w-full flex flex-col items-center mb-4">
              {/* Scanner container */}
              <div className="relative w-full max-w-xs sm:max-w-md">
                <div
                  ref={scannerRef}
                  className="w-full h-64 bg-black rounded-lg overflow-hidden border-2 border-gray-300"
                />

                {/* Enhanced scanning overlay */}
                <div className="absolute inset-0 rounded-lg pointer-events-none">
                  {/* Corner guides */}
                  <div className="absolute top-4 left-4 w-6 h-6 border-l-4 border-t-4 border-green-400 opacity-80"></div>
                  <div className="absolute top-4 right-4 w-6 h-6 border-r-4 border-t-4 border-green-400 opacity-80"></div>
                  <div className="absolute bottom-4 left-4 w-6 h-6 border-l-4 border-b-4 border-green-400 opacity-80"></div>
                  <div className="absolute bottom-4 right-4 w-6 h-6 border-r-4 border-b-4 border-green-400 opacity-80"></div>

                  {/* Center scanning area */}
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 h-20">
                    <div className="border-2 border-red-500 w-full h-full animate-pulse rounded-md bg-red-500/10"></div>
                    <p className="text-white text-center mt-2 text-xs bg-black bg-opacity-80 rounded px-3 py-1 font-medium">
                      Position barcode here
                    </p>
                  </div>
                </div>
              </div>

              {/* Status display */}
              <div className="mt-4 text-center min-h-[80px] flex flex-col justify-center">
                {scanning && scanStatus === "Scanning for barcodes..." && (
                  <div className="text-[#021137] font-semibold flex items-center justify-center gap-2">
                    <div className="animate-spin w-5 h-5 border-2 border-[#021137] border-t-transparent rounded-full"></div>
                    <span>Ready to scan</span>
                  </div>
                )}

                {scanStatus === "Product found!" && (
                  <div className="text-green-600 font-bold text-lg flex flex-col items-center">
                    <div className="flex items-center gap-2">
                      <FaCheckCircle className="w-6 h-6" />
                      <p>{scanStatus}</p>
                    </div>
                    <p className="text-sm text-[#021137] mt-1">
                      Redirecting...
                    </p>
                  </div>
                )}

                {scanStatus === "Product not found" && (
                  <div className="text-red-600 font-semibold flex flex-col items-center">
                    <div className="flex items-center gap-2">
                      <FaTimesCircle className="w-6 h-6" />
                      <p className="text-lg">{scanStatus}</p>
                    </div>
                    {lastScannedCode && (
                      <p className="text-xs text-gray-600 font-mono bg-gray-100 p-2 rounded mt-2 break-all">
                        {lastScannedCode}
                      </p>
                    )}
                  </div>
                )}

                {["Failed to start scanner", "Camera initialization failed", "Camera access required"].includes(scanStatus) && (
                  <div className="text-orange-600 font-semibold flex flex-col items-center">
                    <div className="flex items-center gap-2">
                      <FaExclamationTriangle className="w-5 h-5" />
                      <p>{scanStatus}</p>
                    </div>
                  </div>
                )}

                {scanStatus === "Initializing camera..." && (
                  <div className="flex items-center justify-center gap-2 text-[#021137] font-semibold">
                    <div className="animate-spin w-5 h-5 border-2 border-[#021137] border-t-transparent rounded-full"></div>
                    <span>{scanStatus}</span>
                  </div>
                )}
              </div>

              {/* Close button */}
              <button
                onClick={handleCloseCamera}
                className="bg-gray-800 hover:bg-gray-700 text-white px-6 py-3 rounded-lg shadow-lg font-semibold transition-all transform active:scale-95 mt-4"
              >
                Close Camera
              </button>
            </div>
          )}
        </div>
      </main>

      <Footer />
      <QuickEnquiry />
    </div>
  );
}
