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

  // Basic length check (12-15 digits)
  if (!cleanCode || cleanCode.length < 12 || cleanCode.length > 15) {
    console.log(`Invalid length: ${cleanCode.length} digits`);
    return false;
  }

  // Must be all digits
  if (!/^\d+$/.test(cleanCode)) {
    console.log(`Invalid format: contains non-numeric characters`);
    return false;
  }

  // Reject only obvious test patterns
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
  const [scanLocked, setScanLocked] = useState(false);

  const router = useRouter();

  // Validate product by API call after scan
  const validateProductByAPI = async (itemCode) => {
    try {
      setScanStatus("Validating product...");
      // Adjust endpoint as per your API (e.g., /api/products/{itemCode})
      const res = await fetch(`/api/products/${itemCode}`);
      if (!res.ok) {
        return { found: false, product: null };
      }
      const data = await res.json();
      if (data && data.product) {
        return { found: true, product: data.product };
      }
      return { found: false, product: null };
    } catch (error) {
      console.error("API validation error:", error);
      return { found: false, product: null };
    }
  };

  // Scanner initialization (no productsLoaded check needed)
  const initializeScanner = () => {
    // Remove previous handlers to avoid duplicates
    Quagga.offDetected && Quagga.offDetected();
    Quagga.offProcessed && Quagga.offProcessed();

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
              aspectRatio: { ideal: 1.777778 },
            },
            singleChannel: false,
          },
          locator: {
            patchSize: "large",
            halfSample: true,
          },
          numOfWorkers: navigator.hardwareConcurrency || 4,
          frequency: 20,
          decoder: {
            readers: [
              "ean_reader",
              "ean_8_reader",
              "code_128_reader",
              "code_39_reader",
              "upc_reader",
              "upc_e_reader",
              "i2of5_reader",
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
          Quagga.start();
          setScanning(true);
          setScanStatus("Scanning for barcodes...");
        }
      );

      Quagga.onDetected(async (result) => {
        if (scanLocked) return; // Prevent further scans

        const code = result.codeResult.code;
        const format = result.codeResult.format;

        // Prevent duplicate scans
        const currentTime = Date.now();
        if (
          lastDetectedCode === code &&
          currentTime - lastDetectionTime < 2000
        ) {
          return;
        }

        if (!isValidBarcode(code, format)) {
          setTimeout(() => setScanStatus("Scanning for barcodes..."), 2000);
          return;
        }

        setScannedCode(code);
        setLastDetectedCode(code);
        setLastDetectionTime(currentTime);

        // Validate product by API
        const productValidation = await validateProductByAPI(code);

        if (!productValidation.found) {
          setScanStatus("❌ Product not found in database");
          setLastScannedCode(`${code} - Not found`);
          setTimeout(() => {
            setScanStatus("Scanning for barcodes...");
            setLastScannedCode("");
          }, 2000);
          return;
        }

        // Lock further scans
        setScanLocked(true);

        setScanStatus("✅ Product found! Redirecting...");
        setLastScannedCode(`${code} - Product found`);
        try {
          Quagga.stop();
          setScanning(false);
        } catch (e) {
          console.warn("Quagga stop error:", e);
        }
        setTimeout(() => {
          router.push(`/ProductPage/${code}`);
        }, 800); // Slightly longer delay for visibility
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

  // Enhanced camera opening - always allow camera to open
  const handleOpenCamera = async () => {
    try {
      setCameraOpen(true);
      setScannedCode("");
      setLastDetectedCode("");
      setLastDetectionTime(0);
      setScanStatus("");
      setScanLocked(false); // Reset scan lock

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
    setScanLocked(false); // Reset scan lock

    try {
      if (Quagga && typeof Quagga.stop === "function") {
        Quagga.stop();
      }
      // Remove event handlers
      Quagga.offDetected && Quagga.offDetected();
      Quagga.offProcessed && Quagga.offProcessed();
    } catch (e) {
      console.warn("Quagga stop error:", e);
    }
  };

  // Reset duplicate detection timer (same as bulk scan)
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
                {scanning && scanStatus === "Scanning for barcodes..." && (
                  <div className="text-[#021137] font-semibold">
                    <div className="flex items-center justify-center gap-2">
                      <div className="animate-spin w-5 h-5 border-2 border-[#021137] border-t-transparent rounded-full"></div>
                      <span>{scanStatus}</span>
                    </div>
                  </div>
                )}

                {/* Only show status for product found/not found */}
                {(scanStatus === "❌ Product not found in database" ||
                  scanStatus === "✅ Product found! Redirecting...") && (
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
                {/* Remove: Invalid barcode and validating product messages */}
                {/* Show a spinner if loading products */}
                {scanStatus === "Loading product database..." && (
                  <div className="flex items-center justify-center gap-2 text-[#021137] font-semibold">
                    <div className="animate-spin w-5 h-5 border-2 border-[#021137] border-t-transparent rounded-full"></div>
                    <span>Loading product database...</span>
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
              Point your camera at the product barcode for instant product
              details
            </p>
          </div>
        </div>
      </main>
      <Footer />
      <QuickEnquiry />
    </div>
  );
}
