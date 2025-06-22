"use client";

import React from "react";
import {
  FaShieldAlt,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaPhoneAlt,
  FaWhatsapp,
  FaEnvelope,
} from "react-icons/fa";
import { Montserrat } from "next/font/google";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-montserrat",
});

const Footer = () => {
  return (
    <div
      className={`relative bg-[var(--Foundation-Blue-Dark,#1A2D5D)] w-full flex-shrink-0 flex flex-col justify-between ${montserrat.variable}`}
      style={{ background: "var(--Foundation-Blue-Dark, #1A2D5D)" }}
    >
      <div
        className="w-full flex flex-col sm:flex-row items-center justify-between py-3 px-4 sm:px-8 lg:px-20 gap-4 bg-gray-200"
      >
        <span className="text-black font-medium text-center sm:text-left">
          Quick Enquiry? Let's Talk.
        </span>
        <div className="flex flex-row flex-wrap gap-2 w-full sm:w-auto justify-center sm:justify-end">
          <button className="flex items-center justify-center gap-2 bg-blue-900 text-white px-3 py-2 rounded-md text-sm sm:text-base font-medium whitespace-nowrap w-full sm:w-auto min-w-0 max-w-[130px] sm:max-w-none">
            <FaPhoneAlt className="w-4 h-4" />{" "}
            <a href="tel:917304862949">Call</a>
          </button>
          <button className="flex items-center justify-center gap-2 bg-white text-blue-900 px-3 py-2 rounded-md border text-sm sm:text-base font-medium whitespace-nowrap w-full sm:w-auto min-w-0 max-w-[130px] sm:max-w-none">
            <FaWhatsapp className="w-4 h-4" />
            <a href="https://wa.me/917304862949"> WhatsApp</a>
          </button>
          <button className="flex items-center justify-center gap-2 bg-white text-blue-900 px-3 py-2 rounded-md border text-sm sm:text-base font-medium whitespace-nowrap w-full sm:w-auto min-w-0 max-w-[130px] sm:max-w-none">
            <FaEnvelope className="w-4 h-4" />{" "}
            <a
              href="#enquiry-form"
              className="w-full h-full flex items-center justify-center gap-2"
            >
              Enquiry Form
            </a>
          </button>
        </div>
      </div>
      {/* Top Section */}
      <div className="flex flex-col lg:flex-row justify-between items-start px-4 sm:px-8 lg:px-20 pt-8 lg:pt-20 gap-8 lg:gap-20 w-full">
        {/* Left: Info & Features */}
        <div className="flex flex-col gap-7 max-w-xl w-full">
          <div className="flex flex-col gap-1">
            <div className="text-xl sm:text-2xl lg:text-4xl font-bold text-blue-50 leading-8 lg:leading-10">
              Need 500+ Shirts?
              <br />
              We've Got You Covered
            </div>
            <div className="text-sm sm:text-base lg:text-lg text-blue-50 font-normal font-open_sans">
              Get wholesale pricing and dedicated support for your bulk orders.
              Fast delivery and premium quality guaranteed.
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
                <FaShieldAlt className="text-white w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6" />
                <span className="text-white text-sm sm:text-base lg:text-lg font-medium">
                  {text}
                </span>
              </div>
            ))}
          </div>
        </div>
        {/* Right: Form */}
        <div className="flex justify-center w-full lg:w-auto">
          <form
            id="enquiry-form"
            className="bg-transparent flex flex-col gap-3 lg:gap-5 w-full max-w-[545px] mx-auto"
          >
            <div className="text-xl sm:text-2xl lg:text-4xl font-bold text-blue-100 leading-8 lg:leading-10 mb-2 text-center lg:text-left">
              Get Your Bulk Order Quote
            </div>
            <input
              type="text"
              placeholder="Business Name"
              className="w-full p-2 bg-white/20 rounded-md outline outline-1 outline-white/25 text-blue-50 text-sm sm:text-base lg:text-lg font-medium placeholder:text-blue-50 mb-1"
              required
            />
            <input
              type="email"
              placeholder="Email Address"
              className="w-full p-2 bg-white/20 rounded-md outline outline-1 outline-white/25 text-blue-50 text-sm sm:text-base lg:text-lg font-medium placeholder:text-blue-50 mb-1"
              required
            />
            <input
              type="text"
              placeholder="Select Product Category"
              className="w-full p-2 bg-white/20 rounded-md outline outline-1 outline-white/25 text-blue-50 text-sm sm:text-base lg:text-lg font-medium placeholder:text-blue-50 mb-1"
              required
            />
            <input
              type="number"
              placeholder="Estimated Quantity"
              className="w-full p-2 bg-white/20 rounded-md outline outline-1 outline-white/25 text-blue-50 text-sm sm:text-base lg:text-lg font-medium placeholder:text-blue-50 mb-1"
              required
            />
            <textarea
              placeholder="Additional Requirements"
              className="w-full h-20 lg:h-28 p-2 bg-white/20 rounded-md outline outline-1 outline-white/25 text-blue-50 text-sm sm:text-base lg:text-lg font-medium placeholder:text-blue-50 mb-1 resize-none"
            />
            <button
              type="submit"
              className="w-full h-10 lg:h-12 p-2 bg-blue-100 rounded-md text-grey-700 text-sm sm:text-base lg:text-lg font-medium hover:bg-blue-200 transition"
            >
              Get Quote in 60 minute
            </button>
          </form>
        </div>
      </div>
      {/* Divider */}
      <div className="w-[95%] h-px bg-blue-300 mx-auto my-6 lg:my-8" />
      {/* Middle Section: Links & Info */}
      <div className="flex flex-col lg:flex-row justify-between items-center lg:items-start px-4 sm:px-8 lg:px-20 gap-6 lg:gap-8 w-full">
        {/* Company Info */}
        <div className="flex flex-col gap-4 w-full mb-6 lg:mb-0 items-center lg:items-start">
          <div className="text-xl font-bold text-white leading-9 text-center lg:text-left">
            AEROMEN
          </div>
          <div className="text-base font-medium text-blue-200 text-center lg:text-left">
            Crafted for Men. Trusted by Businesses.
            <br />
            <span className="font-extrabold">
              Made in India • Delivered Nationwide
            </span>
          </div>
          <div className="flex gap-4 mt-2">
            <a href="#" aria-label="Facebook">
              <FaFacebookF className="text-blue-200 w-6 h-6 hover:text-white" />
            </a>
            <a href="#" aria-label="Instagram">
              <FaInstagram className="text-blue-200 w-6 h-6 hover:text-white" />
            </a>
            <a href="#" aria-label="LinkedIn">
              <FaLinkedinIn className="text-blue-200 w-6 h-6 hover:text-white" />
            </a>
          </div>
        </div>
        {/* Quick Links */}
        <div className="flex flex-col gap-5 w-full mb-6 lg:mb-0 items-center lg:items-start">
          <div className="text-base font-bold text-white leading-9 text-center lg:text-left">
            Quick Links
          </div>
          <div className="flex flex-col gap-2 w-full items-center lg:items-start">
            <a
              href="#"
              className="font-medium text-[15px] leading-normal text-[var(--Blue-blue-200,#9EAFC6)] text-center lg:text-left hover:text-white transition-colors"
              style={{ letterSpacing: "-0.6px", fontStyle: "normal" }}
            >
              About Us
            </a>
            <a
              href="#"
              className="font-medium text-[15px] leading-normal text-[var(--Blue-blue-200,#9EAFC6)] text-center lg:text-left hover:text-white transition-colors"
              style={{ letterSpacing: "-0.6px", fontStyle: "normal" }}
            >
              Products
            </a>
            <a
              href="#"
              className="font-medium text-[15px] leading-normal text-[var(--Blue-blue-200,#9EAFC6)] text-center lg:text-left hover:text-white transition-colors"
              style={{ letterSpacing: "-0.6px", fontStyle: "normal" }}
            >
              Bulk Orders
            </a>
            <a
              href="#"
              className="font-medium text-[15px] leading-normal text-[var(--Blue-blue-200,#9EAFC6)] text-center lg:text-left hover:text-white transition-colors"
              style={{ letterSpacing: "-0.6px", fontStyle: "normal" }}
            >
              Download Catalog
            </a>
          </div>
        </div>
        {/* Customer Service Links */}
        <div className="flex flex-col gap-5 w-full mb-6 lg:mb-0 items-center lg:items-start">
          <div className="text-base font-bold text-white leading-9 text-center lg:text-left">
            Customer Service
          </div>
          <div className="flex flex-col gap-2 w-full items-center lg:items-start">
            <a
              href="#"
              className="font-medium text-[15px] leading-normal text-[var(--Blue-blue-200,#9EAFC6)] text-center lg:text-left hover:text-white transition-colors"
              style={{ letterSpacing: "-0.6px", fontStyle: "normal" }}
            >
              Contact Us
            </a>
            <a
              href="/Faq"
              className="font-medium text-[15px] leading-normal text-[var(--Blue-blue-200,#9EAFC6)] text-center lg:text-left hover:text-white transition-colors"
              style={{ letterSpacing: "-0.6px", fontStyle: "normal" }}
            >
              FAQ
            </a>
          </div>
        </div>
        {/* Customer Service Address & Phone */}
        <div className="flex flex-col gap-2 w-full items-center lg:items-start">
          <div className="text-base font-bold text-white leading-9 mb-1 text-center lg:text-left">
            Customer Service
          </div>
          <div className="text-base font-medium text-blue-200 text-center lg:text-left">
            C-19, 2nd Floor, Beliram Industrial Estate, S.V.Road, Dahisar
            (East), Mumbai-400 068
          </div>
          <div
            className="flex flex-col sm:flex-row items-center gap-2 font-medium text-[15px] leading-normal text-[var(--Blue-blue-200,#9EAFC6)] text-center lg:text-left"
            style={{ letterSpacing: "-0.6px", fontStyle: "normal" }}
          >
            <span className="flex items-center gap-1">
              <FaPhoneAlt className="inline-block" />
              Phone
            </span>
            <span className="hidden sm:inline mx-1">|</span>
            <span className="flex items-center gap-1">
              <FaWhatsapp className="inline-block" />
              WhatsApp:
            </span>
            <span className="font-bold">+91 73048 62949</span>
          </div>
        </div>
      </div>
      {/* Divider */}
      <div className="w-[95%] h-px bg-blue-300 mx-auto my-6 lg:my-8" />
      {/* Bottom Bar */}
      <div className="w-full flex flex-col items-center justify-center pb-4">
        <div className="text-blue-50 text-base font-bold leading-9 mt-4 text-center px-4 sm:px-8 lg:px-20 w-full break-words">
          © 2025 Aeromen. All rights reserved. Formal /semi casual wear designed
          for scale.
        </div>
      </div>
    </div>
  );
};

export default Footer;
