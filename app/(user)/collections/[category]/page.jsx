"use client";
import React, { useState, useEffect, Suspense, lazy, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import SolidHeader from "@/components/shared/SolidHeader";
import { FiGrid, FiList, FiFilter, FiX } from "react-icons/fi";
import Image from "next/image";
import Link from "next/link";

const Footer = lazy(() => import("@/components/shared/Footer"));
const QuickEnquiry = lazy(() => import("@/components/shared/QuickEnquiry"));
const FloatingCameraButton = lazy(() => import("@/components/shared/FloatingCameraButton"));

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
  const [sort, setSort] = useState("Newest First");
  const [selectedSleeves, setSelectedSleeves] = useState([]);

  // Floating Camera Button & QuickEnquiry logic
  const [isQuickEnquiryVisible, setIsQuickEnquiryVisible] = useState(false);
  const [isPageLoaded, setIsPageLoaded] = useState(false);
  const quickEnquiryRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => setIsPageLoaded(true), 100);
    const handleScroll = () => {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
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
                  objectPosition: "center"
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
                {/* <option value="Newest First">Newest First</option> */}
                <option value="Price: Low to High">Price: Low to High</option>
                <option value="Price: High to Low">Price: High to Low</option>
                {/* <option value="Best Sellers">Best Sellers</option> */}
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
              {filteredAndSortedProducts.map((product, idx) => (
                <ProductCard
                  key={product.id || product.itemCode || idx}
                  product={product}
                  index={idx}
                />
              ))}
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
