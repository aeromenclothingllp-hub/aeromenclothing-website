"use client";
import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";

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

export default function Days365() {
  const [startIdx, setStartIdx] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(CARDS_PER_VIEW);
  const scrollContainerRef = useRef(null);

  // Custom scrollbar state
  const [scrollbarWidth, setScrollbarWidth] = useState(0);
  const [scrollbarLeft, setScrollbarLeft] = useState(0);

  useEffect(() => {
    function handleResize() {
      setCardsPerView(getCardsPerView());
    }
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const totalCards = cards.length + 1;

  const handlePrev = () => {
    setStartIdx((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setStartIdx((prev) =>
      prev < totalCards - cardsPerView ? prev + 1 : prev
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

  // Update scrollbar on scroll and resize
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    function updateScrollbar() {
      const visibleWidth = container.offsetWidth;
      const totalWidth = container.scrollWidth;
      const scrollLeft = container.scrollLeft;
      // Use the width of the scrollbar container (max 600px)
      const scrollbarContainer = container.parentElement.nextSibling;
      const scrollbarTrackWidth = 600; // max-w-[600px]
      const barWidth = (visibleWidth / totalWidth) * scrollbarTrackWidth;
      const maxBarLeft = scrollbarTrackWidth - barWidth;
      const barLeft = Math.min((scrollLeft / (totalWidth - visibleWidth)) * maxBarLeft, maxBarLeft);
      setScrollbarWidth(barWidth);
      setScrollbarLeft(isNaN(barLeft) ? 0 : barLeft);
    }

    updateScrollbar();
    container.addEventListener('scroll', updateScrollbar);
    window.addEventListener('resize', updateScrollbar);
    return () => {
      container.removeEventListener('scroll', updateScrollbar);
      window.removeEventListener('resize', updateScrollbar);
    };
  }, [cardsPerView]);

  // Drag to scroll
  const isDragging = useRef(false);
  const dragStartX = useRef(0);
  const dragStartScroll = useRef(0);

  const handleScrollbarMouseDown = (e) => {
    isDragging.current = true;
    dragStartX.current = e.clientX;
    dragStartScroll.current = scrollContainerRef.current.scrollLeft;
    document.body.style.userSelect = 'none';
  };

  useEffect(() => {
    function handleMouseMove(e) {
      if (!isDragging.current) return;
      const container = scrollContainerRef.current;
      const visibleWidth = container.offsetWidth;
      const totalWidth = container.scrollWidth;
      const dx = e.clientX - dragStartX.current;
      const scrollableWidth = visibleWidth - scrollbarWidth;
      const scrollRatio = dx / scrollableWidth;
      container.scrollLeft = dragStartScroll.current + scrollRatio * (totalWidth - visibleWidth);
    }
    function handleMouseUp() {
      isDragging.current = false;
      document.body.style.userSelect = '';
    }
    if (isDragging.current) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [scrollbarWidth]);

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
        365 Days Available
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
        Store range that never ends
      </p>
      {/* Carousel */}
      <div className="relative flex items-center w-full">
        {/* Left Arrow */}
        <button
          onClick={handlePrev}
          disabled={startIdx === 0}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 flex items-center justify-center bg-white/80 rounded-full shadow-md w-7 h-7 sm:w-8 sm:h-8 md:w-10 md:h-10 border border-gray-200 hover:bg-white transition disabled:opacity-50"
          style={{ left: '0.25rem' }}
          aria-label="Previous"
        >
          <svg
            width="18"
            height="18"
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
          style={{ paddingLeft: "1.5rem", paddingRight: "1.5rem" }}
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
          
          {/* Show More Link */}
          <div
            className="flex flex-col items-center justify-center shadow-md border border-gray-200 rounded-[12px] bg-white snap-center hover:shadow-lg transition-shadow cursor-pointer"
            style={{
              width: "clamp(180px, 45vw, 307px)",
              minWidth: "clamp(180px, 45vw, 307px)",
              height: "clamp(270px, 68vw, 420px)",
              flexShrink: 0,
            }}
          >
            <Link href="/ProductPage" className="flex flex-col items-center justify-center h-full w-full p-4 text-center">
              <div className="mb-4">
                <svg
                  width="48"
                  height="48"
                  className="sm:w-12 sm:h-12"
                  fill="none"
                  stroke="#223C7C"
                  strokeWidth="1.5"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </div>
              <h3 
                className="font-bold mb-2"
                style={{
                  color: "#223C7C",
                  fontFamily: "Montserrat, sans-serif",
                  fontSize: "clamp(16px, 3vw, 20px)",
                }}
              >
                Show More
              </h3>
              <p 
                className="text-sm"
                style={{
                  color: "#696969",
                  fontFamily: '"Open Sans", sans-serif',
                  fontSize: "clamp(12px, 2.5vw, 14px)",
                }}
              >
                Explore our complete collection
              </p>
            </Link>
          </div>
        </div>

        {/* Right Arrow */}
        <button
          onClick={handleNext}
          disabled={startIdx >= totalCards - cardsPerView}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 flex items-center justify-center bg-white/80 rounded-full shadow-md w-7 h-7 sm:w-8 sm:h-8 md:w-10 md:h-10 border border-gray-200 hover:bg-white transition disabled:opacity-50"
          style={{ right: '0.25rem' }}
          aria-label="Next"
        >
          <svg
            width="18"
            height="18"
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

      {/* Custom scrollbar below carousel */}
      <div className="w-full max-w-[600px] mt-4 sm:mt-6 mx-auto relative h-3 flex items-center">
        <div
          className="bg-gray-200 rounded-full w-full h-1 relative"
          style={{ overflow: 'hidden' }}
        >
          <div
            className="bg-[#223C7C] rounded-full h-1 absolute top-0 cursor-pointer transition-colors"
            style={{
              width: `${scrollbarWidth}px`,
              left: `${scrollbarLeft}px`,
            }}
            onMouseDown={handleScrollbarMouseDown}
          />
        </div>
      </div>
    </div>
  );
}
