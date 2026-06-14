"use client";

import React, { useState } from "react";
import Link from "next/link";

// Helper function for image URLs
const STATIC_ASSETS_BASE_URL = process.env.NEXT_PUBLIC_STATIC_ASSETS_URL;
const getHomeImageUrl = (imageName) => {
  if (imageName.startsWith("http")) return imageName;
  return `${STATIC_ASSETS_BASE_URL}/home/${imageName}`;
};

const collectionsData = [
  {
    label: "Checks",
    img: getHomeImageUrl("6.jpg"),
    hoverImg: getHomeImageUrl("7.png"),
  },
  {
    label: "Prints",
    img: getHomeImageUrl("8.jpg"),
    hoverImg: getHomeImageUrl("9.jpg"),
  },
  {
    label: "Stripes",
    img: getHomeImageUrl("10.jpg"),
    hoverImg: getHomeImageUrl("11.jpg"),
  },
  {
    label: "Plains",
    img: getHomeImageUrl("12.jpg"),
    hoverImg: getHomeImageUrl("13.jpg"),
  },
];

const CollectionCard = React.memo(({ label, img, hoverImg, isMobile, isClicked }) => {
  return (
    <div
      className={
        isMobile
          ? "w-[140px] h-[180px] rounded-lg relative overflow-hidden cursor-pointer flex items-end justify-center bg-gray-100 shadow-[0_2px_8px_rgba(0,0,0,0.06)] transition-all duration-300 hover:scale-[1.02] group"
          : "w-[242px] h-[323px] rounded-xl flex-shrink-0 relative overflow-hidden cursor-pointer flex items-end justify-center transition-all duration-300 hover:scale-[1.02] bg-gray-100 mx-[15px] group"
      }
      style={{
        boxShadow: isClicked
          ? "inset 0 0 0 3px #021137, 0 2px 8px rgba(0,0,0,0.06)"
          : undefined,
        filter: isClicked ? "brightness(0.85)" : undefined,
        transition: "box-shadow 0.08s ease, filter 0.08s ease, transform 0.3s ease",
      }}
    >
      {/* Primary Image */}
      <img
        src={img}
        alt={label}
        className="absolute top-0 left-0 w-full h-full object-cover transition-opacity duration-500 ease-in-out group-hover:opacity-0"
        draggable={false}
        loading="eager"
      />
      {/* Hover Image */}
      <img
        src={hoverImg}
        alt={`${label} hover`}
        className="absolute top-0 left-0 w-full h-full object-cover transition-opacity duration-500 ease-in-out opacity-0 group-hover:opacity-100"
        draggable={false}
        loading="lazy"
      />
      {/* Label Overlay */}
      <span
        className={
          isMobile
            ? "absolute bottom-3 left-0 w-full font-bold text-[18px] text-center text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.4)] tracking-wide z-10"
            : "absolute bottom-6 left-0 w-full font-bold text-[40px] text-center text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.4)] tracking-wide z-10"
        }
      >
        {label}
      </span>
    </div>
  );
});

CollectionCard.displayName = "CollectionCard";

const Collections = React.memo(() => {
  const [clickedLabel, setClickedLabel] = useState(null);

  return (
    <section
      className="w-full flex flex-col items-center py-10"
      style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
    >
      {/* Heading */}
      <h2
        className="text-center font-bold text-[36px] max-sm:text-[22px] max-sm:leading-[28px] max-sm:w-[90vw] text-[#021137] tracking-tighter mb-3"
        style={{ letterSpacing: "-1.44px" }}
      >
        Our Collections
      </h2>
      <p className="text-center text-[#021137] text-lg max-sm:text-[13px] max-sm:mb-[18px] mb-8 font-medium px-4">
        Explore our most-ordered styles, designed to move quickly off your shelves.
      </p>

      {/* Mobile Grid (shows on small screens only) */}
      <div className="grid grid-cols-2 gap-4 justify-center w-full max-w-[320px] mx-auto sm:hidden">
        {collectionsData.map((col) => (
          <Link
            key={col.label}
            href={`/collections/${col.label.toLowerCase().replace(/\s+/g, "")}`}
            className="no-underline flex justify-center"
            onClick={() => setClickedLabel(col.label)}
          >
            <CollectionCard {...col} isMobile={true} isClicked={clickedLabel === col.label} />
          </Link>
        ))}
      </div>

      {/* Desktop Flex Row (shows on standard screens) */}
      <div className="hidden sm:flex flex-row justify-center gap-6 flex-wrap w-full">
        {collectionsData.map((col) => (
          <Link
            key={col.label}
            href={`/collections/${col.label.toLowerCase().replace(/\s+/g, "")}`}
            className="no-underline"
            onClick={() => setClickedLabel(col.label)}
          >
            <CollectionCard {...col} isMobile={false} isClicked={clickedLabel === col.label} />
          </Link>
        ))}
      </div>

      {/* Bottom Divider Line */}
      <div className="w-[1277px] max-w-[90vw] h-px bg-[#728BAB] mt-10 max-sm:mt-[18px] mx-auto" />
    </section>
  );
});

Collections.displayName = "Collections";

export default Collections;