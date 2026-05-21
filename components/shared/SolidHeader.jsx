"use client";
import React, { useState, useCallback, memo } from "react";
import { ShoppingCart, Menu, X } from "lucide-react";
import Link from "next/link";
import { useCart } from "@/components/shared/CartContext";

// Font already loaded globally in layout.jsx — no second Montserrat() call needed.

const NAV_LINKS = [
  { label: "Who We Are", href: "/AboutUs" },
  { label: "Collections", href: "/collections" },
  { label: "Client Segments", href: "/WhoWeServe" },
  { label: "Catalog", href: "#" },
];

const desktopLinkStyle = {
  color: "#021137",
  fontSize: "clamp(16px, 1.5vw, 22px)",
  fontWeight: 400,
  lineHeight: "22px",
  letterSpacing: "-0.7px",
};

const mobileLinkStyle = {
  color: "#021137",
  fontSize: "16px",
  fontWeight: 400,
  lineHeight: "22px",
  letterSpacing: "-0.7px",
};

const SolidHeader = memo(() => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { cart } = useCart();
  const productCount = Array.isArray(cart) ? cart.length : 0;

  const scrollToEnquiry = useCallback(() => {
    const formElement = document.getElementById("enquiry-form");
    if (formElement) {
      const rect = formElement.getBoundingClientRect();
      const top = rect.top + window.pageYOffset - window.innerHeight / 2 + rect.height / 2;
      window.scrollTo({ top, behavior: "smooth" });
    }
  }, []);

  const toggleMenu = useCallback(() => setIsMobileMenuOpen((o) => !o), []);

  return (
    <header className="w-full bg-white border-b border-gray-100">
      {/* Top bar */}
      <div className="w-full px-4 md:px-6 py-3 flex justify-between items-center">
        <div
          className="text-sm hidden md:block cursor-pointer hover:text-gray-600 transition-colors"
          style={{ color: "#021137", fontSize: "16px", fontWeight: 400, lineHeight: "normal", letterSpacing: "-0.64px" }}
          onClick={scrollToEnquiry}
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

      {/* Logo row */}
      <div className="w-full px-4 md:px-6 py-0 md:py-0">
        {/* Mobile */}
        <div className="flex justify-between items-center md:hidden relative">
          <div className="absolute left-1/2 transform -translate-x-1/2">
            <Link href="/">
              <img
                src="/aeromen-card-img2.png"
                alt="Aeromen Logo"
                className="h-7 object-contain cursor-pointer m-0 p-0"
                loading="eager"
              />
            </Link>
          </div>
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
            <button className="p-2 hover:bg-gray-50 rounded-full transition-colors" onClick={toggleMenu}>
              {isMobileMenuOpen ? (
                <X className="w-5 h-5 text-[#021137]" />
              ) : (
                <Menu className="w-5 h-5 text-[#021137]" />
              )}
            </button>
          </div>
        </div>

        {/* Desktop logo */}
        <div className="hidden md:flex justify-center py-2 mb-6">
          <Link href="/">
            <img
              src="/aeromen-card-img2.png"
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
        {/* Desktop */}
        <div className="hidden md:flex justify-center">
          <ul className="flex items-center space-x-6 lg:space-x-12">
            {NAV_LINKS.map(({ label, href }) => (
              <li key={label}>
                <Link href={href} className="hover:text-gray-600 transition-colors duration-200" style={desktopLinkStyle}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Mobile */}
        <div className={`md:hidden ${isMobileMenuOpen ? "block" : "hidden"}`}>
          <ul className="flex flex-col space-y-4 py-4">
            {NAV_LINKS.map(({ label, href }) => (
              <li key={label}>
                <Link href={href} className="hover:text-gray-600 transition-colors duration-200 block text-center" style={mobileLinkStyle}>
                  {label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="#"
                className="hover:text-gray-600 transition-colors duration-200 block text-center cursor-pointer"
                style={mobileLinkStyle}
                onClick={scrollToEnquiry}
              >
                Contact Us
              </Link>
            </li>
            <li>
              <Link href="/scan" className="hover:text-gray-600 transition-colors duration-200 block text-center" style={mobileLinkStyle}>
                Scanner for Salesperson
              </Link>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
});

SolidHeader.displayName = "SolidHeader";
export default SolidHeader;
