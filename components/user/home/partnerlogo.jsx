"use client";
import React, { memo } from "react";

const brandLogos = [
  {
    name: "Apex Wear",
    icon: (
      <svg className="w-8 h-8 md:w-10 md:h-10 text-[#021137]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2L2 22h20L12 2z" strokeLinejoin="round"/>
        <path d="M12 8l-6 10h12L12 8z" fill="currentColor" fillOpacity="0.2"/>
      </svg>
    )
  },
  {
    name: "Urban Thread",
    icon: (
      <svg className="w-8 h-8 md:w-10 md:h-10 text-[#021137]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M4 4v7a8 8 0 0 0 16 0V4" strokeLinecap="round"/>
        <line x1="2" y1="12" x2="22" y2="12" strokeDasharray="3 3"/>
      </svg>
    )
  },
  {
    name: "Vogue Bulk",
    icon: (
      <svg className="w-8 h-8 md:w-10 md:h-10 text-[#021137]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10"/>
        <path d="M8 8l4 8 4-8" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    )
  },
  {
    name: "TrendFit",
    icon: (
      <svg className="w-8 h-8 md:w-10 md:h-10 text-[#021137]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2L2 12l10 10 10-10L12 2z" strokeLinejoin="round"/>
        <path d="M12 6v12M6 12h12" strokeLinecap="round"/>
      </svg>
    )
  },
  {
    name: "Elite Stitch",
    icon: (
      <svg className="w-8 h-8 md:w-10 md:h-10 text-[#021137]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 22a8 8 0 1 0 0-16 8 8 0 0 0 0 16z"/>
        <path d="M12 2v8" strokeLinecap="round"/>
        <circle cx="12" cy="6" r="1" fill="currentColor"/>
      </svg>
    )
  }
];

function PartnerLogo() {
  return (
    <div
      className="w-full max-w-[1443.53px] h-auto min-h-[300px] mx-auto flex flex-col items-center justify-center relative px-4 sm:px-8 md:px-12 lg:px-16 py-8 md:py-12 lg:py-16 select-none"
      style={{
        background: "#F8F8F8",
        aspectRatio: "1443.53/409",
        flexShrink: 0,
        fontFamily: "var(--font-montserrat), sans-serif",
      }}
    >
      {/* Logos Row */}
      <div className="w-full overflow-hidden">
        {/* Desktop & Mobile Scrolling Marquee with hardware acceleration */}
        <div className="w-full relative mt-4 mb-8">
          <div
            className="flex items-center gap-x-8 sm:gap-x-12 md:gap-x-16 lg:gap-x-24 animate-partner-scroll"
            style={{ width: "max-content" }}
          >
            {brandLogos.concat(brandLogos).concat(brandLogos).map((brand, idx) => (
              <div key={`${brand.name}-${idx}`} className="flex flex-col items-center min-w-[80px] sm:min-w-[110px]">
                <div className="w-14 h-14 sm:w-20 sm:h-20 rounded-full bg-white flex items-center justify-center shadow-sm border border-gray-100 hover:scale-105 transition-transform duration-300">
                  {brand.icon}
                </div>
                <span className="mt-3 text-gray-500 text-xs sm:text-sm font-medium text-center whitespace-nowrap">
                  {brand.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Centered Text */}
      <div className="text-center mb-6 md:mb-8 px-2">
        <span
          className="text-sm sm:text-lg md:text-xl lg:text-2xl font-normal leading-relaxed"
          style={{ color: "#021137" }}
        >
          Join 1,000+ retailers who count on Aeromen to keep their shelves stocked
          with premium shirts.
        </span>
      </div>
      
      {/* Button */}
      <button
        className="text-white px-6 sm:px-8 md:px-10 py-2.5 sm:py-3.5 rounded-md text-xs sm:text-base font-semibold shadow-md bg-[#021137] hover:bg-[#112554] active:scale-95 transition-all cursor-pointer"
        onClick={() => {
          const formElement = document.getElementById("enquiry-form");
          if (formElement) {
            formElement.scrollIntoView({ behavior: "smooth" });
          }
        }}
      >
        Become a Partner
      </button>
    </div>
  );
}

export default memo(PartnerLogo);