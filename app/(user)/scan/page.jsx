"use client";
import React, { useRef, useState, useEffect, useCallback } from "react";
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

// Precompiled patterns for faster validation (same as user scan page)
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

// Optimized scanner configuration (same as user scan page)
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

export default function ScanPage() {
  const scannerRef = useRef(null);
  const detectionTimeoutRef = useRef(null);
  const lastDetection = useRef({ code: "", time: 0 });
  const isProcessingRef = useRef(false);
  const { addToCart } = useCart();
  const router = useRouter();

  const [cameraOpen, setCameraOpen] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [stream, setStream] = useState(null);
  const [scannedItems, setScannedItems] = useState([]);
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [sizeQuantities, setSizeQuantities] = useState({});
  const [lastScannedCode, setLastScannedCode] = useState("");
  const [toast, setToast] = useState(null);
  const [scanStatus, setScanStatus] = useState("");
  const [scanLocked, setScanLocked] = useState(false);

  // Product cache for instant lookups (same as user scan page)
  const productCache = useRef(new Map());
  const [productsLoaded, setProductsLoaded] = useState(false);

  // Function to show toast
  const showToast = (message, type = "success") => {
    setToast({ message, type });
  };

  // Function to close toast
  const closeToast = () => {
    setToast(null);
  };

  // Load all products on mount for instant validation (optimized like user scan page)
  useEffect(() => {
    const loadProducts = async () => {
      try {
        console.log("Loading products for instant scanning...");
        const res = await fetch("/api/products");
        const data = await res.json();

        if (data.success && data.products) {
          data.products.forEach((product) => {
            const itemCode = product.itemCode || product.id;
            if (itemCode) {
              productCache.current.set(itemCode, product);
            }
          });
          setProductsLoaded(true);
          console.log(
            `✅ Loaded ${data.products.length} products for instant scanning`
          );
        }
      } catch (error) {
        console.error("Failed to load products:", error);
        setProductsLoaded(false);
      }
    };

    loadProducts();
  }, []);

  // Instant product validation using cache (same as user scan page)
  const validateProduct = useCallback((itemCode) => {
    if (productCache.current.has(itemCode)) {
      return { found: true, product: productCache.current.get(itemCode) };
    }
    return { found: false, product: null };
  }, []);

  // Function to get real size availability and stock info for a product
  const getSizeAvailabilityInfo = (itemCode, size, requestedQuantity) => {
    const product = productCache.current.get(itemCode);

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
        available: false,
        stock: currentStock,
        message: `Only ${currentStock} available in size ${size}, you requested ${requestedQuantity}`,
        hasIssue: true,
      };
    }

    return {
      available: true,
      stock: currentStock,
      message: null,
      hasIssue: false,
    };
  };

  // Optimized detection handler (similar to user scan page but for bulk scanning)
  const handleDetection = useCallback(
    async (result) => {
      if (isProcessingRef.current) return;

      const code = result.codeResult.code;
      const currentTime = Date.now();

      // Prevent duplicate scans within 1 second (shorter for bulk scanning)
      if (
        lastDetection.current.code === code &&
        currentTime - lastDetection.current.time < 1000
      ) {
        return;
      }

      // Quick validation check
      if (!isValidBarcode(code)) {
        // Do not show any UI message for invalid barcode
        return;
      }

      // Lock processing to prevent multiple concurrent validations
      isProcessingRef.current = true;
      lastDetection.current = { code, time: currentTime };

      // Instant validation using cache
      const validation = validateProduct(code);

      if (!validation.found) {
        setScanStatus("❌ Product not found");
        setLastScannedCode(code);
        isProcessingRef.current = false;

        setTimeout(() => {
          setScanStatus("Scanning for barcodes...");
          setLastScannedCode("");
        }, 1500);
        return;
      }

      // Check if already in scanned items
      const existingItem = scannedItems.find((item) => item.itemCode === code);
      if (existingItem) {
        // Show green message for already added items
        setScanStatus("✅ Already in list");
        setLastScannedCode(
          `${code} - ${validation.product.title || validation.product.website}`
        );
        isProcessingRef.current = false;

        setTimeout(() => {
          setScanStatus("Scanning for barcodes...");
          setLastScannedCode("");
        }, 2000); // Show for 2 seconds
        return;
      }

      // Product found and not duplicate - add to list
      setScanStatus("✅ Added to list!");
      setLastScannedCode(
        `${code} - ${validation.product.title || validation.product.website}`
      );

      setScannedItems((prev) => {
        // Prevent duplicates even if rapid scans happen
        if (prev.some((item) => item.itemCode === code)) {
          return prev;
        }
        const newItem = {
          id: `${Date.now()}-${Math.random()}`,
          itemCode: code,
          productDetails: validation.product,
        };
        return [...prev, newItem];
      });
      isProcessingRef.current = false;

      // Show success message for longer duration (3 seconds)
      setTimeout(() => {
        setScanStatus("Scanning for barcodes...");
        setLastScannedCode("");
      }, 3000);

      console.log(`✅ Added to bulk list: ${code}`);
    },
    [validateProduct, scannedItems]
  );

  // Initialize scanner with optimized settings (same as user scan page)
  const initializeScanner = useCallback(() => {
    if (!scannerRef.current || !productsLoaded) return;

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

    Quagga.init(config, (err) => {
      if (err) {
        console.error("Scanner init error:", err);
        setScanStatus("❌ Camera initialization failed");
        return;
      }

      try {
        Quagga.start();
        setScanning(true);
        setScanStatus("Scanning for barcodes...");
        isProcessingRef.current = false;

        // Set up detection handler
        Quagga.onDetected(handleDetection);

        console.log("✅ Bulk scanner initialized successfully");
      } catch (startError) {
        console.error("Scanner start error:", startError);
        setScanStatus("❌ Failed to start scanner");
      }
    });
  }, [productsLoaded, handleDetection]);

  // Open camera with permission check (optimized like user scan page)
  const handleOpenCamera = useCallback(async () => {
    if (!productsLoaded) {
      setScanStatus("Loading product database...");
      return;
    }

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
      setScanStatus("❌ Camera access required");
      showToast(
        "Camera access is required for barcode scanning. Please enable camera permissions.",
        "error"
      );
    }
  }, [productsLoaded, initializeScanner]);

  // Clean shutdown (same as user scan page)
  const handleCloseCamera = useCallback(() => {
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
      Quagga.stop();
      Quagga.offDetected();
      Quagga.offProcessed();
    } catch (e) {
      // Ignore cleanup errors
    }

    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
      setStream(null);
    }
  }, [stream]);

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

  // Cleanup on unmount (same as user scan page)
  useEffect(() => {
    return () => {
      try {
        if (detectionTimeoutRef.current) {
          clearTimeout(detectionTimeoutRef.current);
        }
        Quagga.stop();
        Quagga.offDetected();
        Quagga.offProcessed();
      } catch (error) {
        // Ignore cleanup errors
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

          {/* Camera Section */}
          {!cameraOpen ? (
            <div className="flex flex-col items-center mb-6">
              <button
                onClick={handleOpenCamera}
                className="bg-[#021137] hover:bg-[#021137]/80 text-white rounded-full p-4 mb-2 shadow-lg transition-all transform hover:scale-105 active:scale-95"
                aria-label="Open Camera"
              >
                <FaCamera className="w-8 h-8" />
              </button>
              <p className="text-gray-600 text-center text-sm">
                Tap to start scanning barcodes
              </p>
              <div className="mt-3 text-xs text-gray-600 text-center space-y-1 bg-gray-50 p-3 rounded-lg">
                <p>• Hold device steady</p>
                <p>• Ensure good lighting</p>
                <p>• Position barcode in red frame</p>
              </div>
            </div>
          ) : cameraOpen ? (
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

              {/* Enhanced scanner status */}
              <div className="mt-3 text-center min-h-[80px] flex flex-col justify-center">
                {scanning && scanStatus === "Scanning for barcodes..." && (
                  <div className="text-[#021137] font-semibold flex items-center justify-center gap-2">
                    <div className="animate-spin w-5 h-5 border-2 border-[#021137] border-t-transparent rounded-full"></div>
                    <span>Ready to scan</span>
                  </div>
                )}

                {scanStatus === "✅ Added to list!" && (
                  <div className="text-green-600 font-bold">
                    <p className="text-lg">{scanStatus}</p>
                    {lastScannedCode && (
                      <p className="text-xs text-[#021137] mt-1 font-medium">
                        {lastScannedCode}
                      </p>
                    )}
                  </div>
                )}

                {scanStatus === "❌ Product not found" && (
                  <div className="text-red-600 font-semibold">
                    <p className="text-lg">{scanStatus}</p>
                    {lastScannedCode && (
                      <p className="text-xs text-gray-600 font-mono bg-gray-100 p-2 rounded mt-2 break-all">
                        {lastScannedCode}
                      </p>
                    )}
                  </div>
                )}

                {scanStatus === "✅ Already in list" && (
                  <div className="text-green-600 font-bold">
                    <p className="text-lg">{scanStatus}</p>
                    {lastScannedCode && (
                      <p className="text-xs text-[#021137] mt-1 font-medium">
                        {lastScannedCode}
                      </p>
                    )}
                  </div>
                )}

                {scanStatus.startsWith("⚠️") &&
                  !scanStatus.includes("Already") && (
                    <p className="text-orange-600 font-semibold text-lg">
                      {scanStatus}
                    </p>
                  )}

                {(scanStatus === "Initializing camera..." ||
                  scanStatus === "Loading product database...") && (
                  <div className="flex items-center justify-center gap-2 text-[#021137] font-semibold">
                    <div className="animate-spin w-5 h-5 border-2 border-[#021137] border-t-transparent rounded-full"></div>
                    <span>{scanStatus}</span>
                  </div>
                )}
              </div>

              {/* Close camera button */}
              <button
                onClick={handleCloseCamera}
                className="bg-gray-800 hover:bg-gray-700 text-white px-6 py-3 rounded-lg shadow-lg font-semibold transition-all transform active:scale-95 mt-4"
              >
                Close Camera
              </button>
            </div>
          ) : null}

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
