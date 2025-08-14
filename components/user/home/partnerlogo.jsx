"use client"
import React from "react";
import { Montserrat } from 'next/font/google';

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['400', '600'],
  variable: '--font-montserrat',
});

const logos = [1, 2, 3, 4, 5];

export default function PartnerLogo() {
  return (
    <div
      className={`w-full max-w-[1443.53px] h-auto min-h-[300px] mx-auto flex flex-col items-center justify-center relative px-4 sm:px-8 md:px-12 lg:px-16 py-8 md:py-12 lg:py-16 font-montserrat ${montserrat.variable}`}
      style={{
        background: '#F8F8F8',
        aspectRatio: '1443.53/409',
        flexShrink: 0,
        fontFamily: 'var(--font-montserrat), sans-serif',
      }}
    >
      {/* Logos Row */}
      <div className="w-full overflow-hidden">
        {/* Desktop: moving row */}
        <div className="hidden sm:block w-full relative mt-4 mb-8">
          <div className="flex items-center gap-x-8 sm:gap-x-12 md:gap-x-16 lg:gap-x-24 animate-partner-scroll" style={{ width: 'max-content' }}>
            {logos.concat(logos).map((_, idx) => (
              <div
                key={idx}
                className="flex flex-col items-center min-w-[80px]"
              >
                <div className="w-20 h-20 rounded-full bg-gray-200 flex items-center justify-center shadow-md">
                  <img
                    src={`https://placehold.co/64x64?text=Logo`}
                    alt="Partner Logo"
                    className="w-16 h-16 rounded-full object-cover"
                  />
                </div>
                <span className="mt-4 text-gray-500 text-base font-normal text-center">Partner Logo</span>
              </div>
            ))}
          </div>
        </div>
        {/* Mobile: auto-scrolling row */}
        <div className="sm:hidden w-full relative mt-4 mb-8">
          <div className="flex items-center gap-x-6 animate-partner-scroll" style={{ width: 'max-content' }}>
            {logos.concat(logos).map((_, idx) => (
              <div
                key={idx}
                className="flex flex-col items-center min-w-[56px]"
              >
                <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center shadow-md">
                  <img
                    src={`https://placehold.co/40x40?text=Logo`}
                    alt="Partner Logo"
                    className="w-10 h-10 rounded-full object-cover"
                  />
                </div>
                <span className="mt-2 text-gray-500 text-xs font-normal text-center">Partner Logo</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Centered Text */}
      <div className="text-center mb-6 md:mb-8 px-2 md:px-2">
        <span className="text-sm sm:text-lg md:text-2xl font-normal text-black" style={{ color: '#021137' }}>
          Join 1000+ retailers who count on Aeromen to keep their shelves stocked with better shirts.
        </span>
      </div>
      {/* Button */}
      <button
        className="text-white px-4 sm:px-8 md:px-10 py-2 sm:py-4 rounded-md text-xs sm:text-base font-semibold shadow-md hover:bg-[#16305a] transition-colors"
        style={{ fontWeight: 600, backgroundColor: '#021137' }}
      >
        Become a Partner
      </button>
      <style jsx>{`
        @keyframes partner-scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-partner-scroll {
          animation: partner-scroll 12s linear infinite;
        }
      `}</style>
    </div>
  );
}