"use client"
import React, { useEffect, useRef, useState } from "react";

const testimonials = [
    {
        name: "Rahul Sharma",
        title: "Retail Head, Fabwear India",
        avatar: "https://randomuser.me/api/portraits/men/32.jpg",
        rating: 5,
        text: "Aeromen Clothing's quality and consistency have impressed us. Their delivery timelines are sharp and service is dependable.",
      },
      {
        name: "Vikram Mehta",
        title: "Procurement Manager, StyleKart",
        avatar: "https://randomuser.me/api/portraits/men/33.jpg",
        rating: 4,
        text: "The fabric finish and stitching from Aeromen are top-notch. We've seen fewer returns and higher customer satisfaction.",
      },
      {
        name: "Pooja Desai",
        title: "Freelance Fashion Designer",
        avatar: "https://randomuser.me/api/portraits/women/44.jpg",
        rating: 5,
        text: "Working with Aeromen has helped me bring my custom designs to life. Their support team is responsive and flexible.",
      },
      {
        name: "Ankit Rajput",
        title: "Founder, The Local Wardrobe",
        avatar: "https://randomuser.me/api/portraits/men/45.jpg",
        rating: 4,
        text: "Aeromen's production scale and quality made our launch smooth. We're planning to double our next order!",
      },
      {
        name: "Sneha Iyer",
        title: "UX & Visual Merchandising Consultant",
        avatar: "https://randomuser.me/api/portraits/women/46.jpg",
        rating: 5,
        text: "From product samples to bulk orders, Aeromen has been reliable throughout. Their finish gives our brand a premium edge.",
      },
];

const STAR_COLOR = '#4EA62F';
const CARDS_PER_ROW = 3;
const CARD_WIDTH = 610 + 32; // desktop width + gap
const CARD_HEIGHT = 270; // desktop height

const StarRating = ({ rating }) => (
  <div className="flex items-center gap-1">
    {[...Array(5)].map((_, i) => (
      <svg
        key={i}
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill={i < rating ? STAR_COLOR : '#fff'}
        fillOpacity={i < rating ? 1 : 0.3}
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M10 15.27L16.18 19l-1.64-7.03L20 7.24l-7.19-.61L10 0 7.19 6.63 0 7.24l5.46 4.73L3.82 19z" />
      </svg>
    ))}
  </div>
);

const TestimonialCard = ({ testimonial }) => {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);
  if (!mounted) return null; // or a skeleton

  // Responsive padding and spacing
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  return (
    <div
      className="flex flex-col items-start gap-[10px] p-4 md:p-[40px]"
      style={{ 
        background: "rgba(255,255,255,0.08)", 
        borderRadius: 24,
        boxSizing: 'border-box',
        width: '95vw',
        minWidth: '95vw',
        maxWidth: 610,
        height: isMobile ? 210 : 270, // more height for mobile
        minHeight: isMobile ? 210 : 270,
        maxHeight: isMobile ? 240 : 270,
        paddingBottom: isMobile ? 28 : 40, // extra bottom padding for mobile
        paddingTop: isMobile ? 20 : 40,
        paddingLeft: isMobile ? 16 : 40,
        paddingRight: isMobile ? 16 : 40,
        // Desktop overrides
        ...(typeof window !== 'undefined' && window.innerWidth >= 768 ? {
          width: 610,
          minWidth: 610,
          maxWidth: 610,
        } : {})
      }}
    >
      <div className="flex items-center justify-between w-full mb-2">
        <div className="flex items-center gap-2 md:gap-4">
          <img
            src={testimonial.avatar}
            alt={testimonial.name}
            className="w-10 h-10 md:w-12 md:h-12 rounded-full object-cover border-2 border-white"
          />
          <div>
            <div className="text-white font-semibold text-base md:text-lg">{testimonial.name}</div>
            <div className="text-gray-300 text-xs md:text-sm">{testimonial.title}</div>
          </div>
        </div>
        <StarRating rating={testimonial.rating} />
      </div>
      <div className="text-2xl md:text-[56px] font-extrabold leading-none" style={{ color: STAR_COLOR, fontFamily: 'serif' }}>
        &ldquo;
      </div>
      <div className="text-white text-xs md:text-base leading-relaxed" style={{marginBottom: isMobile ? 8 : 0}}>{testimonial.text}</div>
    </div>
  );
};

