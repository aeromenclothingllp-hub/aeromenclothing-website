"use client";
import React, { useEffect, useState, useRef } from "react";
import { Montserrat, Open_Sans } from "next/font/google";
import Link from "next/link";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "600", "800"],
  variable: "--font-montserrat",
});

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-open-sans",
});

// Add this helper at the top (after imports)
const STATIC_ASSETS_BASE_URL = process.env.NEXT_PUBLIC_STATIC_ASSETS_URL;
const getHomeImageUrl = (imageName) => {
  if (imageName.startsWith("http")) return imageName;
  return `${STATIC_ASSETS_BASE_URL}/home/${imageName}`;
};

// Update CARD_DATA to use static images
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

const headingStyle = {
  color: "#021137",
  fontSize: 64,
  fontStyle: "normal",
  fontWeight: 600,
  lineHeight: "normal",
  textAlign: "center",
  marginBottom: 8,
};

const subheadingStyle = {
  color: "#A0A0A0",
  fontWeight: 400,
  textAlign: "center",
  marginBottom: 32,
};

const pillStyle = {
  display: "flex",
  height: 38,
  padding: "8px 16px",
  justifyContent: "center",
  alignItems: "center",
  gap: 10,
  borderRadius: 40,
  border: "1px solid #DCDCDC",
  fontSize: 17,
  color: "#222",
  background: "#fff",
  margin: "0 auto 24px auto",
  width: "fit-content",
};

const mobilePillStyle = {
  display: "flex",
  height: 28,
  padding: "4px 12px",
  justifyContent: "center",
  alignItems: "center",
  gap: 6,
  borderRadius: 20,
  border: "1px solid #DCDCDC",
  fontSize: 12,
  color: "#222",
  background: "#fff",
  margin: "0 auto 16px auto",
  width: "fit-content",
};

const buttonStyle = {
  display: "flex",
  width: 187,
  height: 41,
  padding: 10,
  justifyContent: "center",
  alignItems: "center",
  gap: 10,
  flexShrink: 0,
  borderRadius: 6,
  background: "#223C7C",
  color: "#ECECEC",
  textAlign: "center",
  fontSize: 22,
  fontStyle: "normal",
  fontWeight: 600,
  lineHeight: "0px",
  letterSpacing: "-0.88px",
  border: "none",
  margin: "32px auto 0 auto",
  cursor: "pointer",
};

