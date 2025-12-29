"use client";
import React, {
  useState,
  useEffect,
  Suspense,
  lazy,
  useRef,
  useMemo,
} from "react";
import { useParams, useRouter } from "next/navigation";
import SolidHeader from "@/components/shared/SolidHeader";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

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
      <div className="w-full relative rounded-t-[12px] h-[200px] md:rounded-t-[16px] md:h-[320px] bg-gray-300" />
      <div className="flex flex-col px-2 pt-1 pb-2 gap-0.5 relative min-h-[60px] rounded-b-[12px] bg-white md:px-4 md:pt-2 md:pb-2 md:gap-1 md:min-h-[120px] md:rounded-b-[16px]">
        <div className="w-12 h-4 bg-gray-300 rounded md:w-20 md:h-7 mb-0.5 md:mb-0" />
        <div className="w-full h-4 bg-gray-300 rounded mb-0.5 md:mb-1" />
        <div className="w-16 h-4 bg-gray-300 rounded" />
      </div>
    </div>
  );
}

// Memoized Product Card Component
const ProductCard = React.memo(({ product, index }) => {
  const [imgError, setImgError] = useState(false);
  const [imgLoading, setImgLoading] = useState(true);
  const [resolvedImage, setResolvedImage] = useState(null);
  const [triedAllImages, setTriedAllImages] = useState(false);
  const router = useRouter();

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

  const handleClick = () => {
    router.push(`/ProductPage/${product.itemCode || product.id}`);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleClick();
  };

  return (
    <div
      className="product-card flex flex-col rounded-[12px] border border-[#9EAFC6] bg-white overflow-hidden w-full max-w-[180px] mx-auto min-w-0 md:rounded-[16px] md:max-w-[250px] md:mx-auto animate-fadeIn cursor-pointer hover:shadow-lg transition-shadow duration-200"
      onClick={handleClick}
      role="button"
      tabIndex={0}
      onKeyDown={handleKeyDown}
    >
      <div
        className="w-full relative rounded-t-[12px] h-[200px] md:rounded-t-[16px] md:h-[320px] border-b-0 md:border md:border-[#9EAFC6] bg-gray-200 flex items-center justify-center"
        style={{ aspectRatio: "1/1" }}
      >
        {!imgError ? (
          <>
            {imgLoading && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#021137]"></div>
              </div>
            )}
            <img
              src={resolvedImage || primaryImage}
              alt={product.title || product.name || "Product image"}
              className="w-full h-full object-cover rounded-t-[12px] md:rounded-t-[16px]"
              style={{ objectFit: "cover", objectPosition: "center" }}
              onError={handleImageError}
              onLoad={handleImageLoad}
              loading={index < 6 ? "eager" : "lazy"}
            />
          </>
        ) : (
          <span className="text-[#818181] text-xs md:text-base font-semibold">
            Image Unavailable
          </span>
        )}
      </div>
      <div className="flex flex-col px-2 pt-1 pb-2 gap-0.5 relative h-[80px] rounded-b-[12px] bg-white md:px-4 md:pt-2 md:pb-2 md:gap-1 md:h-[120px] md:rounded-b-[16px]">
        <img
          src="/aeromen-card-img.png"
          alt="Aeromen Logo"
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
  );
});

