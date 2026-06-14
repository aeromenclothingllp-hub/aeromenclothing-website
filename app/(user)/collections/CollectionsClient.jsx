"use client";

import React, {
  useState,
  useEffect,
  Suspense,
  useRef,
  useMemo,
  useCallback,
} from "react";
import Image from "next/image";
import SolidHeader from "@/components/shared/SolidHeader";
import HeroSection from "@/components/user/collections/hero-section";
import { FiFilter, FiX, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { FaSearch } from "react-icons/fa";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";

const Footer = React.lazy(() => import("@/components/shared/Footer"));
const QuickEnquiry = React.lazy(() =>
  import("@/components/shared/QuickEnquiry")
);
const FloatingCameraButton = React.lazy(() =>
  import("@/components/shared/FloatingCameraButton")
);

// Debounce utility
function useDebouncedValue(value, delay = 200) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const handler = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(handler);
  }, [value, delay]);
  return debounced;
}

export default function CollectionsClient({ initialProducts = [], initialFilters = {} }) {
  const router = useRouter();
  const searchParams = useSearchParams();

  // State for products - initialized with server-side data
  const [products] = useState(initialProducts);
  const [filteredProducts, setFilteredProducts] = useState(initialProducts);
  const [filterMetadata] = useState(initialFilters);

  // Pagination state
  const PRODUCTS_PER_PAGE = 50;

  // Initialize state from URL params
  const getInitialCategories = () => {
    const param = searchParams.get('categories');
    return param ? param.split(',').filter(Boolean) : [];
  };
  const getInitialSleeves = () => {
    const param = searchParams.get('sleeves');
    return param ? param.split(',').filter(Boolean) : [];
  };
  const getInitialSizes = () => {
    const param = searchParams.get('sizes');
    return param ? param.split(',').filter(Boolean) : [];
  };
  const getInitialStatuses = () => {
    const param = searchParams.get('status');
    return param ? param.split(',').filter(Boolean) : [];
  };
  const getInitialSort = () => {
    const param = searchParams.get('sort');
    return param === 'high' ? 'Price: High to Low' : 'Price: Low to High';
  };
  const getInitialPage = () => {
    const param = searchParams.get('page');
    const page = parseInt(param, 10);
    return !isNaN(page) && page > 0 ? page : 1;
  };

  // State for category checkboxes
  const [selectedCategories, setSelectedCategories] = useState(getInitialCategories);
  // State for sleeves radio
  const [selectedSleeves, setSelectedSleeves] = useState(getInitialSleeves);
  // State for size selection
  const [selectedSizes, setSelectedSizes] = useState(getInitialSizes);
  // State for status filter (Ready/Process)
  const [selectedStatuses, setSelectedStatuses] = useState(getInitialStatuses);
  // State for sort
  const [sort, setSort] = useState(getInitialSort);
  // Pagination state - initialized from URL
  const [currentPage, setCurrentPage] = useState(getInitialPage);

  // Update URL when filters change
  const updateURL = useCallback((categories, sleeves, sizes, statuses, sortValue, page) => {
    const params = new URLSearchParams();
    
    if (categories.length > 0) {
      params.set('categories', categories.join(','));
    }
    if (sleeves.length > 0) {
      params.set('sleeves', sleeves.join(','));
    }
    if (sizes.length > 0) {
      params.set('sizes', sizes.join(','));
    }
    if (statuses.length > 0) {
      params.set('status', statuses.join(','));
    }
    if (sortValue === 'Price: High to Low') {
      params.set('sort', 'high');
    }
    if (page > 1) {
      params.set('page', page.toString());
    }
    
    const queryString = params.toString();
    const newURL = queryString ? `/collections?${queryString}` : '/collections';
    
    // Use replace to avoid adding to browser history for every filter change
    router.replace(newURL, { scroll: false });
  }, [router]);

  // Sync URL when filters change
  useEffect(() => {
    updateURL(selectedCategories, selectedSleeves, selectedSizes, selectedStatuses, sort, currentPage);
  }, [selectedCategories, selectedSleeves, selectedSizes, selectedStatuses, sort, currentPage, updateURL]);
  // Mobile filter modal state
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Floating Camera Button & QuickEnquiry logic
  const [isQuickEnquiryVisible, setIsQuickEnquiryVisible] = useState(false);
  const [isPageLoaded, setIsPageLoaded] = useState(false);
  const quickEnquiryRef = useRef(null);
  const searchInputRef = useRef(null);

  // Search state (aligned with scan page behavior)
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [showSearchDropdown, setShowSearchDropdown] = useState(false);
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsPageLoaded(true), 100);
    const handleScroll = () => {
      const scrollTop =
        window.pageYOffset || document.documentElement.scrollTop;
      const documentHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercentage = (scrollTop / documentHeight) * 100;
      setIsQuickEnquiryVisible(scrollPercentage > 5);
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearTimeout(timer);
    };
  }, []);

  const categories = [
    "Checked Shirts",
    "Printed Shirts",
    "Plain Shirts",
    "Striped Shirts",
    "Luxury Shirts",
    "Casual Shirts",
  ];

  const sleeves = [
    "Full Sleeves",
    "Half Sleeves",
    "Chinese Collar",
    "Button Down",
    "Double Cuff",
  ];

  const sizes = ["S", "M", "L", "XL", "2XL", "3XL", "4XL", "5XL"];

  // Get unique statuses from products dynamically
  const statuses = useMemo(() => {
    const uniqueStatuses = new Set();
    products.forEach((product) => {
      if (product.status && product.status.trim()) {
        uniqueStatuses.add(product.status);
      }
    });
    // Sort alphabetically and return as array
    return Array.from(uniqueStatuses).sort();
  }, [products]);

  // Debounced filter state
  const debouncedCategories = useDebouncedValue(selectedCategories, 150);
  const debouncedSleeves = useDebouncedValue(selectedSleeves, 150);
  const debouncedSizes = useDebouncedValue(selectedSizes, 150);
  const debouncedStatuses = useDebouncedValue(selectedStatuses, 150);
  const debouncedSort = useDebouncedValue(sort, 100);
  const debouncedSearch = useDebouncedValue(searchQuery, 300);

  // Memoize the entire filtered+sorted result
  const processedProducts = useMemo(() => {
    let filtered = [...products];

    if (debouncedCategories.length > 0) {
      filtered = filtered.filter((product) =>
        debouncedCategories.includes(product.category)
      );
    }

    if (debouncedSleeves.length > 0) {
      filtered = filtered.filter((product) =>
        debouncedSleeves.includes(product.sleeve)
      );
    }

    if (debouncedSizes.length > 0) {
      filtered = filtered.filter((product) => {
        if (!product.sizes || !Array.isArray(product.sizes)) return false;
        if (typeof product.sizes[0] === "string") {
          return product.sizes.includes(debouncedSizes[0]);
        }
        if (typeof product.sizes[0] === "object") {
          return product.sizes.some(
            (sizeObj) =>
              debouncedSizes.includes(sizeObj.label) &&
              sizeObj.stock > 0
          );
        }
        return false;
      });
    }

    if (debouncedStatuses.length > 0) {
      filtered = filtered.filter((product) =>
        debouncedStatuses.includes(product.status)
      );
    }

    switch (debouncedSort) {
      case "Price: Low to High":
        filtered.sort((a, b) => a.price - b.price);
        break;
      case "Price: High to Low":
        filtered.sort((a, b) => b.price - a.price);
        break;
      default:
        break;
    }

    return filtered;
  }, [products, debouncedCategories, debouncedSleeves, debouncedSizes, debouncedStatuses, debouncedSort]);

  // Use processedProducts instead of filteredProducts
  useEffect(() => {
    setFilteredProducts(processedProducts);
    setCurrentPage(1);
  }, [processedProducts]);

  // Search products by item name only with debouncing (similar to scan page)
  useEffect(() => {
    const q = (debouncedSearch || "").trim().toLowerCase();
    if (!q) {
      setSearchResults([]);
      setShowSearchDropdown(false);
      return;
    }

    setIsSearching(true);
    try {
      const results = products
        .filter((product) => {
          const itemName = (
            product.item_name || product.itemName || product.name || product.title || ""
          ).toLowerCase();
          return itemName.includes(q);
        });

      setSearchResults(results);
      setShowSearchDropdown(results.length > 0);
    } finally {
      setIsSearching(false);
    }
  }, [debouncedSearch, products]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchInputRef.current && !searchInputRef.current.contains(event.target)) {
        setShowSearchDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelectProduct = (product) => {
    const itemCode = product.itemCode || product.id;
    if (itemCode) {
      router.push(`/ProductPage/${itemCode}`);
      setSearchQuery("");
      setShowSearchDropdown(false);
    }
  };

  // Calculate pagination values
  const totalPages = Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE);
  const startIndex = (currentPage - 1) * PRODUCTS_PER_PAGE;
  const endIndex = startIndex + PRODUCTS_PER_PAGE;
  const currentProducts = useMemo(
    () => filteredProducts.slice(startIndex, endIndex),
    [filteredProducts, startIndex, endIndex]
  );

  // Pagination handlers
  const goToNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
      // Scroll to top of product grid
      window.scrollTo({ top: 400, behavior: "smooth" });
    }
  };

  const goToPrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
      // Scroll to top of product grid
      window.scrollTo({ top: 400, behavior: "smooth" });
    }
  };

  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      // Scroll to top of product grid
      window.scrollTo({ top: 400, behavior: "smooth" });
    }
  };

  // Memoize counts for categories, sleeves, and sizes
  const categoryCounts = useMemo(() => {
    const counts = {};
    for (const cat of categories) {
      counts[cat] = products.filter((product) => product.category === cat).length;
    }
    return counts;
  }, [products, categories]);

  const sleeveCounts = useMemo(() => {
    const counts = {};
    for (const sleeve of sleeves) {
      counts[sleeve] = products.filter((product) => product.sleeve === sleeve).length;
    }
    return counts;
  }, [products, sleeves]);

  const sizeCounts = useMemo(() => {
    const counts = {};
    for (const size of sizes) {
      counts[size] = products.filter((product) => {
        if (!product.sizes || !Array.isArray(product.sizes)) return false;
        if (typeof product.sizes[0] === "string") {
          return product.sizes.includes(size);
        }
        if (typeof product.sizes[0] === "object") {
          return product.sizes.some(
            (sizeObj) =>
              sizeObj.label === size &&
              sizeObj.stock !== undefined &&
              sizeObj.stock > 0
          );
        }
        return false;
      }).length;
    }
    return counts;
  }, [products, sizes]);

  const statusCounts = useMemo(() => {
    const counts = {};
    for (const status of statuses) {
      counts[status] = products.filter((product) => product.status === status).length;
    }
    return counts;
  }, [products, statuses]);

  // Simple getter functions
  const getCategoryCount = (cat) => categoryCounts[cat] || 0;
  const getSleeveCount = (sleeve) => sleeveCounts[sleeve] || 0;
  const getSizeCount = (size) => sizeCounts[size] || 0;
  const getStatusCount = (status) => statusCounts[status] || 0;

  // Clear all filters
  const clearAllFilters = useCallback(() => {
    setSelectedCategories([]);
    setSelectedSleeves([]);
    setSelectedSizes([]);
    setSelectedStatuses([]);
    setSort('Price: Low to High');
    setCurrentPage(1); // Reset to first page
  }, []);

  // Inject styles for animations
  useEffect(() => {
    if (
      typeof document !== "undefined" &&
      !document.querySelector("#collections-styles")
    ) {
      const styleSheet = document.createElement("style");
      styleSheet.id = "collections-styles";
      styleSheet.innerHTML = `
        @keyframes shimmer {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }

        @keyframes slideUp {
          from {
            transform: translateY(100%);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
        
        .animate-slideUp {
          animation: slideUp 0.3s ease-out;
        }
        
        /* Product card hover effects */
        .product-card {
          transition: all 0.3s ease-in-out;
        }
        
        .product-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 25px rgba(34, 60, 124, 0.15);
        }
        
        /* Filter tag animations */
        .filter-tag {
          transition: all 0.2s ease-in-out;
        }
        
        .filter-tag:hover {
          transform: scale(1.05);
          background-color: #d1d5db;
        }
        
        /* Size button hover effects */
        .size-button {
          transition: all 0.15s ease-in-out;
        }
        
        .size-button:hover {
          transform: translateY(-1px);
          box-shadow: 0 2px 4px rgba(34, 60, 124, 0.2);
        }
        
        /* Color swatch hover effects */
        .color-swatch {
          transition: all 0.2s ease-in-out;
        }
        
        .color-swatch:hover {
          transform: scale(1.1);
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
        }
        
        /* Custom scrollbar for mobile drawer */
        .mobile-drawer::-webkit-scrollbar {
          width: 6px;
        }
        
        .mobile-drawer::-webkit-scrollbar-track {
          background: #f1f5f9;
        }
        
        .mobile-drawer::-webkit-scrollbar-thumb {
          background: #021137;
          border-radius: 3px;
        }
        
        /* Loading spinner */
        .loading-spinner {
          animation: spin 1s linear infinite;
        }
        
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        /* Pagination styles */
        .pagination-button {
          transition: all 0.2s ease-in-out;
        }
        
        .pagination-button:hover:not(:disabled) {
          transform: translateY(-1px);
          box-shadow: 0 4px 8px rgba(34, 60, 124, 0.2);
        }
        
        .pagination-button:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
        
        /* Responsive improvements */
        @media (max-width: 640px) {
          .mobile-product-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 0.75rem;
          }
        }
      `;
      document.head.appendChild(styleSheet);
    }
  }, []);

  return (
    <div>
      <SolidHeader />
      <HeroSection />

      {/* Mobile Filters Button above grid */}
      <div className="md:hidden w-full flex justify-end px-4 pt-4 mb-2">
        <button
          className="flex items-center gap-1 px-2.5 py-1.5 bg-[#021137] text-white rounded-md font-medium text-sm shadow mb-2 hover:bg-blue-800 transition-colors"
          style={{ minHeight: 32 }}
          onClick={() => setMobileFilterOpen(true)}
        >
          <FiFilter size={15} /> Filters
        </button>
      </div>

      {/* Mobile Search Bar */}
      <div className="md:hidden w-full px-4 mb-2" ref={searchInputRef}>
        <div className="relative">
          <div className="flex items-center border-2 border-[#021137] rounded-lg overflow-hidden bg-white">
            <FaSearch className="ml-3 text-[#021137] w-4 h-4" />
            <input
              type="text"
              placeholder="Search products"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => searchResults.length > 0 && setShowSearchDropdown(true)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  if (searchResults.length > 0) {
                    handleSelectProduct(searchResults[0]);
                  } else {
                    const exact = products.find(
                      (p) => String(p.itemCode || p.id || "").toLowerCase() === searchQuery.trim().toLowerCase()
                    );
                    if (exact) handleSelectProduct(exact);
                  }
                }
              }}
              className="flex-1 px-3 py-2 text-sm outline-none"
            />
            {isSearching && (
              <div className="mr-3">
                <div className="animate-spin w-4 h-4 border-2 border-[#021137] border-t-transparent rounded-full"></div>
              </div>
            )}
          </div>

          {showSearchDropdown && searchResults.length > 0 && (
            <div className="absolute z-50 w-full mt-1 bg-white border-2 border-[#021137] rounded-lg shadow-lg max-h-64 overflow-y-auto">
              {searchResults.map((product) => (
                <div
                  key={product.itemCode || product.id}
                  onClick={() => handleSelectProduct(product)}
                  className="px-4 py-3 hover:bg-gray-100 cursor-pointer border-b border-gray-200 last:border-b-0 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <p className="font-medium text-[#021137] text-sm">
                        {product.item_name || product.itemName || product.name || product.title}
                      </p>
                      <p className="text-xs text-gray-600 mt-1">
                        Code: {product.itemCode || product.id}
                      </p>
                      {product.price && (
                        <p className="text-xs text-green-600 mt-1 font-semibold">₹{product.price}</p>
                      )}
                    </div>
                    <button className="ml-3 text-[#021137] text-xs font-medium px-3 py-1 border border-[#021137] rounded hover:bg-[#021137] hover:text-white transition-colors">
                      View
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {showSearchDropdown && searchQuery && searchResults.length === 0 && !isSearching && (
            <div className="absolute z-50 w-full mt-1 bg-white border-2 border-gray-300 rounded-lg shadow-lg p-3 text-center text-gray-500 text-sm">
              No products found for "{searchQuery}"
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Modal/Drawer */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 flex items-end md:hidden">
          {/* Backdrop — frosted glass blur instead of solid black */}
          <div
            className="absolute inset-0 bg-black/30 backdrop-blur-sm"
            onClick={() => setMobileFilterOpen(false)}
          />
          {/* Drawer */}
          <div className="relative w-full bg-white rounded-t-2xl p-6 max-h-[90vh] overflow-y-auto animate-slideUp pb-24 mobile-drawer">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-[#021137]">Filters</h2>
              <button
                onClick={() => setMobileFilterOpen(false)}
                className="p-1 hover:bg-gray-100 rounded transition-colors"
              >
                <FiX size={24} />
              </button>
            </div>

            {/* Mobile Filters */}
            <MobileFilters
              categories={categories}
              sleeves={sleeves}
              sizes={sizes}
              statuses={statuses}
              selectedCategories={selectedCategories}
              setSelectedCategories={setSelectedCategories}
              selectedSleeves={selectedSleeves}
              setSelectedSleeves={setSelectedSleeves}
              selectedSizes={selectedSizes}
              setSelectedSizes={setSelectedSizes}
              selectedStatuses={selectedStatuses}
              setSelectedStatuses={setSelectedStatuses}
              sort={sort}
              setSort={setSort}
              clearAllFilters={clearAllFilters}
              onClose={() => setMobileFilterOpen(false)}
              getCategoryCount={getCategoryCount}
              getSleeveCount={getSleeveCount}
              getSizeCount={getSizeCount}
              getStatusCount={getStatusCount}
            />
          </div>
        </div>
      )}

      <div className="min-h-screen w-full flex justify-center bg-[#F8F8F8] pt-3 pb-10 md:py-10">
        {/* Filters + Divider + Collection */}
        <div
          className="flex w-[1447px] bg-[#F8F8F8]"
          style={{ minHeight: 1000 }}
        >
          {/* Desktop Filters */}
          <aside
            className="hidden md:flex flex-col p-8 pr-0"
            style={{ width: 320, background: "#F8F8F8", minHeight: 1000 }}
          >
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-xl font-semibold text-[#021137]">Filters</h2>
              <button
                className="text-[#021137] text-sm font-medium hover:text-blue-800 transition-colors"
                onClick={clearAllFilters}
              >
                Clear All
              </button>
            </div>

            {/* Selected Filters */}
            <div className="flex gap-2 mb-8 flex-wrap">
              {/* Category tags */}
              {selectedCategories.map((cat) => (
                <FilterTag
                  key={cat}
                  label={cat}
                  onRemove={() =>
                    setSelectedCategories((prev) =>
                      prev.filter((c) => c !== cat)
                    )
                  }
                />
              ))}
              {/* Sleeve tags */}
              {selectedSleeves.map((sleeve) => (
                <FilterTag
                  key={sleeve}
                  label={sleeve}
                  onRemove={() =>
                    setSelectedSleeves((prev) =>
                      prev.filter((s) => s !== sleeve)
                    )
                  }
                />
              ))}
              {/* Size tags */}
              {selectedSizes.map((size) => (
                <FilterTag
                  key={size}
                  label={size}
                  onRemove={() =>
                    setSelectedSizes((prev) => prev.filter((s) => s !== size))
                  }
                />
              ))}
              {/* Status tags */}
              {selectedStatuses.map((status) => (
                <FilterTag
                  key={status}
                  label={status}
                  onRemove={() =>
                    setSelectedStatuses((prev) => prev.filter((s) => s !== status))
                  }
                />
              ))}
            </div>

            {/* Category */}
            <div className="mb-8">
              <div className="mb-3 text-base font-semibold text-[#021137]">
                Category
              </div>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 8,
                  width: 233,
                }}
              >
                {categories.map((cat) => {
                  const isSelected = selectedCategories.includes(cat);
                  return (
                    <label
                      key={cat}
                      className="flex items-center gap-2 cursor-pointer rounded-md px-2 py-1.5 transition-all duration-150"
                      style={{
                        border: isSelected ? "1.5px solid #021137" : "1.5px solid transparent",
                        background: isSelected ? "#f0f4ff" : "transparent",
                        color: isSelected ? "#021137" : "#021137",
                      }}
                    >
                      <input
                        type="checkbox"
                        className="accent-[#021137] filter-checkbox"
                        checked={isSelected}
                        onChange={() => {
                          setSelectedCategories((prev) =>
                            prev.includes(cat)
                              ? prev.filter((c) => c !== cat)
                              : [...prev, cat]
                          );
                        }}
                      />
                      <span className={`text-sm font-semibold transition-colors ${isSelected ? "text-[#021137]" : "text-[#444]"}`}>
                        {cat}
                      </span>
                      <span className="text-[#B0B0B0] text-xs ml-auto">
                        ({getCategoryCount(cat)})
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Size */}
            <div className="mb-8">
              <div className="mb-3 text-base font-semibold text-[#021137]">
                Size
              </div>
              <div
                style={{ display: "flex", flexDirection: "column", gap: 12 }}
              >
                <div className="flex flex-wrap gap-2">
                  {sizes.map((size) => {
                    const selected = selectedSizes.includes(size);
                    const count = getSizeCount(size);
                    const isDisabled = count === 0;

                    return (
                      <div key={size} className="relative">
                        <button
                          type="button"
                          className={`size-button w-10 h-8 border rounded text-sm font-medium transition-colors duration-150 ${
                            selected
                              ? "border-[#021137] bg-[#021137] text-white"
                              : isDisabled
                              ? "border-[#E0E0E0] bg-[#F5F5F5] text-[#B0B0B0] cursor-not-allowed"
                              : "border-[#B0B0B0] bg-white text-[#021137] hover:border-[#021137]"
                          }`}
                          disabled={isDisabled}
                          onClick={() => {
                            if (!isDisabled) {
                              setSelectedSizes((prev) =>
                                prev.includes(size)
                                  ? prev.filter((s) => s !== size)
                                  : [...prev, size]
                              );
                            }
                          }}
                        >
                          {size}
                        </button>
                        {/* Show count tooltip on hover */}
                        <span className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-xs text-[#B0B0B0] opacity-0 hover:opacity-100 transition-opacity whitespace-nowrap">
                          ({count})
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Sleeves */}
            <div className="mb-8">
              <div className="mb-3 text-base font-semibold text-[#021137]">
                Sleeves
              </div>
              <div className="flex flex-col gap-2">
                {sleeves.map((sleeve) => {
                  const isSelected = selectedSleeves.includes(sleeve);
                  return (
                    <label
                      key={sleeve}
                      className="flex items-center gap-2 cursor-pointer rounded-md px-2 py-1.5 transition-all duration-150"
                      style={{
                        border: isSelected ? "1.5px solid #021137" : "1.5px solid transparent",
                        background: isSelected ? "#f0f4ff" : "transparent",
                      }}
                    >
                      <input
                        type="checkbox"
                        className="accent-[#021137] filter-checkbox"
                        checked={isSelected}
                        onChange={() => {
                          setSelectedSleeves((prev) =>
                            prev.includes(sleeve)
                              ? prev.filter((s) => s !== sleeve)
                              : [...prev, sleeve]
                          );
                        }}
                      />
                      <span className={`text-sm transition-colors ${isSelected ? "text-[#021137] font-semibold" : "text-[#444]"}`}>
                        {sleeve}
                      </span>
                      <span className="text-[#B0B0B0] text-xs ml-auto">
                        ({getSleeveCount(sleeve)})
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Status */}
            <div className="mb-8">
              <div className="mb-3 text-base font-semibold text-[#021137]">
                Status
              </div>
              <div className="flex flex-col gap-2">
                {statuses.map((status) => {
                  const isSelected = selectedStatuses.includes(status);
                  return (
                    <label
                      key={status}
                      className="flex items-center gap-2 cursor-pointer rounded-md px-2 py-1.5 transition-all duration-150"
                      style={{
                        border: isSelected ? "1.5px solid #021137" : "1.5px solid transparent",
                        background: isSelected ? "#f0f4ff" : "transparent",
                      }}
                    >
                      <input
                        type="checkbox"
                        className="accent-[#021137] filter-checkbox"
                        checked={isSelected}
                        onChange={() => {
                          setSelectedStatuses((prev) =>
                            prev.includes(status)
                              ? prev.filter((s) => s !== status)
                              : [...prev, status]
                          );
                        }}
                      />
                      <span className={`text-sm transition-colors ${isSelected ? "text-[#021137] font-semibold" : "text-[#444]"}`}>
                        {status}
                      </span>
                      <span className="text-[#B0B0B0] text-xs ml-auto">
                        ({getStatusCount(status)})
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>
          </aside>

          {/* Vertical Divider */}
          <div
            className="hidden md:block"
            style={{
              width: 1,
              height: 2739,
              background: "#818181",
              margin: "0 32px",
              alignSelf: "stretch",
            }}
          />

          {/* Collection Grid */}
          <main className="flex-1 flex flex-col pt-2">
            {/* Heading and Sort */}
            <div className="flex items-center justify-between mb-6 px-3 md:px-0">
              {/* Heading: small on mobile, large on desktop */}
              <h1
                className="text-lg md:text-[24px] font-semibold text-[#021137] font-montserrat leading-tight md:leading-normal md:tracking-tight"
                style={{
                  color: "#021137",
                  fontFamily: "Montserrat, sans-serif",
                  fontWeight: 600,
                  letterSpacing: -0.96,
                }}
              >
                Men's Shirts Collection ({filteredProducts.length})
              </h1>

              {/* Desktop: Search + Sort, Mobile: hidden */}
              <div className="hidden md:flex items-center gap-4" ref={searchInputRef}>
                {/* Search Bar */}
                <div className="relative w-[320px]">
                  <div className="flex items-center border-2 border-[#021137] rounded-lg overflow-hidden bg-white">
                    <FaSearch className="ml-3 text-[#021137] w-4 h-4" />
                    <input
                      type="text"
                      placeholder="Search products"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      onFocus={() => searchResults.length > 0 && setShowSearchDropdown(true)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          if (searchResults.length > 0) {
                            handleSelectProduct(searchResults[0]);
                          } else {
                            const exact = products.find(
                              (p) => String(p.itemCode || p.id || "").toLowerCase() === searchQuery.trim().toLowerCase()
                            );
                            if (exact) handleSelectProduct(exact);
                          }
                        }
                      }}
                      className="flex-1 px-3 py-2 text-sm outline-none"
                    />
                    {isSearching && (
                      <div className="mr-3">
                        <div className="animate-spin w-4 h-4 border-2 border-[#021137] border-t-transparent rounded-full"></div>
                      </div>
                    )}
                  </div>

                  {showSearchDropdown && searchResults.length > 0 && (
                    <div className="absolute z-50 w-full mt-1 bg-white border-2 border-[#021137] rounded-lg shadow-lg max-h-64 overflow-y-auto">
                      {searchResults.map((product) => (
                        <div
                          key={product.itemCode || product.id}
                          onClick={() => handleSelectProduct(product)}
                          className="px-4 py-3 hover:bg-gray-100 cursor-pointer border-b border-gray-200 last:border-b-0 transition-colors"
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex-1">
                              <p className="font-medium text-[#021137] text-sm">
                                {product.item_name || product.itemName || product.name || product.title}
                              </p>
                              <p className="text-xs text-gray-600 mt-1">
                                Code: {product.itemCode || product.id}
                              </p>
                              {product.price && (
                                <p className="text-xs text-green-600 mt-1 font-semibold">₹{product.price}</p>
                              )}
                            </div>
                            <button className="ml-3 text-[#021137] text-xs font-medium px-3 py-1 border border-[#021137] rounded hover:bg-[#021137] hover:text-white transition-colors">
                              View
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {showSearchDropdown && searchQuery && searchResults.length === 0 && !isSearching && (
                    <div className="absolute z-50 w-full mt-1 bg-white border-2 border-gray-300 rounded-lg shadow-lg p-3 text-center text-gray-500 text-sm">
                      No products found for "{searchQuery}"
                    </div>
                  )}
                </div>

                {/* Sort Dropdown */}
                <div className="flex items-center bg-transparent relative">
                  <span className="text-[#021137] text-sm mr-2">Sort by:</span>
                  <div className="relative">
                    <select
                      className="font-bold text-sm bg-transparent outline-none border-none appearance-none cursor-pointer pr-6 hover:text-blue-800 transition-colors"
                      value={sort}
                      onChange={(e) => setSort(e.target.value)}
                      style={{ color: "#021137" }}
                    >
                      <option value="Price: Low to High">Price: Low to High</option>
                      <option value="Price: High to Low">Price: High to Low</option>
                    </select>
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="pointer-events-none absolute right-0 top-1/2 transform -translate-y-1/2"
                    >
                      <path
                        d="M4 6L8 10L12 6"
                        stroke="#021137"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            {/* Pagination Info - Top */}
            {filteredProducts.length > 0 && (
              <div className="flex items-center justify-between mb-4 px-3 md:px-0">
                <div className="text-sm text-[#021137]">
                  Showing {startIndex + 1}-
                  {Math.min(endIndex, filteredProducts.length)} of{" "}
                  {filteredProducts.length} products
                </div>
                <div className="text-sm text-[#021137]">
                  Page {currentPage} of {totalPages}
                </div>
              </div>
            )}

            {/* Product Grid */}
            {!isPageLoaded ? (
              // Show skeleton cards until client has hydrated + processed filters
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 px-3 md:gap-5 md:px-0 w-full max-w-full">
                {[...Array(12)].map((_, i) => (
                  <div key={i} className="flex flex-col rounded-[12px] md:rounded-[16px] border border-gray-200 bg-white overflow-hidden w-full">
                    <div
                      className="w-full h-[200px] md:h-[320px] bg-gray-200 rounded-t-[12px] md:rounded-t-[16px]"
                      style={{ backgroundImage: "linear-gradient(90deg,#e5e7eb 25%,#f3f4f6 50%,#e5e7eb 75%)", backgroundSize: "200% 100%", animation: "shimmer 1.4s infinite" }}
                    />
                    <div className="flex flex-col px-2 pt-1 pb-2 gap-1.5 md:px-4 md:pt-2 md:pb-3 md:gap-2 min-h-[80px] md:min-h-[120px]">
                      {["w-12 md:w-20","w-full","w-3/4","w-16"].map((w, j) => (
                        <div key={j} className={`h-3 md:h-4 bg-gray-200 rounded ${w}`}
                          style={{ backgroundImage: "linear-gradient(90deg,#e5e7eb 25%,#f3f4f6 50%,#e5e7eb 75%)", backgroundSize: "200% 100%", animation: "shimmer 1.4s infinite" }}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-[#021137] text-lg mb-4">
                  No products found matching your filters.
                </p>
                <button
                  onClick={clearAllFilters}
                  className="px-6 py-2 bg-[#021137] text-white rounded hover:bg-blue-800 transition-colors"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 px-3 md:gap-5 md:px-0 w-full max-w-full mobile-product-grid">
                {currentProducts.map((product, idx) => {
                  let key =
                    typeof product.id === "string" ||
                    typeof product.id === "number"
                      ? product.id
                      : typeof product.itemCode === "string" ||
                        typeof product.itemCode === "number"
                      ? product.itemCode
                      : `product-${startIndex + idx}`;
                  return (
                    <ProductCard key={key} product={product} index={idx} />
                  );
                })}
              </div>
            )}

            {/* Pagination Controls */}
            {filteredProducts.length > 0 && totalPages > 1 && (
              <div className="w-full flex justify-center">
                <div className="flex flex-wrap items-center justify-center mt-12 mb-8 gap-2 md:gap-2">
                  {/* Previous Button */}
                  <button
                    onClick={goToPrevPage}
                    disabled={currentPage === 1}
                    className="pagination-button flex items-center justify-center gap-2 px-4 py-2 border border-[#021137] text-[#021137] rounded-lg font-medium hover:bg-[#021137] hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed min-w-[40px] min-h-[40px]"
                    style={{ minWidth: 40, minHeight: 40 }}
                  >
                    <FiChevronLeft size={16} />
                    <span className="hidden sm:inline">Previous</span>
                  </button>

                  {/* Page Numbers */}
                  <div className="flex flex-wrap items-center gap-1">
                    {/* First page */}
                    {currentPage > 3 && (
                      <>
                        <button
                          onClick={() => goToPage(1)}
                          className="pagination-button w-10 h-10 border border-[#021137] text-[#021137] rounded-lg font-medium hover:bg-[#021137] hover:text-white transition-colors"
                        >
                          1
                        </button>
                        {currentPage > 4 && (
                          <span className="px-2 text-[#021137] flex items-center justify-center h-10">...</span>
                        )}
                      </>
                    )}

                    {/* Current page and surrounding pages */}
                    {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                      let page;
                      if (totalPages <= 5) {
                        page = i + 1;
                      } else if (currentPage <= 3) {
                        page = i + 1;
                      } else if (currentPage >= totalPages - 2) {
                        page = totalPages - 4 + i;
                      } else {
                        page = currentPage - 2 + i;
                      }

                      if (page < 1 || page > totalPages) return null;

                      return (
                        <button
                          key={page}
                          onClick={() => goToPage(page)}
                          className={`pagination-button w-10 h-10 border rounded-lg font-medium transition-colors ${
                            currentPage === page
                              ? "bg-[#021137] text-white border-[#021137]"
                              : "border-[#021137] text-[#021137] hover:bg-[#021137] hover:text-white"
                          }`}
                          style={{ minWidth: 40, minHeight: 40 }}
                        >
                          {page}
                        </button>
                      );
                    })}

                    {/* Last page */}
                    {currentPage < totalPages - 2 && (
                      <>
                        {currentPage < totalPages - 3 && (
                          <span className="px-2 text-[#021137] flex items-center justify-center h-10">...</span>
                        )}
                        <button
                          onClick={() => goToPage(totalPages)}
                          className="pagination-button w-10 h-10 border border-[#021137] text-[#021137] rounded-lg font-medium hover:bg-[#021137] hover:text-white transition-colors"
                          style={{ minWidth: 40, minHeight: 40 }}
                        >
                          {totalPages}
                        </button>
                      </>
                    )}
                  </div>

                  {/* Next Button */}
                  <button
                    onClick={goToNextPage}
                    disabled={currentPage === totalPages}
                    className="pagination-button flex items-center justify-center gap-2 px-4 py-2 border border-[#021137] text-[#021137] rounded-lg font-medium hover:bg-[#021137] hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed min-w-[40px] min-h-[40px]"
                    style={{ minWidth: 40, minHeight: 40 }}
                  >
                    <span className="hidden sm:inline">Next</span>
                    <FiChevronRight size={16} />
                  </button>
                </div>
              </div>
            )}

            {/* Mobile Pagination - Simplified */}
            {filteredProducts.length > 0 && totalPages > 1 && (
              <div className="flex md:hidden items-center justify-center mt-8 mb-4 gap-4">
                <button
                  onClick={goToPrevPage}
                  disabled={currentPage === 1}
                  className="pagination-button flex items-center gap-1 px-3 py-2 bg-[#021137] text-white rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <FiChevronLeft size={16} />
                  Previous
                </button>

                <span className="text-[#021137] font-medium">
                  {currentPage} / {totalPages}
                </span>

                <button
                  onClick={goToNextPage}
                  disabled={currentPage === totalPages}
                  className="pagination-button flex items-center gap-1 px-3 py-2 bg-[#021137] text-white rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Next
                  <FiChevronRight size={16} />
                </button>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* QuickEnquiry Section - appears at 5% scroll */}
      {isQuickEnquiryVisible && (
        <Suspense fallback={null}>
          <div ref={quickEnquiryRef}>
            <QuickEnquiry />
          </div>
        </Suspense>
      )}

      {/* Floating Camera Button */}
      <Suspense fallback={null}>
        <FloatingCameraButton
          isQuickEnquiryVisible={isQuickEnquiryVisible}
          sectionRef={quickEnquiryRef}
        />
      </Suspense>

      <Suspense fallback={<div style={{ height: 80 }}></div>}>
        <Footer />
      </Suspense>
    </div>
  );
}

// Memoize ProductCard with Next.js Image component
const ProductCard = React.memo(function ProductCard({ product, index }) {
  const [imgError, setImgError] = React.useState(false);
  const [imgLoading, setImgLoading] = React.useState(true);
  const router = useRouter();

  const [resolvedImage, setResolvedImage] = React.useState(null);
  const [triedAllImages, setTriedAllImages] = React.useState(false);

  const primaryImage =
    (product.images && product.images.length > 0 && product.images[0]) ||
    product.image ||
    `/api/images/${product.itemCode || product.id}`;

  React.useEffect(() => {
    setResolvedImage(primaryImage);
    setImgError(false);
    setImgLoading(true);
    setTriedAllImages(false);
  }, [primaryImage]);

  const handleImageLoad = () => {
    setImgLoading(false);
  };

  const handleImageError = async () => {
    // Try fetching full list of images and use the first one (matches product page logic)
    if (!triedAllImages && (product.itemCode || product.id)) {
      try {
        const res = await fetch(
          `/api/images/${product.itemCode || product.id}?all=true`
        );
        const data = await res.json();
        if (data.images && data.images.length > 0) {
          setResolvedImage(data.images[0]);
          setImgError(false);
          setImgLoading(false);
        } else {
          setImgError(true);
          setImgLoading(false);
        }
      } catch (err) {
        setImgError(true);
        setImgLoading(false);
      } finally {
        setTriedAllImages(true);
      }
    } else {
      setImgError(true);
      setImgLoading(false);
    }
  };

  // Check if image is from CloudFront (external) or local API
  const isExternalImage = resolvedImage?.startsWith('http');
  const imageSrc = resolvedImage || primaryImage;

  return (
    <Link href={`/ProductPage/${product.itemCode || product.id}`} tabIndex={0}>
      <div
        className="product-card flex flex-col rounded-[12px] border border-[#9EAFC6] bg-white overflow-hidden w-full max-w-[180px] mx-auto min-w-0 md:rounded-[16px] md:max-w-[250px] md:mx-auto animate-fadeIn cursor-pointer"
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter")
            router.push(`/ProductPage/${product.itemCode || product.id}`);
        }}
      >
        {/* Product Image - With Next.js Image component for optimization */}
        <div
          className="w-full relative rounded-t-[12px] h-[200px] md:rounded-t-[16px] md:h-[320px] border-b-0 md:border md:border-[#9EAFC6] bg-gray-200 flex items-center justify-center overflow-hidden"
          style={{ aspectRatio: "1/1" }}
        >
          {!imgError ? (
            <>
              {imgLoading && (
                <div className="absolute inset-0 flex items-center justify-center z-10">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#021137]"></div>
                </div>
              )}
              {isExternalImage ? (
                <Image
                  src={imageSrc}
                  alt={product.title || "Product image"}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover rounded-t-[12px] md:rounded-t-[16px]"
                  onError={handleImageError}
                  onLoad={handleImageLoad}
                  loading={index < 8 ? "eager" : "lazy"}
                  priority={index < 6}
                />
              ) : (
                <img
                  src={imageSrc}
                  alt={product.title || "Product image"}
                  className="w-full h-full object-cover rounded-t-[12px] md:rounded-t-[16px]"
                  onError={handleImageError}
                  onLoad={handleImageLoad}
                  loading={index < 6 ? "eager" : "lazy"}
                  style={{
                    objectFit: "cover",
                    objectPosition: "center",
                  }}
                />
              )}
            </>
          ) : (
            <span className="text-[#818181] text-xs md:text-base font-semibold">
              Image Unavailable
            </span>
          )}
        </div>
        {/* Caption */}
        <div className="flex flex-col px-2 pt-1 pb-2 gap-0.5 relative h-[80px] rounded-b-[12px] bg-white md:px-4 md:pt-2 md:pb-2 md:gap-1 md:h-[120px] md:rounded-b-[16px]">
          {/* Logo */}
          <Image
            src="/aeromen-card-img.png"
            alt="Aeromen Logo"
            width={80}
            height={28}
            className="w-12 h-4 object-contain mb-0.5 md:w-20 md:h-7 md:mb-0"
          />
          <span
            className="text-xs font-medium text-[#021137] mb-0.5 break-words leading-snug md:text-base md:mb-1 md:min-h-[28px]"
            title={product.title || product.name}
            style={{ wordBreak: "break-word" }}
          >
            {product.title || product.name}
          </span>
          <div className="flex items-center gap-0.5 flex-wrap md:gap-2">
            <span className="text-sm font-bold text-[#021137] md:text-lg">
              ₹{product.price}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
});

const FilterTag = React.memo(function FilterTag({ label, onRemove }) {
  return (
    <span className="filter-tag px-3 py-1 bg-[#E6E6E6] rounded-full text-sm flex items-center gap-2 cursor-pointer">
      {label}
      <span
        className="text-lg cursor-pointer hover:text-red-600 transition-colors"
        onClick={onRemove}
      >
        &times;
      </span>
    </span>
  );
});

// Mobile Filters Component
function MobileFilters({
  categories,
  sleeves,
  sizes,
  statuses,
  selectedCategories,
  setSelectedCategories,
  selectedSleeves,
  setSelectedSleeves,
  selectedSizes,
  setSelectedSizes,
  selectedStatuses,
  setSelectedStatuses,
  sort,
  setSort,
  clearAllFilters,
  onClose,
  getCategoryCount,
  getSleeveCount,
  getSizeCount,
  getStatusCount,
}) {
  return (
    <div>
      {/* Category Filter */}
      <div className="mb-6">
        <div className="mb-3 text-base font-semibold text-[#021137]">
          Category
        </div>
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => {
            const isSelected = selectedCategories.includes(cat);
            return (
              <label
                key={cat}
                className="flex items-center gap-1.5 cursor-pointer rounded-md px-2 py-1.5 transition-all duration-150"
                style={{
                  border: isSelected ? "1.5px solid #021137" : "1.5px solid transparent",
                  background: isSelected ? "#f0f4ff" : "transparent",
                }}
              >
                <input
                  type="checkbox"
                  className="accent-[#021137]"
                  checked={isSelected}
                  onChange={() => {
                    setSelectedCategories((prev) =>
                      prev.includes(cat)
                        ? prev.filter((c) => c !== cat)
                        : [...prev, cat]
                    );
                  }}
                />
                <span className={`text-sm font-semibold ${isSelected ? "text-[#021137]" : "text-[#333]"}`}>
                  {cat}
                </span>
                <span className="text-[#B0B0B0] text-xs">
                  ({getCategoryCount(cat)})
                </span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Size Filter */}
      <div className="mb-6">
        <div className="mb-3 text-base font-semibold text-[#021137]">Size</div>
        <div className="flex flex-wrap gap-2">
          {sizes.map((size) => {
            const selected = selectedSizes.includes(size);
            const count = getSizeCount(size);
            const isDisabled = count === 0;

            return (
              <button
                key={size}
                type="button"
                className={`size-button w-10 h-8 border rounded text-sm font-medium transition-colors duration-150 ${
                  selected
                    ? "border-[#021137] bg-[#021137] text-white"
                    : isDisabled
                    ? "border-[#E0E0E0] bg-[#F5F5F5] text-[#B0B0B0] cursor-not-allowed"
                    : "border-[#B0B0B0] bg-white text-[#021137]"
                }`}
                disabled={isDisabled}
                onClick={() => {
                  if (!isDisabled) {
                    setSelectedSizes((prev) =>
                      prev.includes(size)
                        ? prev.filter((s) => s !== size)
                        : [...prev, size]
                    );
                  }
                }}
              >
                {size}
              </button>
            );
          })}
        </div>
      </div>

      {/* Sleeves Filter */}
      <div className="mb-6">
        <div className="mb-3 text-base font-semibold text-[#021137]">
          Sleeves
        </div>
        <div className="flex flex-col gap-1">
          {sleeves.map((sleeve) => {
            const isSelected = selectedSleeves.includes(sleeve);
            return (
              <label
                key={sleeve}
                className="flex items-center gap-1.5 cursor-pointer rounded-md px-2 py-1.5 transition-all duration-150"
                style={{
                  border: isSelected ? "1.5px solid #021137" : "1.5px solid transparent",
                  background: isSelected ? "#f0f4ff" : "transparent",
                }}
              >
                <input
                  type="checkbox"
                  className="accent-[#021137]"
                  checked={isSelected}
                  onChange={() => {
                    setSelectedSleeves((prev) =>
                      prev.includes(sleeve)
                        ? prev.filter((s) => s !== sleeve)
                        : [...prev, sleeve]
                    );
                  }}
                />
                <span className={`text-sm ${isSelected ? "text-[#021137] font-semibold" : "text-[#333]"}`}>
                  {sleeve}
                </span>
                <span className="text-[#B0B0B0] text-xs ml-auto">
                  ({getSleeveCount(sleeve)})
                </span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Status Filter */}
      <div className="mb-6">
        <div className="mb-3 text-base font-semibold text-[#021137]">
          Status
        </div>
        <div className="flex flex-col gap-1">
          {statuses.map((status) => {
            const isSelected = selectedStatuses.includes(status);
            return (
              <label
                key={status}
                className="flex items-center gap-1.5 cursor-pointer rounded-md px-2 py-1.5 transition-all duration-150"
                style={{
                  border: isSelected ? "1.5px solid #021137" : "1.5px solid transparent",
                  background: isSelected ? "#f0f4ff" : "transparent",
                }}
              >
                <input
                  type="checkbox"
                  className="accent-[#021137]"
                  checked={isSelected}
                  onChange={() => {
                    setSelectedStatuses((prev) =>
                      prev.includes(status)
                        ? prev.filter((s) => s !== status)
                        : [...prev, status]
                    );
                  }}
                />
                <span className={`text-sm ${isSelected ? "text-[#021137] font-semibold" : "text-[#333]"}`}>
                  {status}
                </span>
                <span className="text-[#B0B0B0] text-xs ml-auto">
                  ({getStatusCount(status)})
                </span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Sort Section */}
      <div className="mb-6">
        <div className="mb-3 text-base font-semibold text-[#021137]">Sort</div>
        <div className="flex flex-col gap-2">
          {["Price: Low to High", "Price: High to Low"].map((option) => (
            <label
              key={option}
              className="flex items-center gap-2 text-[#021137] text-sm cursor-pointer"
            >
              <input
                type="radio"
                name="sort-mobile"
                className="accent-[#021137]"
                checked={sort === option}
                onChange={() => setSort(option)}
              />
              {option}
            </label>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="flex justify-between gap-4 mt-6">
        <button
          className="flex-1 py-3 rounded-lg border border-[#021137] text-[#021137] font-semibold hover:bg-[#021137] hover:text-white transition-colors"
          onClick={clearAllFilters}
        >
          Clear all
        </button>
        <button
          className="flex-1 py-3 rounded-lg bg-[#021137] text-white font-semibold hover:bg-blue-800 transition-colors"
          onClick={onClose}
        >
          Apply
        </button>
      </div>
    </div>
  );
}
