"use client";
import React, { useState, useRef, useEffect } from "react";
// import { products as mockProducts } from "@/lib/products";
import Link from "next/link";

const CARDS_PER_VIEW = 4;

// Responsive cards per view
function getCardsPerView() {
  if (typeof window !== 'undefined') {
    if (window.innerWidth < 640) return 1;
    if (window.innerWidth < 1024) return 2;
  }
  return 4;
}

export default function YouMayLike({ category, excludeId }) {
  const [cards, setCards] = useState([]);
  const [startIdx, setStartIdx] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(CARDS_PER_VIEW);
  const [imageErrors, setImageErrors] = useState({});
  const scrollContainerRef = useRef(null);

  useEffect(() => {
    async function fetchProducts() {
      try {
        const res = await fetch("/api/products");
        if (!res.ok) throw new Error();
        const data = await res.json();
        setCards(pickYouMayLike(data.products));
      } catch {
        setCards(pickYouMayLike(mockProducts));
      }
    }
    fetchProducts();
  }, [category, excludeId]);

  function pickYouMayLike(arr) {
    let filtered = arr.filter(p => (category ? (p.category === category || p.category === category?.toLowerCase()) : true) && (excludeId ? (p.id !== excludeId && p.itemCode !== excludeId) : true));
    if (filtered.length < 8) {
      // Fill with randoms if not enough
      const others = arr.filter(p => !filtered.includes(p) && (excludeId ? (p.id !== excludeId && p.itemCode !== excludeId) : true));
      filtered = filtered.concat([...others].sort(() => 0.5 - Math.random()).slice(0, 8 - filtered.length));
    }
    return filtered.slice(0, 8).map((p, i) => ({
      id: p.id || p.itemCode || i,
      image: p.image || p.mainImage || (p.images && p.images[0]) || "/home-image1.jpg",
      title: p.title || p.website || "",
      price: p.price || (p.sizes && p.sizes[0]?.price) || 599,
      originalPrice: p.originalPrice || (p.sizes && p.sizes[0]?.price ? Math.round((p.sizes[0].price || 599) * 1.2) : 799),
      discount: p.discount || "12%off",
    }));
  }

  useEffect(() => {
    function handleResize() {
      setCardsPerView(getCardsPerView());
    }
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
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
      const card = container.children[startIdx];
      if (card) {
        const cardWidth = card.offsetWidth;
        const gap = 16; // Corresponds to gap-4
        const scrollAmount = startIdx * (cardWidth + gap);
        container.scrollTo({ left: scrollAmount, behavior: "smooth" });
      }
    }
  }, [startIdx, cardsPerView]);

  // To keep dots in sync with manual scroll on mobile
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    let scrollTimeout;
    const handleScroll = () => {
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        const cardWidth = container.children[0].offsetWidth;
        const gap = 16;
        const scrollLeft = container.scrollLeft;
        const newStartIdx = Math.round(scrollLeft / (cardWidth + gap));
        if (newStartIdx !== startIdx) {
          setStartIdx(newStartIdx);
        }
      }, 150);
    };

    container.addEventListener("scroll", handleScroll);
    return () => container.removeEventListener("scroll", handleScroll);
  }, [startIdx, cardsPerView]);

  return (
    <div className="flex flex-col items-center mx-auto relative font-montserrat w-full max-w-[1447px] px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Heading */}
      <h2
        className="font-bold mb-1 sm:mb-2 font-montserrat text-center"
        style={{
          color: "#000",
          fontFamily: "Montserrat, sans-serif",
          fontSize: "clamp(24px, 4vw, 36px)",
          fontStyle: "normal",
          fontWeight: 700,
          lineHeight: "1.2",
          letterSpacing: "-1.44px",
        }}
      >
        You May Also Like
      </h2>
      <p
        className="text-center mb-4 sm:mb-6 font-medium px-4"
        style={{
          marginTop: -4,
          color: "#696969",
          fontFamily: '"Open Sans", sans-serif',
          fontSize: "clamp(14px, 2.5vw, 16px)",
        }}
      >
        Curated picks tailored to your style
      </p>
      {/* Carousel */}
      <div className="relative flex items-center w-full">
        {/* Left Arrow */}
        <button
          onClick={handlePrev}
          disabled={startIdx === 0}
          className="absolute left-0 -translate-x-1/2 top-1/2 -translate-y-1/2 z-10 flex items-center justify-center bg-white/80 rounded-full shadow-md w-8 h-8 sm:w-10 sm:h-10 border border-gray-200 hover:bg-white transition disabled:opacity-50"
          style={{ left: "2rem" }}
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
        {/* Cards */}
        <div
          ref={scrollContainerRef}
          className="flex gap-4 w-full overflow-x-auto snap-x snap-mandatory scroll-smooth scrollbar-hide"
        >
          {cards.map((card) => (
            <Link
              key={card.id}
              href={`/ProductPage/${card.id}`}
              tabIndex={0}
            >
              <div className="flex-shrink-0 snap-start" style={{ width: "clamp(200px, 20vw, 280px)" }}>
                {/* Card Image */}
                <div
                  className="w-full relative overflow-hidden"
                  style={{
                    height: "clamp(200px, 50vw, 338px)",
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
                      className="w-full h-full object-cover"
                      style={{ objectPosition: "center" }}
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
                    src="/aeromen-card-img.png"
                    alt="Aeromen"
                    className="h-3 sm:h-4 mb-1"
                  />
                  <div 
                    className="text-xs sm:text-sm font-open-sans truncate" 
                    style={{ color: "#696969" }}
                  >
                    {card.title}
                  </div>
                  <div className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm mt-1">
                    <span className="font-bold text-black">₹{card.price}</span>
                  </div>
                </div>

              </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Right Arrow */}
        <button
          onClick={handleNext}
          disabled={startIdx >= cards.length - cardsPerView}
          className="absolute right-0 -translate-x-1/2 top-1/2 -translate-y-1/2 z-10 flex items-center justify-center bg-white/80 rounded-full shadow-md w-8 h-8 sm:w-10 sm:h-10 border border-gray-200 hover:bg-white transition disabled:opacity-50"
          style={{ right: "2rem" }}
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
      <div className="flex justify-center mt-4 sm:mt-6 gap-2">
        {Array.from(
          { length: cards.length - cardsPerView + 1 },
          (_, i) => (
            <span
              key={i}
              onClick={() => handleDotClick(i)}
              className={`w-2 h-2 rounded-full cursor-pointer transition-colors ${
                startIdx === i ? "bg-[#223C7C]" : "bg-gray-300"
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          )
        )}
      </div>
    </div>
  );
}