ProductCard.displayName = "ProductCard";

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

  // Available sleeve types from API filters
  const [availableSleeves, setAvailableSleeves] = useState([]);

  // Optimized fetch with query parameters - leverages Redis cache from API
  useEffect(() => {
    async function fetchProducts() {
      setLoading(true);
      setError(null);
      try {
        // Build query params - API will use Redis cache
        const queryParams = new URLSearchParams({
          category: backendCategory,
        });

        // Add sleeve filter if selected
        if (selectedSleeves.length > 0) {
          queryParams.append("sleeve", selectedSleeves[0]);
        }

        const res = await fetch(`/api/products?${queryParams.toString()}`);

        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }

        const data = await res.json();

        // Set products (already filtered by API)
        setProducts(data.products || []);

        // Extract available sleeves from filter metadata
        if (data.filters?.sleeves) {
          setAvailableSleeves(Object.keys(data.filters.sleeves));
        }
      } catch (err) {
        console.error("Error fetching products:", err);
        setError("Failed to load products");
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, [backendCategory, selectedSleeves]);

  // Memoized sorting and filtering (client-side for sort only)
  const filteredAndSortedProducts = useMemo(() => {
    let sorted = [...products];

    // Sort based on selection
    sorted.sort((a, b) => {
      switch (sort) {
        case "Price: Low to High":
          return a.price - b.price;
        case "Price: High to Low":
          return b.price - a.price;
        case "Best Sellers":
          return (b.sales || 0) - (a.sales || 0);
        case "Newest First":
          return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
        default:
          return 0;
      }
    });

    return sorted;
  }, [products, sort]);

  // Memoize pagination calculations
  const paginationData = useMemo(() => {
    const total = Math.ceil(
      filteredAndSortedProducts.length / PRODUCTS_PER_PAGE
    );
    const start = (currentPage - 1) * PRODUCTS_PER_PAGE;
    const end = start + PRODUCTS_PER_PAGE;
    return {
      totalPages: total,
      startIndex: start,
      endIndex: end,
      currentProducts: filteredAndSortedProducts.slice(start, end),
    };
  }, [filteredAndSortedProducts, currentPage]);

  // Pagination handlers
  const goToNextPage = () => {
    if (currentPage < paginationData.totalPages) {
      setCurrentPage(currentPage + 1);
      window.scrollTo({ top: 400, behavior: "smooth" });
    }
  };

  const goToPrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
      window.scrollTo({ top: 400, behavior: "smooth" });
    }
  };

  const goToPage = (page) => {
    if (page >= 1 && page <= paginationData.totalPages) {
      setCurrentPage(page);
      window.scrollTo({ top: 400, behavior: "smooth" });
    }
  };

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedSleeves, sort]);

  // Inject styles for animations (only once)
  useEffect(() => {
    if (
      typeof document !== "undefined" &&
      !document.querySelector("#category-collections-styles")
    ) {
      const styleSheet = document.createElement("style");
      styleSheet.id = "category-collections-styles";
      styleSheet.innerHTML = `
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
        
        .product-card {
          transition: all 0.3s ease-in-out;
        }
        
        .product-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 25px rgba(34, 60, 124, 0.15);
        }
        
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
      <div className="min-h-screen w-full flex justify-center bg-[#F8F8F8] pt-3 pb-10 md:py-10">
        <main className="flex-1 flex flex-col pt-2 max-w-6xl mx-auto">
          <h1 className="text-lg md:text-[24px] font-semibold text-[#021137] font-montserrat leading-tight md:leading-normal md:tracking-tight mb-6 ml-2 md:ml-0">
            {categoryLabel} Collection ({filteredAndSortedProducts.length})
          </h1>

          {/* Filter Dropdowns Row */}
          <div className="flex flex-wrap gap-2 md:gap-4 mb-6 items-center w-full">
            {/* Sort Dropdown */}
            <div className="flex-1 min-w-[110px] px-2 md:px-0 md:max-w-[200px]">
              <label className="mr-2 text-[#021137] font-medium text-xs md:text-base">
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
              <label className="mr-2 text-[#021137] font-medium text-xs md:text-base">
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
                {availableSleeves.map((sleeve) => (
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
              <div className="text-sm text-[#021137]">
                Showing {paginationData.startIndex + 1}-
                {Math.min(
                  paginationData.endIndex,
                  filteredAndSortedProducts.length
                )}{" "}
                of {filteredAndSortedProducts.length} products
              </div>
              <div className="text-sm text-[#021137]">
                Page {currentPage} of {paginationData.totalPages}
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
              <p className="text-[#021137] text-lg mb-4">
                No products found matching your filters.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 px-3 md:gap-5 md:px-0 w-full max-w-full mobile-product-grid">
              {paginationData.currentProducts.map((product, idx) => (
                <ProductCard
                  key={product.id || product.itemCode || idx}
                  product={product}
                  index={idx}
                />
              ))}
            </div>
          )}

          {/* Desktop Pagination Controls */}
          {filteredAndSortedProducts.length > 0 &&
            paginationData.totalPages > 1 && (
              <div className="hidden md:block w-full">
                <div className="flex flex-wrap items-center justify-center mt-12 mb-8 gap-2 md:gap-2">
                  {/* Previous Button */}
                  <button
                    onClick={goToPrevPage}
                    disabled={currentPage === 1}
                    className="pagination-button flex items-center justify-center gap-2 px-4 py-2 border border-[#021137] text-[#021137] rounded-lg font-medium hover:bg-[#021137] hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed min-w-[40px] min-h-[40px]"
                    style={{ minWidth: 40, minHeight: 40 }}
                    aria-label="Previous page"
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
                          aria-label="Go to page 1"
                        >
                          1
                        </button>
                        {currentPage > 4 && (
                          <span className="px-2 text-[#021137] flex items-center justify-center h-10">
                            ...
                          </span>
                        )}
                      </>
                    )}

                    {/* Current page and surrounding pages */}
                    {Array.from(
                      { length: Math.min(5, paginationData.totalPages) },
                      (_, i) => {
                        let page;
                        if (paginationData.totalPages <= 5) {
                          page = i + 1;
                        } else if (currentPage <= 3) {
                          page = i + 1;
                        } else if (
                          currentPage >=
                          paginationData.totalPages - 2
                        ) {
                          page = paginationData.totalPages - 4 + i;
                        } else {
                          page = currentPage - 2 + i;
                        }

                        if (page < 1 || page > paginationData.totalPages)
                          return null;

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
                            aria-label={`Go to page ${page}`}
                            aria-current={
                              currentPage === page ? "page" : undefined
                            }
                          >
                            {page}
                          </button>
                        );
                      }
                    )}

                    {/* Last page */}
                    {currentPage < paginationData.totalPages - 2 && (
                      <>
                        {currentPage < paginationData.totalPages - 3 && (
                          <span className="px-2 text-[#021137] flex items-center justify-center h-10">
                            ...
                          </span>
                        )}
                        <button
                          onClick={() => goToPage(paginationData.totalPages)}
                          className="pagination-button w-10 h-10 border border-[#021137] text-[#021137] rounded-lg font-medium hover:bg-[#021137] hover:text-white transition-colors"
                          style={{ minWidth: 40, minHeight: 40 }}
                          aria-label={`Go to page ${paginationData.totalPages}`}
                        >
                          {paginationData.totalPages}
                        </button>
                      </>
                    )}
                  </div>

                  {/* Next Button */}
                  <button
                    onClick={goToNextPage}
                    disabled={currentPage === paginationData.totalPages}
                    className="pagination-button flex items-center justify-center gap-2 px-4 py-2 border border-[#021137] text-[#021137] rounded-lg font-medium hover:bg-[#021137] hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed min-w-[40px] min-h-[40px]"
                    style={{ minWidth: 40, minHeight: 40 }}
                    aria-label="Next page"
                  >
                    <span className="hidden sm:inline">Next</span>
                    <FiChevronRight size={16} />
                  </button>
                </div>
              </div>
            )}

          {/* Mobile Pagination - Simplified */}
          {filteredAndSortedProducts.length > 0 &&
            paginationData.totalPages > 1 && (
              <div className="flex md:hidden items-center justify-center mt-8 mb-4 gap-4">
                <button
                  onClick={goToPrevPage}
                  disabled={currentPage === 1}
                  className="pagination-button flex items-center gap-1 px-3 py-2 bg-[#021137] text-white rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                  aria-label="Previous page"
                >
                  <FiChevronLeft size={16} />
                  Previous
                </button>

                <span className="text-[#021137] font-medium">
                  {currentPage} / {paginationData.totalPages}
                </span>

                <button
                  onClick={goToNextPage}
                  disabled={currentPage === paginationData.totalPages}
                  className="pagination-button flex items-center gap-1 px-3 py-2 bg-[#021137] text-white rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                  aria-label="Next page"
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
