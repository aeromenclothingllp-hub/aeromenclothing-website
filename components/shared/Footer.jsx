"use client";
import React, { useState, useEffect, useCallback, memo } from "react";
import { Listbox } from "@headlessui/react";
import {
  FaShieldAlt,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaPhoneAlt,
  FaWhatsapp,
} from "react-icons/fa";
import { supabase } from "../../lib/supabase";

const INITIAL_FORM = {
  businessName: "",
  email: "",
  estimatedQuantity: "",
  additionalRequirements: "",
};

const productCategories = [
  { value: "", label: "Select Product Category" },
  { value: "checked", label: "Checked Shirts" },
  { value: "printed", label: "Printed Shirts" },
  { value: "plain", label: "Plain Shirts" },
  { value: "striped", label: "Striped Shirts" },
  { value: "luxury", label: "Luxury Shirts" },
  { value: "casual", label: "Casual Shirts" },
];

const FEATURES = [
  "Tailored pricing based on your order size",
  "Private label & customization options available",
  "Exclusive bulk discounts available",
  "Response within 60 minutes",
  "No minimum contract or commitment",
];

const QUICK_LINKS = [
  { label: "About Us", href: "/AboutUs" },
  { label: "Collections", href: "/collections" },
  { label: "Who We Serve", href: "/WhoWeServe" },
  { label: "Download Catalog", href: "#" },
];

const SERVICE_LINKS = [
  { label: "Contact Us", href: "#enquiry-form" },
  { label: "FAQ", href: "/Faq" },
  { label: "Terms and Conditions", href: "/T&c" },
];

