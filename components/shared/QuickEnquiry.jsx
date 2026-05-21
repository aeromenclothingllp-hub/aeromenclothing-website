"use client";

import React, { useEffect, useState, useRef, useMemo, useCallback } from "react";
import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import { AiOutlineScan } from "react-icons/ai";

const WHATSAPP_MESSAGE = encodeURIComponent("Hi! I would like to know more about your brand.");

const QuickEnquiry = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    let rafId = null;

    const handleScroll = () => {
      // Throttle with rAF — avoids 60+ setState calls per second
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = documentHeight > 0 ? (scrollTop / documentHeight) * 100 : 0;
        setIsVisible(pct > 3);
        rafId = null;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // run once on mount

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div
      className="fixed bottom-0 left-0 w-full z-50 shadow-lg bg-gray-200 flex flex-col sm:flex-row items-center justify-between py-1 sm:py-4 px-1 sm:px-8 lg:px-20 gap-0.5 sm:gap-4 transition-all duration-300 ease-in-out"
      style={{ boxShadow: "0 -2px 8px rgba(0,0,0,0.08)" }}
    >
      <span className="text-black font-semibold text-[15px] sm:text-base text-center sm:text-left">
        Quick Enquiry? Let's Connect.
      </span>
      <div className="flex flex-row gap-2 sm:gap-4 w-full sm:w-auto justify-center sm:justify-end">
        <a
          href="tel:917304862949"
          className="flex items-center justify-center gap-0.5 bg-[#021137] text-white px-3 py-2 sm:px-3 sm:py-2 rounded-md text-[13px] sm:text-base font-semibold whitespace-nowrap w-auto min-w-0 hover:bg-[#032055] transition-colors"
        >
          <FaPhoneAlt className="w-5 h-5 sm:w-4 sm:h-4" />
          Call
        </a>
        <a
          href={`https://wa.me/917304862949?text=${WHATSAPP_MESSAGE}`}
          className="flex items-center justify-center gap-0.5 bg-white text-[#021137] px-3 py-2 sm:px-3 sm:py-2 rounded-md border text-[13px] sm:text-base font-semibold whitespace-nowrap w-auto min-w-0 hover:bg-gray-50 transition-colors"
        >
          <FaWhatsapp className="w-5 h-5 sm:w-4 sm:h-4" />
          WhatsApp
        </a>
        <a
          href="/scan"
          className="flex items-center justify-center gap-0.5 bg-white text-[#021137] px-3 py-2 sm:px-3 sm:py-2 rounded-md border text-[13px] sm:text-base font-semibold whitespace-nowrap w-auto min-w-0 hover:bg-gray-50 transition-colors"
        >
          <AiOutlineScan className="w-5 h-5 sm:w-4 sm:h-4" />
          For Sales
        </a>
      </div>
    </div>
  );
};

export default React.memo(QuickEnquiry);