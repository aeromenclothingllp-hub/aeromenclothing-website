"use client";
import React, { useState, useEffect } from "react";
import { Search, User, ShoppingCart, Menu, X } from "lucide-react";
import { Montserrat } from 'next/font/google';

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-montserrat',
});

const GradientHeader = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const images = [
    "home-image1.jpg",
    "home-image2.jpg",
    "home-image3.jpg"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 5000); // Change image every 5 seconds

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <section className={`relative w-full h-[450px] md:h-[865px] flex flex-col items-center justify-center overflow-hidden ${montserrat.variable}`}>
      {/* Carousel Images */}
      <div className="absolute inset-0 w-full h-full z-0">
        <div className="w-full h-full flex transition-transform duration-700 ease-in-out">
          {images.map((image, index) => (
            <img
              key={index}
              src={image}
              alt={`Hero ${index + 1}`}
              className="w-full h-full object-cover absolute inset-0 transition-opacity duration-700"
              style={{ 
                minHeight: '100%', 
                minWidth: '100%',
                opacity: currentImageIndex === index ? 1 : 0
              }}
            />
          ))}
        </div>
        <div className="absolute inset-0 bg-black/40" />{" "}
        {/* Overlay for readability */}
      </div>
      
      {/* Header overlays the hero image - INCREASED Z-INDEX */}
      <header className={`absolute top-0 left-0 w-full bg-gradient-to-b from-black/80 to-black/0 z-30 ${montserrat.variable}`}>
        {/* Top bar with contact info and icons */}
        <div className="w-full px-4 md:px-6 py-3 flex justify-between items-center">
          <div
            className="text-sm text-white hidden md:block"
            style={{
              color: "#FFF",
              fontSize: "16px",
              fontStyle: "normal",
              fontWeight: 400,
              lineHeight: "normal",
              letterSpacing: "-0.64px",
            }}
          >
            Contact us
          </div>
          <div className="flex items-center space-x-2 md:space-x-4">
            <button className="p-2 hover:bg-black/10 rounded-full transition-colors hidden md:block">
              <ShoppingCart className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>

        {/* Main header with logo */}
        <div className="w-full px-4 md:px-6 py-4 md:py-6">
          {/* Mobile Header */}
          <div className="flex justify-between items-center md:hidden">
            {/* Left-side cart icon */}
            <button className="p-2 hover:bg-black/10 rounded-full transition-colors">
              <ShoppingCart className="w-5 h-5 text-white" />
            </button>
            
            {/* Centered Logo for mobile */}
            <div className="absolute left-1/2 transform -translate-x-1/2">
              <img
                src="white-logo.svg"
                alt="Aeromen Logo"
                className="h-6 object-contain"
              />
            </div>

            {/* Right-side menu icon */}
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

          {/* Desktop Header: Centered Logo */}
          <div className="hidden md:flex justify-center py-2">
            <img
              src="white-logo.svg"
              alt="Aeromen Logo"
              className="h-12 object-contain"
            />
          </div>
        </div>

        {/* Navigation menu */}
        <nav className="w-full px-4 md:px-6 pb-4">
          {/* Desktop Navigation */}
          <div className="hidden md:flex justify-center">
            <ul className="flex items-center space-x-6 lg:space-x-12">
              <li>
                <a
                  href="#"
                  className="text-white hover:text-gray-200 transition-colors duration-200"
                  style={{
                    fontSize: 'clamp(16px, 1.5vw, 22px)',
                    fontWeight: 400,
                    lineHeight: '26px',
                    letterSpacing: '-0.88px'
                  }}
                >
                  Who We Are
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-white hover:text-gray-200 transition-colors duration-200"
                  style={{
                    fontSize: 'clamp(16px, 1.5vw, 22px)',
                    fontWeight: 400,
                    lineHeight: '26px',
                    letterSpacing: '-0.88px'
                  }}
                >
                  Collections
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-white hover:text-gray-200 transition-colors duration-200"
                  style={{
                    fontSize: 'clamp(16px, 1.5vw, 22px)',
                    fontWeight: 400,
                    lineHeight: '26px',
                    letterSpacing: '-0.88px'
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
                    fontSize: 'clamp(16px, 1.5vw, 22px)',
                    fontWeight: 400,
                    lineHeight: '26px',
                    letterSpacing: '-0.88px'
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
                  href="#"
                  className="text-white hover:text-gray-200 transition-colors duration-200 block text-center"
                  style={{
                    fontSize: '18px',
                    fontWeight: 400,
                    lineHeight: '26px',
                    letterSpacing: '-0.88px'
                  }}
                >
                  Who We Are
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-white hover:text-gray-200 transition-colors duration-200 block text-center"
                  style={{
                    fontSize: '18px',
                    fontWeight: 400,
                    lineHeight: '26px',
                    letterSpacing: '-0.88px'
                  }}
                >
                  Collections
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-white hover:text-gray-200 transition-colors duration-200 block text-center"
                  style={{
                    fontSize: '18px',
                    fontWeight: 400,
                    lineHeight: '26px',
                    letterSpacing: '-0.88px'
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
                    fontSize: '18px',
                    fontWeight: 400,
                    lineHeight: '26px',
                    letterSpacing: '-0.88px'
                  }}
                >
                  Catalog
                </a>
              </li>
            </ul>
          </div>
        </nav>
      </header>
      
      {/* Hero Content - REDUCED Z-INDEX */}
      <div className="relative z-10 flex flex-col items-center justify-end h-full w-full px-4 pb-8 md:pb-24 lg:pb-32">
        <h1
          className="text-white text-center font-extrabold"
          style={{
            letterSpacing: "-1px",
            alignSelf: "stretch",
          }}
        >
          <span className="text-xl xs:text-2xl sm:text-3xl md:text-[55px] md:leading-[56px] md:h-[67px] font-extrabold tracking-wider" style={{letterSpacing: '0.04em'}}>Crafted for Men. Trusted by Businesses.</span>
        </h1>
        <p
          className="mt-2 sm:mt-4 text-white text-sm xs:text-base sm:text-lg md:text-lg font-medium text-center"
          style={{ fontWeight: 400 }}
        >
          B2B Shirt Supplier in India - Since 2007
        </p>
        <div className="flex flex-col md:flex-row gap-2 md:gap-4 mt-5 md:mt-8 justify-center items-center w-full max-w-[500px]">
          <button
            className="gradient-header-btn hover:bg-blue-800 transition-colors duration-200 w-28 xs:w-36 sm:w-40 md:w-[187px] h-9 md:h-[41px] text-xs sm:text-sm md:text-lg lg:text-xl"
            style={{
              display: "flex",
              padding: "8px 10px",
              justifyContent: "center",
              alignItems: "center",
              gap: "10px",
              borderRadius: "6px",
              background: "#223C7C",
              color: "#FFF",
              fontWeight: 600,
              letterSpacing: "-0.64px",
            }}
            onClick={() => {
              console.log("View Collection clicked");
              // Add your action here
            }}
          >
            View Collection
          </button>
          <button
            className="gradient-header-btn hover:bg-gray-200 transition-colors duration-200 w-36 xs:w-44 sm:w-48 md:w-[234px] h-9 md:h-[41px] text-xs sm:text-sm md:text-lg lg:text-xl"
            style={{
              display: "flex",
              padding: "8px 10px",
              justifyContent: "center",
              alignItems: "center",
              gap: "10px",
              borderRadius: "6px",
              background: "#EAEEF3",
              color: "#223C7C",
              fontWeight: 600,
              letterSpacing: "-0.64px",
            }}
            onClick={() => {
              console.log("Enquire Bulk Orders clicked");
              // Add your action here
            }}
          >
            Enquire Bulk Orders
          </button>
        </div>
      </div>
    </section>
  );
};

export default GradientHeader;