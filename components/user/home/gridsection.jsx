"use client";
import React, { useEffect, useState } from "react";

const CARD_DATA = [
  {
    title: "Premium mill fabric",
    desc: "We use certified fabric only which are from arvind mills, monza...",
    number: "01",
    img: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f",
  },
  {
    title: "Made for B2B",
    desc: "500+ retailers across india trust aeromen's product reliability, service and support.",
    number: "02",
    img: "https://images.unsplash.com/photo-1517841905240-472988babdf9",
  },
  {
    title: "100% In house manufacturing",
    desc: "Every shirt is stitched checked and packed in house for consitent quality",
    number: "03",
    img: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e",
  },
  {
    title: "What we offer",
    desc: "#garments for retailers\n#uniform manufacturing\n# private label support",
    number: "04",
    img: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308",
  },
  {
    title: "Trusted Nation wide",
    desc: "More than 20 years in this business category. 500+ retailers satisfied 1M+ shirts delivered 88% dispatch last year",
    number: "05",
    img: "https://images.unsplash.com/photo-1465101046530-73398c7f28ca",
  },
];

const headingStyle = {
  color: "#000",
  fontFamily: 'Open Sans, sans-serif',
  fontSize: 64,
  fontStyle: "normal",
  fontWeight: 600,
  lineHeight: "normal",
  textAlign: "center",
  marginBottom: 8,
};

const subheadingStyle = {
  color: "#A0A0A0",
  fontFamily: 'Open Sans, sans-serif',
  fontSize: 20,
  fontWeight: 400,
  textAlign: "center",
  marginBottom: 32,
};

const pillStyle = {
  display: "flex",
  height: 36,
  padding: "8px 16px",
  justifyContent: "center",
  alignItems: "center",
  gap: 10,
  borderRadius: 40,
  border: "1px solid #DCDCDC",
  fontFamily: 'Open Sans, sans-serif',
  fontSize: 16,
  color: "#222",
  background: "#fff",
  margin: "0 auto 24px auto",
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
  fontFamily: 'Montserrat, sans-serif',
  fontSize: 22,
  fontStyle: "normal",
  fontWeight: 600,
  lineHeight: "0px",
  letterSpacing: "-0.88px",
  border: "none",
  margin: "32px auto 0 auto",
  cursor: "pointer",
};

function Card({ card, isActive, customStyle, idx }) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Ensure customStyle.width is a valid number
  const cardWidth = customStyle?.width && !isNaN(customStyle.width) ? customStyle.width : 300;

  // Get responsive styles using CSS classes instead of JS
  const getResponsiveClasses = () => {
    const baseClasses = "relative overflow-hidden";
    
    // Title classes
    let titleClasses = "absolute left-6 top-6 text-white font-bold z-10";
    let descClasses = "absolute left-6 bottom-6 text-white z-10";
    let numberClasses = "absolute right-5 top-3 text-gray-300 font-semibold z-10";
    
    if (idx === 0) {
      titleClasses += " text-lg md:text-lg leading-7 md:leading-7 max-w-[226px]";
      descClasses += " text-sm md:text-lg leading-5 md:leading-normal max-w-[226px]";
      numberClasses += " text-2xl md:text-4xl";
    } else if (idx === 1 || idx === 2) {
      titleClasses += " text-xs md:text-lg leading-4 md:leading-7 max-w-[120px] md:max-w-[226px]";
      descClasses += " text-xs md:text-lg leading-4 md:leading-normal max-w-[120px] md:max-w-[226px] line-clamp-none";
      numberClasses += " text-xl md:text-4xl";
    } else if (idx === 3 || idx === 4) {
      titleClasses += " text-base md:text-lg leading-6 md:leading-7 max-w-[226px]";
      descClasses += " text-sm md:text-lg leading-5 md:leading-normal";
      numberClasses += " text-2xl md:text-4xl";
      if (idx === 4) {
        descClasses += " right-10 md:right-6";
      } else {
        descClasses += " max-w-[226px]";
      }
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
          background:
            "linear-gradient(180deg, #00000000 0%, #00000099 70%, #0000004D 100%)",
        }}
      />
      
      {/* Card number top right */}
      <div className={numberClasses} style={{ fontFamily: "Outfit, sans-serif" }}>
        {card.number}
      </div>
      
      {/* Card heading (title) */}
      <div 
        className={titleClasses}
        style={{ 
          fontFamily: "Montserrat, sans-serif", 
          letterSpacing: "-0.72px",
        }}
      >
        {/* For 3rd card, break 'manufacturing' to new line */}
        {idx === 2 ? (
          <span>
            100% In house<br/>
            manufacturing
          </span>
        ) : (
          card.title
        )}
      </div>
      
      {/* Card text (desc) at bottom left */}
      <div
        className={descClasses}
        style={{
          fontFamily: 'Open Sans, sans-serif',
          letterSpacing: "-0.72px",
          fontWeight: 400,
          whiteSpace: "pre-line",
          wordBreak: 'break-word',
        }}
      >
        {card.desc}
      </div>
    </div>
  );
}

