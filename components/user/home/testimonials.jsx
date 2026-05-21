"use client";
import React, { useEffect, useRef, useState, memo } from "react";
import Image from "next/image";

const testimonials = [
  {
    name: "Rahul Sharma",
    title: "Retail Head, Fabwear India",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    rating: 5,
    text: "Aeromen's consistent quality and timely delivery have truly set them apart.",
  },
  {
    name: "Vikram Mehta",
    title: "Procurement Manager, StyleKart",
    avatar: "https://randomuser.me/api/portraits/men/33.jpg",
    rating: 4,
    text: "Top-quality fabric and stitching from Aeromen have reduced returns and boosted satisfaction.",
  },
  {
    name: "Pooja Desai",
    title: "Freelance Fashion Designer",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
    rating: 5,
    text: "Aeromen brings my custom designs to life with reliable, flexible support.",
  },
  {
    name: "Ankit Rajput",
    title: "Founder, The Local Wardrobe",
    avatar: "https://randomuser.me/api/portraits/men/45.jpg",
    rating: 4,
    text: "Their scale and quality helped us launch smoothly—we're already planning our next big order.",
  },
  {
    name: "Sneha Iyer",
    title: "UX & Visual Merchandising Consultant",
    avatar: "https://randomuser.me/api/portraits/women/46.jpg",
    rating: 5,
    text: "Aeromen's premium finish and dependable service elevate our brand experience.",
  },
];

const STAR_COLOR = "#4EA62F";
const CARD_WIDTH_DESKTOP = 610;
const CARD_GAP_DESKTOP = 24;
const CARD_GAP_MOBILE = 24;

const StarRating = memo(({ rating, isMobile }) => (
  <div className="flex items-center gap-1">
    {[...Array(5)].map((_, i) => (
      <svg
        key={i}
        width={isMobile ? 12 : 16}
        height={isMobile ? 12 : 16}
        viewBox="0 0 20 20"
        className={isMobile ? "" : "md:w-5 md:h-5"}
        fill={i < rating ? STAR_COLOR : "#fff"}
        fillOpacity={i < rating ? 1 : 0.3}
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M10 15.27L16.18 19l-1.64-7.03L20 7.24l-7.19-.61L10 0 7.19 6.63 0 7.24l5.46 4.73L3.82 19z" />
      </svg>
    ))}
  </div>
));
StarRating.displayName = "StarRating";

const TestimonialCard = memo(({ testimonial, isMobile }) => {
  const cardStyle = {
    background: "rgba(255,255,255,0.08)",
    borderRadius: 20,
    boxSizing: "border-box",
    ...(isMobile
      ? {
          width: "92vw",
          maxWidth: "260px",
          minWidth: "180px",
          height: "auto",
          minHeight: "120px",
        }
      : {
          width: `${CARD_WIDTH_DESKTOP}px`,
          minWidth: `${CARD_WIDTH_DESKTOP}px`,
          maxWidth: `${CARD_WIDTH_DESKTOP}px`,
          height: "240px",
          minHeight: "240px",
          maxHeight: "240px",
        }),
  };

  return (
    <div
      className={`flex flex-col items-start ${
        isMobile ? "gap-0.5 p-1.5" : "gap-2 p-4"
      } md:gap-3 md:p-6`}
      style={cardStyle}
    >
      <div className="flex items-center justify-between w-full">
        <div
          className={`flex items-center ${
            isMobile ? "gap-0.5" : "gap-2"
          } md:gap-3`}
        >
          <Image
            src={testimonial.avatar}
            alt={testimonial.name}
            width={isMobile ? 20 : 40}
            height={isMobile ? 20 : 40}
            className={`${
              isMobile ? "w-5 h-5" : "w-8 h-8"
            } md:w-10 md:h-10 rounded-full object-cover border-2 border-white flex-shrink-0`}
            loading="lazy"
          />
          <div className="min-w-0">
            <div
              className={`${
                isMobile ? "text-[10px]" : "text-sm"
              } text-white font-semibold md:text-base truncate`}
            >
              {testimonial.name}
            </div>
            <div
              className={`${
                isMobile ? "text-[8px]" : "text-xs"
              } text-gray-300 md:text-sm truncate`}
            >
              {testimonial.title}
            </div>
          </div>
        </div>
        <div className="flex-shrink-0">
          <StarRating rating={testimonial.rating} isMobile={isMobile} />
        </div>
      </div>

      <div
        className={`${
          isMobile ? "text-xs" : "text-lg"
        } md:text-4xl font-extrabold leading-none`}
        style={{ color: STAR_COLOR, fontFamily: "serif" }}
      >
        &ldquo;
      </div>

      <div
        className={`${
          isMobile ? "text-[9px] line-clamp-2 overflow-hidden" : "text-xs"
        } text-white md:text-sm leading-relaxed flex-1`}
      >
        {testimonial.text}
      </div>
    </div>
  );
});
TestimonialCard.displayName = "TestimonialCard";

const ContinuousMarqueeRow = memo(({ testimonials, reverse = false }) => {
  // Purely CSS-driven infinite marquee! No window listeners, no RAF loops, no state updates.
  // We duplicate the testimonials exactly twice so it wraps seamlessly in translateX(-50%).
  const marqueeTestimonials = [...testimonials, ...testimonials];

  return (
    <div className="overflow-hidden w-full flex justify-start relative select-none">
      <div
        className={`flex gap-6 max-sm:gap-4 ${
          reverse ? "animate-marquee-right" : "animate-marquee-left"
        }`}
        style={{ width: "max-content" }}
      >
        {marqueeTestimonials.map((testimonial, i) => (
          <React.Fragment key={`${testimonial.name}-${i}`}>
            {/* Responsive display handled by CSS rather than JS state for maximum performance and zero hydration layout shift */}
            <div className="hidden md:block">
              <TestimonialCard testimonial={testimonial} isMobile={false} />
            </div>
            <div className="block md:hidden">
              <TestimonialCard testimonial={testimonial} isMobile={true} />
            </div>
          </React.Fragment>
        ))}
      </div>
    </div>
  );
});
ContinuousMarqueeRow.displayName = "ContinuousMarqueeRow";

export default function Testimonials() {
  return (
    <section className="flex flex-col items-center justify-center w-full py-8 md:py-16 bg-[#021137]">
      <div className="flex flex-col items-center gap-3 px-4 md:gap-4 md:px-0 max-w-2xl">
        <h2 className="text-white text-xl md:text-3xl font-bold text-center">
          What Retailers Say About Us
        </h2>
        <p className="text-gray-300 text-sm md:text-base text-center">
          Hear the trusted feedback from customers who have put their faith in us
        </p>
      </div>

      <div className="flex flex-col justify-center items-center gap-4 md:gap-8 mt-6 md:mt-12 w-full">
        <ContinuousMarqueeRow
          testimonials={testimonials
            .slice(0, 3)
            .concat(testimonials.slice(3, 5))}
        />
        <ContinuousMarqueeRow
          testimonials={testimonials.slice(2).concat(testimonials.slice(0, 2))}
          reverse
        />
      </div>
    </section>
  );
}