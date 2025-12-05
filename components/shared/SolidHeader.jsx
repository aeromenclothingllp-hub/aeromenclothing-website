"use client";
import React, { useState } from "react";
import { Search, User, ShoppingCart, Menu, X } from "lucide-react";
import { Montserrat } from "next/font/google";
import Link from "next/link";
import { useCart } from "@/components/shared/CartContext";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-montserrat",
});

const SolidHeader = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { cart } = useCart();
  const productCount = Array.isArray(cart) ? cart.length : 0;

  return (
    <header
      className={`w-full bg-white border-b border-gray-100 ${montserrat.variable}`}
    >
      {/* Top bar with contact info and icons */}
      <div className="w-full px-4 md:px-6 py-3 flex justify-between items-center">
        <div
          className="text-sm text-white hidden md:block cursor-pointer hover:text-gray-600 transition-colors"
          style={{
            color: "#021137",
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
            <button className="p-2 hover:bg-gray-50 rounded-full transition-colors hidden md:block relative">
              <ShoppingCart className="w-5 h-5 text-[#021137]" />
              {productCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-semibold">
                  {productCount}
                </span>
              )}
            </button>
          </Link>
        </div>
      </div>

      {/* Main header with logo - Modified for mobile layout */}
      <div className="w-full px-4 md:px-6 py-0 md:py-0">
        {/* Mobile Header */}
        <div className="flex justify-between items-center md:hidden relative">
          {/* Centered Logo for mobile */}
          <div className="absolute left-1/2 transform -translate-x-1/2">
            <Link href="/">
              <img
                src="/aeromen-card-img2.png"
                alt="Aeromen Logo"
                className="h-7 object-contain cursor-pointer m-0 p-0"
              />
            </Link>
          </div>
          {/* Right-side icons: Cart and Menu */}
          <div className="flex items-center space-x-1 ml-auto">
            <Link href="/cart">
              <button className="p-2 hover:bg-gray-50 rounded-full transition-colors ml-3 relative">
                <ShoppingCart className="w-5 h-5 text-[#021137]" />
                {productCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-semibold">
                    {productCount}
                  </span>
                )}
              </button>
            </Link>
            <button
              className="p-2 hover:bg-gray-50 rounded-full transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5 text-[#021137]" />
              ) : (
                <Menu className="w-5 h-5 text-[#021137]" />
              )}
            </button>
          </div>
        </div>
        {/* Desktop Header: Centered Logo */}
        <div className="hidden md:flex justify-center py-2 mb-6">
          <Link href="/">
            <img
              src="/aeromen-card-img2.png"
              alt="Aeromen Logo"
              className="h-12 object-contain cursor-pointer m-0 p-0"
              style={{ marginTop: "-12px" }}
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
              <Link
                href="/AboutUs"
                className="hover:text-gray-600 transition-colors duration-200"
                style={{
                  color: "#021137",
                  fontSize: "clamp(16px, 1.5vw, 22px)",
                  fontWeight: 400,
                  lineHeight: "22px",
                  letterSpacing: "-0.7px",
                }}
              >
                Who We Are
              </Link>
            </li>
            <li>
              <Link
                href="/collections"
                className="hover:text-gray-600 transition-colors duration-200"
                style={{
                  color: "#021137",
                  fontSize: "clamp(16px, 1.5vw, 22px)",
                  fontWeight: 400,
                  lineHeight: "26px",
                  letterSpacing: "-0.88px",
                }}
              >
                Collections
              </Link>
            </li>
            <li>
              <Link
                href="/WhoWeServe"
                className="hover:text-gray-600 transition-colors duration-200"
                style={{
                  color: "#021137",
                  fontSize: "clamp(16px, 1.5vw, 22px)",
                  fontWeight: 400,
                  lineHeight: "26px",
                  letterSpacing: "-0.88px",
                }}
              >
                Client Segments
              </Link>
            </li>
            <li>
              <Link
                href="#"
                className="hover:text-gray-600 transition-colors duration-200"
                style={{
                  color: "#021137",
                  fontSize: "clamp(16px, 1.5vw, 22px)",
                  fontWeight: 400,
                  lineHeight: "26px",
                  letterSpacing: "-0.88px",
                }}
              >
                Catalog
              </Link>
            </li>
          </ul>
        </div>

        {/* Mobile Navigation */}
        <div className={`md:hidden ${isMobileMenuOpen ? "block" : "hidden"}`}>
          <ul className="flex flex-col space-y-4 py-4">
            <li>
              <Link
                href="/AboutUs"
                className="hover:text-gray-600 transition-colors duration-200 block text-center"
                style={{
                  color: "#021137",
                  fontSize: "16px",
                  fontWeight: 400,
                  lineHeight: "22px",
                  letterSpacing: "-0.7px",
                }}
              >
                Who We Are
              </Link>
            </li>
            <li>
              <Link
                href="/collections"
                className="hover:text-gray-600 transition-colors duration-200 block text-center"
                style={{
                  color: "#021137",
                  fontSize: "16px",
                  fontWeight: 400,
                  lineHeight: "22px",
                  letterSpacing: "-0.7px",
                }}
              >
                Collections
              </Link>
            </li>
            <li>
              <Link
                href="/WhoWeServe"
                className="hover:text-gray-600 transition-colors duration-200 block text-center"
                style={{
                  color: "#021137",
                  fontSize: "16px",
                  fontWeight: 400,
                  lineHeight: "22px",
                  letterSpacing: "-0.7px",
                }}
              >
                Client Segments
              </Link>
            </li>
            <li>
              <Link
                href="#"
                className="hover:text-gray-600 transition-colors duration-200 block text-center"
                style={{
                  color: "#021137",
                  fontSize: "16px",
                  fontWeight: 400,
                  lineHeight: "22px",
                  letterSpacing: "-0.7px",
                }}
              >
                Catalog
              </Link>
            </li>
            <li>
              <Link
                href="#"
                className="hover:text-gray-600 transition-colors duration-200 block text-center cursor-pointer"
                style={{
                  color: "#021137",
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
                Contact Us
              </Link>
            </li>
            <li>
              <Link
                href="/scan"
                className="hover:text-gray-600 transition-colors duration-200 block text-center"
                style={{
                  color: "#021137",
                  fontSize: "16px",
                  fontWeight: 400,
                  lineHeight: "22px",
                  letterSpacing: "-0.7px",
                }}
              >
                Scanner for Salesperson
              </Link>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
};

export default SolidHeader;