const ContinuousMarqueeRow = ({ testimonials, reverse }) => {
  const containerRef = useRef();
  const [offset, setOffset] = useState(0);
  const [cardWidth, setCardWidth] = useState(CARD_WIDTH); // default to desktop for SSR
  const [scrollSpeed, setScrollSpeed] = useState(0.5); // default to desktop
  const totalCards = testimonials.length;
  const marqueeTestimonials = [...testimonials, ...testimonials];
  const direction = reverse ? -1 : 1;

  // Set cardWidth and scrollSpeed on client
  useEffect(() => {
    function updateCardWidthAndSpeed() {
      if (window.innerWidth < 768) {
        setCardWidth(window.innerWidth * 0.95 + 16);
        setScrollSpeed(1.3); // slightly faster for smoother, continuous movement on mobile
      } else {
        setCardWidth(CARD_WIDTH);
        setScrollSpeed(0.5); // slower for desktop
      }
    }
    updateCardWidthAndSpeed();
    window.addEventListener('resize', updateCardWidthAndSpeed);
    return () => window.removeEventListener('resize', updateCardWidthAndSpeed);
  }, []);

  const totalWidth = marqueeTestimonials.length * cardWidth;

  useEffect(() => {
    let animationFrame;
    const animate = () => {
      setOffset((prev) => {
        let next = prev + direction * scrollSpeed;
        if (direction === 1 && next >= totalCards * cardWidth) {
          return 0;
        } else if (direction === -1 && next <= -totalCards * cardWidth) {
          return 0;
        }
        return next;
      });
      animationFrame = requestAnimationFrame(animate);
    };
    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [direction, totalCards, cardWidth, scrollSpeed]);

  // Responsive gap
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

  return (
    <div className="w-full overflow-x-hidden flex justify-center min-h-0">
      <div
        ref={containerRef}
        className={`flex ${isMobile ? 'gap-3' : 'gap-8'}`}
        style={{
          width: totalWidth,
          transform: `translate3d(${-offset}px, 0, 0)`, // GPU-accelerated
          transition: 'none',
        }}
      >
        {marqueeTestimonials.map((t, i) => (
          <TestimonialCard testimonial={t} key={i + t.name} />
        ))}
      </div>
    </div>
  );
};

export default function Testimonials() {
  // Responsive vertical gap between rows
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  return (
    <section
      className="flex flex-col items-center justify-center w-full pb-12 md:pb-24 min-h-0"
      style={{ background: '#223C7C', flexShrink: 0 }}
    >
      <div className="flex flex-col items-center gap-4 px-4 md:px-0" style={{ width: "100%", maxWidth: 622 }}>
        <h2 className="text-white text-2xl md:text-4xl font-bold text-center mt-8 md:mt-12">
          What Retailers Say About Us
        </h2>
        <p className="text-gray-300 text-sm md:text-base text-center">
          Hear the trusted feedback from customers who have put their faith in us
        </p>
      </div>
      <div
        className={`flex flex-col justify-center items-center ${isMobile ? 'gap-5 mt-6' : 'gap-[60px] mt-16'} w-full min-h-0`}
      >
        <ContinuousMarqueeRow testimonials={testimonials.slice(0, 3).concat(testimonials.slice(3, 5))} />
        <ContinuousMarqueeRow testimonials={testimonials.slice(2).concat(testimonials.slice(0, 2))} reverse />
      </div>
    </section>
  );
}
