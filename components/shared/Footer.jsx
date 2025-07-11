"use client";

import React from "react";
import {
  FaShieldAlt,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaPhoneAlt,
  FaWhatsapp,
} from "react-icons/fa";
import { Montserrat } from "next/font/google";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-montserrat",
});

const Footer = () => {
  return (
    <>
      {/* Main Footer with bottom margin to prevent overlap */}
      <div
        className={`relative bg-[var(--Foundation-Blue-Dark,#1A2D5D)] w-full flex-shrink-0 flex flex-col justify-between pb-14 ${montserrat.variable}`}
        style={{
          background: "var(--Foundation-Blue-Dark, #1A2D5D)",
        }}
      >
        {/* Top Section */}
        <div className="flex flex-col lg:flex-row justify-between items-start px-4 sm:px-8 lg:px-20 pt-8 lg:pt-20 gap-8 lg:gap-20 w-full">
          {/* Left: Info & Features */}
          <div className="flex flex-col gap-7 max-w-xl w-full">
            <div className="flex flex-col gap-1">
              <div className="text-lg sm:text-2xl lg:text-2xl font-bold text-blue-50 leading-7 sm:leading-8 lg:leading-8">
                Need 500+ Shirts?
                <br />
                We've Got You Covered
              </div>
              <div className="text-xs sm:text-base lg:text-base text-blue-50 font-normal font-open_sans">
                Get wholesale pricing and dedicated support for your bulk
                orders. Fast delivery and premium quality guaranteed.
              </div>
            </div>
            <div className="flex flex-col gap-3 lg:gap-5">
              {[
                "Get personalized pricing based on your quantity",
                "Discuss customization options",
                "Learn about bulk discounts",
                "Fast response within 60 minits",
                "No commitment required",
              ].map((text, idx) => (
                <div key={idx} className="flex items-center gap-2 lg:gap-3.5">
                  <FaShieldAlt className="text-white w-3 h-3 sm:w-5 sm:h-5 lg:w-6 lg:h-6" />
                  <span className="text-white text-xs sm:text-base lg:text-base font-medium">
                    {text}
                  </span>
                </div>
              ))}
            </div>
          </div>
          {/* Right: Form */}
          <div className="flex justify-center w-full">
            <form
              id="enquiry-form"
              className="bg-transparent flex flex-col gap-3 lg:gap-5 w-full max-w-[545px] lg:max-w-2xl mx-auto"
            >
              <div className="text-lg sm:text-2xl lg:text-2xl font-bold text-blue-100 leading-7 sm:leading-8 lg:leading-8 mb-2 text-center lg:text-left">
                Get Your Bulk Order Quote
              </div>
              <input
                type="text"
                placeholder="Business Name"
                className="w-full p-2 bg-white/20 rounded-md outline outline-1 outline-white/25 text-blue-50 text-xs sm:text-base lg:text-base font-medium placeholder:text-blue-50 mb-1"
                required
              />
              <input
                type="email"
                placeholder="Email Address"
                className="w-full p-2 bg-white/20 rounded-md outline outline-1 outline-white/25 text-blue-50 text-xs sm:text-base lg:text-base font-medium placeholder:text-blue-50 mb-1"
                required
              />
              <input
                type="text"
                placeholder="Select Product Category"
                className="w-full p-2 bg-white/20 rounded-md outline outline-1 outline-white/25 text-blue-50 text-xs sm:text-base lg:text-base font-medium placeholder:text-blue-50 mb-1"
                required
              />
              <input
                type="number"
                placeholder="Estimated Quantity"
                className="w-full p-2 bg-white/20 rounded-md outline outline-1 outline-white/25 text-blue-50 text-xs sm:text-base lg:text-base font-medium placeholder:text-blue-50 mb-1"
                required
              />
              <textarea
                placeholder="Additional Requirements"
                className="w-full h-16 sm:h-20 lg:h-28 p-2 bg-white/20 rounded-md outline outline-1 outline-white/25 text-blue-50 text-xs sm:text-base lg:text-base font-medium placeholder:text-blue-50 mb-1 resize-none"
              />
              <button
                type="submit"
                className="w-full h-8 sm:h-10 lg:h-10 p-2 bg-blue-100 rounded-md text-grey-700 text-xs sm:text-base lg:text-base font-medium hover:bg-blue-200 transition"
              >
                Get Quote in 60 minute
              </button>
            </form>
          </div>
        </div>
        {/* Divider */}
        <div className="w-[95%] h-px bg-blue-300 mx-auto my-4 sm:my-6 lg:my-8" />
        {/* Middle Section: Links & Info */}
        <div className="flex flex-col lg:flex-row justify-between items-center lg:items-start px-4 sm:px-8 lg:px-20 gap-4 sm:gap-6 lg:gap-8 w-full">
          {/* Company Info */}
          <div className="flex flex-col gap-3 sm:gap-4 w-full mb-4 sm:mb-6 lg:mb-0 items-center lg:items-start">
            <div className="text-sm sm:text-base font-bold text-white leading-6 sm:leading-7 text-center lg:text-left">
              AEROMEN
            </div>
            <div className="text-xs sm:text-sm font-medium text-blue-200 text-center lg:text-left">
              Crafted for Men. Trusted by Businesses.
              <br />
              <span className="font-extrabold">
                Made in India • Delivered Nationwide
              </span>
            </div>
            <div className="flex gap-4 mt-2">
              <a
                href="https://www.facebook.com/profile.php?id=61576689068632"
                aria-label="Facebook"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaFacebookF className="text-blue-200 w-5 h-5 sm:w-6 sm:h-6 hover:text-white" />
              </a>
              <a
                href="https://www.instagram.com/aeromenclothingllp/?hl=en"
                aria-label="Instagram"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaInstagram className="text-blue-200 w-5 h-5 sm:w-6 sm:h-6 hover:text-white" />
              </a>
              <a
                href="https://www.linkedin.com/company/107423880/admin/notifications/all/"
                aria-label="LinkedIn"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaLinkedinIn className="text-blue-200 w-5 h-5 sm:w-6 sm:h-6 hover:text-white" />
              </a>
            </div>
          </div>
          {/* Mobile: Quick Links and Customer Service in one row */}
          <div className="flex flex-row justify-between w-full lg:hidden gap-3 sm:gap-4">
            {/* Quick Links */}
            <div className="flex flex-col gap-3 sm:gap-5 w-full items-center">
              <div className="text-sm sm:text-base font-bold text-white leading-7 sm:leading-9 text-center">
                Quick Links
              </div>
              <div className="flex flex-col gap-1 sm:gap-2 w-full items-center">
                <a
                  href="#"
                  className="font-medium text-xs sm:text-sm leading-normal text-[var(--Blue-blue-200,#9EAFC6)] text-center hover:text-white transition-colors"
                  style={{ letterSpacing: "-0.6px", fontStyle: "normal" }}
                >
                  About Us
                </a>
                <a
                  href="#"
                  className="font-medium text-xs sm:text-sm leading-normal text-[var(--Blue-blue-200,#9EAFC6)] text-center hover:text-white transition-colors"
                  style={{ letterSpacing: "-0.6px", fontStyle: "normal" }}
                >
                  Products
                </a>
                <a
                  href="#"
                  className="font-medium text-xs sm:text-sm leading-normal text-[var(--Blue-blue-200,#9EAFC6)] text-center hover:text-white transition-colors"
                  style={{ letterSpacing: "-0.6px", fontStyle: "normal" }}
                >
                  Bulk Orders
                </a>
                <a
                  href="#"
                  className="font-medium text-xs sm:text-sm leading-normal text-[var(--Blue-blue-200,#9EAFC6)] text-center hover:text-white transition-colors"
                  style={{ letterSpacing: "-0.6px", fontStyle: "normal" }}
                >
                  Download Catalog
                </a>
              </div>
            </div>
            {/* Customer Service Links */}
            <div className="flex flex-col gap-3 sm:gap-5 w-full items-center">
              <div className="text-sm sm:text-base font-bold text-white leading-7 sm:leading-9 text-center">
                Customer Service
              </div>
              <div className="flex flex-col gap-1 sm:gap-2 w-full items-center">
                <a
                  href="#"
                  className="font-medium text-xs sm:text-sm leading-normal text-[var(--Blue-blue-200,#9EAFC6)] text-center hover:text-white transition-colors"
                  style={{ letterSpacing: "-0.6px", fontStyle: "normal" }}
                >
                  Contact Us
                </a>
                <a
                  href="/Faq"
                  className="font-medium text-xs sm:text-sm leading-normal text-[var(--Blue-blue-200,#9EAFC6)] text-center hover:text-white transition-colors"
                  style={{ letterSpacing: "-0.6px", fontStyle: "normal" }}
                >
                  FAQ
                </a>
                <a
                  href="/T&c"
                  className="font-medium text-xs sm:text-sm leading-normal text-[var(--Blue-blue-200,#9EAFC6)] text-center hover:text-white transition-colors"
                  style={{ letterSpacing: "-0.6px", fontStyle: "normal" }}
                >
                  Terms and Conditions
                </a>
              </div>
            </div>
            {/* Customer Service Address & Phone */}
            <div className="flex flex-col gap-1 sm:gap-2 w-full items-center">
              <div className="text-sm sm:text-base font-bold text-white leading-7 sm:leading-9 mb-1 text-center">
                Customer Service
              </div>
              <a
                href="https://maps.google.com/?q=C-19,2nd+Floor,Beliram+Industrial+Estate,S.V.Road,Dahisar+East,Mumbai-400+068"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs sm:text-sm font-medium text-blue-200 text-center hover:text-white transition-colors cursor-pointer"
              >
                C-19, 2nd Floor, Beliram Industrial Estate, S.V.Road, Dahisar
                (East), Mumbai-400 068
              </a>
            </div>
          </div>
          {/* Desktop: Quick Links */}
          <div className="hidden lg:flex flex-col gap-5 w-full mb-6 lg:mb-0 items-center lg:items-start">
            <div className="text-base font-bold text-white leading-9 text-center lg:text-left">
              Quick Links
            </div>
            <div className="flex flex-col gap-2 w-full items-center lg:items-start">
              <a
                href="#"
                className="font-medium text-sm leading-normal text-[var(--Blue-blue-200,#9EAFC6)] text-center lg:text-left hover:text-white transition-colors"
                style={{ letterSpacing: "-0.6px", fontStyle: "normal" }}
              >
                About Us
              </a>
              <a
                href="#"
                className="font-medium text-sm leading-normal text-[var(--Blue-blue-200,#9EAFC6)] text-center lg:text-left hover:text-white transition-colors"
                style={{ letterSpacing: "-0.6px", fontStyle: "normal" }}
              >
                Products
              </a>
              <a
                href="#"
                className="font-medium text-sm leading-normal text-[var(--Blue-blue-200,#9EAFC6)] text-center lg:text-left hover:text-white transition-colors"
                style={{ letterSpacing: "-0.6px", fontStyle: "normal" }}
              >
                Bulk Orders
              </a>
              <a
                href="#"
                className="font-medium text-sm leading-normal text-[var(--Blue-blue-200,#9EAFC6)] text-center lg:text-left hover:text-white transition-colors"
                style={{ letterSpacing: "-0.6px", fontStyle: "normal" }}
              >
                Download Catalog
              </a>
            </div>
          </div>
          {/* Desktop: Customer Service Links */}
          <div className="hidden lg:flex flex-col gap-5 w-full mb-6 lg:mb-0 items-center lg:items-start">
            <div className="text-base font-bold text-white leading-9 text-center lg:text-left">
              Customer Service
            </div>
            <div className="flex flex-col gap-2 w-full items-center lg:items-start">
              <a
                href="#"
                className="font-medium text-sm leading-normal text-[var(--Blue-blue-200,#9EAFC6)] text-center lg:text-left hover:text-white transition-colors"
                style={{ letterSpacing: "-0.6px", fontStyle: "normal" }}
              >
                Contact Us
              </a>
              <a
                href="/Faq"
                className="font-medium text-sm leading-normal text-[var(--Blue-blue-200,#9EAFC6)] text-center lg:text-left hover:text-white transition-colors"
                style={{ letterSpacing: "-0.6px", fontStyle: "normal" }}
              >
                FAQ
              </a>
              <a
                href="/T&c"
                className="font-medium text-sm leading-normal text-[var(--Blue-blue-200,#9EAFC6)] text-center lg:text-left hover:text-white transition-colors"
                style={{ letterSpacing: "-0.6px", fontStyle: "normal" }}
              >
                Terms and Conditions
              </a>
            </div>
          </div>
          {/* Desktop: Customer Service Address & Phone */}
          <div className="hidden lg:flex flex-col gap-2 w-full items-center lg:items-start">
            <div className="text-base font-bold text-white leading-9 mb-1 text-center lg:text-left">
              Customer Service
            </div>
            <a
              href="https://maps.google.com/?q=C-19,2nd+Floor,Beliram+Industrial+Estate,S.V.Road,Dahisar+East,Mumbai-400+068"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-blue-200 text-center lg:text-left hover:text-white transition-colors cursor-pointer"
            >
              C-19, 2nd Floor, Beliram Industrial Estate, S.V.Road, Dahisar
              (East), Mumbai-400 068
            </a>
            <div
              className="flex flex-col sm:flex-row items-center gap-2 font-medium text-sm leading-normal text-[var(--Blue-blue-200,#9EAFC6)] text-center lg:text-left"
              style={{ letterSpacing: "-0.6px", fontStyle: "normal" }}
            >
              <span className="flex items-center gap-1">
                <a href="tel:917304862949">
                  <FaPhoneAlt className="inline-block mx-1" />
                  Phone
                </a>
              </span>
              <span className="hidden sm:inline mx-1">|</span>
              <span className="flex items-center gap-1">
                <FaWhatsapp className="inline-block" />
                WhatsApp:
              </span>
              <a href="https://wa.me/917304862949">
                <span className="font-bold">+91 73048 62949</span>
              </a>
            </div>
          </div>
        </div>
        {/* Divider */}
        <div className="w-[95%] h-px bg-blue-300 mx-auto my-4 sm:my-6 lg:my-8" />
        {/* Bottom Bar */}
        <div className="w-full flex flex-col items-center justify-center pb-7">
          <div className="text-xs sm:text-sm text-blue-50 font-bold leading-6 sm:leading-7 text-center px-4 sm:px-8 lg:px-20 w-full break-words">
            © 2025 Aeromen. All rights reserved. Formal /semi casual wear
            designed for scale.
          </div>
        </div>
      </div>
      <style jsx>{`
        @media (min-width: 640px) {
          .mobile-footer-btn {
            padding: 0.5rem 0.75rem !important;
            font-size: 1rem !important;
            gap: 0.5rem !important;
          }
        }
      `}</style>
    </>
  );
};

export default Footer;
