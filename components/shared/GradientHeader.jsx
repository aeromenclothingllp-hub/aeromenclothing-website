"use client";
import React, { useState } from "react";
import { Search, User, ShoppingCart, Menu, X } from "lucide-react";

const GradientHeader = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <section className="relative w-full h-[500px] md:h-[700px] flex flex-col items-center justify-center overflow-hidden">
      {/* Carousel Images (replace src with your images later) */}
      <div className="absolute inset-0 w-full h-full z-0">
        <div className="w-full h-full flex transition-transform duration-700 ease-in-out">
          {/* Example images for carousel */}
          <img
            src="https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=1500&q=80"
            alt="Hero 1"
            className="w-full h-full object-cover absolute inset-0 opacity-100 transition-opacity duration-700"
            style={{ minHeight: '100%', minWidth: '100%' }}
          />
          <img
            src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1500&q=80"
            alt="Hero 2"
            className="w-full h-full object-cover absolute inset-0 opacity-0 transition-opacity duration-700"
            style={{ minHeight: '100%', minWidth: '100%' }}
          />
          <img
            src="https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=1500&q=80"
            alt="Hero 3"
            className="w-full h-full object-cover absolute inset-0 opacity-0 transition-opacity duration-700"
            style={{ minHeight: '100%', minWidth: '100%' }}
          />
        </div>
        <div className="absolute inset-0 bg-black/40" />{" "}
        {/* Overlay for readability */}
      </div>
      
      {/* Header overlays the hero image - INCREASED Z-INDEX */}
      <header className="absolute top-0 left-0 w-full bg-gradient-to-b from-black/80 to-black/0 z-30">
        {/* Top bar with contact info and icons */}
        <div className="w-full px-4 md:px-6 py-3 flex justify-between items-center">
          <div
            className="text-sm text-white hidden md:block"
            style={{
              color: "#FFF",
              fontFamily: "Montserrat, sans-serif",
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

        {/* Main header with logo - Modified for mobile layout */}
        <div className="w-full px-4 md:px-6 py-4 md:py-6">
          <div className="flex justify-between items-center md:justify-center">
            {/* Logo container */}
            <div className="flex items-center">
              <img
                src="white-logo.svg"
                alt="Aeromen Logo"
                className="h-6 md:h-12 object-contain"
              />
            </div>
            {/* Mobile icons container */}
            <div className="flex items-center space-x-2 md:hidden">
              <button className="p-2 hover:bg-black/10 rounded-full transition-colors">
                <ShoppingCart className="w-5 h-5 text-white" />
              </button>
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
        </div>

        {/* Navigation menu */}
        <nav className="w-full px-4 md:px-6 pb-4">
          {/* Desktop Navigation */}
          <div className="hidden md:flex justify-center">
            <ul className="flex items-center space-x-6 lg:space-x-12">
              <li>
                <a
                  href="#"
                  className="text-white hover:text-gray-200 transition-colors duration-200 cursor-pointer"
                  style={{
                    fontFamily: "Montserrat, sans-serif",
                    fontSize: "clamp(16px, 1.5vw, 22px)",
                    fontWeight: 400,
                    lineHeight: "26px",
                    letterSpacing: "-0.88px",
                  }}
                  onClick={(e) => {
                    e.preventDefault();
                    console.log("Who We Are clicked");
                    // Add your navigation logic here
                  }}
                >
                  Who We Are
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-white hover:text-gray-200 transition-colors duration-200 cursor-pointer"
                  style={{
                    fontFamily: "Montserrat, sans-serif",
                    fontSize: "clamp(16px, 1.5vw, 22px)",
                    fontWeight: 400,
                    lineHeight: "26px",
                    letterSpacing: "-0.88px",
                  }}
                  onClick={(e) => {
                    e.preventDefault();
                    console.log("Collections clicked");
                    // Add your navigation logic here
                  }}
                >
                  Collections
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-white hover:text-gray-200 transition-colors duration-200 cursor-pointer"
                  style={{
                    fontFamily: "Montserrat, sans-serif",
                    fontSize: "clamp(16px, 1.5vw, 22px)",
                    fontWeight: 400,
                    lineHeight: "26px",
                    letterSpacing: "-0.88px",
                  }}
                  onClick={(e) => {
                    e.preventDefault();
                    console.log("Client Segments clicked");
                    // Add your navigation logic here
                  }}
                >
                  Client Segments
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-white hover:text-gray-200 transition-colors duration-200 cursor-pointer"
                  style={{
                    fontFamily: "Montserrat, sans-serif",
                    fontSize: "clamp(16px, 1.5vw, 22px)",
                    fontWeight: 400,
                    lineHeight: "26px",
                    letterSpacing: "-0.88px",
                  }}
                  onClick={(e) => {
                    e.preventDefault();
                    console.log("Catalog clicked");
                    // Add your navigation logic here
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
                  className="text-white hover:text-gray-200 transition-colors duration-200 block text-center cursor-pointer"
                  style={{
                    fontFamily: "Montserrat, sans-serif",
                    fontSize: "18px",
                    fontWeight: 400,
                    lineHeight: "26px",
                    letterSpacing: "-0.88px",
                  }}
                  onClick={(e) => {
                    e.preventDefault();
                    console.log("Who We Are clicked (mobile)");
                    setIsMobileMenuOpen(false);
                    // Add your navigation logic here
                  }}
                >
                  Who We Are
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-white hover:text-gray-200 transition-colors duration-200 block text-center cursor-pointer"
                  style={{
                    fontFamily: "Montserrat, sans-serif",
                    fontSize: "18px",
                    fontWeight: 400,
                    lineHeight: "26px",
                    letterSpacing: "-0.88px",
                  }}
                  onClick={(e) => {
                    e.preventDefault();
                    console.log("Collections clicked (mobile)");
                    setIsMobileMenuOpen(false);
                    // Add your navigation logic here
                  }}
                >
                  Collections
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-white hover:text-gray-200 transition-colors duration-200 block text-center cursor-pointer"
                  style={{
                    fontFamily: "Montserrat, sans-serif",
                    fontSize: "18px",
                    fontWeight: 400,
                    lineHeight: "26px",
                    letterSpacing: "-0.88px",
                  }}
                  onClick={(e) => {
                    e.preventDefault();
                    console.log("Client Segments clicked (mobile)");
                    setIsMobileMenuOpen(false);
                    // Add your navigation logic here
                  }}
                >
                  Client Segments
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-white hover:text-gray-200 transition-colors duration-200 block text-center cursor-pointer"
                  style={{
                    fontFamily: "Montserrat, sans-serif",
                    fontSize: "18px",
                    fontWeight: 400,
                    lineHeight: "26px",
                    letterSpacing: "-0.88px",
                  }}
                  onClick={(e) => {
                    e.preventDefault();
                    console.log("Catalog clicked (mobile)");
                    setIsMobileMenuOpen(false);
                    // Add your navigation logic here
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
          className="text-white text-center font-extrabold font-montserrat"
          style={{
            letterSpacing: "-1px",
            alignSelf: "stretch",
          }}
        >
          <span className="text-2xl xs:text-3xl sm:text-4xl md:text-[55px] md:leading-[56px] md:h-[67px] font-extrabold tracking-wider font-montserrat" style={{letterSpacing: '0.04em'}}>Crafted for Men. Trusted by Businesses.</span>
        </h1>
        <p
          className="mt-2 sm:mt-4 text-white text-sm xs:text-base sm:text-lg md:text-lg font-medium text-center font-montserrat"
          style={{ fontWeight: 400 }}
        >
          B2B Shirt Supplier in India - Since 2007
        </p>
        <div className="flex flex-col md:flex-row gap-2 md:gap-4 mt-5 md:mt-8 justify-center items-center w-full max-w-[500px]">
          <button
            className="gradient-header-btn hover:bg-blue-800 transition-colors duration-200 w-32 xs:w-36 sm:w-40 md:w-[187px] h-9 md:h-[41px] text-sm md:text-lg lg:text-xl font-montserrat"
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
            className="gradient-header-btn hover:bg-gray-200 transition-colors duration-200 w-40 xs:w-44 sm:w-48 md:w-[234px] h-9 md:h-[41px] text-sm md:text-lg lg:text-xl"
            style={{
              display: "flex",
              padding: "8px 10px",
              justifyContent: "center",
              alignItems: "center",
              gap: "10px",
              borderRadius: "6px",
              background: "#EAEEF3",
              color: "#223C7C",
              fontFamily: "Montserrat, sans-serif",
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