"use client";
import React, { useState } from "react";
import { Search, User, ShoppingCart, Menu, X } from "lucide-react";
import { Montserrat } from "next/font/google";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-montserrat",
});

const SolidHeader = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header
      className={`w-full bg-white border-b border-gray-100 ${montserrat.variable}`}
    >
      {/* Top bar with contact info and icons */}
      <div className="w-full px-4 md:px-6 py-3 flex justify-between items-center">
        <div
          className="text-sm text-white hidden md:block cursor-pointer hover:text-gray-600 transition-colors"
          style={{
            color: "#000000",
            fontSize: "14px",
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
              const middle = absoluteElementTop - (window.innerHeight / 2) + (elementRect.height / 2);
              window.scrollTo({
                top: middle,
                behavior: "smooth"
              });
            }
          }}
        >
          Contact us
        </div>
        <div className="flex items-center space-x-2 md:space-x-4">
          <a href="/cart">
            <button className="p-2 hover:bg-gray-50 rounded-full transition-colors hidden md:block">
              <ShoppingCart className="w-5 h-5 text-gray-600" />
            </button>
          </a>
        </div>
      </div>

      {/* Main header with logo - Modified for mobile layout */}
      <div className="w-full px-4 md:px-6 py-4 md:py-6 relative">
        {/* Mobile Header */}
        <div className="flex justify-between items-center md:hidden relative">
          {/* Centered Logo for mobile */}
          <div className="absolute left-1/2 transform -translate-x-1/2">
            <a href="/">
              <img
                src="/aeromen-card-img.png"
                alt="Aeromen Logo"
                className="h-5 object-contain cursor-pointer"
              />
            </a>
          </div>
          {/* Right-side icons: Cart and Menu */}
          <div className="flex items-center space-x-1 ml-auto absolute right-0 top-1/2 -translate-y-1/2">
            <a href="/cart">
              {" "}
              <button className="p-2 hover:bg-gray-50 rounded-full transition-colors ml-3">
                <ShoppingCart className="w-5 h-5 text-gray-600" />
              </button>
            </a>
            <button
              className="p-2 hover:bg-gray-50 rounded-full transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5 text-gray-600" />
              ) : (
                <Menu className="w-5 h-5 text-gray-600" />
              )}
            </button>
          </div>
        </div>
        {/* Desktop Header: Centered Logo */}
        <div className="hidden md:flex justify-center items-center md:justify-center relative">
          {/* Logo container */}
          <div className="flex items-center mx-auto">
            <a href="/">
              <img
                src="/aeromen-card-img.png"
                alt="Aeromen Logo"
                className="h-10 md:h-12 object-contain cursor-pointer"
              />
            </a>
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
                href="/AboutUs"
                className="text-black hover:text-gray-600 transition-colors duration-200"
                style={{
                  fontSize: "clamp(14px, 1.2vw, 18px)",
                  fontWeight: 400,
                  lineHeight: "22px",
                  letterSpacing: "-0.7px",
                }}
              >
                Who We Are
              </a>
            </li>
            <li>
              <a
                href="/collections"
                className="text-black hover:text-gray-600 transition-colors duration-200"
                style={{
                  fontSize: "clamp(14px, 1.2vw, 18px)",
                  fontWeight: 400,
                  lineHeight: "22px",
                  letterSpacing: "-0.7px",
                }}
              >
                Collections
              </a>
            </li>
            <li>
              <a
                href="/WhoWeServe"
                className="text-black hover:text-gray-600 transition-colors duration-200"
                style={{
                  fontSize: "clamp(14px, 1.2vw, 18px)",
                  fontWeight: 400,
                  lineHeight: "22px",
                  letterSpacing: "-0.7px",
                }}
              >
                Client Segments
              </a>
            </li>
            <li>
              <a
                href="#"
                className="text-black hover:text-gray-600 transition-colors duration-200"
                style={{
                  fontSize: "clamp(14px, 1.2vw, 18px)",
                  fontWeight: 400,
                  lineHeight: "22px",
                  letterSpacing: "-0.7px",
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
                className="text-black hover:text-gray-600 transition-colors duration-200 block text-center"
                style={{
                  fontSize: "16px",
                  fontWeight: 400,
                  lineHeight: "22px",
                  letterSpacing: "-0.7px",
                }}
              >
                Who We Are
              </a>
            </li>
            <li>
              <a
                href="/collections"
                className="text-black hover:text-gray-600 transition-colors duration-200 block text-center"
                style={{
                  fontSize: "16px",
                  fontWeight: 400,
                  lineHeight: "22px",
                  letterSpacing: "-0.7px",
                }}
              >
                Collections
              </a>
            </li>
            <li>
              <a
                href="/WhoWeServe"
                className="text-black hover:text-gray-600 transition-colors duration-200 block text-center"
                style={{
                  fontSize: "16px",
                  fontWeight: 400,
                  lineHeight: "22px",
                  letterSpacing: "-0.7px",
                }}
              >
                Client Segments
              </a>
            </li>
            <li>
              <a
                href="#"
                className="text-black hover:text-gray-600 transition-colors duration-200 block text-center"
                style={{
                  fontSize: "16px",
                  fontWeight: 400,
                  lineHeight: "22px",
                  letterSpacing: "-0.7px",
                }}
              >
                Catalog
              </a>
            </li>
            <li>
              <a
                href="#"
                className="text-black hover:text-gray-600 transition-colors duration-200 block text-center cursor-pointer"
                style={{
                  fontSize: "16px",
                  fontWeight: 400,
                  lineHeight: "22px", 
                  letterSpacing: "-0.7px",
                }}
                onClick={() => {
                  const formElement = document.getElementById("enquiry-form");
                  if (formElement) {
                    const elementRect = formElement.getBoundingClientRect();
                    const absoluteElementTop = elementRect.top + window.pageYOffset;
                    const middle = absoluteElementTop - (window.innerHeight / 2) + (elementRect.height / 2);
                    window.scrollTo({
                      top: middle,
                      behavior: "smooth"
                    });
                  }
                }}
              >
                Contact Us
              </a>
            </li>
            <li>
              <a
                href="/scan"
                className="text-black hover:text-gray-600 transition-colors duration-200 block text-center"
                style={{
                  fontSize: "16px",
                  fontWeight: 400,
                  lineHeight: "22px",
                  letterSpacing: "-0.7px",
                }}
              >
                Scanner for Salesperson
              </a>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
};

export default SolidHeader;
