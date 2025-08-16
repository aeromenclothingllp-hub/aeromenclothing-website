"use client";
import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";

// Configuration for your separate static assets bucket
const STATIC_ASSETS_BASE_URL = process.env.NEXT_PUBLIC_STATIC_ASSETS_URL;
const TIMELINE_IMAGES_PATH = "timeline";

const timelineData = [
  {
    year: 1991,
    img: "1991img.jpg",
    heading: "Humble Beginnings",
    caption:
      "At just 14 years old, Mohanlal Prajapati arrived in Mumbai with a dream. He began tailoring under the guidance of his uncle. After a certain period, Mohanlal took a bold step — starting his own tailoring shop. That spirit of self-made entrepreneurship became the seed of Aeromen's legacy.",
  },
  {
    year: 1995,
    img: "1995img.jpg",
    heading: "Shifting to Ready-Made",
    caption:
      "As customer preferences evolved, we moved from custom tailoring to ready-made shirt production. This strategic shift marked the beginning of our B2B journey — catering to retail outlets and multi-brand stores with consistent, high-quality shirts manufactured at scale.",
  },
  {
    year: 2009,
    img: "2009img.jpg",
    heading: "The Birth of Aeromen",
    caption:
      "After years of success in white-label manufacturing, we launched Aeromen — a brand that stood for quality, consistency, and quiet luxury. This move helped us establish our own identity in the market. Along the way, Aedon, our designer label, was introduced to serve premium and fashion-forward clientele.",
  },
  {
    year: 2025,
    img: "2009img.jpg",
    heading: "Built to Scale. Ready for the Future.",
    caption:
      "With a modern 30,000 sq. ft. facility underway and a growing national footprint, Aeromen is entering its next phase of growth. Our vision remains rooted in trust and tradition, while our operations are future-ready — designed to serve evolving B2B needs across India and global markets.",
  },
];

// Helper function to construct image URL for static assets
const getTimelineImageUrl = (imageName) => {
  // Check if it's already a full URL (for backward compatibility)
  if (imageName.startsWith("http")) {
    return imageName;
  }

  // Option 1: Separate CloudFront distribution for static assets
  return `${STATIC_ASSETS_BASE_URL}/${TIMELINE_IMAGES_PATH}/${imageName}`;

};

// Optional: Create a more flexible image URL helper for different asset types
const getAssetUrl = (assetType, imageName) => {
  const assetPaths = {
    timeline: "timeline",
    hero: "hero-banners",
    team: "team",
    about: "about-us",
    logos: "logos",
  };

  if (imageName.startsWith("http")) {
    return imageName;
  }

  const path = assetPaths[assetType] || assetType;
  return `${STATIC_ASSETS_BASE_URL}/${path}/${imageName}`;
};

const JourneyTimeline = () => {
  const [selected, setSelected] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [imageLoadError, setImageLoadError] = useState({});
  const intervalRef = useRef(null);

  // Safely get current data with fallback
  const data = timelineData[selected] || timelineData[0];

  // Auto-advance timeline every 15 seconds
  useEffect(() => {
    if (!isPaused) {
      intervalRef.current = setInterval(() => {
        setSelected((prevSelected) => {
          const nextIndex = (prevSelected + 1) % timelineData.length;
          handleTransition(nextIndex);
          return prevSelected;
        });
      }, 15000);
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
      }, 300);
    }, 300);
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

  // Handle image load errors
  const handleImageError = (imageName) => {
    setImageLoadError((prev) => ({ ...prev, [imageName]: true }));
    console.error(
      `Failed to load timeline image: ${getTimelineImageUrl(imageName)}`
    );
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
  }, [isPaused, selected]);

  return (
    <div className="flex flex-col items-center w-full px-4 sm:px-6 lg:px-0">
      {/* Image with smooth transition */}
      <div className="w-full max-w-[767px] h-[200px] sm:h-[250px] md:h-[300px] lg:h-[365px] bg-[#D9D9D9] rounded-[10px] mb-6 sm:mb-8 overflow-hidden flex items-center justify-center relative mx-auto">
        {!imageLoadError[data.img] ? (
          <Image
            src={getTimelineImageUrl(data.img)}
            alt={data.heading}
            fill
            className={`w-full h-full object-cover timeline-image transition-opacity duration-300 ease-in-out ${
              isTransitioning ? "opacity-0" : "opacity-100"
            }`}
            style={{ objectFit: "cover" }}
            onError={() => handleImageError(data.img)}
            priority
            // Add loading optimization
            sizes="(max-width: 768px) 100vw, 767px"
          />
        ) : (
          // Fallback for failed images
          <div
            className={`w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200 transition-opacity duration-300 ease-in-out ${
              isTransitioning ? "opacity-0" : "opacity-100"
            }`}
          >
            <div className="text-center text-gray-500">
              <div className="text-4xl mb-2">{data.year}</div>
              <div className="text-sm">Image not available</div>
            </div>
          </div>
        )}
      </div>

      {/* Text below image with smooth transition */}
      <div
        className={`w-full text-center mb-6 sm:mb-8 transition-opacity duration-300 ease-in-out ${
          isTransitioning ? "opacity-0" : "opacity-100"
        }`}
      >
        <div className="text-[#021137] font-['Open_Sans'] text-base sm:text-lg lg:text-xl font-bold tracking-[-0.8px] mb-2 sm:mb-3">
          {data.heading}
        </div>
        <div className="text-[#021137] font-['Open_Sans'] text-sm sm:text-base font-normal tracking-[-0.64px] max-w-[934px] mx-auto px-4 sm:px-6 lg:px-0 leading-relaxed">
          {data.caption}
        </div>
      </div>

      {/* Timeline Line */}
      <div
        className="w-full relative mt-8 sm:mt-10 flex justify-center items-center h-16 sm:h-20"
        onMouseEnter={handleTimelineHover}
        onMouseLeave={handleTimelineLeave}
      >
        <div className="absolute top-1/2 left-0 w-full h-0.5 bg-[#021137] z-0 transform -translate-y-1/2" />
        <div className="flex w-full max-w-[767px] justify-between items-center relative z-10 mx-auto px-4 sm:px-6 lg:px-0">
          {timelineData.map((item, idx) => (
            <div key={item.year} className="flex flex-col items-center z-20">
              <div
                className={`w-4 h-4 sm:w-5 sm:h-5 lg:w-[21px] lg:h-[21px] rounded-full flex items-center justify-center cursor-pointer border-3 transition-all duration-300 ease-in-out relative transform ${
                  selected === idx
                    ? "bg-[#021137] border-[#021137] shadow-[0_0_0_2px_#021137] scale-110 sm:scale-110 lg:scale-110"
                    : "bg-white border-[#021137] shadow-[0_0_0_2px_#021137] scale-100"
                }`}
                onClick={() => handleManualSelection(idx)}
              />
              <span
                className={`text-[#021137] font-['Montserrat'] font-bold text-sm sm:text-base lg:text-lg mt-2 sm:mt-3 cursor-pointer select-none transition-all duration-300 ease-in-out transform ${
                  selected === idx ? "scale-105" : "scale-100"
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
