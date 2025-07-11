"use client";
import Footer from "@/components/shared/Footer";
import SolidHeader from "@/components/shared/SolidHeader";
import React, { useState } from "react";
import { GoPlus, GoDash } from "react-icons/go";
import { IoIosCheckmarkCircle } from "react-icons/io";
import { Montserrat } from 'next/font/google';
import YouMayLike from "@/components/user/product-page/youmaylike";
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation } from 'swiper/modules';
import QuickEnquiry from "@/components/shared/QuickEnquiry";

const montserrat = Montserrat({ subsets: ['latin'], weight: ['400', '500', '600', '700'] });

const product = {
  name: "Men's Rust Orange Checked Oversized Shirt",
  sku: "PRT102",
  sizes: [
    { label: "XS", desc: "Size XS - 36", price: 768, stock: 25 },
    { label: "S", desc: "Size S - 38", price: 568, stock: 25 },
    { label: "M", desc: "Size M - 40", price: 568, stock: 25 },
    { label: "L", desc: "Size L - 42", price: 568, stock: 25 },
    { label: "XL", desc: "Size XL - 44", price: 568, stock: 25 },
    { label: "2XL", desc: "Size 2XL - 46", price: 568, stock: 25 },
    { label: "3XL", desc: "Size 3XL - 48", price: 568, stock: 25 },
    { label: "4XL", desc: "Size 4XL - 50", price: 568, stock: 25 },
  ],
  images: [
    "/home-image1.jpg",
    "/home-image2.jpg",
    "/home-image3.jpg",
    "/aeromen-card-img.png",
    "/home-image1.jpg",
    "/home-image2.jpg",
  ],
  mainImage: "/home-image1.jpg",
  specifications: [
    { title: "Composition", desc: "100% cotton fabric for natural comfort" },
    {
      title: "Fabric Type",
      desc: "Single Jersey Ultrafine for a soft and smooth feel",
    },
    {
      title: "Weight",
      desc: "180 GSM for a lightweight and breathable garment",
    },
    { title: "Finish", desc: "Biowashed for enhanced softness" },
  ],
  colors: [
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
  ],
};

