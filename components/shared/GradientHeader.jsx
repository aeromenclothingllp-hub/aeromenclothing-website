"use client";
import React, { useState, useEffect, useCallback, useMemo } from "react";
import { ShoppingCart, Menu, X } from "lucide-react";
import Link from "next/link";
import { useCart } from "@/components/shared/CartContext";

// Font is already loaded in layout.jsx — no need to call Montserrat() again here.

// Static style object for carousel images — defined outside component to avoid recreation on every render
const carouselImgStyle = (isMobile, index, currentImageIndex) => ({
  top: isMobile ? "-1px" : "70px",
  opacity: currentImageIndex === index ? 1 : 0,
  transition: "opacity 0.7s",
  objectFit: "cover",
  width: "100%",
  height: "100%",
});

const STATIC_ASSETS_BASE_URL = process.env.NEXT_PUBLIC_STATIC_ASSETS_URL;
const getHeaderImageUrl = (imageName) => {
  if (imageName.startsWith("http")) return imageName;
  return `${STATIC_ASSETS_BASE_URL}/header/${imageName}`;
};

const desktopImages = [
  getHeaderImageUrl("1.jpg"),
  getHeaderImageUrl("2.jpg"),
  getHeaderImageUrl("3.jpg"),
  getHeaderImageUrl("4.jpg"),
];

const mobileImages = [
  getHeaderImageUrl("m1.jpg"),
  getHeaderImageUrl("2.jpg"),
  getHeaderImageUrl("3.jpg"),
  getHeaderImageUrl("4.jpg"),
];

// Debounce helper — prevents resize handler from firing on every pixel
function debounce(fn, ms) {
  let id;
  return (...args) => {
    clearTimeout(id);
    id = setTimeout(() => fn(...args), ms);
  };
}