const Footer = () => {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [category, setCategory] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  // Suppress Headless UI Listbox on SSR — it generates dynamic IDs that
  // differ between server and client, causing a hydration mismatch.
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  // Memoised handler — prevents new function reference on every render
  const handleInputChange = useCallback((e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setMessage("");

    try {
      if (!formData.businessName || !formData.email || !category || !formData.estimatedQuantity) {
        throw new Error("Please fill in all required fields");
      }

      const { error } = await supabase.from("form_responses").insert([
        {
          form_type: "Quote Request",
          business_name: formData.businessName.trim(),
          shop_name: formData.businessName.trim(),
          email: formData.email.trim(),
          product_category: category,
          estimated_quantity: parseInt(formData.estimatedQuantity),
          additional_requirements: formData.additionalRequirements.trim() || "No additional requirements",
          status: "New",
        },
      ]);

      if (error) throw error;

      setFormData(INITIAL_FORM);
      setCategory("");
      setMessage("Quote request submitted successfully! We will get back to you soon.");
      setTimeout(() => setMessage(""), 5000);
    } catch (error) {
      console.error("Error submitting form:", error);
      setMessage(`Error: ${error.message}`);
      setTimeout(() => setMessage(""), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <div
        className="relative bg-[#021137] w-full flex-shrink-0 flex flex-col justify-between pb-14"
      >
        {/* Top Section */}
        <div className="flex flex-col lg:flex-row justify-between items-start px-4 sm:px-8 lg:px-20 pt-8 lg:pt-20 gap-8 lg:gap-20 w-full">
          {/* Left: Info & Features */}
          <div className="flex flex-col gap-7 max-w-xl w-full">
            <div className="flex flex-col gap-1">
              <div className="text-lg sm:text-2xl font-bold text-blue-50 leading-7 sm:leading-8">
                Planning to Order 500+ Shirts?
                <br />
                Let's Make It Effortless for You.
              </div>
              <div className="text-xs sm:text-base text-blue-50 font-normal">
                Get dedicated B2B support, competitive wholesale pricing, and guaranteed premium quality — with reliable, on-time delivery.
              </div>
            </div>
            <div className="flex flex-col gap-3 lg:gap-5">
              {FEATURES.map((text) => (
                <div key={text} className="flex items-center gap-2 lg:gap-3.5">
                  <FaShieldAlt className="text-white w-3 h-3 sm:w-5 sm:h-5 lg:w-6 lg:h-6 flex-shrink-0" />
                  <span className="text-white text-xs sm:text-base font-medium">{text}</span>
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
              <div className="text-lg sm:text-2xl font-bold text-blue-100 leading-7 sm:leading-8 mb-2 text-center lg:text-left">
                Request Your Bulk Quote Today
              </div>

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
                className="w-full p-2 bg-white/20 rounded-md outline outline-1 outline-white/25 text-blue-50 text-xs sm:text-base font-medium placeholder:text-blue-50 mb-1"
                required
                disabled={isSubmitting}
              />

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Work Email Address"
                className="w-full p-2 bg-white/20 rounded-md outline outline-1 outline-white/25 text-blue-50 text-xs sm:text-base font-medium placeholder:text-blue-50 mb-1"
                required
                disabled={isSubmitting}
              />

              {mounted ? (
                <Listbox value={category} onChange={setCategory} disabled={isSubmitting}>
                  <div className="relative w-full mb-1">
                    <Listbox.Button className="w-full p-2 bg-white/20 rounded-md outline outline-1 outline-white/25 text-xs sm:text-base font-medium text-left text-white flex items-center justify-between disabled:opacity-50">
                      <span>
                        {productCategories.find((c) => c.value === category)?.label ||
                          "Product Category (e.g., Formal, Casual, Uniform)"}
                      </span>
                      <svg className="w-4 h-4 ml-2 text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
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
                                active ? "bg-blue-100 text-blue-900" : "text-blue-900"
                              }`
                            }
                          >
                            {cat.label}
                          </Listbox.Option>
                        ))}
                    </Listbox.Options>
                  </div>
                </Listbox>
              ) : (
                // Static SSR placeholder — no dynamic IDs, no hydration mismatch
                <div className="relative w-full mb-1">
                  <button
                    type="button"
                    disabled
                    className="w-full p-2 bg-white/20 rounded-md outline outline-1 outline-white/25 text-xs sm:text-base font-medium text-left text-white flex items-center justify-between disabled:opacity-50"
                  >
                    <span>Product Category (e.g., Formal, Casual, Uniform)</span>
                    <svg className="w-4 h-4 ml-2 text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                </div>
              )}

              <input
                type="number"
                name="estimatedQuantity"
                value={formData.estimatedQuantity}
                onChange={handleInputChange}
                placeholder="Estimated Monthly Quantity"
                className="w-full p-2 bg-white/20 rounded-md outline outline-1 outline-white/25 text-blue-50 text-xs sm:text-base font-medium placeholder:text-blue-50 mb-1"
                required
                min="1"
                disabled={isSubmitting}
              />

              <textarea
                name="additionalRequirements"
                value={formData.additionalRequirements}
                onChange={handleInputChange}
                placeholder="Custom Requirements / Notes"
                className="w-full h-16 sm:h-20 lg:h-28 p-2 bg-white/20 rounded-md outline outline-1 outline-white/25 text-blue-50 text-xs sm:text-base font-medium placeholder:text-blue-50 mb-1 resize-none"
                disabled={isSubmitting}
              />

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full h-8 sm:h-10 p-2 bg-blue-100 rounded-md text-grey-700 text-xs sm:text-base font-medium hover:bg-blue-200 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? "Submitting..." : "Get Quote in 60 Minutes"}
              </button>

              <div className="text-center text-xs sm:text-sm text-blue-200 mt-2">
                📞 Need immediate assistance?{" "}
                <a href="https://wa.me/917304862949" className="text-blue-100 hover:text-white underline" target="_blank" rel="noopener noreferrer">
                  Click to WhatsApp
                </a>{" "}
                or{" "}
                <a href="tel:917304862949" className="text-blue-100 hover:text-white underline">
                  call us at +91 73048 62949
                </a>
              </div>
            </form>
          </div>
        </div>

        {/* Divider */}
        <div className="w-[95%] h-px bg-blue-300 mx-auto my-4 sm:my-6 lg:my-8" />

        {/* Middle Section */}
        <div className="flex flex-col lg:flex-row justify-between items-center lg:items-start px-4 sm:px-8 lg:px-20 gap-4 sm:gap-6 lg:gap-8 w-full">
          {/* Company Info */}
          <div className="flex flex-col gap-3 sm:gap-4 w-full mb-4 sm:mb-6 lg:mb-0 items-center lg:items-start">
            <div className="text-sm sm:text-base font-bold text-white leading-6 text-center lg:text-left">AEROMEN</div>
            <div className="text-xs sm:text-sm font-medium text-blue-200 text-center lg:text-left">
              Premium Shirts for Men. Trusted by 500+ Retailers.
              <br />
              <span className="font-extrabold">Proudly Made in India • Delivered Across India</span>
            </div>
            <div className="flex gap-4 mt-2">
              {[
                { href: "https://www.facebook.com/profile.php?id=61576689068632", icon: FaFacebookF, label: "Facebook" },
                { href: "https://www.instagram.com/aeromenclothingllp/?hl=en", icon: FaInstagram, label: "Instagram" },
                { href: "https://www.linkedin.com/company/107423880/admin/notifications/all/", icon: FaLinkedinIn, label: "LinkedIn" },
              ].map(({ href, icon: Icon, label }) => (
                <a key={label} href={href} aria-label={label} target="_blank" rel="noopener noreferrer">
                  <Icon className="text-blue-200 w-5 h-5 sm:w-6 sm:h-6 hover:text-white" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-3 sm:gap-5 w-full items-center lg:items-start">
            <div className="text-sm sm:text-base font-bold text-white leading-7 text-center lg:text-left">Quick Links</div>
            <div className="flex flex-col gap-1 sm:gap-2 w-full items-center lg:items-start">
              {QUICK_LINKS.map(({ label, href }) => (
                <a key={label} href={href} className="font-medium text-xs sm:text-sm text-[#9EAFC6] hover:text-white transition-colors" style={{ letterSpacing: "-0.6px" }}>
                  {label}
                </a>
              ))}
            </div>
          </div>

          {/* Customer Service */}
          <div className="flex flex-col gap-3 sm:gap-5 w-full items-center lg:items-start">
            <div className="text-sm sm:text-base font-bold text-white leading-7 text-center lg:text-left">Customer Service</div>
            <div className="flex flex-col gap-1 sm:gap-2 w-full items-center lg:items-start">
              {SERVICE_LINKS.map(({ label, href }) => (
                <a key={label} href={href} className="font-medium text-xs sm:text-sm text-[#9EAFC6] hover:text-white transition-colors" style={{ letterSpacing: "-0.6px" }}>
                  {label}
                </a>
              ))}
            </div>
          </div>

          {/* Sales Office */}
          <div className="flex flex-col gap-2 w-full items-center lg:items-start">
            <div className="text-sm sm:text-base font-bold text-white leading-7 mb-1 text-center lg:text-left">Sales Office</div>
            <a
              href="https://maps.app.goo.gl/UjP9uk9J2L8eDT2aA?g_st=iwb"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs sm:text-sm font-medium text-blue-200 hover:text-white transition-colors"
            >
              Link to Location
            </a>
            <div className="flex flex-col sm:flex-row items-center gap-2 font-medium text-xs sm:text-sm text-[#9EAFC6]" style={{ letterSpacing: "-0.6px" }}>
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
            © 2025 Aeromen. All rights reserved. Formal/Semi casual wear designed for scale.
          </div>
        </div>
      </div>
    </>
  );
};

export default React.memo(Footer);
