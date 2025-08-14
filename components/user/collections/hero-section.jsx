"use client";
import React from "react";

const HeroSection = () => {
  return (
    <section
      className="relative w-full h-[340px] xs:h-[400px] md:h-[650px] flex flex-col justify-end items-center overflow-hidden bg-cover bg-center px-3 xs:px-4 md:px-0"
      style={{
        backgroundImage: 'url("/home-image2.jpg")',
      }}
    >
      {/* Gradient overlay for better text visibility */}
      <div className="absolute left-0 right-0 bottom-0 h-[80px] xs:h-[120px] md:h-[220px] z-10" style={{background: "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.35) 100%)"}} />
      <div className="relative z-20 w-full flex flex-col items-center mb-6 xs:mb-8 md:mb-12">
        <h1
          className="text-gray-200 text-center font-extrabold font-montserrat w-full max-w-[1200px] mb-2 xs:mb-3 md:mb-6 tracking-tight"
          style={{
            letterSpacing: "-1px",
            fontFamily: "var(--font-montserrat)",
          }}
        >
          <span
            className="block md:inline text-2xl xs:text-3xl sm:text-4xl md:text-[48px] md:leading-[52px] md:h-[60px] font-extrabold tracking-wider"
            style={{
              letterSpacing: "0.04em",
              fontFamily: "var(--font-montserrat)",
            }}
          >
            Introducing The Aeromen Collection
          </span>
        </h1>
        <div className="flex flex-row gap-2 md:gap-4 mt-3 md:mt-6 justify-center items-center w-full max-w-[500px] font-montserrat">
          <button
            className="gradient-header-btn hover:bg-blue-800 transition-colors duration-200 w-32 xs:w-36 sm:w-40 md:w-[187px] h-9 md:h-[41px] text-sm xs:text-base md:text-lg lg:text-xl font-montserrat whitespace-nowrap flex justify-center items-center gap-2 rounded-md text-white font-semibold"
            style={{
              backgroundColor: "#021137",
              padding: "8px 10px",
              fontWeight: 600,
              letterSpacing: "-0.64px",
              fontFamily: "var(--font-montserrat)",
            }}
          >
            View Collection
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
