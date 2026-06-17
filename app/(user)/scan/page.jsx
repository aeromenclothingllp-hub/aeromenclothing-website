"use client";
import React, { useRef, useState, useEffect, useCallback } from "react";
import SolidHeader from "@/components/shared/SolidHeader";
import Footer from "@/components/shared/Footer";
import QuickEnquiry from "@/components/shared/QuickEnquiry";
import { FaCamera, FaTrash, FaSearch, FaCheckCircle, FaTimesCircle, FaExclamationTriangle } from "react-icons/fa";
import Link from "next/link";
import { useCart } from "@/components/shared/CartContext";

// Using Quagga2 instead of Quagga
import Quagga from "@ericblade/quagga2";
import { playScanSuccessFeedback } from "@/lib/scanFeedback";

const SIZES = ["S", "M", "L", "XL", "2XL", "3XL", "4XL", "5XL"];

// Helper function to extract base pattern from item code for color variants
// e.g., "2024 A F/S" -> base "2024", "2024 B F/S", "2024 C F/S" are variants
// e.g., "2024 01 F/S" -> base "2024", "2024 02 F/S", "2024 03 F/S" are variants
// e.g., "S102 B F/S PRINT" -> base "S102", "S102 A F/S PRINT", "S102 C F/S PRINT" are variants
const getBasePatternFromItemCode = (itemCode) => {
  if (!itemCode) return null;
  
  const itemName = itemCode.toString().trim();
  
  // Try to extract the base pattern (alphanumeric prefix like "S102", "L123", "2024", etc.)
  // Pattern: starts with letters/numbers, followed by space and variant identifier
  const basePatternMatch = itemName.match(/^([A-Za-z]*\d+)\s+/);
  if (basePatternMatch) {
    return basePatternMatch[1]; // Return the base like "S102", "L123", "2024"
  }
  
  // Fallback: Try pure numeric prefix
  const numericPrefixMatch = itemName.match(/^(\d+)\s*/);
  if (numericPrefixMatch) {
    return numericPrefixMatch[1];
  }
  
  return null;
};

