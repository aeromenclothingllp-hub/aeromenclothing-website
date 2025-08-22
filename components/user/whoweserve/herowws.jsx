"use client";
import React, { useState, useEffect } from "react";
import { Search, User, ShoppingCart, Menu, X } from "lucide-react";
import { Montserrat } from "next/font/google";
import Link from "next/link";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-montserrat",
});

// Helper for static asset URLs
const STATIC_ASSETS_BASE_URL = process.env.NEXT_PUBLIC_STATIC_ASSETS_URL;
const getHeroImageUrl = (imageName) => {
  if (imageName.startsWith("http")) return imageName;
  return `${STATIC_ASSETS_BASE_URL}/header/${imageName}`;
};

// Desktop and mobile images
const desktopImages = [
  getHeroImageUrl("1.jpg"),
  getHeroImageUrl("2.jpg"),
  getHeroImageUrl("3.jpg"),
];
const mobileImages = [
  getHeroImageUrl("m1.jpg"),
  getHeroImageUrl("2.jpg"),
  getHeroImageUrl("3.jpg"),
];

const Herowws = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Detect mobile/desktop
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const images = isMobile ? mobileImages : desktopImages;

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [images.length, images]);

  return (
    <section
      className={`relative w-full h-[550px] md:h-[865px] flex flex-col items-center justify-center overflow-hidden ${montserrat.variable}`}
    >
      {/* Carousel Images */}
      <div className="absolute inset-0 w-full h-full z-0">
        {images.map((image, index) => (
          <img
            key={index}
            src={image}
            alt={`Hero ${index + 1}`}
            className="w-full h-full object-cover absolute left-0 transition-opacity duration-700"
            style={{
              top: isMobile ? "-1px" : "1px",
              opacity: currentImageIndex === index ? 1 : 0,
              transition: "opacity 0.7s",
              objectFit: "cover",
              width: "100%",
              height: "100%",
            }}
          />
        ))}
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Header overlays the hero image - INCREASED Z-INDEX */}
      <header
        className={`absolute top-0 left-0 w-full bg-gradient-to-b from-black/80 to-black/0 z-30 ${montserrat.variable}`}
      >
        {/* Top bar with contact info and icons */}
        <div className="w-full px-4 md:px-6 py-3 flex justify-between items-center">
          <div
            className="text-sm text-white hidden md:block cursor-pointer hover:text-gray-200 transition-colors"
            style={{
              color: "#FFF",
              fontSize: "16px",
              fontStyle: "normal",
              fontWeight: 400,
              lineHeight: "normal",
              letterSpacing: "-0.64px",
            }}
            onClick={() => {
              const formElement = document.getElementById("enquiry-form");
              if (formElement) {
                const elementRect = formElement.getBoundingClientRect();
                const absoluteElementTop = elementRect.top + window.pageYOffset;
                const middle =
                  absoluteElementTop -
                  window.innerHeight / 2 +
                  elementRect.height / 2;
                window.scrollTo({
                  top: middle,
                  behavior: "smooth",
                });
              }
            }}
          >
            Contact us
          </div>
          <div className="flex items-center space-x-2 md:space-x-4">
            <Link href="/cart">
              <button className="p-2 hover:bg-black/10 rounded-full transition-colors hidden md:block">
                <ShoppingCart className="w-5 h-5 text-white" />
              </button>
            </Link>
          </div>
        </div>

        {/* Main header with logo */}
        <div className="w-full px-4 md:px-6 py-4 md:py-6">
          {/* Mobile Header */}
          <div className="flex justify-between items-center md:hidden relative">
            {/* Centered Logo for mobile */}
            <div className="absolute left-1/2 transform -translate-x-1/2">
              <Link href="/">
                <img
                  src="/aeromen-card-img.png"
                  alt="Aeromen Logo"
                  className="h-6 object-contain"
                />
              </Link>
            </div>

            {/* Right-side icons: Cart and Menu */}
            <div className="flex items-center space-x-1 ml-auto">
              <Link href="/cart">
                <button className="p-2 hover:bg-black/10 rounded-full transition-colors ml-3">
                  <ShoppingCart className="w-5 h-5 text-white" />
                </button>
              </Link>
              <button
                className="p-2 hover:bg-black/10 rounded-full transition-colors"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? (
                  <X className="w-5 h-5 text-white" />
                ) : (
                  <Menu className="w-5 h-5 text-white" />
                )}
              </button>
            </div>
          </div>

          {/* Desktop Header: Centered Logo */}
          <div className="hidden md:flex justify-center py-2">
            <Link href="/">
              <img
                src="/aeromen-card-img.png"
                alt="Aeromen Logo"
                className="h-12 object-contain"
              />
            </Link>
          </div>
        </div>

        {/* Navigation menu */}
        <nav className="w-full px-4 md:px-6 pb-4">
          {/* Desktop Navigation */}
          <div className="hidden md:flex justify-center">
            <ul className="flex items-center space-x-6 lg:space-x-12">
              <li>
                <a
                  href="/AboutUs"
                  className="text-white hover:text-gray-200 transition-colors duration-200"
                  style={{
                    fontSize: "clamp(16px, 1.5vw, 22px)",
                    fontWeight: 400,
                    lineHeight: "26px",
                    letterSpacing: "-0.88px",
                  }}
                >
                  Who We Are
                </a>
              </li>
              <li>
                <a
                  href="/collections"
                  className="text-white hover:text-gray-200 transition-colors duration-200"
                  style={{
                    fontSize: "clamp(16px, 1.5vw, 22px)",
                    fontWeight: 400,
                    lineHeight: "26px",
                    letterSpacing: "-0.88px",
                  }}
                >
                  Collections
                </a>
              </li>
              <li>
                <a
                  href="/WhoWeServe"
                  className="text-white hover:text-gray-200 transition-colors duration-200"
                  style={{
                    fontSize: "clamp(16px, 1.5vw, 22px)",
                    fontWeight: 400,
                    lineHeight: "26px",
                    letterSpacing: "-0.88px",
                  }}
                >
                  Client Segments
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-white hover:text-gray-200 transition-colors duration-200"
                  style={{
                    fontSize: "clamp(16px, 1.5vw, 22px)",
                    fontWeight: 400,
                    lineHeight: "26px",
                    letterSpacing: "-0.88px",
                  }}
                >
                  Catalog
                </a>
              </li>
            </ul>
          </div>

          {/* Mobile Navigation */}
          <div className={`md:hidden ${isMobileMenuOpen ? "block" : "hidden"}`}>
            <ul className="flex flex-col space-y-4 py-4">
              <li>
                <a
                  href="/AboutUs"
                  className="text-white hover:text-gray-200 transition-colors duration-200 block text-center"
                  style={{
                    fontSize: "18px",
                    fontWeight: 400,
                    lineHeight: "26px",
                    letterSpacing: "-0.88px",
                  }}
                >
                  Who We Are
                </a>
              </li>
              <li>
                <a
                  href="/collections"
                  className="text-white hover:text-gray-200 transition-colors duration-200 block text-center"
                  style={{
                    fontSize: "18px",
                    fontWeight: 400,
                    lineHeight: "26px",
                    letterSpacing: "-0.88px",
                  }}
                >
                  Collections
                </a>
              </li>
              <li>
                <a
                  href="/WhoWeServe"
                  className="text-white hover:text-gray-200 transition-colors duration-200 block text-center"
                  style={{
                    fontSize: "18px",
                    fontWeight: 400,
                    lineHeight: "26px",
                    letterSpacing: "-0.88px",
                  }}
                >
                  Client Segments
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-white hover:text-gray-200 transition-colors duration-200 block text-center"
                  style={{
                    fontSize: "18px",
                    fontWeight: 400,
                    lineHeight: "26px",
                    letterSpacing: "-0.88px",
                  }}
                >
                  Catalog
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-white hover:text-gray-200 transition-colors duration-200 block text-center cursor-pointer"
                  style={{
                    fontSize: "18px",
                    fontWeight: 400,
                    lineHeight: "26px",
                    letterSpacing: "-0.88px",
                  }}
                  onClick={() => {
                    const formElement = document.getElementById("enquiry-form");
                    if (formElement) {
                      const elementRect = formElement.getBoundingClientRect();
                      const absoluteElementTop =
                        elementRect.top + window.pageYOffset;
                      const middle =
                        absoluteElementTop -
                        window.innerHeight / 2 +
                        elementRect.height / 2;
                      window.scrollTo({
                        top: middle,
                        behavior: "smooth",
                      });
                    }
                  }}
                >
                  Contact us
                </a>
              </li>
            </ul>
          </div>
        </nav>
      </header>

      {/* Hero Content - REDUCED Z-INDEX */}
      <div className="relative z-10 flex flex-col items-center justify-end h-full w-full px-4 pb-8 md:pb-24 lg:pb-32">
        <h1
          className={`text-white text-center font-extrabold ${montserrat.variable}`}
          style={{
            letterSpacing: "-1px",
            alignSelf: "stretch",
            fontFamily: "var(--font-montserrat)",
          }}
        >
          <span
            className="block md:inline text-2xl xs:text-3xl sm:text-4xl md:text-[48px] md:leading-[52px] md:h-[60px] font-extrabold tracking-wider"
            style={{
              letterSpacing: "0.04em",
              fontFamily: "var(--font-montserrat)",
            }}
          >
            Crafting Quality Shirts for India Since 1991
          </span>
        </h1>
        <p
          className={`mt-3 sm:mt-5 text-white text-base xs:text-lg sm:text-xl md:text-2xl font-medium text-center ${montserrat.variable}`}
          style={{ fontWeight: 400, fontFamily: "var(--font-montserrat)" }}
        >
          With over three decades of excellence, we've been crafting premium
          quality shirts that define style and comfort for millions of Indians.
        </p>
        {/* Buttons Row - Always in a row, font size increased, Montserrat font applied */}
        <div
          className={`flex flex-row gap-2 md:gap-4 mt-5 md:mt-8 justify-center items-center w-full max-w-[500px] ${montserrat.variable}`}
        >
          <button
            className="gradient-header-btn hover:bg-gray-200 transition-colors duration-200 w-40 xs:w-44 sm:w-48 md:w-[234px] h-9 md:h-[41px] text-sm xs:text-base md:text-lg lg:text-xl font-montserrat whitespace-nowrap"
            style={{
              display: "flex",
              padding: "8px 10px",
              justifyContent: "center",
              alignItems: "center",
              gap: "10px",
              borderRadius: "6px",
              background: "#EAEEF3",
              color: "#021137",
              fontWeight: 600,
              letterSpacing: "-0.64px",
              fontFamily: "var(--font-montserrat)",
            }}
            onClick={() => {
              const journeyElement =
                document.getElementById("journey-timeline");
              if (journeyElement) {
                journeyElement.scrollIntoView({ behavior: "smooth" });
              }
            }}
          >
            Explore Our Journey
          </button>
        </div>
      </div>
    </section>
  );
};

export default Herowws;
