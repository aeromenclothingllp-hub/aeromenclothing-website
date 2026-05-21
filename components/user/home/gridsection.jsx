"use client";
import React, { useEffect, useState, useRef, useCallback } from "react";
import Link from "next/link";

// Fonts already loaded globally in layout.jsx — no duplicate calls needed.

const STATIC_ASSETS_BASE_URL = process.env.NEXT_PUBLIC_STATIC_ASSETS_URL;
const getHomeImageUrl = (name) =>
  name.startsWith("http") ? name : `${STATIC_ASSETS_BASE_URL}/home/${name}`;

const CARD_DATA = [
  {
    title: "Premium mill fabric",
    desc: "We use only certified fabrics sourced from leading mills like Arvind, Monza, and more.",
    number: "01",
    img: getHomeImageUrl("1.jpg"),
  },
  {
    title: "Made for B2B",
    desc: "Over 1000 retailers across India rely on Aeromen for consistent quality, service, and support.",
    number: "02",
    img: getHomeImageUrl("2.jpg"),
  },
  {
    title: "100% In house\nmanufacturing",
    desc: "Every shirt is stitched, checked, and packed in-house to ensure consistent quality.",
    number: "03",
    img: getHomeImageUrl("3.jpg"),
  },
  {
    title: "What we offer",
    desc: "Garments for retailers\nUniform manufacturing\nPrivate label support",
    number: "04",
    img: getHomeImageUrl("4.jpg"),
  },
  {
    title: "Trusted\nNation wide",
    desc: "Over 20 years in business. Trusted by 3000+ retailers.\n1M+ shirts delivered with 88% on-time dispatch rate last year.",
    number: "05",
    img: getHomeImageUrl("5.jpg"),
  },
];

