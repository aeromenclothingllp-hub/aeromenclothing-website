"use client";
import React, { useState, useEffect } from "react";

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
  getHeaderImageUrl("1.jpg"),
  // getHeaderImageUrl("m2.jpg"),
  // getHeaderImageUrl("m3.jpg"),
  // getHeaderImageUrl("m4.jpg"),
];

const HeroSection = React.memo(() => {
  const [isMobile, setIsMobile] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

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
  }, [images.length]); // Fix: target images.length (scalar) instead of the dynamic images array reference

  return (
    <section
      className="relative w-full h-[340px] xs:h-[400px] md:h-[650px] flex flex-col justify-end items-center overflow-hidden bg-cover bg-center px-3 xs:px-4 md:px-0"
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
              top: isMobile ? "1px" : "0px", // Move image down on mobile
              opacity: currentImageIndex === index ? 1 : 0,
              transition: "opacity 0.7s",
              objectFit: "cover",
              width: "100%",
              height: "100%",
            }}
          />
        ))}
        {/* Gradient overlay for better text visibility */}
        <div
          className="absolute left-0 right-0 bottom-0 h-[80px] xs:h-[120px] md:h-[220px] z-10"
          style={{
            background:
              "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.35) 100%)",
          }}
        />
      </div>
      <div className="relative z-20 w-full flex flex-col items-center mb-6 xs:mb-8 md:mb-12">
        <h1
          className="text-gray-200 text-center font-extrabold font-montserrat w-full max-w-[1200px] mb-2 xs:mb-3 md:mb-6 tracking-tight"
          style={{
            letterSpacing: "-1px",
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
            Introducing The Aeromen Collection
          </span>
        </h1>
        <div className="flex flex-row gap-2 md:gap-4 mt-3 md:mt-6 justify-center items-center w-full max-w-[500px] font-montserrat">
          <button
            className="gradient-header-btn hover:bg-blue-800 transition-colors duration-200 w-32 xs:w-36 sm:w-40 md:w-[187px] h-9 md:h-[41px] text-sm xs:text-base md:text-lg lg:text-xl font-montserrat whitespace-nowrap flex justify-center items-center gap-2 rounded-md text-white font-semibold"
            style={{
              backgroundColor: "#021137",
              padding: "8px 10px",
              fontWeight: 600,
              letterSpacing: "-0.64px",
              fontFamily: "var(--font-montserrat)",
            }}
          >
            View Collection
          </button>
        </div>
      </div>
    </section>
  );
});

HeroSection.displayName = "HeroSection";

export default HeroSection;
