"use client";
import React, { useState, useRef, useEffect, useCallback } from "react";
import Link from "next/link";

// Memoized ProductCard component to optimize rendering
const ProductCard = React.memo(({ card, hasError, onError }) => {
  return (
    <Link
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
        className="w-full overflow-hidden relative bg-gray-50"
        style={{
          height: "clamp(240px, 60vw, 400px)",
          alignSelf: "stretch",
          borderRadius: "12px 12px 0px 0px",
          aspectRatio: "1/1",
        }}
      >
        {hasError ? (
          <div className="w-full h-full bg-gray-200 flex items-center justify-center">
            <span className="text-gray-500 text-sm font-semibold">
              Image Unavailable
            </span>
          </div>
        ) : (
          <img
            src={card.image}
            alt={card.title}
            className="w-full h-full object-cover"
            loading="lazy"
            decoding="async"
            style={{
              objectFit: "cover",
              objectPosition: "center",
            }}
            onError={onError}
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
            className="h-3 sm:h-3.5 mb-1 object-contain"
            loading="lazy"
          />
          <div
            className="text-sm sm:text-base font-medium text-[#021137] mb-0.5 break-words leading-snug"
            title={card.title}
            style={{ wordBreak: "break-word" }}
          >
            {card.title}
          </div>
          <div className="flex items-center gap-1 sm:gap-2 text-sm sm:text-base mt-1">
            <span className="font-bold" style={{ color: "#021137" }}>
              ₹{card.price}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
});

ProductCard.displayName = "ProductCard";

export default function TopPicks() {
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [startIdx, setStartIdx] = useState(0);
  const scrollContainerRef = useRef(null);
  const [cardsPerView, setCardsPerView] = useState(4);
  const [imageErrors, setImageErrors] = useState({});

  // Single useEffect for responsive detection with inline debounce
  useEffect(() => {
    let timeoutId;
    const handleResize = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        const mobile = window.innerWidth < 640;
        setCardsPerView(mobile ? 1 : 4);
      }, 150);
    };

    // Initial check
    const mobile = window.innerWidth < 640;
    setCardsPerView(mobile ? 1 : 4);

    window.addEventListener("resize", handleResize);
    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // Optimized product fetch with server-side randomization
  useEffect(() => {
    async function fetchProducts() {
      try {
        const res = await fetch("/api/products?limit=8&random=true&segment=toppicks", {
          headers: {
            "Cache-Control": "public, max-age=300",
          },
        });

        if (!res.ok) throw new Error();
        const data = await res.json();

        const products = data.products.map((p, i) => ({
          id: p.id || p.itemCode || i,
          image: p.image || `/api/images/${p.itemCode || p.id}`,
          title: p.title || p.name || p.item_name || p.itemName || p.website || "Product",
          price: p.price || (p.sizes && p.sizes[0]?.price) || 599,
          originalPrice:
            p.originalPrice ||
            (p.sizes && p.sizes[0]?.price
              ? Math.round((p.sizes[0].price || 599) * 1.2)
              : 799),
          discount: p.discount || "12%off",
        }));

        setCards(products);
        setLoading(false);
      } catch (error) {
        console.error("Failed to fetch products:", error);
        setCards([]);
        setLoading(false);
      }
    }

    fetchProducts();
  }, []);

  const totalCards = cards.length + 1; // +1 for Show More card

  const handlePrev = useCallback(() => {
    setStartIdx((prev) => Math.max(0, prev - 1));
  }, []);

  const handleNext = useCallback(() => {
    setStartIdx((prev) =>
      prev < totalCards - cardsPerView ? prev + 1 : prev
    );
  }, [totalCards, cardsPerView]);

  const handleDotClick = useCallback((idx) => {
    setStartIdx(idx);
  }, []);

  const handleImageError = useCallback((cardId) => {
    setImageErrors((prev) => ({ ...prev, [cardId]: true }));
  }, []);

  // Scroll handling with rAF
  useEffect(() => {
    if (scrollContainerRef.current && cards.length > 0) {
      const container = scrollContainerRef.current;
      requestAnimationFrame(() => {
        const card = container.children[startIdx];
        if (card) {
          const cardWidth = card.offsetWidth;
          const gap = 16;
          const scrollAmount = startIdx * (cardWidth + gap);
          container.scrollTo({
            left: scrollAmount,
            behavior: "smooth",
          });
        }
      });
    }
  }, [startIdx, cardsPerView, cards.length]);

  // Sync dots with scroll using passive scroll listener
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container || cards.length === 0) return;

    let scrollTimeout;
    const handleScroll = () => {
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        if (container.children.length === 0) return;

        const cardWidth = container.children[0].offsetWidth;
        const gap = 16;
        const scrollLeft = container.scrollLeft;
        const newStartIdx = Math.round(scrollLeft / (cardWidth + gap));
        const maxIndex = Math.max(0, totalCards - cardsPerView);
        const clampedIndex = Math.max(0, Math.min(newStartIdx, maxIndex));

        if (clampedIndex !== startIdx) {
          setStartIdx(clampedIndex);
        }
      }, 150);
    };

    container.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      clearTimeout(scrollTimeout);
      container.removeEventListener("scroll", handleScroll);
    };
  }, [startIdx, cardsPerView, cards.length]);

  // Show loading skeleton
  if (loading) {
    return (
      <div className="flex flex-col items-center mx-auto relative w-full max-w-[1447px] px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <h2
          className="font-bold mb-1 sm:mb-2 text-center"
          style={{
            color: "#021137",
            fontFamily: "var(--font-montserrat), Montserrat, sans-serif",
            fontSize: "clamp(24px, 4vw, 36px)",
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
            fontFamily: "var(--font-open-sans), sans-serif",
            fontSize: "clamp(14px, 2.5vw, 16px)",
          }}
        >
          styles that sell quickly and quality that sticks.
        </p>
        <div className="flex gap-4 w-full overflow-hidden">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="animate-pulse bg-gray-200 rounded-[12px]"
              style={{
                width: "clamp(180px, 45vw, 307px)",
                height: "clamp(270px, 68vw, 420px)",
                flexShrink: 0,
              }}
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center mx-auto relative w-full max-w-[1447px] px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Heading */}
      <h2
        className="font-bold mb-1 sm:mb-2 text-center"
        style={{
          color: "#021137",
          fontFamily: "var(--font-montserrat), Montserrat, sans-serif",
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
          fontFamily: "var(--font-open-sans), sans-serif",
          fontSize: "clamp(14px, 2.5vw, 16px)",
        }}
      >
        styles that sell quickly and quality that sticks.
      </p>

      {/* Carousel */}
      <div className="relative flex items-center w-full">
        <div
          ref={scrollContainerRef}
          className="flex gap-4 w-full overflow-x-auto snap-x snap-mandatory scrollbar-hide"
          style={{ scrollBehavior: "smooth" }}
        >
          {cards.map((card) => (
            <ProductCard
              key={card.id}
              card={card}
              hasError={!!imageErrors[card.id]}
              onError={() => handleImageError(card.id)}
            />
          ))}

          {/* Show More Card */}
          <Link href="/collections">
            <div
              className="flex flex-col items-center justify-center shadow-md border border-gray-200 rounded-[12px] bg-white snap-center hover:shadow-lg transition-shadow cursor-pointer"
              style={{
                width: "clamp(180px, 45vw, 307px)",
                minWidth: "clamp(180px, 45vw, 307px)",
                height: "calc(clamp(240px, 60vw, 400px) + clamp(70px, 18vw, 82px))",
                flexShrink: 0,
              }}
            >
              <div className="mb-2 sm:mb-4">
                <svg
                  width="32"
                  height="32"
                  className="sm:w-12 sm:h-12"
                  fill="none"
                  stroke="#223C7C"
                  strokeWidth="1.5"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </div>
              <div className="flex items-center gap-1 mb-1">
                <h3
                  className="font-bold"
                  style={{
                    color: "#223C7C",
                    fontFamily: "Montserrat, sans-serif",
                    fontSize: "clamp(14px, 3vw, 20px)",
                  }}
                >
                  Show More
                </h3>
                <svg width="16" height="16" fill="none" stroke="#223C7C" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M9 5l7 7-7 7" />
                </svg>
              </div>
              <p
                className="text-center px-2"
                style={{
                  color: "#696969",
                  fontFamily: "var(--font-open-sans), sans-serif",
                  fontSize: "clamp(10px, 2.2vw, 14px)",
                }}
              >
                Explore our complete collection
              </p>
            </div>
          </Link>
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={handlePrev}
          disabled={startIdx === 0}
          className="absolute left-0 sm:left-4 top-1/2 -translate-y-1/2 z-10 flex items-center justify-center bg-white/80 rounded-full shadow-md w-8 h-8 sm:w-10 sm:h-10 border border-gray-200 hover:bg-white transition disabled:opacity-50 cursor-pointer"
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

        <button
          onClick={handleNext}
          disabled={startIdx >= totalCards - cardsPerView}
          className="absolute right-0 sm:right-4 top-1/2 -translate-y-1/2 z-10 flex items-center justify-center bg-white/80 rounded-full shadow-md w-8 h-8 sm:w-10 sm:h-10 border border-gray-200 hover:bg-white transition disabled:opacity-50 cursor-pointer"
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
        {totalCards > cardsPerView &&
          Array.from({
            length: Math.max(1, totalCards - cardsPerView + 1),
          }).map((_, idx) => (
            <span
              key={idx}
              onClick={() => handleDotClick(idx)}
              className={`w-2 h-2 rounded-full cursor-pointer transition-colors ${
                startIdx === idx ? "bg-[#021137]" : "bg-gray-300"
              }`}
            />
          ))}
      </div>

      {/* MOQ and Button */}
      <div className="flex flex-col items-center w-full mt-2 px-4">
        <div
          className="text-center mb-2 font-medium"
          style={{
            color: "#021137",
            fontFamily: "var(--font-open-sans), sans-serif",
            fontSize: "clamp(12px, 2.5vw, 14px)",
          }}
        >
          MOQ 200 pcs 7-day delivery (on ready stock)
        </div>
        <Link href="/collections">
          <button
            className="flex justify-center items-center gap-2 text-white font-semibold cursor-pointer hover:bg-[#03226a] transition-colors"
            style={{
              width: "clamp(150px, 30vw, 187px)",
              height: "clamp(35px, 6vw, 41px)",
              padding: 10,
              borderRadius: 6,
              background: "#021137",
              fontSize: "clamp(12px, 2.5vw, 14px)",
              fontFamily: "var(--font-montserrat), Montserrat, sans-serif",
              fontWeight: 600,
            }}
          >
            Shop Now
          </button>
        </Link>
      </div>
    </div>
  );
}
