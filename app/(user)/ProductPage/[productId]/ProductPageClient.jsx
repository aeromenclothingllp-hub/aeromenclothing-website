"use client";
import Footer from "@/components/shared/Footer";
import SolidHeader from "@/components/shared/SolidHeader";
import React, { useState, useEffect, useRef, useCallback } from "react";
import { GoPlus, GoDash } from "react-icons/go";
import { IoIosCheckmarkCircle } from "react-icons/io";
import { Montserrat } from "next/font/google";
import YouMayLike from "@/components/user/product-page/youmaylike";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";
import QuickEnquiry from "@/components/shared/QuickEnquiry";
import FloatingCameraButton from "@/components/shared/FloatingCameraButton";
import { useParams, useRouter } from "next/navigation";
import { useCart } from "@/components/shared/CartContext";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

// Skeleton shimmer box — used throughout loading state
function SkeletonBox({ className = "" }) {
  return (
    <div
      className={`bg-gray-200 rounded ${className}`}
      style={{
        backgroundImage: "linear-gradient(90deg,#e5e7eb 25%,#f3f4f6 50%,#e5e7eb 75%)",
        backgroundSize: "200% 100%",
        animation: "shimmer 1.4s infinite",
      }}
    />
  );
}

// Full-page product skeleton — mirrors the real product page layout exactly
function ProductPageSkeleton() {
  return (
    <div className={montserrat.className}>
      <style>{`@keyframes shimmer{0%{background-position:200% 0}100%{background-position:-200% 0}}`}</style>
      <SolidHeader />
      <div className="bg-[#F8F8F8] min-h-screen flex justify-center items-start py-6 sm:py-8 xl:py-12">
        <div className="flex flex-col xl:flex-row gap-8 xl:gap-14 w-full mx-auto px-4 sm:px-6 md:px-8 max-w-[1400px]">

          {/* Left: image skeleton */}
          <div className="flex flex-col items-center gap-4 w-full xl:w-auto">
            <SkeletonBox className="w-full xl:w-[560px] h-[340px] sm:h-[420px] xl:h-[630px] rounded-[14px] xl:rounded-[20px]" />
            {/* Thumbnail row */}
            <div className="flex gap-3 w-full xl:w-auto">
              {[...Array(3)].map((_, i) => (
                <SkeletonBox key={i} className="w-[110px] h-[120px] sm:w-[120px] sm:h-[140px] xl:w-[170px] xl:h-[200px] rounded-[8px] xl:rounded-[10px]" />
              ))}
            </div>
          </div>

          {/* Right: product info skeleton */}
          <div className="flex flex-col gap-6 flex-1 max-w-full xl:max-w-[800px]">
            {/* Title */}
            <div className="flex flex-col gap-3">
              <SkeletonBox className="h-9 w-3/4" />
              <SkeletonBox className="h-5 w-1/2" />
              <div className="flex items-center justify-between mt-1">
                <SkeletonBox className="h-4 w-36" />
                <SkeletonBox className="h-6 w-20 rounded-full" />
              </div>
            </div>

            {/* Size rows skeleton */}
            <div className="flex flex-col w-full gap-0">
              {[...Array(6)].map((_, i) => (
                <div key={i}>
                  <div className="flex items-center w-full h-[60px] px-2 gap-4">
                    <SkeletonBox className="w-[45px] h-[43px] rounded-[6px]" />
                    <div className="flex flex-col gap-1.5 w-[160px]">
                      <SkeletonBox className="h-3 w-24" />
                      <SkeletonBox className="h-3 w-16" />
                    </div>
                    <div className="flex items-center gap-3 ml-auto">
                      <SkeletonBox className="w-10 h-10 rounded-full" />
                      <SkeletonBox className="w-8 h-5" />
                      <SkeletonBox className="w-10 h-10 rounded-full" />
                    </div>
                    <SkeletonBox className="w-20 h-5 ml-4" />
                  </div>
                  {i < 5 && <div className="w-full h-px bg-gray-200" />}
                </div>
              ))}
            </div>

            {/* Total bar skeleton */}
            <SkeletonBox className="w-full h-[60px] rounded-[14px]" />

            {/* Available colors skeleton */}
            <div className="bg-white rounded-[14px] p-6 flex flex-col gap-4">
              <SkeletonBox className="h-5 w-36" />
              <div className="flex gap-3 flex-wrap">
                {[...Array(4)].map((_, i) => (
                  <SkeletonBox key={i} className="w-24 h-28 sm:w-28 sm:h-32 xl:w-32 xl:h-36 rounded-lg" />
                ))}
              </div>
            </div>

            {/* Specs skeleton */}
            <div className="bg-white rounded-[14px] p-6 flex flex-col gap-3">
              <SkeletonBox className="h-5 w-44 mb-2" />
              {[...Array(4)].map((_, i) => (
                <div key={i} className="flex items-center gap-3">
                  <SkeletonBox className="w-6 h-6 rounded-full flex-shrink-0" />
                  <SkeletonBox className="h-4 flex-1" />
                </div>
              ))}
            </div>

            {/* Add to cart button skeleton */}
            <SkeletonBox className="w-full h-[60px] rounded-[14px]" />
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default function ProductPage({ initialProduct = null }) {
  const { productId } = useParams();
  const router = useRouter();
  const [product, setProduct] = useState(initialProduct);
  const [counts, setCounts] = useState(
    initialProduct?.sizes ? Array(initialProduct.sizes.length).fill(0) : []
  );
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [loading, setLoading] = useState(!initialProduct);
  const [availableColors, setAvailableColors] = useState([]);
  const [loadingRelated, setLoadingRelated] = useState(false);
  const { addToCart } = useCart();

  // Floating Camera Button & QuickEnquiry logic
  const [isQuickEnquiryVisible, setIsQuickEnquiryVisible] = useState(false);
  const [isPageLoaded, setIsPageLoaded] = useState(false);
  const quickEnquiryRef = useRef(null);
  const mainSwiperRef = useRef(null);
  
  // Desktop main image cursor-follow zoom state
  const [zoomActive, setZoomActive] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 });

  // Passive, throttled/guarded scroll listener to prevent multiple duplicate setStates
  useEffect(() => {
    const timer = setTimeout(() => setIsPageLoaded(true), 100);
    
    let lastState = false;
    const handleScroll = () => {
      const scrollTop =
        window.pageYOffset || document.documentElement.scrollTop;
      const documentHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (documentHeight <= 0) return;
      const scrollPercentage = (scrollTop / documentHeight) * 100;
      const visible = scrollPercentage > 5;
      
      if (visible !== lastState) {
        lastState = visible;
        setIsQuickEnquiryVisible(visible);
      }
    };
    
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    
    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearTimeout(timer);
    };
  }, []);

  // Fetch product detail and color options in parallel
  useEffect(() => {
    let active = true;
    
    async function fetchProduct() {
      setLoading(true);
      try {
        const res = await fetch(`/api/products/${productId}`);
        const data = await res.json();

        if (active) {
          if (data.found && data.product) {
            setProduct(data.product);
            setCounts(
              data.product.sizes ? Array(data.product.sizes.length).fill(0) : []
            );
            fetchRelatedProducts(productId);
          } else {
            setProduct(null);
          }
        }
      } catch (e) {
        console.error("Error fetching product:", e);
        if (active) setProduct(null);
      } finally {
        if (active) setLoading(false);
      }
    }

    async function fetchRelatedProducts(itemCode) {
      setLoadingRelated(true);
      try {
        const relatedRes = await fetch(`/api/products/${itemCode}/related`);
        const relatedData = await relatedRes.json();

        if (active) {
          if (relatedData.success && relatedData.relatedProducts) {
            setAvailableColors(relatedData.relatedProducts);
          } else {
            setAvailableColors([]);
          }
        }
      } catch (error) {
        console.error("Error fetching related products:", error);
        if (active) setAvailableColors([]);
      } finally {
        if (active) setLoadingRelated(false);
      }
    }

    if (productId && !initialProduct) {
      fetchProduct();
    }
    
    return () => {
      active = false;
    };
  }, [productId]);

  // Fetch all product images only once per product to avoid render loops
  useEffect(() => {
    let active = true;
    
    async function fetchAllProductImages() {
      if (!productId) return;

      try {
        const response = await fetch(`/api/images/${productId}?all=true`);
        const data = await response.json();

        if (active && data.images && data.images.length > 0) {
          setProduct((prev) => {
            if (!prev) return null;
            return {
              ...prev,
              images: data.images,
              image: data.images[0],
              hasFetchedAllImages: true,
            };
          });
        }
      } catch (error) {
        console.error("Error fetching all product images:", error);
      }
    }

    if (product && productId && !product.hasFetchedAllImages) {
      fetchAllProductImages();
    }
    
    return () => {
      active = false;
    };
  }, [productId, product?.id, product?.hasFetchedAllImages]);

  // Memoized handlers
  const handleCount = useCallback((idx, delta) => {
    setCounts((prev) => {
      const updated = [...prev];
      updated[idx] = Math.max(0, updated[idx] + delta);
      return updated;
    });
  }, []);

  const openLightbox = useCallback((img) => {
    setSelectedImage(img);
    setLightboxOpen(true);
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxOpen(false);
    setSelectedImage(null);
  }, []);

  const handleColorProductClick = useCallback((colorProduct) => {
    router.push(`/ProductPage/${colorProduct.id || colorProduct.itemCode}`);
  }, [router]);

  const handleAddToCart = useCallback(() => {
    const selectedSizes = {};
    (product?.sizes || []).forEach((size, idx) => {
      if (counts[idx] > 0) selectedSizes[size.label] = counts[idx];
    });
    if (Object.keys(selectedSizes).length > 0) {
      addToCart(product, selectedSizes);
      toast.success("Item added to cart successfully!");
    } else {
      toast.error("Please select a size before adding to cart.");
    }
  }, [product, counts, addToCart]);

  // Status badge helper
  const getStatusBadge = useCallback((status) => {
    if (!status) return null;

    const statusUpper = status.toUpperCase();

    if (statusUpper === "READY") {
      return (
        <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold bg-green-100 text-green-800 border border-green-300">
          ● READY
        </span>
      );
    } else if (statusUpper === "PROCESS") {
      return (
        <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold bg-yellow-100 text-yellow-800 border border-yellow-300">
          ● PROCESS
        </span>
      );
    }
    return null;
  }, []);

  if (loading || !product) {
    return <ProductPageSkeleton />;
  }

  const totalUnits = counts.reduce((a, b) => a + b, 0);
  const totalPrice = counts.reduce(
    (sum, count, idx) =>
      sum +
      count * (product.sizes && product.sizes[idx] && product.sizes[idx].price),
    0
  );

  const mainImage =
    (product.images && product.images.length > 0
      ? product.images[0]
      : product.image) || "/home-image1.jpg";
  const thumbnailImages =
    product.images && product.images.length > 1
      ? product.images
      : (product.image ? [product.image] : []).filter(Boolean);

  const filteredSizes = (product.sizes || []).filter(
    (size) => size.label !== "XS" && size.label !== "6XL"
  );

  return (
    <div className={montserrat.className}>
      <SolidHeader />
      <div className="bg-[#F8F8F8] min-h-screen flex justify-center items-start py-6 sm:py-8 xl:py-12">
        <div className="flex flex-col xl:flex-row gap-8 xl:gap-14 bg-[#F8F8F8] w-full xl:w-auto mx-auto px-0 sm:px-4 md:px-8 xl:px-0 py-4 xl:py-0">
          {/* Left: Images */}
          {/* Mobile Swiper Carousel */}
          <div className="block sm:hidden w-full mt-0">
            <div
              className="relative"
              style={{ width: "90vw", maxWidth: 340, margin: "0 auto" }}
            >
              <Swiper
                spaceBetween={10}
                slidesPerView={1}
                loop
                navigation={{
                  nextEl: ".swiper-button-next-mobile",
                  prevEl: ".swiper-button-prev-mobile",
                }}
                pagination={{ clickable: true }}
                modules={[Navigation]}
                style={{ width: "100%" }}
              >
                <SwiperSlide>
                  <div
                    className="w-full h-[460px] rounded-[12px] bg-cover bg-center shadow-md cursor-pointer"
                    style={{ backgroundImage: `url('${mainImage}')` }}
                    onClick={() => openLightbox(mainImage)}
                    aria-label="Open main image"
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") openLightbox(mainImage);
                    }}
                  />
                </SwiperSlide>
                {thumbnailImages.slice(1).map((img, i) => (
                  <SwiperSlide key={i + 1}>
                    <div
                      className="w-full h-[460px] rounded-[12px] bg-cover bg-center shadow-md cursor-pointer"
                      style={{ backgroundImage: `url('${img}')` }}
                      onClick={() => openLightbox(img)}
                      aria-label={`Open image ${i + 2}`}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") openLightbox(img);
                      }}
                    />
                  </SwiperSlide>
                ))}
              </Swiper>
              <button
                className="swiper-button-prev-mobile absolute top-1/2 left-2 z-10 -translate-y-1/2 bg-white bg-opacity-80 rounded-full p-1 w-6 h-6 flex items-center justify-center shadow text-[#021137]"
                style={{ fontSize: 16 }}
                aria-label="Previous image"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M10 12L6 8L10 4"
                    stroke="#021137"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              <button
                className="swiper-button-next-mobile absolute top-1/2 right-2 z-10 -translate-y-1/2 bg-white bg-opacity-80 rounded-full p-1 w-6 h-6 flex items-center justify-center shadow text-[#021137]"
                style={{ fontSize: 16 }}
                aria-label="Next image"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M6 12L10 8L6 4"
                    stroke="#021137"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
          </div>
          {/* Desktop/Tablet Images */}
          <div className="hidden sm:flex flex-col items-center gap-4 sm:gap-6 xl:gap-8 w-full xl:w-auto">
            {/* Main image Swiper with hover zoom */}
            <div className="relative w-full xl:w-auto max-w-[300px] sm:max-w-[400px] md:max-w-[500px]">
              <Swiper
                spaceBetween={10}
                slidesPerView={1}
                loop
                navigation={{
                  nextEl: ".swiper-button-next-main",
                  prevEl: ".swiper-button-prev-main",
                }}
                modules={[Navigation]}
                className="!px-0"
                onSwiper={(swiper) => (mainSwiperRef.current = swiper)}
              >
                {thumbnailImages.map((img, i) => (
                  <SwiperSlide key={i}>
                    <div
                      className="w-full max-w-[300px] h-[260px] sm:max-w-[400px] sm:h-[300px] md:max-w-[500px] md:h-[400px] xl:w-[560px] xl:h-[630px] xl:rounded-[20px] rounded-[14px] shadow-md mx-0 cursor-pointer overflow-hidden"
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") openLightbox(img);
                      }}
                      onClick={() => openLightbox(img)}
                      onMouseEnter={() => setZoomActive(true)}
                      onMouseLeave={() => setZoomActive(false)}
                      onMouseMove={(e) => {
                        const rect = e.currentTarget.getBoundingClientRect();
                        const x = ((e.clientX - rect.left) / rect.width) * 100;
                        const y = ((e.clientY - rect.top) / rect.height) * 100;
                        setZoomOrigin({ x, y });
                      }}
                    >
                      <img
                        src={img}
                        alt={`Product image ${i + 1}`}
                        className="w-full h-full object-cover"
                        style={{
                          transform: zoomActive ? "scale(2)" : "scale(1)",
                          transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
                          transition: "transform 0.15s ease-out",
                        }}
                      />
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
              <button
                className="swiper-button-prev-main absolute top-1/2 left-0 z-10 -translate-y-1/2 bg-white bg-opacity-90 rounded-full p-2 w-7 h-7 flex items-center justify-center shadow text-[#021137]"
                aria-label="Previous image"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M10 12L6 8L10 4"
                    stroke="#021137"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              <button
                className="swiper-button-next-main absolute top-1/2 right-0 z-10 -translate-y-1/2 bg-white bg-opacity-90 rounded-full p-2 w-7 h-7 flex items-center justify-center shadow text-[#021137]"
                aria-label="Next image"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M6 12L10 8L6 4"
                    stroke="#021137"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>

            {/* Show only next two thumbnails below with hover zoom; click controls Swiper */}
            <div className="flex gap-3 sm:gap-4 xl:gap-4 w-full xl:w-auto max-w-[300px] sm:max-w-[400px] md:max-w-[500px]">
              {thumbnailImages.slice(0, Math.min(3, thumbnailImages.length)).map((img, i) => (
                <div
                  key={i}
                  className="w-[110px] h-[120px] sm:w-[90px] sm:h-[100px] md:w-[120px] md:h-[140px] xl:w-[170px] xl:h-[200px] rounded-[8px] xl:rounded-[10px] overflow-hidden border-2 border-[#E5E5E5] hover:border-[#021137] transition cursor-pointer"
                  onClick={() => {
                    if (mainSwiperRef.current) {
                      mainSwiperRef.current.slideTo(i);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      if (mainSwiperRef.current) {
                        mainSwiperRef.current.slideTo(i);
                      }
                    }
                  }}
                >
                  <img
                    src={img}
                    alt={`Thumbnail ${i + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
            {lightboxOpen && selectedImage && (
              <div
                className="fixed inset-0 z-50 flex items-center justify-center bg-[#F8F8F8] bg-opacity-80"
                onClick={closeLightbox}
              >
                <div
                  className="relative max-w-full max-h-full flex items-center justify-center"
                  onClick={(e) => e.stopPropagation()}
                >
                  <img
                    src={selectedImage}
                    alt="Product large view"
                    className="max-h-[80vh] max-w-[90vw] rounded-lg shadow-lg"
                  />
                  <button
                    onClick={closeLightbox}
                    className="absolute top-2 right-2 text-[#021137] text-3xl font-bold"
                    aria-label="Close image"
                  >
                    &times;
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right: Product Info */}
          <div className="flex flex-col gap-6 xl:gap-8 flex-1 w-full xl:w-auto max-w-full xl:max-w-[800px] px-4 sm:px-6 md:px-8 xl:px-0">
            {/* Title & SKU with Status Badge */}
            <div>
              <h1 className="text-[#021137] font-montserrat text-[22px] sm:text-[28px] md:text-[32px] xl:text-[38px] font-bold leading-tight xl:leading-[48px] tracking-[-0.5px] xl:tracking-[-1.1px]">
                {product.title || product.website}
              </h1>

              {/* Item Name */}
              {(product.item_name || product.itemName || product.name) && (
                <div className="text-[#021137] text-[14px] sm:text-[16px] md:text-[18px] font-bold mt-2">
                  {product.item_name || product.itemName || product.name}
                </div>
              )}

              <div className="flex items-center justify-between mt-2 mb-2">
                <div className="text-[#7A7A7A] text-[14px] sm:text-[16px] md:text-[17px] font-medium">
                  ITEM CODE:{" "}
                  {product.sku || product.itemCode || product.id || ""}
                </div>
                <div className="flex-shrink-0">
                  {getStatusBadge(product.status)}
                </div>
              </div>
            </div>

            {/* Size Rows */}
            <div className="flex flex-col w-full">
              {filteredSizes.map((size, idx) => (
                <React.Fragment key={size.label || size}>
                  <div className="flex items-center w-full h-auto min-h-[48px] sm:min-h-[54px] md:min-h-[60px] xl:h-[60px] px-1 sm:px-2 xl:px-2">
                    <div className="flex justify-center items-center rounded-[6px] bg-[#DEE2EB] mr-2 sm:mr-4 xl:mr-4 w-[38px] h-[36px] p-[6px] xl:w-[45px] xl:h-[43px] xl:p-[10px]">
                      <span
                        className="block text-center mx-auto font-medium xl:font-bold text-[#021137] text-[17px] xl:text-xl"
                        style={{
                          fontFamily: "Montserrat",
                          letterSpacing: "-0.72px",
                          width: "35px",
                          fontWeight: 500,
                        }}
                      >
                        {size.label || size}
                      </span>
                    </div>
                    <div
                      className="w-[90px] sm:w-[120px] md:w-[160px] xl:w-[160px] text-[12px] sm:text-[16px] xl:text-[16px] text-[#696969] font-medium"
                      style={{
                        height: "22px",
                        alignSelf: "stretch",
                        fontFamily: "Montserrat",
                        letterSpacing: "-0.64px",
                        fontWeight: 500,
                      }}
                    >
                      {size.desc || ""}
                      {size.stock === 0 ? (
                        <div className="text-red-600 text-[12px] sm:text-[14px] md:text-[15px] xl:text-[15px] mt-1">
                          Not in stock
                        </div>
                      ) : (
                        <div className="text-green-600 text-[12px] sm:text-[14px] md:text-[15px] xl:text-[15px] mt-1">
                          In stock
                        </div>
                      )}
                    </div>
                    <div className="flex items-center gap-2 sm:gap-3 xl:gap-3 ml-4 sm:ml-20 xl:ml-20">
                      <button
                        className="w-8 h-8 sm:w-10 sm:h-10 xl:w-10 xl:h-10 rounded-full border border-[#DEE2EB] flex items-center justify-center text-[14px] sm:text-2xl xl:text-2xl disabled:opacity-40"
                        onClick={() => handleCount(idx, -1)}
                        disabled={counts[idx] === 0}
                        style={{ color: "#818181" }}
                      >
                        <GoDash />
                      </button>
                      <span
                        className="w-8 sm:w-10 xl:w-10 text-center font-semibold text-[14px] sm:text-xl xl:text-xl"
                        style={{ color: "#818181" }}
                      >
                        {counts[idx]}
                      </span>
                      <button
                        className="w-8 h-8 sm:w-10 sm:h-10 xl:w-10 xl:h-10 rounded-full border border-[#DEE2EB] flex items-center justify-center text-[14px] sm:text-2xl xl:text-2xl"
                        onClick={() => handleCount(idx, 1)}
                        style={{ color: "#818181" }}
                      >
                        <GoPlus />
                      </button>
                    </div>
                    <div className="flex-1 flex justify-end items-center w-auto xl:w-[120px] text-right text-[#021137] font-semibold text-[14px] sm:text-xl xl:text-xl ml-1 whitespace-nowrap">
                      Rs. {(size.price || 0).toLocaleString()}
                    </div>
                  </div>
                  {idx !== filteredSizes.length - 1 && (
                    <div className="w-full md:w-[634px] xl:w-[634px] h-[1px] bg-[#BEC9D8] my-0" />
                  )}
                </React.Fragment>
              ))}
            </div>

            {/* Total Unit & Price */}
            <div
              className="flex flex-row justify-between items-center w-full h-[48px] sm:h-[54px] md:h-[60px] xl:h-[60px] bg-[#021137] rounded-[10px] xl:rounded-[14px] px-4 sm:px-8 xl:px-8 mt-1 xl:mt-2"
              style={{
                color: "#FFF",
                fontFamily: "Montserrat",
                fontSize: "16px",
                fontWeight: 600,
                lineHeight: 0,
                letterSpacing: "-0.88px",
              }}
            >
              <span>Total unit: {totalUnits}</span>
              <span>Total price: Rs. {totalPrice.toLocaleString()}</span>
            </div>

            {/* Available Colors Section */}
            <div className="flex flex-col w-full min-h-[80px] sm:min-h-[100px] md:min-h-[120px] xl:min-h-[140px] p-4 sm:p-6 xl:p-8 rounded-[10px] xl:rounded-[14px] bg-[#FFF] gap-3 sm:gap-4 xl:gap-4">
              <h2 className="text-lg sm:text-xl xl:text-xl font-bold mb-2 sm:mb-3 xl:mb-3 text-[#021137]">
                Available Colors
              </h2>

              {/* Current product swatch — always show */}
              <div className="flex gap-3 sm:gap-4 xl:gap-4 flex-wrap">
                <div className="flex flex-col items-center gap-1 sm:gap-2">
                  <div
                    className="w-24 h-28 sm:w-28 sm:h-32 xl:w-32 xl:h-36 rounded-lg cursor-pointer overflow-hidden border-2 border-[#021137] transform transition-transform duration-300 ease-out will-change-transform"
                    style={{
                      backgroundImage: `url('${product.image}')`,
                      backgroundPosition: "center center",
                      backgroundSize: "cover",
                    }}
                    aria-label="Current product"
                  />
                </div>

                {/* Color variants — show skeleton placeholders while loading */}
                {loadingRelated
                  ? [...Array(3)].map((_, i) => (
                      <div key={i} className="w-24 h-28 sm:w-28 sm:h-32 xl:w-32 xl:h-36 rounded-lg bg-gray-200" style={{ backgroundImage: "linear-gradient(90deg,#e5e7eb 25%,#f3f4f6 50%,#e5e7eb 75%)", backgroundSize: "200% 100%", animation: "shimmer 1.4s infinite" }} />
                    ))
                  : availableColors.map((colorProduct, idx) => {
                      const colorImageUrl = colorProduct.image || `/api/images/${colorProduct.itemCode || colorProduct.id}`;
                      return (
                        <div
                          key={`${colorProduct.id || colorProduct.itemCode}-${idx}`}
                          className="flex flex-col items-center gap-1 sm:gap-2"
                        >
                          <div
                            className="w-24 h-28 sm:w-28 sm:h-32 xl:w-32 xl:h-36 rounded-lg cursor-pointer overflow-hidden border-2 border-[#E5E5E5] transform transition-all duration-300 ease-out hover:border-[#021137] hover:shadow-lg hover:scale-105 will-change-transform bg-gray-100"
                            style={{
                              backgroundImage: `url('${colorImageUrl}')`,
                              backgroundPosition: "center center",
                              backgroundSize: "cover",
                            }}
                            onClick={() => handleColorProductClick(colorProduct)}
                            role="button"
                            tabIndex={0}
                            onKeyDown={(e) => {
                              if (e.key === "Enter") handleColorProductClick(colorProduct);
                            }}
                            aria-label={`Switch to ${colorProduct.title || colorProduct.website}`}
                          >
                            <img
                              src={colorImageUrl}
                              alt={colorProduct.title || colorProduct.item_name || "Color variant"}
                              className="w-full h-full object-cover"
                              onError={(e) => {
                                const fallbackUrl = `/api/images/${colorProduct.itemCode || colorProduct.id}`;
                                if (e.target.src !== fallbackUrl) {
                                  e.target.src = fallbackUrl;
                                  e.target.parentElement.style.backgroundImage = `url('${fallbackUrl}')`;
                                }
                              }}
                            />
                          </div>
                        </div>
                      );
                    })}

                {availableColors.length === 0 && !loadingRelated && (
                  <div className="text-[#696969] text-sm">
                    No other colors available for this style
                  </div>
                )}
              </div>
            </div>

            {/* Product Specifications */}
            <div className="flex flex-col w-full min-h-[120px] sm:min-h-[180px] md:min-h-[220px] xl:min-h-[240px] p-4 sm:p-6 xl:p-8 rounded-[10px] xl:rounded-[14px] bg-[#FFF] gap-2 sm:gap-3 xl:gap-3">
              <h2 className="text-lg sm:text-xl xl:text-xl font-bold mb-1 sm:mb-2 xl:mb-2 text-[#021137]">
                Product Specifications
              </h2>
              {[
                {
                  title: "Composition",
                  desc: "100% cotton fabric for natural comfort",
                },
                {
                  title: "Fabric Type",
                  desc: "Single Jersey Ultrafine for a soft and smooth feel",
                },
                {
                  title: "Weight",
                  desc: "180 GSM for a lightweight and breathable garment",
                },
                { title: "Finish", desc: "Biowashed for enhanced softness" },
              ].map((spec, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2 sm:gap-3 xl:gap-3"
                >
                  <IoIosCheckmarkCircle
                    className="text-[#047857] text-2xl flex-shrink-0"
                    style={{ verticalAlign: "middle" }}
                  />
                  <div>
                    <span className="font-semibold text-[12px] sm:text-base xl:text-base text-[#021137]">
                      {spec.title}
                    </span>{" "}
                    <span className="text-[#021137] text-[12px] sm:text-base xl:text-base">
                      {spec.desc}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Buttons */}
            <div className="flex flex-col gap-3 sm:gap-4 xl:gap-4 w-full mt-1 xl:mt-2">
              <button
                className="w-full h-[48px] sm:h-[54px] md:h-[60px] xl:h-[60px] rounded-[10px] xl:rounded-[14px] bg-[#021137] text-white flex items-center justify-center shadow hover:bg-[#010a22] transition"
                onClick={handleAddToCart}
                style={{
                  color: "#FFF",
                  fontFamily: "Montserrat",
                  fontSize: "16px",
                  fontWeight: 600,
                  lineHeight: 0,
                  letterSpacing: "-0.88px",
                }}
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>
      <YouMayLike
        category={product.category}
        excludeId={product.id || product.itemCode}
      />
      {isQuickEnquiryVisible && (
        <div ref={quickEnquiryRef}>
          <QuickEnquiry />
        </div>
      )}
      <FloatingCameraButton
        isQuickEnquiryVisible={isQuickEnquiryVisible}
        sectionRef={quickEnquiryRef}
      />
      <Footer />
      <ToastContainer
        position="top-center"
        autoClose={2000}
        hideProgressBar
        newestOnTop
        closeOnClick
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
    </div>
  );
}
