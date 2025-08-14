"use client";

import React, { useState } from "react";
import {
  FaShieldAlt,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaPhoneAlt,
  FaWhatsapp,
} from "react-icons/fa";
import { Montserrat } from "next/font/google";
import { Listbox } from "@headlessui/react";
import { supabase } from "../../lib/supabase";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-montserrat",
});

const productCategories = [
  { value: "", label: "Select Product Category" },
  { value: "checked", label: "Checked Shirts" },
  { value: "printed", label: "Printed Shirts" },
  { value: "plain", label: "Plain Shirts" },
  { value: "striped", label: "Striped Shirts" },
  { value: "luxury", label: "Luxury Shirts" },
  { value: "casual", label: "Casual Shirts" },
];

const Footer = () => {
  // Form state
  const [formData, setFormData] = useState({
    businessName: "",
    email: "",
    estimatedQuantity: "",
    additionalRequirements: "",
  });

  const [category, setCategory] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState("");

  // Handle input changes
  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setMessage("");

    try {
      // Validate required fields
      if (
        !formData.businessName ||
        !formData.email ||
        !category ||
        !formData.estimatedQuantity
      ) {
        throw new Error("Please fill in all required fields");
      }

      const { data, error } = await supabase.from("form_responses").insert([
        {
          form_type: "Quote Request",
          business_name: formData.businessName.trim(),
          shop_name: formData.businessName.trim(),
          email: formData.email.trim(),
          product_category: category,
          estimated_quantity: parseInt(formData.estimatedQuantity),
          additional_requirements:
            formData.additionalRequirements.trim() ||
            "No additional requirements",
          status: "New",
        },
      ]);

      if (error) throw error;

      // Success - reset form
      setFormData({
        businessName: "",
        email: "",
        estimatedQuantity: "",
        additionalRequirements: "",
      });
      setCategory("");

      setMessage(
        "Quote request submitted successfully! We will get back to you soon."
      );

      // Clear success message after 5 seconds
      setTimeout(() => setMessage(""), 5000);
    } catch (error) {
      console.error("Error submitting form:", error);
      setMessage(`Error: ${error.message}`);

      // Clear error message after 5 seconds
      setTimeout(() => setMessage(""), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* Main Footer with bottom margin to prevent overlap */}
      <div
        className={`relative bg-[var(--Foundation-Blue-Dark,#021137)] w-full flex-shrink-0 flex flex-col justify-between pb-14 ${montserrat.variable}`}
        style={{
          background: "#021137",
        }}
      >
        {/* Top Section */}
        <div className="flex flex-col lg:flex-row justify-between items-start px-4 sm:px-8 lg:px-20 pt-8 lg:pt-20 gap-8 lg:gap-20 w-full">
          {/* Left: Info & Features */}
          <div className="flex flex-col gap-7 max-w-xl w-full">
            <div className="flex flex-col gap-1">
              <div className="text-lg sm:text-2xl lg:text-2xl font-bold text-blue-50 leading-7 sm:leading-8 lg:leading-8">
                Planning to Order 500+ Shirts?
                <br />
                Let's Make It Effortless for You.
              </div>
              <div className="text-xs sm:text-base lg:text-base text-blue-50 font-normal font-open_sans">
                Get dedicated B2B support, competitive wholesale pricing, and
                guaranteed premium quality — with reliable, on-time delivery.
              </div>
            </div>
            <div className="flex flex-col gap-3 lg:gap-5">
              {[
                "Tailored pricing based on your order size",
                "Private label & customization options available",
                "Exclusive bulk discounts available",
                "Response within 60 minutes",
                "No minimum contract or commitment",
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
              onSubmit={handleSubmit}
              className="bg-transparent flex flex-col gap-3 lg:gap-5 w-full max-w-[545px] lg:max-w-2xl mx-auto"
            >
              <div className="text-lg sm:text-2xl lg:text-2xl font-bold text-blue-100 leading-7 sm:leading-8 lg:leading-8 mb-2 text-center lg:text-left">
                Request Your Bulk Quote Today
              </div>

              {/* Success/Error Message */}
              {message && (
                <div
                  className={`p-3 rounded-md text-sm font-medium ${
                    message.includes("Error")
                      ? "bg-red-500/20 text-red-100 border border-red-400/30"
                      : "bg-green-500/20 text-green-100 border border-green-400/30"
                  }`}
                >
                  {message}
                </div>
              )}

              <input
                type="text"
                name="businessName"
                value={formData.businessName}
                onChange={handleInputChange}
                placeholder="Business Name"
                className="w-full p-2 bg-white/20 rounded-md outline outline-1 outline-white/25 text-blue-50 text-xs sm:text-base lg:text-base font-medium placeholder:text-blue-50 mb-1"
                required
                disabled={isSubmitting}
              />

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Work Email Address"
                className="w-full p-2 bg-white/20 rounded-md outline outline-1 outline-white/25 text-blue-50 text-xs sm:text-base lg:text-base font-medium placeholder:text-blue-50 mb-1"
                required
                disabled={isSubmitting}
              />

              {/* Product Category Dropdown */}
              <Listbox
                value={category}
                onChange={setCategory}
                disabled={isSubmitting}
              >
                <div className="relative w-full mb-1">
                  <Listbox.Button className="w-full p-2 bg-white/20 rounded-md outline outline-1 outline-white/25 text-xs sm:text-base lg:text-base font-medium text-left text-white flex items-center justify-between disabled:opacity-50">
                    <span>
                      {productCategories.find((c) => c.value === category)
                        ?.label || "Product Category (e.g., Formal, Casual, Uniform)"}
                    </span>
                    <svg
                      className="w-4 h-4 ml-2 text-white"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </Listbox.Button>
                  <Listbox.Options className="absolute z-10 mt-1 w-full bg-white rounded-md shadow-lg max-h-60 ring-1 ring-black/5 overflow-auto focus:outline-none">
                    {productCategories
                      .filter((c) => c.value !== "")
                      .map((cat) => (
                        <Listbox.Option
                          key={cat.value}
                          value={cat.value}
                          className={({ active }) =>
                            `cursor-pointer select-none relative py-2 pl-4 pr-4 ${
                              active
                                ? "bg-blue-100 text-blue-900"
                                : "text-blue-900"
                            }`
                          }
                        >
                          {cat.label}
                        </Listbox.Option>
                      ))}
                  </Listbox.Options>
                </div>
              </Listbox>

              <input
                type="number"
                name="estimatedQuantity"
                value={formData.estimatedQuantity}
                onChange={handleInputChange}
                placeholder="Estimated Monthly Quantity"
                className="w-full p-2 bg-white/20 rounded-md outline outline-1 outline-white/25 text-blue-50 text-xs sm:text-base lg:text-base font-medium placeholder:text-blue-50 mb-1"
                required
                min="1"
                disabled={isSubmitting}
              />

              <textarea
                name="additionalRequirements"
                value={formData.additionalRequirements}
                onChange={handleInputChange}
                placeholder="Custom Requirements / Notes"
                className="w-full h-16 sm:h-20 lg:h-28 p-2 bg-white/20 rounded-md outline outline-1 outline-white/25 text-blue-50 text-xs sm:text-base lg:text-base font-medium placeholder:text-blue-50 mb-1 resize-none"
                disabled={isSubmitting}
              />

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full h-8 sm:h-10 lg:h-10 p-2 bg-blue-100 rounded-md text-grey-700 text-xs sm:text-base lg:text-base font-medium hover:bg-blue-200 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? "Submitting..." : "Get Quote in 60 Minutes"}
              </button>

              {/* Quick assistance note */}
              <div className="text-center text-xs sm:text-sm text-blue-200 mt-2">
                📞 Need immediate assistance?{" "}
                <a
                  href="https://wa.me/917304862949"
                  className="text-blue-100 hover:text-white underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Click to WhatsApp
                </a>{" "}
                or{" "}
                <a
                  href="tel:917304862949"
                  className="text-blue-100 hover:text-white underline"
                >
                  call us at +91 73048 62949
                </a>
              </div>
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
              Premium Shirts for Men. Trusted by 500+ Retailers.
              <br />
              <span className="font-extrabold">
                Proudly Made in India • Delivered Across India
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
                Sales Office
              </div>
              <a
                href="https://maps.app.goo.gl/UjP9uk9J2L8eDT2aA?g_st=iwb"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs sm:text-sm font-medium text-blue-200 text-center hover:text-white transition-colors cursor-pointer"
              >
                Link to Location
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
              Sales Office
            </div>
            <a
              href="https://maps.app.goo.gl/UjP9uk9J2L8eDT2aA?g_st=iwb"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-blue-200 text-center lg:text-left hover:text-white transition-colors cursor-pointer"
            >
              Link to Location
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
            © 2025 Aeromen. All rights reserved. Formal/Semi casual wear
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
