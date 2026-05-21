"use client";
import React, { useState, useRef, useEffect, useCallback } from "react";
import Link from "next/link";

const CARDS_PER_VIEW = 4;
const FALLBACK_IMAGE = "/home-image1.jpg";
const RANDOM_LIMIT = 8;
const FETCH_LIMIT = 100; // Fetch more to account for filtering

// Responsive cards per view
function getCardsPerView() {
  if (typeof window !== 'undefined') {
    if (window.innerWidth < 640) return 1;
    if (window.innerWidth < 1024) return 2;
  }
  return 4;
}

// Memoized card rendering component for the carousel
const YouMayLikeCard = React.memo(({ card, hasError, onError }) => {
  return (
    <Link href={`/ProductPage/${card.id}`} tabIndex={0}>
      <div className="flex-shrink-0 snap-start" style={{ width: "clamp(200px, 20vw, 280px)" }}>
        {/* Card Image */}
        <div
          className="w-full relative overflow-hidden"
          style={{
            height: "clamp(240px, 60vw, 400px)",
            borderRadius: "12px 12px 0px 0px",
            aspectRatio: "1/1",
          }}
        >
          {hasError ? (
            <div className="w-full h-full bg-gray-200 flex items-center justify-center">
              <span className="text-gray-500 text-sm">Image Unavailable</span>
            </div>
          ) : (
            <img
              src={card.image}
              alt={card.title || "Product"}
              className="w-full h-full object-cover"
              style={{ objectPosition: "center" }}
              onError={onError}
              loading="lazy"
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
              className="text-sm sm:text-base font-medium text-[#021137] mb-0.5 break-words leading-snug"
              title={card.title}
              style={{ wordBreak: "break-word" }}
            >
              {card.title}
            </div>
            <div className="flex items-center gap-1 sm:gap-2 text-sm sm:text-base mt-1">
              <span className="font-bold text-black">₹{card.price}</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
});

YouMayLikeCard.displayName = "YouMayLikeCard";

export default function YouMayLike({ category, excludeId }) {
  const [cards, setCards] = useState([]);
  const [startIdx, setStartIdx] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(getCardsPerView());
  const [imageErrors, setImageErrors] = useState({});
  const scrollContainerRef = useRef(null);

  const pickYouMayLike = useCallback((arr) => {
    // Normalize category for comparison
    const normalizedCategory = category?.toLowerCase().trim();
    
    // First, try to get related products by category
    const filtered = arr.filter((p) => {
      // Case-insensitive category matching
      const pCategory = (p.category || p.type || p.sleeve || "").toLowerCase().trim();
      const inCategory = normalizedCategory
        ? pCategory.includes(normalizedCategory) || normalizedCategory.includes(pCategory)
        : true;
      
      // Exclude the current product
      const notExcluded = excludeId
        ? p.id !== excludeId && p.itemCode !== excludeId
        : true;
      
      return inCategory && notExcluded;
    });

    // Start with related products, but ensure minimum of 8
    let pool = filtered.length > 0 ? filtered : [];
    
    // If we don't have enough products, add more from the general pool
    if (pool.length < 8) {
      const remaining = arr.filter((p) => {
        const notExcluded = excludeId
          ? p.id !== excludeId && p.itemCode !== excludeId
          : true;
        return notExcluded && !pool.some(fp => fp.id === p.id && fp.itemCode === p.itemCode);
      });
      pool = [...pool, ...remaining];
    }
    
    // Return up to RANDOM_LIMIT products, but ensure minimum of 8
    const finalProducts = (pool || []).slice(0, RANDOM_LIMIT);
    
    return finalProducts.map((p, i) => {
      const price =
        p.price || (p.sizes && p.sizes[0]?.price) || 599;
      return {
        id: p.id || p.itemCode || i,
        image: p.image || p.mainImage || (p.images && p.images[0]) || FALLBACK_IMAGE,
        title: p.title || p.name || p.item_name || p.itemName || p.website || "Product",
        price,
      };
    });
  }, [category, excludeId]);

  // Fetch recommended products (cached by API)
  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        const res = await fetch(
          `/api/products?random=1&limit=${FETCH_LIMIT}`,
          { signal: controller.signal }
        );
        if (!res.ok) throw new Error("fetch failed");
        const data = await res.json();
        const products = data.products || [];
        setCards(pickYouMayLike(products));
      } catch {
        setCards([]); // silent fail -> empty list
      }
    }

    load();
    return () => controller.abort();
  }, [pickYouMayLike]);

  // Responsive cards-per-view
  useEffect(() => {
    const handler = () => setCardsPerView(getCardsPerView());
    handler();
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);

  const handlePrev = useCallback(() => setStartIdx((prev) => Math.max(0, prev - 1)), []);
  
  const handleNext = useCallback(() =>
    setStartIdx((prev) =>
      prev < Math.max(0, cards.length - cardsPerView) ? prev + 1 : prev
    ), [cards.length, cardsPerView]);

  const handleDotClick = useCallback((idx) => setStartIdx(idx), []);

  const handleImageError = useCallback((cardId) =>
    setImageErrors((prev) => ({ ...prev, [cardId]: true })), []);

  // Scroll to active card
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;
    const card = container.children[startIdx];
    if (!card) return;
    const cardWidth = card.offsetWidth;
    const gap = 16;
    container.scrollTo({
      left: startIdx * (cardWidth + gap),
      behavior: "smooth",
    });
  }, [startIdx, cardsPerView]);

  // Sync dots on manual scroll (mobile)
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;
    let t;
    const handleScroll = () => {
      clearTimeout(t);
      t = setTimeout(() => {
        const first = container.children[0];
        if (!first) return;
        const cardWidth = first.offsetWidth;
        const gap = 16;
        const newIdx = Math.round(container.scrollLeft / (cardWidth + gap));
        if (newIdx !== startIdx) setStartIdx(newIdx);
      }, 120);
    };
    container.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      clearTimeout(t);
      container.removeEventListener("scroll", handleScroll);
    };
  }, [startIdx, cardsPerView]);

  const dotCount = Math.max(1, cards.length - cardsPerView + 1);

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
          className="absolute top-1/2 -translate-y-1/2 z-10 flex items-center justify-center bg-white/80 rounded-full shadow-md w-8 h-8 sm:w-10 sm:h-10 border border-gray-200 hover:bg-white transition disabled:opacity-50"
          style={{ left: "-3rem" }}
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
            <YouMayLikeCard
              key={card.id}
              card={card}
              hasError={!!imageErrors[card.id]}
              onError={() => handleImageError(card.id)}
            />
          ))}
        </div>

        {/* Right Arrow */}
        <button
          onClick={handleNext}
          disabled={startIdx >= cards.length - cardsPerView}
          className="absolute top-1/2 -translate-y-1/2 z-10 flex items-center justify-center bg-white/80 rounded-full shadow-md w-8 h-8 sm:w-10 sm:h-10 border border-gray-200 hover:bg-white transition disabled:opacity-50"
          style={{ right: "-3rem" }}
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
        {Array.from({ length: dotCount }, (_, i) => (
          <span
            key={i}
            onClick={() => handleDotClick(i)}
            className={`w-2 h-2 rounded-full cursor-pointer transition-colors ${
              startIdx === i ? "bg-[#223C7C]" : "bg-gray-300"
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