// Card component — no internal state needed, pure display
// Card component — memoized to prevent redundant renders when activeIdx cycles
const Card = React.memo(({ card, isActive, customStyle, idx, mobileSmall, mobileFifth, mobileExpanded }) => {
  const getResponsiveClasses = () => {
    const baseClasses = "relative overflow-hidden";
    let titleClasses = "absolute left-4 md:left-6 top-6 text-white font-bold z-10";
    let descClasses = "absolute left-4 md:left-6 bottom-6 text-white z-10";
    let numberClasses = "absolute right-5 top-3 text-gray-300 font-semibold z-10";

    if (idx >= 0 && idx <= 3) {
      if (mobileExpanded) {
        titleClasses += " text-[14px] md:text-lg leading-5 md:leading-7 max-w-[200px] md:max-w-[226px]";
        descClasses += " text-[12px] md:text-lg leading-4 md:leading-normal max-w-[200px] md:max-w-[226px]";
        numberClasses += " text-xl md:text-4xl";
      } else {
        titleClasses += " text-[10px] md:text-lg leading-4 md:leading-7 max-w-[120px] md:max-w-[226px]";
        if (idx === 0) {
          titleClasses = "absolute left-4 md:left-6 top-6 text-white font-bold z-10 text-[10px] leading-4 max-w-[120px] md:text-lg md:leading-7 md:max-w-[226px]";
          descClasses += " text-[10px] md:text-lg leading-5 md:leading-normal max-w-[226px]";
        } else {
          descClasses += " text-[10px] md:text-lg leading-4 md:leading-normal max-w-[120px] md:max-w-[226px]";
        }
        numberClasses += " text-lg md:text-4xl";
      }
    } else if (idx === 4) {
      if (mobileExpanded) {
        titleClasses += " text-[14px] md:text-lg leading-5 md:leading-7 max-w-[200px] md:max-w-[226px]";
        descClasses += " text-[12px] md:text-lg leading-4 md:leading-normal";
        numberClasses += " text-xl md:text-4xl";
      } else {
        titleClasses += " text-[8px] md:text-lg leading-4 md:leading-7 max-w-[180px] md:max-w-[226px]";
        descClasses += " text-[7px] md:text-lg leading-3 md:leading-normal";
        numberClasses += " text-sm md:text-4xl";
      }
      descClasses += " right-10 md:right-6";
    }

    return { baseClasses, titleClasses, descClasses, numberClasses };
  };

  const { baseClasses, titleClasses, descClasses, numberClasses } = getResponsiveClasses();

  return (
    <div
      className={baseClasses}
      style={{
        ...customStyle,
        borderRadius: 20,
        background: `url('${card.img}') center/cover no-repeat`,
        filter: isActive ? "none" : "grayscale(1)",
        transition: "filter 0.5s",
        minWidth: 0,
        boxShadow: isActive ? "0 4px 24px 0 rgba(0,0,0,0.10)" : undefined,
      }}
    >
      {/* Gradient overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 1,
          background: "linear-gradient(180deg, #00000000 0%, #00000099 70%, #0000004D 100%)",
        }}
      />
      <div className={numberClasses} style={{ fontFamily: "Outfit, sans-serif", fontSize: mobileSmall ? 12 : undefined }}>
        {card.number}
      </div>
      <div className={titleClasses} style={{ letterSpacing: "-0.72px", whiteSpace: "pre-line", fontSize: mobileSmall ? 10 : undefined, maxWidth: mobileSmall ? 70 : undefined }}>
        {card.title}
      </div>
      <div
        className={descClasses}
        style={{
          letterSpacing: "-0.72px",
          fontWeight: 400,
          whiteSpace: "pre-line",
          wordBreak: "break-word",
          fontSize:
            mobileSmall && (idx === 0 || idx === 2 || idx === 3) && !mobileExpanded
              ? 7
              : mobileFifth && mobileSmall
              ? 6
              : mobileSmall
              ? 8
              : undefined,
          maxWidth: mobileSmall ? 70 : undefined,
        }}
      >
        {card.desc}
      </div>
    </div>
  );
});

Card.displayName = "Card";

export default function GridSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [mobileExpandedIdx, setMobileExpandedIdx] = useState(null);
  const [hasScrolled, setHasScrolled] = useState(false);
  const mobileRowRef = useRef(null);

  // Cycle active card every 2 s
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIdx((i) => (i + 1) % CARD_DATA.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  // Hide scroll hint after user scrolls the row
  useEffect(() => {
    const row = mobileRowRef.current;
    if (!row) return;
    const handleScroll = () => setHasScrolled(row.scrollLeft > 10);
    row.addEventListener("scroll", handleScroll, { passive: true });
    return () => row.removeEventListener("scroll", handleScroll);
  }, []);

  const handleCardClick = useCallback((idx) => {
    setMobileExpandedIdx((prev) => (prev === idx ? null : idx));
  }, []);

  return (
    <section
      data-component="gridsection"
      className="w-full flex flex-col items-center py-12 px-2 md:px-0"
      style={{ background: "#F8F8F8" }}
    >
      {/* Pill badge - pure CSS design replacing JS resize calculation */}
      <div
        className="text-[8px] md:text-[16px] flex items-center justify-center h-[28px] md:h-[38px] py-1 px-3 md:py-2 md:px-4 rounded-[20px] md:rounded-[40px] border border-solid border-[#DCDCDC] text-[#021137] bg-white mb-4 md:mb-6 mx-auto w-fit"
      >
        Building Success Together
      </div>

      <h2 className="text-[22px] md:text-[57px] font-bold mb-2 mt-2 text-center" style={{ color: "#021137" }}>
        Why Leading Retailers Trust Aeromen
      </h2>
      <div className="text-[12px] md:text-[17px] text-center mb-4" style={{ color: "#021137" }}>
        Your source for premium shirts — built with precision, priced with purpose, backed by experience.
      </div>

      {/* Mobile layout */}
      <div
        ref={mobileRowRef}
        className="flex md:hidden w-full max-w-5xl flex-nowrap gap-3 px-2 overflow-x-auto relative scrollbar-hide"
        style={{ WebkitOverflowScrolling: "touch" }}
      >
        {CARD_DATA.map((card, idx) => {
          const isExpanded = mobileExpandedIdx === idx;
          return (
            <div
              key={idx}
              className={`transition-all duration-300 ${isExpanded ? "w-full" : "min-w-[120px] max-w-[140px]"} flex-shrink-0`}
              style={{ width: isExpanded ? "100%" : 120, height: isExpanded ? 220 : 140, cursor: isExpanded ? "default" : "pointer", zIndex: isExpanded ? 10 : 1 }}
              onClick={() => handleCardClick(idx)}
            >
              <Card
                card={card}
                isActive={activeIdx === idx}
                customStyle={{ height: isExpanded ? 220 : 140, width: "100%", fontSize: isExpanded ? 14 : 10 }}
                idx={idx}
                mobileSmall={!isExpanded}
                mobileFifth={idx === 4}
                mobileExpanded={isExpanded}
              />
            </div>
          );
        })}

        {/* Animated scroll hint arrow — uses CSS class from globals.css */}
        {!hasScrolled && (
          <div className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 z-20 flex md:hidden" style={{ height: "40px", alignItems: "center" }}>
            <svg width="32" height="40" viewBox="0 0 32 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="arrow-bounce">
              <path d="M12 10l8 10-8 10" stroke="#FFD700" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        )}
      </div>

      {/* Desktop layout */}
      <div className="hidden md:flex flex-col gap-4 w-full max-w-5xl">
        <div className="flex gap-4 flex-nowrap w-full">
          <Card card={CARD_DATA[0]} isActive={activeIdx === 0} customStyle={{ height: 260, width: 506 }} idx={0} />
          <Card card={CARD_DATA[1]} isActive={activeIdx === 1} customStyle={{ height: 260, width: 320 }} idx={1} />
          <Card card={CARD_DATA[2]} isActive={activeIdx === 2} customStyle={{ height: 260, width: 325 }} idx={2} />
        </div>
        <div className="flex gap-4 flex-nowrap w-full">
          <Card card={CARD_DATA[3]} isActive={activeIdx === 3} customStyle={{ height: 260, width: 535 }} idx={3} />
          <Card card={CARD_DATA[4]} isActive={activeIdx === 4} customStyle={{ height: 260, width: 574 }} idx={4} />
        </div>
      </div>

      <Link href="/AboutUs">
        <button
          className="flex justify-center items-center rounded-md font-bold bg-[#021137] text-[#ECECEC] font-semibold border-none mx-auto mt-8 cursor-pointer w-[120px] h-[32px] text-[14px] px-2 md:w-[187px] md:h-[41px] md:text-[22px] md:px-4"
          style={{ fontWeight: 600, letterSpacing: "-0.88px", fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
        >
          Know more
        </button>
      </Link>
    </section>
  );
}