function Card({
  card,
  isActive,
  customStyle,
  idx,
  mobileSmall,
  mobileFifth,
  mobileExpanded,
}) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Ensure customStyle.width is a valid number
  const cardWidth =
    customStyle?.width && !isNaN(customStyle.width) ? customStyle.width : 300;

  // Get responsive styles using CSS classes instead of JS
  const getResponsiveClasses = () => {
    const baseClasses = "relative overflow-hidden";

    // Title classes - mobile: left-4, desktop: left-6
    let titleClasses =
      "absolute left-4 md:left-6 top-6 text-white font-bold z-10";
    // Desc classes - mobile: left-4, desktop: left-6
    let descClasses = "absolute left-4 md:left-6 bottom-6 text-white z-10";
    let numberClasses =
      "absolute right-5 top-3 text-gray-300 font-semibold z-10";

    // For mobile, first 4 cards are in a 2x2 grid, so they need smaller text
    if (idx >= 0 && idx <= 3) {
      if (mobileExpanded) {
        // Bigger text when cards 1-4 are expanded in mobile
        titleClasses +=
          " text-[14px] md:text-lg leading-5 md:leading-7 max-w-[200px] md:max-w-[226px]";
        descClasses +=
          " text-[12px] md:text-lg leading-4 md:leading-normal max-w-[200px] md:max-w-[226px]";
        numberClasses += " text-xl md:text-4xl";
      } else {
        // Smaller text when cards 1-4 are not expanded in mobile
        titleClasses +=
          " text-[10px] md:text-lg leading-4 md:leading-7 max-w-[120px] md:max-w-[226px]";
        if (idx === 0) {
          // Desktop style for card 1
          titleClasses =
            "absolute left-4 md:left-6 top-6 text-white font-bold z-10 text-[10px] leading-4 max-w-[120px] md:text-lg md:leading-7 md:max-w-[226px]";
          descClasses +=
            " text-[10px] md:text-lg leading-5 md:leading-normal max-w-[226px]";
        } else {
          descClasses +=
            " text-[10px] md:text-lg leading-4 md:leading-normal max-w-[120px] md:max-w-[226px] line-clamp-none";
        }
        numberClasses += " text-lg md:text-4xl";
      }
    } else if (idx === 4) {
      // Card 5 - smaller text only on mobile, bigger when expanded
      if (mobileExpanded) {
        // Bigger text when 5th card is expanded in mobile
        titleClasses +=
          " text-[14px] md:text-lg leading-5 md:leading-7 max-w-[200px] md:max-w-[226px]";
        descClasses += " text-[12px] md:text-lg leading-4 md:leading-normal";
        numberClasses += " text-xl md:text-4xl";
      } else {
        // Smaller text when 5th card is not expanded in mobile
        titleClasses +=
          " text-[8px] md:text-lg leading-4 md:leading-7 max-w-[180px] md:max-w-[226px]";
        descClasses += " text-[7px] md:text-lg leading-3 md:leading-normal";
        numberClasses += " text-sm md:text-4xl";
      }
      descClasses += " right-10 md:right-6";
    }

    return { baseClasses, titleClasses, descClasses, numberClasses };
  };

  const { baseClasses, titleClasses, descClasses, numberClasses } =
    getResponsiveClasses();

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
          background:
            "linear-gradient(180deg, #00000000 0%, #00000099 70%, #0000004D 100%)",
        }}
      />

      {/* Card number top right */}
      <div
        className={numberClasses}
        style={{
          fontFamily: "Outfit, sans-serif",
          fontSize: mobileSmall ? 12 : undefined,
        }}
      >
        {card.number}
      </div>

      {/* Card heading (title) */}
      <div
        className={`${titleClasses} ${montserrat.variable}`}
        style={{
          letterSpacing: "-0.72px",
          whiteSpace: "pre-line",
          fontSize: mobileSmall ? 10 : undefined,
          maxWidth: mobileSmall ? 70 : undefined,
        }}
      >
        {card.title}
      </div>

      {/* Card text (desc) at bottom left */}
      <div
        className={`${descClasses} ${openSans.variable}`}
        style={{
          letterSpacing: "-0.72px",
          fontWeight: 400,
          whiteSpace: "pre-line",
          wordBreak: "break-word",
          fontSize:
            mobileSmall &&
            (idx === 0 || idx === 2 || idx === 3) &&
            !mobileExpanded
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
}

export default function GridSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [mobileExpandedIdx, setMobileExpandedIdx] = useState(null);
  const [hasScrolled, setHasScrolled] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const mobileRowRef = useRef(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIdx((idx) => (idx + 1) % CARD_DATA.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  // Helper to determine if mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Hide arrow after user scrolls
  useEffect(() => {
    const row = mobileRowRef.current;
    if (!row) return;
    const handleScroll = () => {
      if (row.scrollLeft > 10) setHasScrolled(true);
      else setHasScrolled(false);
    };
    row.addEventListener("scroll", handleScroll);
    return () => row.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      data-component="gridsection"
      className={`w-full flex flex-col items-center py-12 px-2 md:px-0 ${montserrat.variable} ${openSans.variable}`}
      style={{ background: "#F8F8F8" }}
    >
      <div
        style={{
          ...(isMobile ? mobilePillStyle : pillStyle),
          color: "#021137",
        }}
        className="text-[8px] md:text-[16px]"
      >
        Building Success Together
      </div>
      <h2
        style={{ ...headingStyle, fontSize: undefined, color: "#021137" }}
        className="text-[22px] md:text-[57px] font-bold mb-2 mt-2"
      >
        Why Leading Retailers Trust Aeromen
      </h2>
      <div
        style={{ ...subheadingStyle, color: "#021137" }}
        className="text-[12px] md:text-[17px]"
      >
        Your source for premium shirts — built with precision, priced with
        purpose, backed by experience.
      </div>

      {/* Mobile layout: single row with scroll, no scroll line, smaller cards, expandable on click */}
      <div
        ref={mobileRowRef}
        className="flex md:hidden w-full max-w-5xl flex-nowrap gap-3 px-2 overflow-x-auto relative"
        style={{
          WebkitOverflowScrolling: "touch",
          scrollbarWidth: "none",
          msOverflowStyle: "none",
        }}
      >
        <style jsx>{`
          .overflow-x-auto::-webkit-scrollbar {
            display: none;
          }
          @keyframes arrow-bounce {
            0%,
            100% {
              transform: translateX(0);
              opacity: 0.7;
            }
            50% {
              transform: translateX(10px);
              opacity: 1;
            }
          }
        `}</style>
        {CARD_DATA.map((card, idx) => {
          const isExpanded = mobileExpandedIdx === idx;
          return (
            <div
              key={idx}
              className={`transition-all duration-300 ${
                isExpanded ? "w-full" : "min-w-[120px] max-w-[140px]"
              } flex-shrink-0`}
              style={{
                width: isExpanded ? "100%" : 120,
                height: isExpanded ? 220 : 140,
                cursor: isExpanded ? "default" : "pointer",
                zIndex: isExpanded ? 10 : 1,
              }}
              onClick={() => {
                if (mobileExpandedIdx === idx) {
                  setMobileExpandedIdx(null);
                } else {
                  setMobileExpandedIdx(idx);
                }
              }}
            >
              <Card
                card={card}
                isActive={activeIdx === idx}
                customStyle={{
                  height: isExpanded ? 220 : 140,
                  width: "100%",
                  fontSize: isExpanded ? 14 : 10,
                }}
                idx={idx}
                mobileSmall={!isExpanded}
                mobileFifth={idx === 4}
                mobileExpanded={isExpanded}
              />
            </div>
          );
        })}
        {/* Animated right arrow indicator for mobile scroll */}
        {!hasScrolled && (
          <div
            className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 z-20 flex md:hidden"
            style={{ height: "40px", alignItems: "center" }}
          >
            <svg
              width="32"
              height="40"
              viewBox="0 0 32 40"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              style={{ animation: "arrow-bounce 1.2s infinite" }}
            >
              <path
                d="M12 10l8 10-8 10"
                stroke="#FFD700"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        )}
      </div>
      {/* Desktop layout */}
      <div className="hidden md:flex flex-col gap-4 w-full max-w-5xl">
        <div className="flex gap-4 flex-nowrap w-full">
          <Card
            card={CARD_DATA[0]}
            isActive={activeIdx === 0}
            customStyle={{ height: 260, width: 506 }}
            idx={0}
          />
          <Card
            card={CARD_DATA[1]}
            isActive={activeIdx === 1}
            customStyle={{ height: 260, width: 320 }}
            idx={1}
          />
          <Card
            card={CARD_DATA[2]}
            isActive={activeIdx === 2}
            customStyle={{ height: 260, width: 325 }}
            idx={2}
          />
        </div>
        <div className="flex gap-4 flex-nowrap w-full">
          <Card
            card={CARD_DATA[3]}
            isActive={activeIdx === 3}
            customStyle={{ height: 260, width: 535 }}
            idx={3}
          />
          <Card
            card={CARD_DATA[4]}
            isActive={activeIdx === 4}
            customStyle={{ height: 260, width: 574 }}
            idx={4}
          />
        </div>
      </div>
      <Link href="/AboutUs">
        <button
          className={`flex justify-center items-center rounded-md font-bold bg-[#021137] text-[#ECECEC] font-semibold border-none mx-auto mt-8 cursor-pointer w-[120px] h-[32px] text-[14px] px-2 md:w-[187px] md:h-[41px] md:text-[22px] md:px-4 ${montserrat.variable}`}
          style={{
            fontWeight: 600,
            letterSpacing: "-0.88px",
            fontFamily: "var(--font-montserrat), Montserrat, sans-serif",
          }}
        >
          Know more
        </button>
      </Link>
    </section>
  );
}