export default function ProductPage() {
  const [counts, setCounts] = useState(Array(product.sizes.length).fill(0));
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedColors, setSelectedColors] = useState([]);

  const handleCount = (idx, delta) => {
    setCounts((prev) => {
      const updated = [...prev];
      updated[idx] = Math.max(0, updated[idx] + delta);
      return updated;
    });
  };

  const openLightbox = (img) => {
    setSelectedImage(img);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    setSelectedImage(null);
  };

  const handleColorSelect = (colorValue) => {
    setSelectedColors(prev => 
      prev.includes(colorValue) ? [] : [colorValue]
    );
  };

  const totalUnits = counts.reduce((a, b) => a + b, 0);
  const totalPrice = counts.reduce(
    (sum, count, idx) => sum + count * product.sizes[idx].price,
    0
  );

  // Split images for two rows
  const firstRowImages = product.images.slice(0, 3);
  const secondRowImages = product.images.slice(3, 6);

  return (
    <div className={montserrat.className}>
      <SolidHeader/>
      <div className="bg-[#F8F8F8] min-h-screen flex justify-center items-start py-6 sm:py-8 xl:py-12">
        <div
          className="flex flex-col xl:flex-row gap-8 xl:gap-14 bg-[#F8F8F8] w-full xl:w-auto mx-auto px-0 sm:px-4 md:px-8 xl:px-0 py-4 xl:py-0"
          style={{ width: undefined, margin: undefined, padding: undefined }}
        >
          {/* Left: Images */}
          {/* Mobile Swiper Carousel */}
          <div className="block sm:hidden w-full mt-0">
            <div className="relative" style={{ width: '90vw', maxWidth: 340, margin: '0 auto' }}>
              <Swiper
                spaceBetween={10}
                slidesPerView={1}
                navigation={{
                  nextEl: '.swiper-button-next-mobile',
                  prevEl: '.swiper-button-prev-mobile',
                }}
                pagination={{ clickable: true }}
                modules={[Navigation]}
                style={{ width: '100%' }}
              >
                {product.images.map((img, i) => (
                  <SwiperSlide key={i}>
                    <div
                      className="w-full h-[320px] rounded-[12px] bg-cover bg-center shadow-md cursor-pointer"
                      style={{ backgroundImage: `url('${img}')` }}
                      onClick={() => openLightbox(img)}
                      aria-label={`Open image ${i+1}`}
                      role="button"
                      tabIndex={0}
                      onKeyDown={e => { if (e.key === 'Enter') openLightbox(img); }}
                    />
                  </SwiperSlide>
                ))}
              </Swiper>
              {/* Custom small navigation arrows */}
              <button className="swiper-button-prev-mobile absolute top-1/2 left-2 z-10 -translate-y-1/2 bg-white bg-opacity-80 rounded-full p-1 w-6 h-6 flex items-center justify-center shadow text-[#223C7C]" style={{ fontSize: 16 }} aria-label="Previous image">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10 12L6 8L10 4" stroke="#223C7C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </button>
              <button className="swiper-button-next-mobile absolute top-1/2 right-2 z-10 -translate-y-1/2 bg-white bg-opacity-80 rounded-full p-1 w-6 h-6 flex items-center justify-center shadow text-[#223C7C]" style={{ fontSize: 16 }} aria-label="Next image">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6 12L10 8L6 4" stroke="#223C7C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </button>
            </div>
          </div>
          {/* Desktop/Tablet Images */}
          <div
            className="hidden sm:flex flex-col items-center gap-4 sm:gap-6 xl:gap-8 w-full xl:w-auto"
            style={{ minWidth: undefined }}
          >
            {/* Main Image */}
            <div
              className="w-full max-w-[300px] h-[260px] sm:max-w-[400px] sm:h-[300px] md:max-w-[500px] md:h-[400px] xl:w-[560px] xl:h-[660px] xl:rounded-[20px] rounded-[14px] bg-cover bg-center shadow-md mx-0 cursor-pointer"
              style={{ backgroundImage: `url('${product.mainImage}')` }}
              onClick={() => openLightbox(product.mainImage)}
              aria-label="Open main image"
              role="button"
              tabIndex={0}
              onKeyDown={e => { if (e.key === 'Enter') openLightbox(product.mainImage); }}
            />
            {/* Thumbnails in two rows */}
            <div className="flex flex-col gap-2 sm:gap-3 xl:gap-4 w-full xl:w-auto items-center">
              <div className="flex gap-2 sm:gap-3 xl:gap-4 w-full xl:w-auto overflow-x-visible xl:overflow-visible justify-center max-w-[300px] sm:max-w-[400px] md:max-w-[500px]">
                {firstRowImages.map((img, i) => (
                  <div
                    key={i}
                    className="min-w-[110px] h-[120px] sm:min-w-[90px] sm:h-[100px] md:min-w-[120px] md:h-[140px] xl:w-[170px] xl:h-[200px] rounded-[8px] xl:rounded-[10px] bg-cover bg-center cursor-pointer border-2 border-transparent hover:border-[#223C7C] transition"
                    style={{ backgroundImage: `url('${img}')` }}
                    onClick={() => openLightbox(img)}
                    aria-label={`Open image ${i+1}`}
                    role="button"
                    tabIndex={0}
                    onKeyDown={e => { if (e.key === 'Enter') openLightbox(img); }}
                  />
                ))}
              </div>
              <div className="flex gap-2 sm:gap-3 xl:gap-4 w-full xl:w-auto overflow-x-visible xl:overflow-visible justify-center max-w-[300px] sm:max-w-[400px] md:max-w-[500px]">
                {secondRowImages.map((img, i) => (
                  <div
                    key={i}
                    className="min-w-[110px] h-[120px] sm:min-w-[90px] sm:h-[100px] md:min-w-[120px] md:h-[140px] xl:w-[170px] xl:h-[200px] rounded-[8px] xl:rounded-[10px] bg-cover bg-center cursor-pointer border-2 border-transparent hover:border-[#223C7C] transition"
                    style={{ backgroundImage: `url('${img}')` }}
                    onClick={() => openLightbox(img)}
                    aria-label={`Open image ${i+4}`}
                    role="button"
                    tabIndex={0}
                    onKeyDown={e => { if (e.key === 'Enter') openLightbox(img); }}
                  />
                ))}
              </div>
            </div>
            {/* Lightbox Modal */}
            {lightboxOpen && selectedImage && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#F8F8F8] bg-opacity-80" onClick={closeLightbox}>
                <div className="relative max-w-full max-h-full flex items-center justify-center" onClick={e => e.stopPropagation()}>
                  <img src={selectedImage} alt="Product large view" className="max-h-[80vh] max-w-[90vw] rounded-lg shadow-lg" />
                  <button onClick={closeLightbox} className="absolute top-2 right-2 text-black text-3xl font-bold" aria-label="Close image">&times;</button>
                </div>
              </div>
            )}
          </div>

          {/* Right: Product Info */}
          <div className="flex flex-col gap-6 xl:gap-8 flex-1 w-full xl:w-auto max-w-full xl:max-w-[800px] px-4 sm:px-6 md:px-8 xl:px-0">
            {/* Title & SKU */}
            <div>
              <h1 className="w-full text-[#252525] font-montserrat text-[22px] sm:text-[28px] md:text-[32px] xl:text-[38px] font-bold leading-tight xl:leading-[48px] tracking-[-0.5px] xl:tracking-[-1.1px] mb-1 xl:mb-2">
                {product.name}
              </h1>
              <div className="text-[#7A7A7A] text-[14px] sm:text-[16px] md:text-[17px] font-medium">
                SKU: {product.sku}
              </div>
            </div>

            {/* Size Rows */}
            <div className="flex flex-col w-full">
              {product.sizes.map((size, idx) => (
                <React.Fragment key={size.label}>
                  <div className="flex items-center w-full h-auto min-h-[48px] sm:min-h-[54px] md:min-h-[60px] xl:h-[60px] px-1 sm:px-2 xl:px-2">
                    {/* Size name */}
                    <div
                      className="flex justify-center items-center rounded-[6px] bg-[#DEE2EB] mr-2 sm:mr-4 xl:mr-4 w-[38px] h-[36px] p-[6px] xl:w-[45px] xl:h-[43px] xl:p-[10px]"
                    >
                      <span className="block text-center mx-auto font-medium xl:font-bold text-black text-[17px] xl:text-xl" style={{ fontFamily: 'Montserrat', letterSpacing: '-0.72px', width: '35px', fontWeight: 500 }}>
                        {size.label}
                      </span>
                    </div>
                    <div className="w-[90px] sm:w-[120px] md:w-[160px] xl:w-[160px] text-[12px] sm:text-[16px] xl:text-[16px] text-[#696969] font-medium" style={{ height: '22px', alignSelf: 'stretch', fontFamily: 'Montserrat', letterSpacing: '-0.64px', fontWeight: 500 }}>
                      {size.desc}
                      <div className="text-green-600 text-[12px] sm:text-[14px] md:text-[15px] xl:text-[15px] mt-1">{size.stock}+ in stock</div>
                    </div>
                    <div className="flex items-center gap-2 sm:gap-3 xl:gap-3 ml-4 sm:ml-20 xl:ml-20">
                      <button
                        className="w-8 h-8 sm:w-10 sm:h-10 xl:w-10 xl:h-10 rounded-full border border-[#DEE2EB] flex items-center justify-center text-[14px] sm:text-2xl xl:text-2xl disabled:opacity-40"
                        onClick={() => handleCount(idx, -1)}
                        disabled={counts[idx] === 0}
                        style={{ color: '#818181' }}
                      >
                        <GoDash />
                      </button>
                      <span
                        className="w-8 sm:w-10 xl:w-10 text-center font-semibold text-[14px] sm:text-xl xl:text-xl"
                        style={{ color: '#818181' }}
                      >
                        {counts[idx]}
                      </span>
                      <button
                        className="w-8 h-8 sm:w-10 sm:h-10 xl:w-10 xl:h-10 rounded-full border border-[#DEE2EB] flex items-center justify-center text-[14px] sm:text-2xl xl:text-2xl"
                        onClick={() => handleCount(idx, 1)}
                        disabled={counts[idx] >= size.stock}
                        style={{ color: '#818181' }}
                      >
                        <GoPlus />
                      </button>
                    </div>
                    {/* Price: always right-aligned and in the same row */}
                    <div className="flex-1 flex justify-end items-center w-auto xl:w-[120px] text-right text-[#252525] font-semibold text-[14px] sm:text-xl xl:text-xl ml-1 whitespace-nowrap">
                      Rs. {size.price.toLocaleString()}
                    </div>
                  </div>
                  {/* Border line between rows */}
                  {idx !== product.sizes.length - 1 && (
                    <div
                      className="w-full md:w-[634px] xl:w-[634px] h-[1px] bg-[#BEC9D8] my-0"
                    />
                  )}
                </React.Fragment>
              ))}
            </div>

            {/* Total Unit & Price */}
            <div className="flex flex-row justify-between items-center w-full h-[48px] sm:h-[54px] md:h-[60px] xl:h-[60px] bg-[#223C7C] rounded-[10px] xl:rounded-[14px] px-4 sm:px-8 xl:px-8 mt-1 xl:mt-2"
              style={{ color: '#FFF', fontFamily: 'Montserrat', fontSize: '16px', fontWeight: 600, lineHeight: 0, letterSpacing: '-0.88px' }}>
              <span>Total unit: {totalUnits}</span>
              <span>Total price: Rs. {totalPrice.toLocaleString()}</span>
            </div>

            {/* Color Section */}
            <div className="flex flex-col w-full min-h-[80px] sm:min-h-[100px] md:min-h-[120px] xl:min-h-[140px] p-4 sm:p-6 xl:p-8 rounded-[10px] xl:rounded-[14px] bg-[#FFF] gap-3 sm:gap-4 xl:gap-4">
              <h2 className="text-lg sm:text-xl xl:text-xl font-bold mb-2 sm:mb-3 xl:mb-3">Available Colors</h2>
              <div className="flex gap-3 sm:gap-4 xl:gap-4 flex-wrap">
                {product.colors.map((colorObj, idx) => {
                  const selected = selectedColors.includes(colorObj.value);
                  return (
                    <div key={colorObj.value} className="flex flex-col items-center gap-1 sm:gap-2">
                      <span
                        className={`w-8 h-8 sm:w-10 sm:h-10 xl:w-12 xl:h-12 rounded-full cursor-pointer flex items-center justify-center transition-all duration-200 ${
                          selected
                            ? "outline outline-4 outline-[#223C7C] outline-offset-2"
                            : "border border-[#B0B0B0] hover:border-[#223C7C]"
                        }`}
                        style={{ background: colorObj.value }}
                        onClick={() => handleColorSelect(colorObj.value)}
                        role="button"
                        tabIndex={0}
                        onKeyDown={e => { if (e.key === 'Enter') handleColorSelect(colorObj.value); }}
                        aria-label={`Select ${colorObj.label} color`}
                      />
                      <span className="text-[10px] sm:text-[12px] xl:text-[14px] text-[#696969] font-medium text-center">
                        {colorObj.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Product Specifications */}
            <div className="flex flex-col w-full min-h-[120px] sm:min-h-[180px] md:min-h-[220px] xl:min-h-[240px] p-4 sm:p-6 xl:p-8 rounded-[10px] xl:rounded-[14px] bg-[#FFF] gap-2 sm:gap-3 xl:gap-3">
              <h2 className="text-lg sm:text-xl xl:text-xl font-bold mb-1 sm:mb-2 xl:mb-2">Product Specifications</h2>
              {product.specifications.map((spec, i) => (
                <div key={i} className="flex items-center gap-2 sm:gap-3 xl:gap-3">
                  <IoIosCheckmarkCircle className="text-[#047857] text-2xl flex-shrink-0" style={{ verticalAlign: 'middle' }} />
                  <div>
                    <span className="font-semibold text-[12px] sm:text-base xl:text-base">{spec.title}</span>{" "}
                    <span className="text-[#252525] text-[12px] sm:text-base xl:text-base">{spec.desc}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Buttons - vertical */}
            <div className="flex flex-col gap-3 sm:gap-4 xl:gap-4 w-full mt-1 xl:mt-2">
              <button className="w-full h-[48px] sm:h-[54px] md:h-[60px] xl:h-[60px] rounded-[10px] xl:rounded-[14px] bg-[#223C7C] text-white flex items-center justify-center shadow hover:bg-[#1a2e5c] transition"
                style={{ color: '#FFF', fontFamily: 'Montserrat', fontSize: '16px', fontWeight: 600, lineHeight: 0, letterSpacing: '-0.88px' }}>
                Add to Cart
              </button>
              <button className="w-full h-[48px] sm:h-[54px] md:h-[60px] xl:h-[60px] rounded-[10px] xl:rounded-[14px] bg-white border border-[#223C7C] text-[#223C7C] flex items-center justify-center shadow hover:bg-[#e6eaf6] transition"
                style={{ color: '#223C7C', fontFamily: 'Montserrat', fontSize: '16px', fontWeight: 600, lineHeight: 0, letterSpacing: '-0.88px' }}>
                Size Chart
              </button>
            </div>
          </div>
        </div>
      </div>
      <YouMayLike/>
      <QuickEnquiry/>
      <Footer/>
    </div>
  );
}
