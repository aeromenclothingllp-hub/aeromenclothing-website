"use client";  
import Footer from "@/components/shared/Footer";
import SolidHeader from "@/components/shared/SolidHeader";
import HeroSection from "@/components/user/collections/hero-section";
import QuickEnquiry from "@/components/shared/QuickEnquiry";
import React, { useState } from "react";
import { FiGrid, FiList, FiFilter, FiX } from "react-icons/fi";

const products = [
  {
    id: 1,
    image: "/home-image1.jpg",
    title: "Men's Rust Orange Checked Oversized Shirt",
    price: 599,
    originalPrice: 799,
    discount: "12%off",
    isNew: true,
  },
  {
    id: 2,
    image: "/home-image2.jpg",
    title: "Men's Rust Orange Checked Oversized Shirt",
    price: 599,
    originalPrice: 799,
    discount: "12%off",
    isNew: true,
  },
  {
    id: 3,
    image: "/home-image3.jpg",
    title: "Men's Rust Orange Checked Oversized Shirt",
    price: 599,
    originalPrice: 799,
    discount: "12%off",
    isNew: true,
  },
  {
    id: 4,
    image: "/aeromen-card-img.png",
    title: "Men's Rust Orange Checked Oversized Shirt",
    price: 599,
    originalPrice: 799,
    discount: "12%off",
    isNew: false,
  },
  {
    id: 5,
    image: "/home-image1.jpg",
    title: "Men's Rust Orange Checked Oversized Shirt",
    price: 599,
    originalPrice: 799,
    discount: "12%off",
    isNew: false,
  },
  {
    id: 6,
    image: "/home-image2.jpg",
    title: "Men's Rust Orange Checked Oversized Shirt",
    price: 599,
    originalPrice: 799,
    discount: "12%off",
    isNew: false,
  },
];

