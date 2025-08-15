"use client";
import React, { useState, useEffect, Suspense, lazy, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import SolidHeader from "@/components/shared/SolidHeader";
import {
  FiGrid,
  FiList,
  FiFilter,
  FiX,
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";
import Image from "next/image";
import Link from "next/link";

const Footer = lazy(() => import("@/components/shared/Footer"));
const QuickEnquiry = lazy(() => import("@/components/shared/QuickEnquiry"));
const FloatingCameraButton = lazy(() =>
  import("@/components/shared/FloatingCameraButton")
);

const categoryMap = {
  checks: "Checked Shirts",
  prints: "Printed Shirts",
  stripes: "Striped Shirts",
  plains: "Plain Shirts",
};

// Skeleton loading component
function ProductCardSkeleton() {
  return (
    <div className="product-card flex flex-col rounded-[12px] border border-[#9EAFC6] bg-white overflow-hidden w-full max-w-[180px] mx-auto min-w-0 md:rounded-[16px] md:max-w-[250px] md:mx-auto animate-pulse">
      <div className="w-full relative rounded-t-[12px] h-[140px] md:rounded-t-[16px] md:h-[270px] bg-gray-300" />
      <div className="flex flex-col px-2 pt-1 pb-2 gap-0.5 relative min-h-[60px] rounded-b-[12px] bg-white md:px-4 md:pt-2 md:pb-2 md:gap-1 md:min-h-[120px] md:rounded-b-[16px]">
        <div className="w-12 h-4 bg-gray-300 rounded md:w-20 md:h-7 mb-0.5 md:mb-0" />
        <div className="w-full h-4 bg-gray-300 rounded mb-0.5 md:mb-1" />
        <div className="w-16 h-4 bg-gray-300 rounded" />
      </div>
    </div>
  );
}

export default function CategoryCollectionsPage() {
  const params = useParams();
  const router = useRouter();
  const categoryParam = params.category?.toLowerCase() || "";
  const categoryLabel = categoryMap[categoryParam] || categoryParam;
  const backendCategory =
    categoryParam === "plains" ? "Plain Shirts" : categoryLabel;

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [sort, setSort] = useState("Price: Low to High");
  const [selectedSleeves, setSelectedSleeves] = useState([]);

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const PRODUCTS_PER_PAGE = 50;

  // Floating Camera Button & QuickEnquiry logic
  const [isQuickEnquiryVisible, setIsQuickEnquiryVisible] = useState(false);
  const [isPageLoaded, setIsPageLoaded] = useState(false);
  const quickEnquiryRef = useRef(null);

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

  const sleeves = [
    "Full Sleeves",
    "Half Sleeves",
    "Chinese Collar",
    "Button Down",
    "Double Cuff",
  ];

  useEffect(() => {
    async function fetchProducts() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(
          `/api/products?category=${encodeURIComponent(backendCategory)}`
        );
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }
        const data = await res.json();
        setProducts(data.products || []);
      } catch (err) {
        console.error("Error fetching products:", err);
        setError("Failed to load products");
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, [backendCategory]);

  // Filter and sort products
  const filteredAndSortedProducts = products
    .filter(
      (product) =>
        selectedSleeves.length === 0 || product.sleeve === selectedSleeves[0]
    )
    .sort((a, b) => {
      if (sort === "Price: Low to High") return a.price - b.price;
      if (sort === "Price: High to Low") return b.price - a.price;
      if (sort === "Best Sellers") return (b.sales || 0) - (a.sales || 0);
      if (sort === "Newest First") return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
      return 0;
    });

  // Calculate pagination values
  const totalPages = Math.ceil(
    filteredAndSortedProducts.length / PRODUCTS_PER_PAGE
  );
  const startIndex = (currentPage - 1) * PRODUCTS_PER_PAGE;
  const endIndex = startIndex + PRODUCTS_PER_PAGE;
  const currentProducts = filteredAndSortedProducts.slice(startIndex, endIndex);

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

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedSleeves, sort]);

  // Inject styles for animations
  useEffect(() => {
    if (
      typeof document !== "undefined" &&
      !document.querySelector("#category-collections-styles")
    ) {
      const styleSheet = document.createElement("style");
      styleSheet.id = "category-collections-styles";
      styleSheet.innerHTML = `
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
        
        /* Product card animations */
        .product-card {
          transition: all 0.3s ease-in-out;
        }
        
        .product-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 25px rgba(34, 60, 124, 0.15);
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

  function ProductCard({ product, index }) {
    const [imgError, setImgError] = useState(false);
    const [imgLoading, setImgLoading] = useState(true);

    // Create optimized image URL with fallback
    const getImageUrl = () => {
      if (product.image) return product.image;
      return `/api/images/${product.itemCode || product.id}`;
    };

    // Generate blur data URL for placeholder
    const blurDataURL =
      "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyLli+GT5QjgFmVmBzAALEgggg+QgMBBBBBBBBB/9k=";

    return (
      <div
        className="product-card flex flex-col rounded-[12px] border border-[#9EAFC6] bg-white overflow-hidden w-full max-w-[180px] mx-auto min-w-0 md:rounded-[16px] md:max-w-[250px] md:mx-auto animate-fadeIn cursor-pointer hover:shadow-lg transition-shadow duration-200"
        onClick={() =>
          router.push(`/ProductPage/${product.itemCode || product.id}`)
        }
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter")
            router.push(`/ProductPage/${product.itemCode || product.id}`);
        }}
      >
        <div
          className="w-full relative rounded-t-[12px] h-[160px] md:rounded-t-[16px] md:h-[270px] border-b-0 md:border md:border-[#9EAFC6] bg-gray-200 flex items-center justify-center"
          style={{ aspectRatio: "1/1" }}
        >
          {!imgError ? (
            <>
              {imgLoading && (
                <div className="absolute inset-0 bg-gray-200 animate-pulse rounded-t-[12px] md:rounded-t-[16px]" />
              )}
              <Image
                src={getImageUrl()}
                alt={product.title || product.name}
                fill
                className={`w-full h-full object-cover rounded-t-[12px] md:rounded-t-[16px] transition-opacity duration-300 ${
                  imgLoading ? "opacity-0" : "opacity-100"
                }`}
                style={{
                  objectFit: "contain",
                  objectPosition: "center",
                }}
                onError={() => {
                  setImgError(true);
                  setImgLoading(false);
                }}
                onLoad={() => setImgLoading(false)}
                sizes="(max-width: 768px) 180px, 250px"
                priority={index < 4} // Prioritize first 4 images
                placeholder="blur"
                blurDataURL={blurDataURL}
                quality={75} // Reduce quality for faster loading
              />
            </>
          ) : (
            <span className="text-[#818181] text-xs md:text-base font-semibold">
              Image Unavailable
            </span>
          )}
        </div>
        <div className="flex flex-col px-2 pt-1 pb-2 gap-0.5 relative h-[80px] rounded-b-[12px] bg-white md:px-4 md:pt-2 md:pb-2 md:gap-1 md:h-[120px] md:rounded-b-[16px]">
          <Image
            src="/aeromen-card-img.png"
            alt="Aeromen Logo"
            width={80}
            height={24}
            className="w-12 h-4 object-contain mb-0.5 md:w-20 md:h-7 md:mb-0"
          />
          <span
            className="text-xs font-medium text-[#223C7C] mb-0.5 break-words leading-snug md:text-base md:mb-1 md:min-h-[28px]"
            title={product.title || product.name}
            style={{ wordBreak: "break-word" }}
          >
            {product.title || product.name}
          </span>
          <div className="flex items-center gap-0.5 flex-wrap md:gap-2">
            <span className="text-sm font-bold text-[#223C7C] md:text-lg">
              ₹{product.price}
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <SolidHeader />
      {/* Remove the DynamicHeroSection component usage */}
      <div className="min-h-screen w-full flex justify-center bg-[#F8F8F8] pt-3 pb-10 md:py-10">
        <main className="flex-1 flex flex-col pt-2 max-w-6xl mx-auto">
          <h1 className="text-lg md:text-[24px] font-semibold text-[#223C7C] font-montserrat leading-tight md:leading-normal md:tracking-tight mb-6 ml-2 md:ml-0">
            {categoryLabel} Collection ({filteredAndSortedProducts.length})
          </h1>

          {/* Filter Dropdowns Row */}
          <div className="flex flex-wrap gap-2 md:gap-4 mb-6 items-center w-full">
            {/* Sort Dropdown */}
            <div className="flex-1 min-w-[110px] px-2 md:px-0 md:max-w-[200px]">
              <label className="mr-2 text-[#223C7C] font-medium text-xs md:text-base">
                Sort by:
              </label>
              <select
                className="border rounded px-1 py-1 text-xs md:text-base w-full md:max-w-[200px]"
                value={sort}
                onChange={(e) => setSort(e.target.value)}
              >
                <option value="Price: Low to High">Price: Low to High</option>
                <option value="Price: High to Low">Price: High to Low</option>
              </select>
            </div>

            {/* Sleeves Dropdown */}
            <div className="flex-1 min-w-[110px] px-2 md:px-0 md:max-w-[200px]">
              <label className="mr-2 text-[#223C7C] font-medium text-xs md:text-base">
                Sleeves:
              </label>
              <select
                className="border rounded px-1 py-1 text-xs md:text-base w-full md:max-w-[200px]"
                value={selectedSleeves[0] || ""}
                onChange={(e) =>
                  setSelectedSleeves(e.target.value ? [e.target.value] : [])
                }
              >
                <option value="">All Sleeves</option>
                {sleeves.map((sleeve) => (
                  <option key={sleeve} value={sleeve}>
                    {sleeve}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Pagination Info - Top */}
          {filteredAndSortedProducts.length > 0 && (
            <div className="flex items-center justify-between mb-4 px-3 md:px-0">
              <div className="text-sm text-[#223C7C]">
                Showing {startIndex + 1}-
                {Math.min(endIndex, filteredAndSortedProducts.length)} of{" "}
                {filteredAndSortedProducts.length} products
              </div>
              <div className="text-sm text-[#223C7C]">
                Page {currentPage} of {totalPages}
              </div>
            </div>
          )}

          {/* Products Grid */}
          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 px-3 md:gap-5 md:px-0 w-full max-w-full">
              {Array.from({ length: 8 }).map((_, idx) => (
                <ProductCardSkeleton key={idx} />
              ))}
            </div>
          ) : error ? (
            <div className="text-center py-20 text-red-600">{error}</div>
          ) : filteredAndSortedProducts.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-[#223C7C] text-lg mb-4">
                No products found matching your filters.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 px-3 md:gap-5 md:px-0 w-full max-w-full mobile-product-grid">
              {currentProducts.map((product, idx) => (
                <ProductCard
                  key={product.id || product.itemCode || idx}
                  product={product}
                  index={idx}
                />
              ))}
            </div>
          )}

          {/* Desktop Pagination Controls */}
          {filteredAndSortedProducts.length > 0 && totalPages > 1 && (
            <div className="hidden md:block w-full">
              <div className="flex flex-wrap items-center justify-center mt-12 mb-8 gap-2 md:gap-2">
                {/* Previous Button */}
                <button
                  onClick={goToPrevPage}
                  disabled={currentPage === 1}
                  className="pagination-button flex items-center justify-center gap-2 px-4 py-2 border border-[#223C7C] text-[#223C7C] rounded-lg font-medium hover:bg-[#223C7C] hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed min-w-[40px] min-h-[40px]"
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
                        className="pagination-button w-10 h-10 border border-[#223C7C] text-[#223C7C] rounded-lg font-medium hover:bg-[#223C7C] hover:text-white transition-colors"
                      >
                        1
                      </button>
                      {currentPage > 4 && (
                        <span className="px-2 text-[#223C7C] flex items-center justify-center h-10">
                          ...
                        </span>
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
                            ? "bg-[#223C7C] text-white border-[#223C7C]"
                            : "border-[#223C7C] text-[#223C7C] hover:bg-[#223C7C] hover:text-white"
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
                        <span className="px-2 text-[#223C7C] flex items-center justify-center h-10">
                          ...
                        </span>
                      )}
                      <button
                        onClick={() => goToPage(totalPages)}
                        className="pagination-button w-10 h-10 border border-[#223C7C] text-[#223C7C] rounded-lg font-medium hover:bg-[#223C7C] hover:text-white transition-colors"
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
                  className="pagination-button flex items-center justify-center gap-2 px-4 py-2 border border-[#223C7C] text-[#223C7C] rounded-lg font-medium hover:bg-[#223C7C] hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed min-w-[40px] min-h-[40px]"
                  style={{ minWidth: 40, minHeight: 40 }}
                >
                  <span className="hidden sm:inline">Next</span>
                  <FiChevronRight size={16} />
                </button>
              </div>
            </div>
          )}

          {/* Mobile Pagination - Simplified */}
          {filteredAndSortedProducts.length > 0 && totalPages > 1 && (
            <div className="flex md:hidden items-center justify-center mt-8 mb-4 gap-4">
              <button
                onClick={goToPrevPage}
                disabled={currentPage === 1}
                className="pagination-button flex items-center gap-1 px-3 py-2 bg-[#223C7C] text-white rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <FiChevronLeft size={16} />
                Previous
              </button>

              <span className="text-[#223C7C] font-medium">
                {currentPage} / {totalPages}
              </span>

              <button
                onClick={goToNextPage}
                disabled={currentPage === totalPages}
                className="pagination-button flex items-center gap-1 px-3 py-2 bg-[#223C7C] text-white rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next
                <FiChevronRight size={16} />
              </button>
            </div>
          )}
        </main>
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
