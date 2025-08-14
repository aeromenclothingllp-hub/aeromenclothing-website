"use client";
import React, { useState, useRef, useEffect } from "react";
import { Montserrat } from "next/font/google";
// import { products as mockProducts } from "@/lib/products";
import Link from "next/link";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  weight: ["400", "500", "700"],
});

export default function TopPicks() {
  const [cards, setCards] = useState([]);
  const [startIdx, setStartIdx] = useState(0);
  const scrollContainerRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);
  const [cardsPerView, setCardsPerView] = useState(4);
  const [imageErrors, setImageErrors] = useState({});

  useEffect(() => {
    async function fetchProducts() {
      try {
        const res = await fetch("/api/products");
        if (!res.ok) throw new Error();
        const data = await res.json();
        setCards(shuffleAndPick(data.products, 8));
      } catch {
        setCards(shuffleAndPick(mockProducts, 8));
      }
    }
    fetchProducts();
  }, []);

  function shuffleAndPick(arr, n) {
    const shuffled = [...arr].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, n).map((p, i) => ({
      id: p.id || p.itemCode || i,
      image: p.image || p.mainImage || (p.images && p.images[0]) || "/home-image1.jpg",
      title: p.title || p.website || "",
      price: p.price || (p.sizes && p.sizes[0]?.price) || 599,
      originalPrice: p.originalPrice || (p.sizes && p.sizes[0]?.price ? Math.round((p.sizes[0].price || 599) * 1.2) : 799),
      discount: p.discount || "12%off",
    }));
  }

  // Detect mobile on mount and on resize
  useEffect(() => {
    function handleResize() {
      const mobile = window.innerWidth < 640;
      setIsMobile(mobile);
      setCardsPerView(mobile ? 1 : 4);
    }
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handlePrev = () => {
    setStartIdx((prev) => Math.max(0, prev - 1));
  };
  const handleNext = () => {
    setStartIdx((prev) =>
      prev < cards.length - cardsPerView ? prev + 1 : prev
    );
  };

  const handleDotClick = (idx) => {
    setStartIdx(idx);
  };

  const handleImageError = (cardId) => {
    setImageErrors(prev => ({ ...prev, [cardId]: true }));
  };
  
  useEffect(() => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      requestAnimationFrame(() => {
        const card = container.children[startIdx];
        if (card) {
          const cardWidth = card.offsetWidth;
          const gap = 16; // Corresponds to gap-4
          const scrollAmount = startIdx * (cardWidth + gap);
          container.scrollTo({ 
            left: scrollAmount, 
            behavior: "smooth" 
          });
        }
      });
    }
  }, [startIdx, cardsPerView, cards.length]);
  
  // To keep dots in sync with manual scroll on mobile
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;
    
    let scrollTimeout;
    const handleScroll = () => {
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(() => {
            if (container.children.length === 0) return;
            
            const cardWidth = container.children[0].offsetWidth;
            const gap = 16;
            const scrollLeft = container.scrollLeft;
            const newStartIdx = Math.round(scrollLeft / (cardWidth + gap));
            
            // Ensure the index is within valid bounds
            const maxIndex = Math.max(0, cards.length - cardsPerView);
            const clampedIndex = Math.max(0, Math.min(newStartIdx, maxIndex));
            
            if (clampedIndex !== startIdx) {
                setStartIdx(clampedIndex);
            }
        }, 150); // Increased debounce for better stability
    };

    container.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
        clearTimeout(scrollTimeout);
        container.removeEventListener('scroll', handleScroll);
    };
  }, [startIdx, cardsPerView, cards.length]);

  return (
    <div
      className="flex flex-col items-center mx-auto relative font-montserrat w-full max-w-[1447px] px-4 sm:px-6 lg:px-8 py-8 sm:py-12"
    >
      {/* Heading */}
      <h2
        className="font-bold mb-1 sm:mb-2 font-montserrat text-center"
        style={{
          color: "#021137",
          fontFamily: "Montserrat, sans-serif",
          fontSize: "clamp(24px, 4vw, 36px)",
          fontStyle: "normal",
          fontWeight: 700,
          lineHeight: "1.2",
          letterSpacing: "-1.44px",
        }}
      >
        Retailers' Top Picks
      </h2>
      <p
        className="text-center mb-4 sm:mb-6 font-medium px-4"
        style={{
          marginTop: -4,
          color: "#021137",
          fontFamily: '"Open Sans", sans-serif',
          fontSize: "clamp(14px, 2.5vw, 16px)",
        }}
      >
        styles that sell quickly and quality that sticks.
      </p>
      {/* Carousel */}
      <div
        className="relative flex items-center w-full"
      >
        {/* Cards */}
        <div 
          ref={scrollContainerRef}
          className="flex gap-4 w-full overflow-x-auto snap-x snap-mandatory scrollbar-hide"
          style={{ scrollBehavior: 'smooth' }}
        >
          {cards.map((card) => (
            <Link 
              key={card.id}
              href={`/ProductPage/${card.id}`}
              className="flex flex-col shadow-md border border-gray-200 rounded-[12px] bg-white snap-center cursor-pointer hover:shadow-lg transition-shadow"
              style={{
                width: "clamp(180px, 45vw, 307px)",
                minWidth: "clamp(180px, 45vw, 307px)",
                flexShrink: 0,
              }}
            >
              {/* Card Image */}
              <div
                className="w-full overflow-hidden"
                style={{
                  height: "clamp(200px, 50vw, 338px)",
                  alignSelf: "stretch",
                  borderRadius: "12px 12px 0px 0px",
                }}
              >
                {imageErrors[card.id] ? (
                  <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                    <span className="text-gray-500 text-sm">Image Unavailable</span>
                  </div>
                ) : (
                  <img
                    src={card.image}
                    alt={card.title}
                    className="w-full h-full object-contain bg-gray-50"
                    style={{
                      objectFit: "contain",
                      objectPosition: "center",
                    }}
                    onError={() => handleImageError(card.id)}
                  />
                )}
              </div>
              {/* Caption */}
              <div
                className="flex justify-between items-center px-2 sm:px-3"
                style={{
                  height: "clamp(70px, 18vw, 82px)",
                  borderRadius: "0px 0px 12px 12px",
                  border: "0.5px solid #223C7C",
                  background: "#FFF",
                  alignSelf: "stretch",
                }}
              >
                <div className="flex-1 min-w-0">
                  <img
                    src="aeromen-card-img.png"
                    alt="Aeromen"
                    className="h-3 sm:h-4 mb-1"
                  />
                  <div 
                    className="text-xs sm:text-sm font-open-sans truncate" 
                    style={{ color: "#021137" }}
                  >
                    {card.title}
                  </div>
                  <div className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm mt-1">
                    <span className="font-bold" style={{color: "#021137"}}>₹{card.price}</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Left Arrow */}
        <button
          onClick={handlePrev}
          disabled={startIdx === 0}
          className="absolute left-0 sm:left-4 top-1/2 -translate-y-1/2 z-10 flex items-center justify-center bg-white/80 rounded-full shadow-md w-8 h-8 sm:w-10 sm:h-10 border border-gray-200 hover:bg-white transition disabled:opacity-50"
          aria-label="Previous"
        >
          <svg
            width="20"
            height="20"
            className="sm:w-6 sm:h-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        {/* Right Arrow */}
        <button
          onClick={handleNext}
          disabled={startIdx >= cards.length - cardsPerView}
          className="absolute right-0 sm:right-4 top-1/2 -translate-y-1/2 z-10 flex items-center justify-center bg-white/80 rounded-full shadow-md w-8 h-8 sm:w-10 sm:h-10 border border-gray-200 hover:bg-white transition disabled:opacity-50"
          aria-label="Next"
        >
          <svg
            width="20"
            height="20"
            className="sm:w-6 sm:h-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
      {/* Dots */}
      <div className="flex gap-2 mt-4 mb-2">
        {cards.length > cardsPerView && Array.from({ length: Math.max(1, cards.length - cardsPerView + 1) }).map(
          (_, idx) => (
            <span
              key={idx}
              onClick={() => handleDotClick(idx)}
              className={`w-2 h-2 rounded-full cursor-pointer transition-colors ${
                startIdx === idx ? "bg-[#021137]" : "bg-gray-300"
              }`}
            />
          )
        )}
      </div>
      {/* MOQ and Button */}
      <div className="flex flex-col items-center w-full mt-2 px-4">
        <div
          className="text-center mb-2 font-medium"
          style={{
            color: "#021137",
            fontFamily: '"Open Sans", sans-serif',
            fontSize: "clamp(12px, 2.5vw, 14px)",
          }}
        >
          MOQ 200 pcs 7-day delivery (on ready stock)
        </div>
        <Link href="/collections">
          <button
            className={`flex justify-center items-center gap-2 text-white font-semibold ${montserrat.variable}`}
            style={{
              width: "clamp(150px, 30vw, 187px)",
              height: "clamp(35px, 6vw, 41px)",
              padding: 10,
              borderRadius: 6,
              background: "#021137",
              fontSize: "clamp(12px, 2.5vw, 14px)",
              fontFamily: "var(--font-montserrat), Montserrat, sans-serif",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Shop Now
          </button>
        </Link>
      </div>
    </div>
  );
}