const GradientHeader = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const { cart } = useCart();
  const productCount = Array.isArray(cart) ? cart.length : 0;

  // Detect mobile/desktop with debounced resize handler
  useEffect(() => {
    const checkMobile = debounce(() => setIsMobile(window.innerWidth < 768), 150);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const images = isMobile ? mobileImages : desktopImages;

  // Carousel interval — only depends on image count, not the array reference
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [images.length]);

  // Memoised scroll-to-enquiry handler used by multiple buttons
  const scrollToEnquiry = useCallback(() => {
    const formElement = document.getElementById("enquiry-form");
    if (formElement) {
      const rect = formElement.getBoundingClientRect();
      const top = rect.top + window.pageYOffset - window.innerHeight / 2 + rect.height / 2;
      window.scrollTo({ top, behavior: "smooth" });
    }
  }, []);

  return (
    <section
      className="relative w-full h-[550px] md:h-[865px] flex flex-col items-center justify-center overflow-hidden mt-0"
      style={{ marginTop: 0 }}
    >
      {/* Carousel Images */}
      <div className="absolute inset-0 w-full h-full z-0">
        {images.map((image, index) => (
          <img
            key={image}
            src={image}
            alt={`Hero ${index + 1}`}
            // First image is above the fold — load eagerly for best LCP
            loading={index === 0 ? "eager" : "lazy"}
            fetchPriority={index === 0 ? "high" : "auto"}
            className="w-full h-full object-cover absolute left-0"
          style={carouselImgStyle(isMobile, index, currentImageIndex)}
          />
        ))}
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Fixed Header */}
      <header
        className="fixed top-0 left-0 w-full z-30"
        style={{ background: "var(--Foundation-Blue-Dark,rgb(2, 17, 55))" }}
      >
        {/* Top bar */}
        <div className="w-full px-4 md:px-6 py-3 flex justify-between items-center">
          <div
            className="text-sm text-white hidden md:block cursor-pointer hover:text-gray-200 transition-colors"
            style={{
              color: "#FFF",
              fontSize: "16px",
              fontWeight: 400,
              lineHeight: "normal",
              letterSpacing: "-0.64px",
            }}
            onClick={scrollToEnquiry}
          >
            Contact us
          </div>
          <div className="flex items-center space-x-2 md:space-x-4">
            <Link href="/cart">
              <button className="p-2 hover:bg-black/10 rounded-full transition-colors hidden md:block relative">
                <ShoppingCart className="w-5 h-5 text-white" />
                {productCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-semibold">
                    {productCount}
                  </span>
                )}
              </button>
            </Link>
          </div>
        </div>

        {/* Logo row */}
        <div className="w-full px-4 md:px-6 py-0 md:py-0" style={{ marginTop: 0, marginBottom: 0 }}>
          {/* Mobile */}
          <div className="flex justify-between items-center md:hidden relative">
            <div className="absolute left-1/2 transform -translate-x-1/2">
              <Link href="/">
                <img
                  src="/aeromen-card-img1.png"
                  alt="Aeromen Logo"
                  className="h-7 object-contain cursor-pointer m-0 p-0"
                  loading="eager"
                />
              </Link>
            </div>
            <div className="flex items-center space-x-1 ml-auto">
              <Link href="/cart">
                <button className="p-2 hover:bg-black/10 rounded-full transition-colors ml-3 relative">
                  <ShoppingCart className="w-5 h-5 text-white" />
                  {productCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-semibold">
                      {productCount}
                    </span>
                  )}
                </button>
              </Link>
              <button
                className="p-2 hover:bg-black/10 rounded-full transition-colors"
                onClick={() => setIsMobileMenuOpen((o) => !o)}
              >
                {isMobileMenuOpen ? (
                  <X className="w-5 h-5 text-white" />
                ) : (
                  <Menu className="w-5 h-5 text-white" />
                )}
              </button>
            </div>
          </div>

          {/* Desktop logo */}
          <div className="hidden md:flex justify-center py-2 mb-6">
            <Link href="/">
              <img
                src="/aeromen-card-img1.png"
                alt="Aeromen Logo"
                className="h-12 object-contain cursor-pointer m-0 p-0"
                style={{ marginTop: "-12px" }}
                loading="eager"
              />
            </Link>
          </div>
        </div>

        {/* Navigation */}
        <nav className="w-full px-4 md:px-6 pb-4">
          {/* Desktop nav */}
          <div className="hidden md:flex justify-center">
            <ul className="flex items-center space-x-6 lg:space-x-12">
              {[
                { label: "Who We Are", href: "/AboutUs" },
                { label: "Collections", href: "/collections" },
                { label: "Client Segments", href: "/WhoWeServe" },
                { label: "Catalog", href: "#" },
              ].map(({ label, href }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="text-white hover:text-gray-200 transition-colors duration-200"
                    style={{
                      fontSize: "clamp(16px, 1.5vw, 22px)",
                      fontWeight: 400,
                      lineHeight: "26px",
                      letterSpacing: "-0.88px",
                    }}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Mobile nav */}
          <div className={`md:hidden ${isMobileMenuOpen ? "block" : "hidden"}`}>
            <ul className="flex flex-col space-y-4 py-4">
              {[
                { label: "Who We Are", href: "/AboutUs" },
                { label: "Collections", href: "/collections" },
                { label: "Client Segments", href: "/WhoWeServe" },
                { label: "Catalog", href: "#" },
              ].map(({ label, href }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="text-white hover:text-gray-200 transition-colors duration-200 block text-center"
                    style={{ fontSize: "18px", fontWeight: 400, lineHeight: "26px", letterSpacing: "-0.88px" }}
                  >
                    {label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href="#"
                  className="text-white hover:text-gray-200 transition-colors duration-200 block text-center cursor-pointer"
                  style={{ fontSize: "18px", fontWeight: 400, lineHeight: "26px", letterSpacing: "-0.88px" }}
                  onClick={scrollToEnquiry}
                >
                  Contact us
                </a>
              </li>
              <li>
                <a
                  href="/scan"
                  className="text-white hover:text-gray-200 transition-colors duration-200 block text-center"
                  style={{ fontSize: "18px", fontWeight: 400, lineHeight: "26px", letterSpacing: "-0.88px" }}
                >
                  Scanner for Salesperson
                </a>
              </li>
            </ul>
          </div>
        </nav>
      </header>

      {/* Hero Content */}
      <div className="relative z-10 flex flex-col items-center justify-end h-full w-full px-4 pb-12 md:pb-24 lg:pb-30">
        <h1
          className="text-white text-center font-extrabold"
          style={{ letterSpacing: "-1px", alignSelf: "stretch", fontFamily: "var(--font-montserrat)" }}
        >
          <span
            className="block md:inline text-2xl xs:text-2xl sm:text-3xl md:text-[48px] md:leading-[52px] md:h-[60px] font-extrabold tracking-wider"
            style={{ letterSpacing: "0.04em", fontFamily: "var(--font-montserrat)" }}
          >
            Crafted for Men.
          </span>
          <span
            className="block md:inline text-2xl xs:text-2xl sm:text-3xl md:text-[48px] md:leading-[52px] md:h-[60px] font-extrabold tracking-wider mt-1 md:mt-0 md:ml-2"
            style={{ letterSpacing: "0.04em", fontFamily: "var(--font-montserrat)" }}
          >
            Trusted by Businesses.
          </span>
        </h1>
        <p
          className="mt-3 sm:mt-4 md:mt-5 text-white text-base xs:text-base sm:text-lg md:text-2xl font-medium text-center"
          style={{ fontWeight: 400, fontFamily: "var(--font-montserrat)" }}
        >
          B2B Shirt Supplier in India - Since 2007
        </p>
        <div
          className="flex flex-row gap-2 md:gap-4 mt-4 md:mt-8 justify-center items-center w-full max-w-[500px]"
        >
          <button
            className="gradient-header-btn hover:bg-blue-800 transition-colors duration-200 w-30 xs:w-34 sm:w-38 md:w-[187px] h-9 md:h-[41px] text-sm xs:text-sm md:text-lg lg:text-xl font-montserrat whitespace-nowrap"
            style={{
              display: "flex",
              padding: "7px 9px",
              justifyContent: "center",
              alignItems: "center",
              gap: "9px",
              borderRadius: "6px",
              background: "#021137",
              color: "#FFF",
              fontWeight: 600,
              letterSpacing: "-0.64px",
              fontFamily: "var(--font-montserrat)",
            }}
            onClick={() => { window.location.href = "/collections"; }}
          >
            View Collection
          </button>
          <button
            className="gradient-header-btn hover:bg-gray-200 transition-colors duration-200 w-38 xs:w-42 sm:w-46 md:w-[234px] h-9 md:h-[41px] text-sm xs:text-sm md:text-lg lg:text-xl font-montserrat whitespace-nowrap"
            style={{
              display: "flex",
              padding: "7px 9px",
              justifyContent: "center",
              alignItems: "center",
              gap: "9px",
              borderRadius: "6px",
              background: "#EAEEF3",
              color: "#021137",
              fontWeight: 600,
              letterSpacing: "-0.64px",
              fontFamily: "var(--font-montserrat)",
            }}
            onClick={scrollToEnquiry}
          >
            Enquire Bulk Orders
          </button>
        </div>
      </div>
    </section>
  );
};

export default GradientHeader;
