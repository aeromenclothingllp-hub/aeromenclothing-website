"use client";
import React, { useState, useEffect, useRef } from "react";

const timelineData = [
  {
    year: 1991,
    img: "1991img.jpg",
    heading: "Tailoring Shop Starts",
    caption:
      "In a small one-room workshop, Mohanlal Prajapati began stitching shirts with a single sewing machine. His focus on perfect fits and honest craftsmanship quickly gained local trust. Each shirt carried precision, and every measurement marked a dream. From the very beginning, quality—not quantity—defined his work.",
  },
  {
    year: 2009,
    img: "home-image1.jpg",
    heading: "Expansion & Growth",
    caption:
      "Aeromen expanded its operations, investing in modern machinery and a larger team. The brand's reputation for quality and reliability began to spread beyond the local market.",
  },
  {
    year: 2016,
    img: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=800&q=80",
    heading: "Nationwide Delivery",
    caption:
      "With a robust distribution network, Aeromen started delivering shirts across India, becoming a trusted name in B2B apparel manufacturing.",
  },
  {
    year: 2025,
    img: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=800&q=80",
    heading: "Future Vision",
    caption:
      "Aeromen continues to innovate, focusing on sustainability and technology to shape the future of apparel manufacturing in India.",
  },
];

const JourneyTimeline = () => {
  const [selected, setSelected] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const intervalRef = useRef(null);
  
  // Safely get current data with fallback
  const data = timelineData[selected] || timelineData[0];

  // Auto-advance timeline every 5 seconds
  useEffect(() => {
    if (!isPaused) {
      intervalRef.current = setInterval(() => {
        setSelected(prevSelected => {
          const nextIndex = (prevSelected + 1) % timelineData.length;
          handleTransition(nextIndex);
          return prevSelected; // Don't update here, let handleTransition do it
        });
      }, 15000); // 15 seconds timeout
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isPaused]);

  // Smooth transition handler
  const handleTransition = (newIndex) => {
    if (newIndex < 0 || newIndex >= timelineData.length) return;
    
    setIsTransitioning(true);
    setTimeout(() => {
      setSelected(newIndex);
      setTimeout(() => {
        setIsTransitioning(false);
      }, 300); // Wait for fade-in animation
    }, 300); // Wait for fade-out animation
  };

  // Pause auto-advance when user hovers over timeline
  const handleTimelineHover = () => {
    setIsPaused(true);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
  };

  // Resume auto-advance when user leaves timeline
  const handleTimelineLeave = () => {
    setIsPaused(false);
  };

  // Manual selection handler
  const handleManualSelection = (idx) => {
    if (idx !== selected && idx >= 0 && idx < timelineData.length) {
      handleTransition(idx);
      // Reset the timer when user manually selects
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }
  };

  // Auto-advance with proper transition
  const autoAdvance = () => {
    const nextIndex = (selected + 1) % timelineData.length;
    handleTransition(nextIndex);
  };

  // Update the auto-advance effect
  useEffect(() => {
    if (!isPaused) {
      intervalRef.current = setInterval(autoAdvance, 15000);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isPaused, selected]); // Include selected in dependencies

  return (
    <div className="flex flex-col items-center w-full px-4 sm:px-6 lg:px-0">
      {/* Image with smooth transition */}
      <div className="w-full max-w-[767px] h-[200px] sm:h-[250px] md:h-[300px] lg:h-[365px] bg-[#D9D9D9] rounded-[10px] mb-6 sm:mb-8 overflow-hidden flex items-center justify-center relative mx-auto">
        <img
          src={data.img}
          alt={data.heading}
          className={`w-full h-full object-cover timeline-image transition-opacity duration-300 ease-in-out ${
            isTransitioning ? 'opacity-0' : 'opacity-100'
          }`}
          onError={(e) => {
            // Fallback for broken images
            e.target.style.display = 'none';
          }}
        />
      </div>
      
      {/* Text below image with smooth transition */}
      <div className={`w-full text-center mb-6 sm:mb-8 transition-opacity duration-300 ease-in-out ${
        isTransitioning ? 'opacity-0' : 'opacity-100'
      }`}>
        <div className="text-[#223C7C] font-['Open_Sans'] text-base sm:text-lg lg:text-xl font-bold tracking-[-0.8px] mb-2 sm:mb-3">
          {data.heading}
        </div>
        <div className="text-[#223C7C] font-['Open_Sans'] text-sm sm:text-base font-normal tracking-[-0.64px] max-w-[934px] mx-auto px-4 sm:px-6 lg:px-0 leading-relaxed">
          {data.caption}
        </div>
      </div>
      
      {/* Timeline Line */}
      <div 
        className="w-full relative mt-8 sm:mt-10 flex justify-center items-center h-16 sm:h-20"
        onMouseEnter={handleTimelineHover}
        onMouseLeave={handleTimelineLeave}
      >
        <div className="absolute top-1/2 left-0 w-full h-0.5 bg-[#223C7C] z-0 transform -translate-y-1/2" />
        <div className="flex w-full max-w-[767px] justify-between items-center relative z-10 mx-auto px-4 sm:px-6 lg:px-0">
          {timelineData.map((item, idx) => (
            <div key={item.year} className="flex flex-col items-center z-20">
              <div
                className={`w-4 h-4 sm:w-5 sm:h-5 lg:w-[21px] lg:h-[21px] rounded-full flex items-center justify-center cursor-pointer border-3 transition-all duration-300 ease-in-out relative transform ${
                  selected === idx 
                    ? 'bg-[#223C7C] border-[#223C7C] shadow-[0_0_0_2px_#223C7C] scale-110 sm:scale-110 lg:scale-110' 
                    : 'bg-white border-[#223C7C] shadow-[0_0_0_2px_#223C7C] scale-100'
                }`}
                onClick={() => handleManualSelection(idx)}
              />
              <span
                className={`text-[#223C7C] font-['Montserrat'] font-bold text-sm sm:text-base lg:text-lg mt-2 sm:mt-3 cursor-pointer select-none transition-all duration-300 ease-in-out transform ${
                  selected === idx ? 'scale-105' : 'scale-100'
                }`}
                onClick={() => handleManualSelection(idx)}
              >
                {item.year}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default JourneyTimeline;