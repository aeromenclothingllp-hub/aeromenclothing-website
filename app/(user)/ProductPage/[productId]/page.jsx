"use client";
import React, { useState, useEffect, useRef, useMemo, useCallback } from "react";
import dynamic from "next/dynamic";
import { GoPlus, GoDash } from "react-icons/go";
import { IoIosCheckmarkCircle } from "react-icons/io";
import { Montserrat } from "next/font/google";
import { useParams, useRouter } from "next/navigation";
import { useCart } from "@/components/shared/CartContext";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// Dynamically import heavy components
const Footer = dynamic(() => import("@/components/shared/Footer"), { ssr: false });
const SolidHeader = dynamic(() => import("@/components/shared/SolidHeader"), { ssr: false });
const YouMayLike = dynamic(() => import("@/components/user/product-page/youmaylike"), { ssr: false });
const QuickEnquiry = dynamic(() => import("@/components/shared/QuickEnquiry"), { ssr: false });
const FloatingCameraButton = dynamic(() => import("@/components/shared/FloatingCameraButton"), { ssr: false });

// Swiper only on client
const Swiper = dynamic(() => import("swiper/react").then(mod => mod.Swiper), { ssr: false });
const SwiperSlide = dynamic(() => import("swiper/react").then(mod => mod.SwiperSlide), { ssr: false });
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export default function ProductPage() {
  const { productId } = useParams();
  const router = useRouter();
  const [product, setProduct] = useState(null);
  const [counts, setCounts] = useState([]);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [availableColors, setAvailableColors] = useState([]);
  const { addToCart } = useCart();

  // Floating Camera Button & QuickEnquiry logic
  const [isQuickEnquiryVisible, setIsQuickEnquiryVisible] = useState(false);
  const quickEnquiryRef = useRef(null);

  // Memoize static specs
  const staticSpecs = useMemo(() => [
    { title: "Composition", desc: "100% cotton fabric for natural comfort" },
    { title: "Fabric Type", desc: "Single Jersey Ultrafine for a soft and smooth feel" },
    { title: "Weight", desc: "180 GSM for a lightweight and breathable garment" },
    { title: "Finish", desc: "Biowashed for enhanced softness" },
  ], []);

  // Optimize scroll effect
  useEffect(() => {
    const timer = setTimeout(() => {}, 100);
    const handleScroll = () => {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercentage = (scrollTop / documentHeight) * 100;
      setIsQuickEnquiryVisible(scrollPercentage > 5);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearTimeout(timer);
    };
  }, []);

  // --- Pattern generation and related products logic (unchanged) ---
  const generateRelatedPatterns = useCallback((itemName) => {
    if (!itemName) return [];
    const parts = itemName.trim().split(" ");
    if (parts.length < 2) return [];
    const basePattern = parts.slice(0, -1).join(" ");
    const patterns = [basePattern];
    const baseParts = basePattern.split(" ");
    if (baseParts.length >= 3) {
      const [year, variablePart, ...restParts] = baseParts;
      const style = restParts.join(" ");
      const isLetter = /^[A-Z]$/i.test(variablePart);
      const isNumber = /^\d{1,2}$/.test(variablePart);
      if (isLetter || isNumber) {
        const letterVariations = Array.from({ length: 26 }, (_, i) =>
          String.fromCharCode(65 + i)
        );
        letterVariations.forEach((letter) => {
          patterns.push(`${year} ${letter} ${style}`);
        });
        for (let num = 1; num <= 99; num++) {
          const unpaddedNum = num.toString();
          const paddedNum = num < 10 ? `0${num}` : num.toString();
          patterns.push(`${year} ${unpaddedNum} ${style}`);
          if (paddedNum !== unpaddedNum) {
            patterns.push(`${year} ${paddedNum} ${style}`);
          }
        }
      }
    }
    if (baseParts.length >= 4) {
      for (let i = 1; i < baseParts.length; i++) {
        const part = baseParts[i];
        const isLetter = /^[A-Z]$/i.test(part);
        const isNumber = /^\d{1,2}$/.test(part);
        if (isLetter || isNumber) {
          const beforeParts = baseParts.slice(0, i);
          const afterParts = baseParts.slice(i + 1);
          const letterVariations = Array.from({ length: 26 }, (_, idx) =>
            String.fromCharCode(65 + idx)
          );
          letterVariations.forEach((letter) => {
            patterns.push([...beforeParts, letter, ...afterParts].join(" "));
          });
          for (let num = 1; num <= 99; num++) {
            const unpaddedNum = num.toString();
            const paddedNum = num < 10 ? `0${num}` : num.toString();
            patterns.push([...beforeParts, unpaddedNum, ...afterParts].join(" "));
            if (paddedNum !== unpaddedNum) {
              patterns.push([...beforeParts, paddedNum, ...afterParts].join(" "));
            }
          }
        }
      }
    }
    return [...new Set(patterns)];
  }, []);

  const findRelatedProducts = useCallback((allProducts, currentProduct) => {
    if (!currentProduct?.item_name) return [];
    const patterns = generateRelatedPatterns(currentProduct.item_name);
    const related = [];
    allProducts.forEach((prod) => {
      if (prod.id === currentProduct.id) return;
      const prodItemName = prod.item_name || "";
      const matchesPattern = patterns.some((pattern) =>
        prodItemName.includes(pattern)
      );
      if (matchesPattern) {
        related.push(prod);
      }
    });
    return related;
  }, [generateRelatedPatterns]);

  // Fetch product and related products
  useEffect(() => {
    let ignore = false;
    async function fetchProduct() {
      setLoading(true);
      try {
        const res = await fetch("/api/products");
        const data = await res.json();
        const found = data.products.find(
          (p) => (p.itemCode || p.id) === productId
        );
        if (!ignore) {
          if (found) {
            setProduct(found);
            setCounts(found.sizes ? Array(found.sizes.length).fill(0) : []);
            const relatedProducts = findRelatedProducts(data.products, found);
            setAvailableColors(relatedProducts);
          } else {
            setProduct(null);
          }
        }
      } catch (e) {
        if (!ignore) setProduct(null);
      } finally {
        if (!ignore) setLoading(false);
      }
    }
    if (productId) fetchProduct();
    return () => { ignore = true; };
  }, [productId, findRelatedProducts]);

  // Memoized derived values
  const filteredSizes = useMemo(
    () => (product?.sizes || []).filter(
      (size) => size.label !== "XS" && size.label !== "6XL"
    ),
    [product]
  );
  const mainImage = useMemo(() =>
    product?.image ||
    (product?.images && product.images[0]) ||
    "/home-image1.jpg",
    [product]
  );
  const thumbnailImages = useMemo(() =>
    product?.images && product.images.length > 0
      ? product.images
      : [product?.image].filter(Boolean),
    [product]
  );
  const totalUnits = useMemo(() => counts.reduce((a, b) => a + b, 0), [counts]);
  const totalPrice = useMemo(() =>
    counts.reduce(
      (sum, count, idx) =>
        sum +
        count * (product?.sizes && product.sizes[idx] && product.sizes[idx].price),
      0
    ),
    [counts, product]
  );

  // Handlers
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
  }, [counts, product, addToCart]);

  if (loading || !product) {
    return (
      <div className={montserrat.className}>
        <SolidHeader />
        <div className="min-h-screen flex items-center justify-center bg-[#F8F8F8]">
          <span className="text-[#021137] text-xl font-semibold">
            Loading product...
          </span>
        </div>
        <Footer />
      </div>
    );
  }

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
                navigation={{
                  nextEl: ".swiper-button-next-mobile",
                  prevEl: ".swiper-button-prev-mobile",
                }}
                pagination={{ clickable: true }}
                modules={[Navigation]}
                style={{ width: "100%" }}
              >
                {/* Main image first */}
                <SwiperSlide>
                  <div
                    className="w-full h-[320px] rounded-[12px] bg-cover bg-center shadow-md cursor-pointer"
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
                {/* Thumbnail images */}
                {thumbnailImages.map((img, i) => (
                  <SwiperSlide key={i}>
                    <div
                      className="w-full h-[320px] rounded-[12px] bg-cover bg-center shadow-md cursor-pointer"
                      style={{ backgroundImage: `url('${img}')` }}
                      onClick={() => openLightbox(img)}
                      aria-label={`Open image ${i + 1}`}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") openLightbox(img);
                      }}
                    />
                  </SwiperSlide>
                ))}
              </Swiper>
              {/* Custom small navigation arrows */}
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
            {/* Main Image */}
            <div
              className="w-full max-w-[300px] h-[260px] sm:max-w-[400px] sm:h-[300px] md:max-w-[500px] md:h-[400px] xl:w-[560px] xl:h-[660px] xl:rounded-[20px] rounded-[14px] bg-cover bg-center shadow-md mx-0 cursor-pointer"
              style={{ backgroundImage: `url('${mainImage}')` }}
              onClick={() => openLightbox(mainImage)}
              aria-label="Open main image"
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter") openLightbox(mainImage);
              }}
            />
            {/* Thumbnails in one row */}
            <div className="flex gap-2 sm:gap-3 xl:gap-4 w-full xl:w-auto overflow-x-visible xl:overflow-visible justify-center max-w-[300px] sm:max-w-[400px] md:max-w-[500px]">
              {thumbnailImages.map((img, i) => (
                <div
                  key={i}
                  className="min-w-[110px] h-[120px] sm:min-w-[90px] sm:h-[100px] md:min-w-[120px] md:h-[140px] xl:w-[170px] xl:h-[200px] rounded-[8px] xl:rounded-[10px] bg-cover bg-center cursor-pointer border-2 border-transparent hover:border-[#021137] transition"
                  style={{ backgroundImage: `url('${img}')` }}
                  onClick={() => openLightbox(img)}
                  aria-label={`Open image ${i + 1}`}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") openLightbox(img);
                  }}
                />
              ))}
            </div>
            {/* Lightbox Modal */}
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
            {/* Title & SKU */}
            <div>
              <h1 className="w-full text-[#021137] font-montserrat text-[22px] sm:text-[28px] md:text-[32px] xl:text-[38px] font-bold leading-tight xl:leading-[48px] tracking-[-0.5px] xl:tracking-[-1.1px] mb-1 xl:mb-2">
                {product.title || product.website}
              </h1>
              <div className="text-[#7A7A7A] text-[14px] sm:text-[16px] md:text-[17px] font-medium">
                ITEM CODE: {product.sku || product.itemCode || product.id || ""}
              </div>
            </div>

            {/* Size Rows */}
            <div className="flex flex-col w-full">
              {filteredSizes.map((size, idx) => (
                <React.Fragment key={size.label || size}>
                  <div className="flex items-center w-full h-auto min-h-[48px] sm:min-h-[54px] md:min-h-[60px] xl:h-[60px] px-1 sm:px-2 xl:px-2">
                    {/* Size name */}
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
                    {/* Price: always right-aligned and in the same row */}
                    <div className="flex-1 flex justify-end items-center w-auto xl:w-[120px] text-right text-[#021137] font-semibold text-[14px] sm:text-xl xl:text-xl ml-1 whitespace-nowrap">
                      Rs. {(size.price || 0).toLocaleString()}
                    </div>
                  </div>
                  {/* Border line between rows */}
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

            {/* Available Colors Section - DYNAMIC */}
            <div className="flex flex-col w-full min-h-[80px] sm:min-h-[100px] md:min-h-[120px] xl:min-h-[140px] p-4 sm:p-6 xl:p-8 rounded-[10px] xl:rounded-[14px] bg-[#FFF] gap-3 sm:gap-4 xl:gap-4">
              <h2 className="text-lg sm:text-xl xl:text-xl font-bold mb-2 sm:mb-3 xl:mb-3 text-[#021137]">
                Available Colors
              </h2>
              <div className="flex gap-3 sm:gap-4 xl:gap-4 flex-wrap">
                {/* Current product first */}
                <div className="flex flex-col items-center gap-1 sm:gap-2">
                  <div
                    className="w-20 h-20 sm:w-24 sm:h-24 xl:w-28 xl:h-28 rounded-lg cursor-pointer overflow-hidden border-2 border-[#021137] transform transition-transform duration-300 ease-out will-change-transform"
                    style={{
                      backgroundImage: `url('${product.image}')`,
                      backgroundPosition: "center center",
                      backgroundSize: "cover",
                    }}
                    aria-label="Current product"
                  />
                </div>

                {/* Related products */}
                {availableColors.map((colorProduct, idx) => (
                  <div
                    key={colorProduct.id || colorProduct.itemCode}
                    className="flex flex-col items-center gap-1 sm:gap-2"
                  >
                    <div
                      className="w-20 h-20 sm:w-24 sm:h-24 xl:w-28 xl:h-28 rounded-lg cursor-pointer overflow-hidden border-2 border-[#E5E5E5] transform transition-all duration-300 ease-out hover:border-[#021137] hover:shadow-lg hover:scale-105 will-change-transform"
                      style={{
                        backgroundImage: `url('${colorProduct.image}')`,
                        backgroundPosition: "center center",
                        backgroundSize: "cover",
                      }}
                      onClick={() => handleColorProductClick(colorProduct)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter")
                          handleColorProductClick(colorProduct);
                      }}
                      aria-label={`Switch to ${
                        colorProduct.title || colorProduct.website
                      }`}
                    />
                  </div>
                ))}

                {/* Show message if no related colors found */}
                {availableColors.length === 0 && (
                  <div className="text-[#696969] text-sm">
                    {/* No other colors available for this style */}
                  </div>
                )}
              </div>
            </div>

            {/* Product Specifications (STATIC) */}
            <div className="flex flex-col w-full min-h-[120px] sm:min-h-[180px] md:min-h-[220px] xl:min-h-[240px] p-4 sm:p-6 xl:p-8 rounded-[10px] xl:rounded-[14px] bg-[#FFF] gap-2 sm:gap-3 xl:gap-3">
              <h2 className="text-lg sm:text-xl xl:text-xl font-bold mb-1 sm:mb-2 xl:mb-2 text-[#021137]">
                Product Specifications
              </h2>
              {/* STATIC SPECS - do not change */}
              {staticSpecs.map((spec, i) => (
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

            {/* Buttons - vertical */}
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