export default function CollectionsPage() {
  // State for category checkboxes
  const [selectedCategories, setSelectedCategories] = useState([]);
  // State for sleeves radio
  const [selectedSleeve, setSelectedSleeve] = useState("");
  // State for size selection
  const [selectedSizes, setSelectedSizes] = useState([]);
  // State for color selection
  const [selectedColors, setSelectedColors] = useState([]);
  // State for sort
  const [sort, setSort] = useState("Newest First");
  // State for view type
  const [viewType, setViewType] = useState("grid");
  // Mobile filter modal state
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [mobileSortOpen, setMobileSortOpen] = useState(false);
  const categories = [
    "Checked Shirts",
    "Printed Shirts",
    "Solid Shirts",
    "Striped Shirts",
    "Luxury Shirts",
    "Core Range",
  ];
  const sizes = ["S", "M", "L", "XL", "2XL", "3XL", "4XL", "5XL", "6XL"];
  const colors = [
    { value: "#F6F6E9", label: "Ivory" },
    { value: "#000000", label: "Black" },
    { value: "#FFFFFF", label: "White" },
    { value: "#3B3B3B", label: "Dark Grey" },
    { value: "#1B4D89", label: "Blue" },
    { value: "#A0522D", label: "Brown" },
    { value: "#008000", label: "Green" },
    {
      value: "linear-gradient(135deg, #00F0FF 0%, #FF00C7 100%)",
      label: "Rainbow",
    },
  ];

  return (
    <div>
      <SolidHeader/>
      <HeroSection />
      {/* Mobile Filters Button above grid */}
      <div className="md:hidden w-full flex justify-end px-4 pt-4 mb-2">
        <button
          className="flex items-center gap-1 px-2.5 py-1.5 bg-[#223C7C] text-white rounded-md font-medium text-sm shadow mb-2"
          style={{ minHeight: 32 }}
          onClick={() => setMobileFilterOpen(true)}
        >
          <FiFilter size={15} /> Filters
        </button>
      </div>
      {/* Mobile Filter Modal/Drawer */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 flex items-end md:hidden">
          {/* Overlay */}
          <div
            className="absolute inset-0 bg-black bg-opacity-40"
            onClick={() => setMobileFilterOpen(false)}
          />
          {/* Drawer */}
          <div className="relative w-full bg-white rounded-t-2xl p-6 max-h-[90vh] overflow-y-auto animate-slideUp pb-24">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-[#223C7C]">Filters</h2>
              <button onClick={() => setMobileFilterOpen(false)}>
                <FiX size={24} />
              </button>
            </div>
            {/* Filters */}
            <div className="mb-6">
              <div className="mb-3 text-base font-semibold text-[#223C7C]">Category</div>
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <label key={cat} className="flex items-center gap-2 text-[#223C7C] text-sm font-semibold">
                    <input
                      type="checkbox"
                      className="accent-[#223C7C]"
                      checked={selectedCategories.includes(cat)}
                      onChange={() => {
                        setSelectedCategories((prev) =>
                          prev.includes(cat)
                            ? prev.filter((c) => c !== cat)
                            : [...prev, cat]
                        );
                      }}
                    />
                    {cat}
                  </label>
                ))}
              </div>
            </div>
            <div className="mb-6">
              <div className="mb-3 text-base font-semibold text-[#223C7C]">Size</div>
              <div className="flex flex-wrap gap-2">
                {sizes.map((size) => {
                  const selected = selectedSizes.includes(size);
                  return (
                    <button
                      key={size}
                      type="button"
                      className={`w-10 h-8 border rounded text-sm font-medium transition-colors duration-150 ${
                        selected
                          ? "border-[#223C7C] bg-[#223C7C] text-white"
                          : "border-[#B0B0B0] bg-white text-[#223C7C]"
                      }`}
                      onClick={() => {
                        setSelectedSizes((prev) =>
                          prev.includes(size)
                            ? prev.filter((s) => s !== size)
                            : [...prev, size]
                        );
                      }}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>
            <div className="mb-6">
              <div className="mb-3 text-base font-semibold text-[#223C7C]">Color</div>
              <div className="flex gap-3 flex-wrap">
                {colors.map((colorObj) => {
                  const selected = selectedColors.includes(colorObj.value);
                  return (
                    <span
                      key={colorObj.value}
                      className={`w-7 h-7 rounded-full border cursor-pointer flex items-center justify-center ${
                        selected
                          ? "border-2 border-[#223C7C]"
                          : "border border-[#B0B0B0]"
                      }`}
                      style={{ background: colorObj.value }}
                      onClick={() => {
                        setSelectedColors((prev) =>
                          prev.includes(colorObj.value)
                            ? prev.filter((c) => c !== colorObj.value)
                            : [...prev, colorObj.value]
                        );
                      }}
                    />
                  );
                })}
              </div>
            </div>
            <div className="mb-6">
              <div className="mb-3 text-base font-semibold text-[#223C7C]">Sleeves</div>
              <div className="flex flex-col gap-2">
                <label className="flex items-center gap-2 text-[#223C7C] text-sm">
                  <input
                    type="radio"
                    name="sleeves-mobile"
                    className="accent-[#223C7C]"
                    checked={selectedSleeve === "Full Sleeves"}
                    onChange={() => setSelectedSleeve("Full Sleeves")}
                  />
                  Full Sleeves
                </label>
                <label className="flex items-center gap-2 text-[#223C7C] text-sm">
                  <input
                    type="radio"
                    name="sleeves-mobile"
                    className="accent-[#223C7C]"
                    checked={selectedSleeve === "Half Sleeves"}
                    onChange={() => setSelectedSleeve("Half Sleeves")}
                  />
                  Half Sleeves
                </label>
                <label className="flex items-center gap-2 text-[#223C7C] text-sm">
                  <input
                    type="radio"
                    name="sleeves-mobile"
                    className="accent-[#223C7C]"
                    checked={selectedSleeve === "Chinese Collar"}
                    onChange={() => setSelectedSleeve("Chinese Collar")}
                  />
                  Chinese Collar
                </label>
                <label className="flex items-center gap-2 text-[#223C7C] text-sm">
                  <input
                    type="radio"
                    name="sleeves-mobile"
                    className="accent-[#223C7C]"
                    checked={selectedSleeve === "Button Down"}
                    onChange={() => setSelectedSleeve("Button Down")}
                  />
                  Button Down
                </label>
                <label className="flex items-center gap-2 text-[#223C7C] text-sm">
                  <input
                    type="radio"
                    name="sleeves-mobile"
                    className="accent-[#223C7C]"
                    checked={selectedSleeve === "Double Cuff"}
                    onChange={() => setSelectedSleeve("Double Cuff")}
                  />
                  Double Cuff
                </label>
              </div>
            </div>
            {/* Sort Section */}
            <div className="mb-6">
              <div className="mb-3 text-base font-semibold text-[#223C7C]">Sort</div>
              <div className="flex flex-col gap-2">
                {[
                  "Newest First",
                  "Price: Low to High",
                  "Price: High to Low",
                  "Best Sellers",
                ].map((option) => (
                  <label key={option} className="flex items-center gap-2 text-[#223C7C] text-sm">
                    <input
                      type="radio"
                      name="sort-mobile"
                      className="accent-[#223C7C]"
                      checked={sort === option}
                      onChange={() => setSort(option)}
                    />
                    {option}
                  </label>
                ))}
              </div>
            </div>
            {/* Actions */}
            <div className="flex justify-between gap-4 mt-6">
              <button
                className="flex-1 py-3 rounded-lg border border-[#223C7C] text-[#223C7C] font-semibold"
                onClick={() => {
                  setSelectedCategories([]);
                  setSelectedSizes([]);
                  setSelectedColors([]);
                  setSelectedSleeve("");
                  setSort("Newest First");
                }}
              >
                Clear all
              </button>
              <button
                className="flex-1 py-3 rounded-lg bg-[#223C7C] text-white font-semibold"
                onClick={() => setMobileFilterOpen(false)}
              >
                Apply
              </button>
            </div>
          </div>
        </div>
      )}
      <div className="min-h-screen w-full flex justify-center bg-[#F8F8F8] pt-3 pb-10 md:py-10">
        {/* Filters + Divider + Collection */}
        <div
          className="flex w-[1447px] bg-[#F8F8F8]"
          style={{ minHeight: 1000 }}
        >
          {/* Filters */}
          <aside
            className="hidden md:flex flex-col p-8 pr-0"
            style={{ width: 320, background: "#F8F8F8", minHeight: 1000 }}
          >
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-xl font-semibold text-[#223C7C]">Filters</h2>
              <button
                className="text-[#223C7C] text-sm font-medium"
                onClick={() => {
                  setSelectedCategories([]);
                  setSelectedSizes([]);
                  setSelectedColors([]);
                  setSelectedSleeve("");
                }}
              >
                Clear All
              </button>
            </div>
            {/* Selected Filters */}
            <div className="flex gap-2 mb-8 flex-wrap">
              {/* Category tags */}
              {selectedCategories.map((cat) => (
                <span
                  key={cat}
                  className="px-3 py-1 bg-[#E6E6E6] rounded-full text-sm flex items-center gap-2"
                >
                  {cat}
                  <span
                    className="text-lg cursor-pointer"
                    onClick={() =>
                      setSelectedCategories((prev) =>
                        prev.filter((c) => c !== cat)
                      )
                    }
                  >
                    &times;
                  </span>
                </span>
              ))}
              {/* Size tags */}
              {selectedSizes.map((size) => (
                <span
                  key={size}
                  className="px-3 py-1 bg-[#E6E6E6] rounded-full text-sm flex items-center gap-2"
                >
                  {size}
                  <span
                    className="text-lg cursor-pointer"
                    onClick={() =>
                      setSelectedSizes((prev) => prev.filter((s) => s !== size))
                    }
                  >
                    &times;
                  </span>
                </span>
              ))}
              {/* Color tags */}
              {selectedColors.map((color) => (
                <span
                  key={color}
                  className="px-3 py-1 bg-[#E6E6E6] rounded-full text-sm flex items-center gap-2"
                >
                  {colors.find((c) => c.value === color)?.label || color}
                  <span
                    className="text-lg cursor-pointer"
                    onClick={() =>
                      setSelectedColors((prev) =>
                        prev.filter((c) => c !== color)
                      )
                    }
                  >
                    &times;
                  </span>
                </span>
              ))}
              {/* Sleeves tag */}
              {selectedSleeve && (
                <span className="px-3 py-1 bg-[#E6E6E6] rounded-full text-sm flex items-center gap-2">
                  {selectedSleeve}
                  <span
                    className="text-lg cursor-pointer"
                    onClick={() => setSelectedSleeve("")}
                  >
                    &times;
                  </span>
                </span>
              )}
            </div>
            {/* Category */}
            <div className="mb-8">
              <div className="mb-3 text-base font-semibold text-[#223C7C]">Category</div>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 14,
                  width: 233,
                }}
              >
                {categories.map((cat) => (
                  <label
                    key={cat}
                    className="flex items-center gap-2 text-[#223C7C] text-sm font-semibold"
                  >
                    <input
                      type="checkbox"
                      className="accent-[#223C7C]"
                      checked={selectedCategories.includes(cat)}
                      onChange={() => {
                        setSelectedCategories((prev) =>
                          prev.includes(cat)
                            ? prev.filter((c) => c !== cat)
                            : [...prev, cat]
                        );
                      }}
                    />
                    {cat} <span className="text-[#B0B0B0]">(450)</span>
                  </label>
                ))}
              </div>
            </div>
            {/* Size */}
            <div className="mb-8">
              <div className="mb-3 text-base font-semibold text-[#223C7C]">Size</div>
              <div
                style={{ display: "flex", flexDirection: "column", gap: 12 }}
              >
                <div className="flex flex-wrap gap-2">
                  {sizes.map((size) => {
                    const selected = selectedSizes.includes(size);
                    return (
                      <button
                        key={size}
                        type="button"
                        className={`w-10 h-8 border rounded text-sm font-medium transition-colors duration-150 ${
                          selected
                            ? "border-[#223C7C] bg-[#223C7C] text-white"
                            : "border-[#B0B0B0] bg-white text-[#223C7C]"
                        }`}
                        onClick={() => {
                          setSelectedSizes((prev) =>
                            prev.includes(size)
                              ? prev.filter((s) => s !== size)
                              : [...prev, size]
                          );
                        }}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
            {/* Color */}
            <div className="mb-8">
              <div className="mb-3 text-base font-semibold text-[#223C7C]">Color</div>
              <div className="flex gap-3 flex-wrap">
                {colors.map((colorObj, idx) => {
                  const selected = selectedColors.includes(colorObj.value);
                  return (
                    <span
                      key={colorObj.value}
                      className={`w-7 h-7 rounded-full border cursor-pointer flex items-center justify-center ${
                        selected
                          ? "border-2 border-[#223C7C]"
                          : "border border-[#B0B0B0]"
                      }`}
                      style={{ background: colorObj.value }}
                      onClick={() => {
                        setSelectedColors((prev) =>
                          prev.includes(colorObj.value)
                            ? prev.filter((c) => c !== colorObj.value)
                            : [...prev, colorObj.value]
                        );
                      }}
                    />
                  );
                })}
              </div>
            </div>
            {/* Sleeves */}
            <div className="mb-8">
              <div className="mb-3 text-base font-semibold text-[#223C7C]">Sleeves</div>
              <div className="flex flex-col gap-2">
                <label className="flex items-center gap-2 text-[#223C7C] text-sm">
                  <input
                    type="radio"
                    name="sleeves"
                    className="accent-[#223C7C]"
                    checked={selectedSleeve === "Full Sleeves"}
                    onChange={() => setSelectedSleeve("Full Sleeves")}
                  />
                  Full Sleeves <span className="text-[#B0B0B0]">(450)</span>
                </label>
                <label className="flex items-center gap-2 text-[#223C7C] text-sm">
                  <input
                    type="radio"
                    name="sleeves"
                    className="accent-[#223C7C]"
                    checked={selectedSleeve === "Half Sleeves"}
                    onChange={() => setSelectedSleeve("Half Sleeves")}
                  />
                  Half Sleeves <span className="text-[#B0B0B0]">(450)</span>
                </label>
                <label className="flex items-center gap-2 text-[#223C7C] text-sm">
                  <input
                    type="radio"
                    name="sleeves"
                    className="accent-[#223C7C]"
                    checked={selectedSleeve === "Chinese Collar"}
                    onChange={() => setSelectedSleeve("Chinese Collar")}
                  />
                  Chinese Collar
                </label>
                <label className="flex items-center gap-2 text-[#223C7C] text-sm">
                  <input
                    type="radio"
                    name="sleeves"
                    className="accent-[#223C7C]"
                    checked={selectedSleeve === "Button Down"}
                    onChange={() => setSelectedSleeve("Button Down")}
                  />
                  Button Down
                </label>
                <label className="flex items-center gap-2 text-[#223C7C] text-sm">
                  <input
                    type="radio"
                    name="sleeves"
                    className="accent-[#223C7C]"
                    checked={selectedSleeve === "Double Cuff"}
                    onChange={() => setSelectedSleeve("Double Cuff")}
                  />
                  Double Cuff
                </label>
              </div>
            </div>
          </aside>
          {/* Vertical Divider */}
          <div
            className="hidden md:block"
            style={{
              width: 1,
              height: 2739,
              background: "#818181",
              margin: "0 32px",
              alignSelf: "stretch",
            }}
          />
          {/* Collection Grid */}
          <main className="flex-1 flex flex-col pt-2">
            {/* Heading and Sort */}
            <div className="flex items-center justify-between mb-6 px-3 md:px-0">
              {/* Heading: small on mobile, large on desktop */}
              <h1
                className="text-lg md:text-[24px] font-semibold text-[#223C7C] font-montserrat leading-tight md:leading-normal md:tracking-tight"
                style={{
                  color: '#223C7C',
                  fontFamily: 'Montserrat, sans-serif',
                  fontWeight: 600,
                  letterSpacing: -0.96,
                }}
              >
                Men's Shirts Collection
              </h1>
              {/* Desktop: Sort and icons, Mobile: hidden */}
              <div className="hidden md:flex items-center gap-4">
                {/* Sort Dropdown */}
                <div className="flex items-center bg-transparent">
                  <span className="text-[#223C7C] text-sm mr-1">Sort by:</span>
                  <select
                    className="font-bold text-sm bg-transparent outline-none border-none appearance-none cursor-pointer mr-2"
                    value={sort}
                    onChange={(e) => setSort(e.target.value)}
                    style={{ color: '#223C7C' }}
                  >
                    <option value="Newest First">Newest First</option>
                    <option value="Price: Low to High">Price: Low to High</option>
                    <option value="Price: High to Low">Price: High to Low</option>
                    <option value="Best Sellers">Best Sellers</option>
                  </select>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="pointer-events-none -ml-6"
                  >
                    <path
                      d="M4 6L8 10L12 6"
                      stroke="#223C7C"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                {/* Icons */}
                <div className="flex items-center gap-2 border-l border-[#E6E6E6] pl-4">
                  <button
                    className={`p-1 rounded ${viewType === 'grid' ? 'bg-[#223C7C]' : 'bg-transparent'}`}
                    onClick={() => setViewType('grid')}
                    aria-label="Grid View"
                  >
                    <FiGrid size={20} color={viewType === 'grid' ? '#fff' : '#223C7C'} />
                  </button>
                  <button
                    className={`p-1 rounded ${viewType === 'list' ? 'bg-[#223C7C]' : 'bg-transparent'}`}
                    onClick={() => setViewType('list')}
                    aria-label="List View"
                  >
                    <FiList size={20} color={viewType === 'list' ? '#fff' : '#223C7C'} />
                  </button>
                </div>
              </div>
            </div>
            {/* Product Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 px-3 md:gap-5 md:px-0 w-full max-w-full">
              {products.map((product, idx) => (
                <div
                  key={product.id}
                  className="flex flex-col rounded-[12px] border border-[#9EAFC6] bg-white overflow-hidden shadow-sm w-full max-w-[180px] mx-auto min-w-0 md:rounded-[16px] md:max-w-[250px] md:mx-auto"
                >
                  {/* Product Image */}
                  <div
                    className="w-full relative rounded-t-[12px] h-[140px] md:rounded-t-[16px] md:h-[270px] border-b-0 md:border md:border-[#9EAFC6]"
                    style={{
                      background: `url(${product.image}) lightgray 50% / cover no-repeat`,
                    }}
                  ></div>
                  {/* Caption */}
                  <div
                    className="flex flex-col px-2 pt-1 pb-2 gap-0.5 relative min-h-[60px] rounded-b-[12px] bg-white md:px-4 md:pt-2 md:pb-2 md:gap-1 md:min-h-[120px] md:rounded-b-[16px] md:border md:border-[#9EAFC6] md:border-t-0"
                  >
                    <img
                      src="/aeromen-card-img.png"
                      alt="Aeromen Logo"
                      className="w-12 h-4 object-contain mb-0.5 md:w-20 md:h-7 md:mb-0"
                    />
                    <span
                      className="text-xs font-medium text-[#223C7C] mb-0.5 break-words leading-snug md:text-base md:mb-1 md:min-h-[28px]"
                      title={product.title}
                      style={{wordBreak: 'break-word'}}>
                      {product.title}
                    </span>
                    <div className="flex items-center gap-0.5 flex-wrap md:gap-2">
                      <span className="text-sm font-bold text-[#223C7C] md:text-lg">
                        ₹{product.price}
                      </span>
                      <span className="text-[10px] text-[#818181] line-through md:text-sm">
                        ₹{product.originalPrice}
                      </span>
                      <span className="text-[10px] text-[#1BA672] font-semibold md:text-sm">
                        {product.discount}
                      </span>
                    </div>
                    {/* NEW Tag at bottom right of caption */}
                    {product.isNew && idx < 3 && (
                      <div
                        className="flex justify-center items-center absolute bottom-0 right-0 z-20 bg-[#223C7C] text-white font-bold"
                        style={{
                          width: '38px', height: '16px', padding: '1px 4px', borderRadius: '0px 0px 8px 0px', fontSize: '10px',
                        }}
                      >
                        <span className="md:hidden">NEW</span>
                        <span className="hidden md:inline-block" style={{ width: '54px', height: '18px', padding: '1px 6px', borderRadius: '0px 0px 12px 0px', fontSize: '12px' }}>NEW</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </main>
        </div>
      </div>
      <Footer/>
      <QuickEnquiry />
    </div>
  );
}