// Find color variants for a product based on item name pattern
const findColorVariants = (currentProduct, allProducts) => {
  if (!currentProduct) return [];
  
  const itemName = currentProduct.item_name || currentProduct.itemName || currentProduct.name || "";
  const itemCode = currentProduct.itemCode || currentProduct.id || "";
  
  // Extract base pattern from item name
  // e.g., "2024 A F/S WHITE" -> look for "2024 B", "2024 C" or "2024 01", "2024 02"
  const basePattern = getBasePatternFromItemCode(itemName);
  if (!basePattern) return [];
  
  const variants = [];
  const currentProductId = itemCode;
  
  allProducts.forEach((product) => {
    const pName = product.item_name || product.itemName || product.name || "";
    const pCode = product.itemCode || product.id || "";
    
    // Skip the current product
    if (pCode === currentProductId) return;
    
    // Check if this product starts with the same base pattern
    if (pName.startsWith(basePattern + " ") || pName.startsWith(basePattern + "-")) {
      // Extract the variant identifier (like "A", "B", "01", "02")
      const currentVariant = itemName.replace(basePattern, "").trim().split(/\s+/)[0];
      const productVariant = pName.replace(basePattern, "").trim().split(/\s+/)[0];
      
      // Only include if variant identifiers are different
      // Match patterns like: A, B, C or 01, 02, 03 or similar short identifiers
      if (productVariant && productVariant !== currentVariant && productVariant.length <= 3) {
        variants.push({
          ...product,
          variantLabel: productVariant, // "A", "B", "01", "02" etc.
        });
      }
    }
  });
  
  // Sort variants naturally (A, B, C or 01, 02, 03)
  variants.sort((a, b) => {
    const aLabel = a.variantLabel || "";
    const bLabel = b.variantLabel || "";
    return aLabel.localeCompare(bLabel, undefined, { numeric: true });
  });
  
  return variants;
};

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
  const searchInputRef = useRef(null);
  const colorDropdownRefs = useRef({});
  const { addToCart } = useCart();

  const [cameraOpen, setCameraOpen] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [scannedItems, setScannedItems] = useState([]);
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [sizeQuantities, setSizeQuantities] = useState({});
  const [lastScannedCode, setLastScannedCode] = useState("");
  const [toast, setToast] = useState(null);
  const [scanStatus, setScanStatus] = useState("");
  const [scanLocked, setScanLocked] = useState(false);

  // Search functionality states
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [showSearchDropdown, setShowSearchDropdown] = useState(false);
  const [isSearching, setIsSearching] = useState(false);

  // Color variant selection state for each scanned item
  const [selectedColorVariants, setSelectedColorVariants] = useState({});
  
  // Track which color dropdowns are open (stays open until user closes)
  const [openColorDropdowns, setOpenColorDropdowns] = useState({});

  // Persistence keys for localStorage (keeps list across pages)
  const STORAGE_KEY = "aeromen_scan_scannedItems_v1";
  const SELECTED_SIZES_KEY = "aeromen_scan_selectedSizes_v1";
  const SIZE_Q_KEY = "aeromen_scan_sizeQuantities_v1";

  // Load persisted state on mount
  useEffect(() => {
    try {
      const persisted = localStorage.getItem(STORAGE_KEY);
      if (persisted) {
        setScannedItems(JSON.parse(persisted));
      }
      const persistedSizes = localStorage.getItem(SELECTED_SIZES_KEY);
      if (persistedSizes) {
        setSelectedSizes(JSON.parse(persistedSizes));
      }
      const persistedQty = localStorage.getItem(SIZE_Q_KEY);
      if (persistedQty) {
        setSizeQuantities(JSON.parse(persistedQty));
      }
    } catch (e) {
      console.warn("Failed to load persisted scan state", e);
    }
  }, []);

  // Persist scanned items when they change
  useEffect(() => {
    try {
      if (scannedItems && scannedItems.length > 0) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(scannedItems));
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
    } catch (e) {
      console.warn("Failed to persist scanned items", e);
    }
  }, [scannedItems]);

  // Persist selected sizes and quantities
  useEffect(() => {
    try {
      if (selectedSizes && selectedSizes.length > 0) {
        localStorage.setItem(SELECTED_SIZES_KEY, JSON.stringify(selectedSizes));
      } else {
        localStorage.removeItem(SELECTED_SIZES_KEY);
      }
    } catch (e) {
      console.warn("Failed to persist selected sizes", e);
    }
  }, [selectedSizes]);

  useEffect(() => {
    try {
      if (sizeQuantities && Object.keys(sizeQuantities).length > 0) {
        localStorage.setItem(SIZE_Q_KEY, JSON.stringify(sizeQuantities));
      } else {
        localStorage.removeItem(SIZE_Q_KEY);
      }
    } catch (e) {
      console.warn("Failed to persist size quantities", e);
    }
  }, [sizeQuantities]);

  // Product cache for instant lookups (same as user scan page)
  const productCache = useRef(new Map());

  const showToast = (message, type = "success") => {
    setToast({ message, type });
  };

  const closeToast = () => {
    setToast(null);
  };

  // Get color variants for a product
  const getColorVariantsForProduct = useCallback((product) => {
    if (!product) return [];
    const allProducts = Array.from(productCache.current.values());
    return findColorVariants(product, allProducts);
  }, []);

  // Handle color variant selection - add as new item to list
  const handleAddColorVariant = useCallback((newProduct) => {
    const newItemCode = newProduct.itemCode || newProduct.id;
    
    // Check if already in the list
    const existingItem = scannedItems.find((item) => item.itemCode === newItemCode);
    if (existingItem) {
      showToast("This color variant is already in the list!", "warning");
      return;
    }
    
    // Add as new item
    const newItem = {
      id: `${Date.now()}-${Math.random()}`,
      itemCode: newItemCode,
      productDetails: newProduct,
    };
    
    setScannedItems((prev) => [newItem, ...prev]);
    
    // Update cache for the selected variant
    if (!productCache.current.has(newItemCode)) {
      productCache.current.set(newItemCode, newProduct);
    }
    
    showToast(`Added ${newProduct.item_name || newProduct.itemName || newProduct.name} to list!`, "success");
  }, [scannedItems]);

  // Load all products on mount (background, no UI blocking - same as user scan page)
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

  // Search products by name with debouncing
  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      setShowSearchDropdown(false);
      return;
    }

    const searchTimeout = setTimeout(async () => {
      setIsSearching(true);
      try {
        // Search through cached products by item name only
        const query = searchQuery.toLowerCase();
        const results = [];

        productCache.current.forEach((product) => {
          const itemName = (
            product.item_name ||
            product.itemName ||
            product.name ||
            ""
          ).toLowerCase();

          if (itemName.includes(query)) {
            results.push(product);
          }
        });

        // Show all matching results
        setSearchResults(results);
        setShowSearchDropdown(results.length > 0);
      } catch (error) {
        console.error("Search error:", error);
      } finally {
        setIsSearching(false);
      }
    }, 300); // 300ms debounce

    return () => clearTimeout(searchTimeout);
  }, [searchQuery]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      // Close search dropdown
      if (
        searchInputRef.current &&
        !searchInputRef.current.contains(event.target)
      ) {
        setShowSearchDropdown(false);
      }
      
      // Close color dropdowns when clicking outside
      Object.entries(colorDropdownRefs.current).forEach(([itemId, ref]) => {
        if (ref && !ref.contains(event.target)) {
          setOpenColorDropdowns((prev) => ({
            ...prev,
            [itemId]: false,
          }));
        }
      });
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Instant product validation using cache (same as user scan page)
  const validateProduct = useCallback((itemCode) => {
    if (productCache.current.has(itemCode)) {
      return { found: true, product: productCache.current.get(itemCode) };
    }
    return { found: false, product: null };
  }, []);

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

  // Add product from search to scanned items
  const handleAddFromSearch = (product) => {
    const itemCode = product.itemCode || product.id;

    // Check if already in scanned items
    const existingItem = scannedItems.find(
      (item) => item.itemCode === itemCode
    );
    if (existingItem) {
      showToast("Item already in list!", "warning");
      return;
    }

    // Add to scanned items
    const newItem = {
      id: `${Date.now()}-${Math.random()}`,
      itemCode: itemCode,
      productDetails: product,
    };

    setScannedItems((prev) => [newItem, ...prev]);
    showToast(
      `Added ${product.item_name || product.itemName || product.name} to list!`,
      "success"
    );
  };

  const handleDetection = useCallback(
    async (result) => {
      if (scanLocked || isProcessingRef.current) return;

      const code = result.codeResult.code;
      const currentTime = Date.now();

      // Prevent duplicate scans within 1.5 seconds (same as user scan page)
      if (
        lastDetection.current.code === code &&
        currentTime - lastDetection.current.time < 1500
      ) {
        return;
      }

      // Quick validation check (same as user scan page)
      if (!isValidBarcode(code)) {
        // Don't show invalid barcode message for better UX
        return;
      }

      // Lock processing to prevent multiple concurrent validations
      isProcessingRef.current = true;
      lastDetection.current = { code, time: currentTime };

      // Instant validation using cache (same as user scan page)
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

      // Check if already in scanned items
      const existingItem = scannedItems.find((item) => item.itemCode === code);
      if (existingItem) {
        setScanStatus("Already in list");
        setLastScannedCode(
          validation.product.item_name ||
            validation.product.itemName ||
            validation.product.name ||
            code
        );
        isProcessingRef.current = false;

        setTimeout(() => {
          setScanStatus("Scanning for barcodes...");
          setLastScannedCode("");
        }, 2000);
        return;
      }

      // Add to scanned items immediately
      playScanSuccessFeedback();
      setScanStatus("Added to list!");
      setLastScannedCode(
        validation.product.item_name ||
          validation.product.itemName ||
          validation.product.name ||
          code
      );

      setScannedItems((prev) => {
        if (prev.some((item) => item.itemCode === code)) {
          return prev;
        }
        const newItem = {
          id: `${Date.now()}-${Math.random()}`,
          itemCode: code,
          productDetails: validation.product,
        };
        return [newItem, ...prev];
      });

      isProcessingRef.current = false;

      setTimeout(() => {
        setScanStatus("Scanning for barcodes...");
        setLastScannedCode("");
      }, 2000); // Reduced from 3000ms to 2000ms for faster scanning

      console.log(`Added to bulk list: ${code}`);
    },
    [scanLocked, validateProduct, scannedItems]
  );

  // Initialize scanner with optimized settings (same as user scan page)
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

          setScanStatus("Scanning for barcodes...");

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

  // Open camera with permission check (same as user scan page)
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

  // Clean shutdown (same as user scan page)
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

  const handleRemoveItem = (itemId) => {
    setScannedItems((prev) => prev.filter((item) => item.id !== itemId));
  };

  const handleSizeToggle = (size) => {
    setSelectedSizes((prev) => {
      if (prev.includes(size)) {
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

  const handleIncrement = (size) => {
    setSizeQuantities((prev) => ({ ...prev, [size]: (prev[size] || 1) + 1 }));
  };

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
      for (const item of scannedItems) {
        const productDetails = item.productDetails;

        if (!productDetails) {
          notFoundItems.push({
            itemCode: item.itemCode,
            reason: "Product not found in our inventory",
          });
          continue;
        }

        const selectedSizesForProduct = {};

        selectedSizes.forEach((size) => {
          const requestedQuantity = sizeQuantities[size] || 1;
          const sizeInfo = getSizeAvailabilityInfo(
            item.itemCode,
            size,
            requestedQuantity
          );

          selectedSizesForProduct[size] = requestedQuantity;
          totalItemsAdded += requestedQuantity;
          addedItems.push({
            itemCode: item.itemCode,
            title: productDetails.title || productDetails.website,
            size,
            quantity: requestedQuantity,
            available: sizeInfo.available && !sizeInfo.hasIssue,
          });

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

        if (Object.keys(selectedSizesForProduct).length > 0) {
          addToCart(productDetails, selectedSizesForProduct);
        }
      }

      if (notFoundItems.length > 0 && totalItemsAdded === 0) {
        showToast(
          `${notFoundItems.length} scanned products not found in inventory. Please check item codes.`,
          "error"
        );
        return;
      } else if (totalItemsAdded > 0) {
        showToast(
          `Successfully added ${totalItemsAdded} items to cart!`,
          "success"
        );
      }

      if (totalItemsAdded > 0) {
        setScannedItems([]);
        setSelectedSizes([]);
        setSizeQuantities({});
      } else {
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

        <div className="w-full max-w-xs sm:max-w-2xl bg-white rounded-xl shadow-lg p-2 sm:p-8 flex flex-col items-center">
          <h1 className="text-base sm:text-2xl md:text-3xl font-bold mb-2 sm:mb-4 text-center text-[#021137] tracking-tight">
            Search/Scan Products for Bulk Order
          </h1>

          {/* Search Bar Section */}
          <div
            className="w-full max-w-xs sm:max-w-md mb-6"
            ref={searchInputRef}
          >
            <div className="relative">
              <div className="flex items-center border-2 border-[#021137] rounded-lg overflow-hidden bg-white">
                <FaSearch className="ml-3 text-[#021137] w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search products"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() =>
                    searchResults.length > 0 && setShowSearchDropdown(true)
                  }
                  className="flex-1 px-3 py-2 text-sm sm:text-base outline-none"
                />
                {isSearching && (
                  <div className="mr-3">
                    <div className="animate-spin w-4 h-4 border-2 border-[#021137] border-t-transparent rounded-full"></div>
                  </div>
                )}
              </div>

              {/* Search Results Dropdown */}
              {showSearchDropdown && searchResults.length > 0 && (
                <div className="absolute z-50 w-full mt-1 bg-white border-2 border-[#021137] rounded-lg shadow-lg max-h-64 overflow-y-auto">
                  {searchResults.map((product) => (
                    <div
                      key={product.itemCode || product.id}
                      onClick={() => handleAddFromSearch(product)}
                      className="px-4 py-3 hover:bg-gray-100 cursor-pointer border-b border-gray-200 last:border-b-0 transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <p className="font-medium text-[#021137] text-sm">
                            {product.item_name ||
                              product.itemName ||
                              product.name}
                          </p>
                          <p className="text-xs text-gray-600 mt-1">
                            Code: {product.itemCode || product.id}
                          </p>
                          {product.price && (
                            <p className="text-xs text-green-600 mt-1 font-semibold">
                              ₹{product.price}
                            </p>
                          )}
                        </div>
                        <button className="ml-3 text-[#021137] hover:text-[#021137]/70 text-xs font-medium px-3 py-1 border border-[#021137] rounded hover:bg-[#021137] hover:text-white transition-colors">
                          Add
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* No results message */}
              {showSearchDropdown &&
                searchQuery &&
                searchResults.length === 0 &&
                !isSearching && (
                  <div className="absolute z-50 w-full mt-1 bg-white border-2 border-gray-300 rounded-lg shadow-lg p-4 text-center text-gray-500 text-sm">
                    No products found for "{searchQuery}"
                  </div>
                )}
            </div>
            <p className="text-xs text-gray-600 mt-2 text-center">
              Search by item name to add items to list.
            </p>
          </div>

          {/* Divider */}
          <div className="w-full max-w-xs sm:max-w-md flex items-center gap-3 mb-4">
            <div className="flex-1 border-t border-gray-300"></div>
            <span className="text-gray-500 text-sm font-medium">OR</span>
            <div className="flex-1 border-t border-gray-300"></div>
          </div>

          {!cameraOpen ? (
            <div className="flex flex-col items-center mb-6">
              <button
                onClick={handleOpenCamera}
                className="bg-[#021137] hover:bg-[#021137]/80 text-white rounded-full p-4 mb-2 shadow-lg transition-all transform hover:scale-105 active:scale-95"
                aria-label="Open Camera"
              >
                <FaCamera className="w-8 h-8" />
              </button>
              <p className="text-[#021137] text-center mb-4 font-medium">
                Tap to open camera and scan product barcodes
              </p>
              <div className="mt-3 text-xs text-gray-600 text-center space-y-1 bg-gray-50 p-3 rounded-lg">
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

                {/* Enhanced scanning overlay (same as user scan page) */}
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

              {/* Status display (enhanced like user scan page) */}
              <div className="mt-4 text-center min-h-[80px] flex flex-col justify-center">
                {scanning && scanStatus === "Scanning for barcodes..." && (
                  <div className="text-[#021137] font-semibold flex items-center justify-center gap-2">
                    <div className="animate-spin w-5 h-5 border-2 border-[#021137] border-t-transparent rounded-full"></div>
                    <span>Ready to scan</span>
                  </div>
                )}

                {scanStatus === "Added to list!" && (
                  <div className="text-green-600 font-bold text-lg flex flex-col items-center">
                    <div className="flex items-center gap-2">
                      <FaCheckCircle className="w-6 h-6" />
                      <p>{scanStatus}</p>
                    </div>
                    {lastScannedCode && (
                      <p className="text-sm text-[#021137] mt-1">
                        {lastScannedCode}
                      </p>
                    )}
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

                {scanStatus === "Already in list" && (
                  <div className="text-orange-600 font-semibold text-lg flex flex-col items-center">
                    <div className="flex items-center gap-2">
                      <FaExclamationTriangle className="w-6 h-6" />
                      <p>{scanStatus}</p>
                    </div>
                    {lastScannedCode && (
                      <p className="text-sm text-[#021137] mt-1">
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

          <div className="w-full max-w-xs sm:max-w-md bg-[#F8F8F8] rounded-lg shadow-inner p-4 mb-6 overflow-visible">
            <h2 className="text-lg font-semibold mb-3 text-[#021137]">
              Scanned Items ({scannedItems.length})
            </h2>
            {scannedItems.length === 0 ? (
              <p className="text-gray-500 text-center py-4">
                No items scanned yet.
              </p>
            ) : (
              <ul className="flex flex-col gap-3">
                {scannedItems.map((item) => {
                  const colorVariants = getColorVariantsForProduct(item.productDetails);
                  const hasVariants = colorVariants.length > 0;
                  
                  return (
                  <li
                    key={item.id}
                    className="bg-white rounded p-3 shadow-sm border"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex flex-col flex-1 mr-2">
                        <span className="font-medium text-[#021137] text-sm">
                          {item.productDetails?.item_name ||
                            item.productDetails?.itemName ||
                            item.productDetails?.name ||
                            item.itemCode}
                        </span>
                        {item.productDetails && (
                          <span className="text-xs text-gray-600 mt-1">
                            Code: {item.itemCode}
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

                    {/* Color Variant Dropdown - Add to List */}
                    {hasVariants && (
                      <div 
                        className="mt-2 mb-2 relative"
                        ref={(el) => (colorDropdownRefs.current[item.id] = el)}
                      >
                        <label className="text-xs text-gray-600 block mb-1">
                          Add Color Variant ({colorVariants.length} more available):
                        </label>
                        {/* Custom dropdown button */}
                        <button
                          type="button"
                          onClick={() => {
                            setOpenColorDropdowns((prev) => ({
                              ...prev,
                              [item.id]: !prev[item.id],
                            }));
                          }}
                          className="w-full text-xs border-2 border-[#021137] rounded-lg px-3 py-2 bg-white text-[#021137] focus:outline-none focus:ring-1 focus:ring-[#021137] flex items-center justify-between"
                        >
                          <span>-- Select color to add --</span>
                          <svg
                            className={`w-4 h-4 transition-transform ${openColorDropdowns[item.id] ? 'rotate-180' : ''}`}
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </button>
                        
                        {/* Dropdown menu - closes when clicking outside */}
                        {openColorDropdowns[item.id] && (
                          <div className="absolute z-50 w-full mt-1 bg-white border-2 border-[#021137] rounded-lg shadow-lg max-h-64 overflow-y-auto">
                            {colorVariants.map((variant) => {
                              const variantCode = variant.itemCode || variant.id;
                              const isAlreadyInList = scannedItems.some((i) => i.itemCode === variantCode);
                              return (
                                <div
                                  key={variantCode}
                                  onClick={() => {
                                    if (!isAlreadyInList) {
                                      handleAddColorVariant(variant);
                                    }
                                  }}
                                  className={`px-4 py-3 border-b border-gray-200 last:border-b-0 transition-colors ${
                                    isAlreadyInList
                                      ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                      : 'hover:bg-gray-100 text-[#021137] cursor-pointer'
                                  }`}
                                >
                                  <div className="flex items-center justify-between">
                                    <div className="flex-1">
                                      <p className="font-medium text-sm">
                                        {variant.item_name || variant.itemName || variant.name}
                                      </p>
                                      <p className="text-xs text-gray-600 mt-1">
                                        Code: {variantCode}
                                      </p>
                                    </div>
                                    {isAlreadyInList ? (
                                      <span className="ml-3 text-green-600 text-xs font-medium">✓ Added</span>
                                    ) : (
                                      <button className="ml-3 text-[#021137] hover:text-[#021137]/70 text-xs font-medium px-3 py-1 border border-[#021137] rounded hover:bg-[#021137] hover:text-white transition-colors">
                                        Add
                                      </button>
                                    )}
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    )}

                    {selectedSizes.length === 0 && (
                      <div className="text-xs text-gray-500 mt-2">
                        Select sizes above to proceed with bulk order
                      </div>
                    )}
                  </li>
                  );
                })}
              </ul>
            )}
          </div>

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
