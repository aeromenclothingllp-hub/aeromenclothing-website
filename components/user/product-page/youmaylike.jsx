"use client";
import React, { useState, useRef, useEffect } from "react";

const cards = [
  {
    id: 1,
    image: "/home-image1.jpg",
    title: "Men's Beige All Over Printed T-shirt",
    price: 599,
    originalPrice: 799,
    discount: "12%off",
  },
  {
    id: 2,
    image: "/home-image2.jpg",
    title: "Men's Blue Casual Shirt",
    price: 599,
    originalPrice: 799,
    discount: "12%off",
  },
  {
    id: 3,
    image: "/home-image3.jpg",
    title: "Men's White Striped Shirt",
    price: 599,
    originalPrice: 799,
    discount: "12%off",
  },
  {
    id: 4,
    image: "/home-image1.jpg",
    title: "Men's Pink Striped Shirt",
    price: 599,
    originalPrice: 799,
    discount: "12%off",
  },
  {
    id: 5,
    image: "/home-image2.jpg",
    title: "Men's Green Casual Shirt",
    price: 599,
    originalPrice: 799,
    discount: "12%off",
  },
  {
    id: 6,
    image: "/home-image3.jpg",
    title: "Men's Black All Over Printed T-shirt",
    price: 599,
    originalPrice: 799,
    discount: "12%off",
  },
  {
    id: 7,
    image: "/home-image1.jpg",
    title: "Men's Maroon Shirt",
    price: 599,
    originalPrice: 799,
    discount: "12%off",
  },
  {
    id: 8,
    image: "/home-image2.jpg",
    title: "Men's Grey Casual Shirt",
    price: 599,
    originalPrice: 799,
    discount: "12%off",
  },
];

const CARDS_PER_VIEW = 4;

// Responsive cards per view
function getCardsPerView() {
  if (typeof window !== 'undefined') {
    if (window.innerWidth < 640) return 1;
    if (window.innerWidth < 1024) return 2;
  }
  return 4;
}

export default function YouMayLike() {
  const [startIdx, setStartIdx] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(CARDS_PER_VIEW);
  const scrollContainerRef = useRef(null);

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
            <div
              key={card.id}
              className="flex flex-col shadow-md border border-gray-200 rounded-[12px] bg-white snap-center"
              style={{
                width: "clamp(180px, 45vw, 307px)",
                minWidth: "clamp(180px, 45vw, 307px)",
                flexShrink: 0,
              }}
            >
              {/* Card Image */}
              <div
                className="w-full"
                style={{
                  height: "clamp(200px, 50vw, 338px)",
                  alignSelf: "stretch",
                  borderRadius: "12px 12px 0px 0px",
                  background: `url(${card.image}) lightgray 50% / cover no-repeat`,
                }}
              />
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
                    style={{ color: "#696969" }}
                  >
                    {card.title}
                  </div>
                  <div className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm mt-1">
                    <span className="font-bold text-black">₹{card.price}</span>
                    <span className="line-through text-gray-400 text-xs">
                      ₹{card.originalPrice}
                    </span>
                    <span className="text-green-600 text-xs font-semibold">
                      {card.discount}
                    </span>
                  </div>
                </div>
                {/* Heart Icon */}
                <button className="bg-white rounded-full p-1 hover:bg-gray-100 transition flex-shrink-0 ml-2">
                  <svg
                    width="16"
                    height="16"
                    className="sm:w-5 sm:h-5"
                    fill="none"
                    stroke="#223C7C"
                    strokeWidth="1.5"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                  </svg>
                </button>
              </div>
            </div>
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