export default function GridSection() {
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIdx((idx) => (idx + 1) % CARD_DATA.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="w-full flex flex-col items-center py-12 px-2 md:px-0" style={{ background: "#F8F8F8" }}>
      <div style={pillStyle}>Building Success Together</div>
      <h2
        style={{ ...headingStyle, fontSize: undefined }}
        className="text-[22px] md:text-[64px] font-bold mb-2 mt-2"
      >
        Why Retailers Choose Aeromen
      </h2>
      <div
        style={{ ...subheadingStyle }}
        className="text-[15px] md:text-[28px]"
      >
        The ultimate source for premium shirts — built with precision, priced with purpose.
      </div>
      
      {/* Mobile layout */}
      <div className="flex flex-col gap-4 w-full max-w-5xl md:hidden">
        {/* Card 1: full width on mobile */}
        <Card
          card={CARD_DATA[0]}
          isActive={activeIdx === 0}
          customStyle={{ height: 200, width: '100%' }}
          idx={0}
        />
        
        {/* Cards 2 & 3: side by side on mobile - reduced height */}
        <div className="flex flex-row gap-4 w-full">
          <div className="w-1/2">
            <Card
              card={CARD_DATA[1]}
              isActive={activeIdx === 1}
              customStyle={{ height: 220, width: '100%' }} // Reduced from 260 to 220
              idx={1}
            />
          </div>
          <div className="w-1/2">
            <Card
              card={CARD_DATA[2]}
              isActive={activeIdx === 2}
              customStyle={{ height: 220, width: '100%' }} // Reduced from 260 to 220
              idx={2}
            />
          </div>
        </div>
        
        {/* Card 4: full width on mobile */}
        <Card
          card={CARD_DATA[3]}
          isActive={activeIdx === 3}
          customStyle={{ height: 220, width: '100%' }}
          idx={3}
        />
        
        {/* Card 5: full width on mobile */}
        <Card
          card={CARD_DATA[4]}
          isActive={activeIdx === 4}
          customStyle={{ height: 240, width: '100%' }}
          idx={4}
        />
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
            customStyle={{ height: 260, width: 261 }}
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
      
      <button
        className="flex justify-center items-center rounded-md font-bold bg-[#223C7C] text-[#ECECEC] font-montserrat font-semibold border-none mx-auto mt-8 cursor-pointer w-[120px] h-[32px] text-[14px] px-2 md:w-[187px] md:h-[41px] md:text-[22px] md:px-4"
        style={{
          fontFamily: 'Montserrat, sans-serif',
          fontWeight: 800,
          letterSpacing: '-0.88px',
        }}
      >
        Know more
      </button>
    </section>
  );
}