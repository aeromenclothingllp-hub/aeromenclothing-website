"use client";
import Footer from "@/components/shared/Footer";
import SolidHeader from "@/components/shared/SolidHeader";
import PartnerLogo from "@/components/user/home/partnerlogo";
import React, { useEffect, useRef } from "react";
import { BsGlobe2, BsBuilding } from "react-icons/bs";
import { FaBriefcase, FaTshirt, FaMapMarkerAlt } from "react-icons/fa";
import { HiShoppingCart } from "react-icons/hi";
import { MdAddBusiness, MdLabelImportant } from "react-icons/md";
import { FaGlobe, FaGraduationCap, FaPlane } from "react-icons/fa";
import { IoIosHammer } from "react-icons/io";
import Image from "next/image";
import FAQSection from "@/components/user/whoweserve/FAQSection";
import Head from "next/head";

const STATIC_ASSETS_BASE_URL = process.env.NEXT_PUBLIC_STATIC_ASSETS_URL;
const WHO_WE_SERVE_IMAGES_PATH = "who-we-serve";

// Helper for image URLs
const getWhoWeServeImageUrl = (imageName) =>
  `${STATIC_ASSETS_BASE_URL}/${WHO_WE_SERVE_IMAGES_PATH}/${imageName}`;

const Whoweserve = () => {
  // --- FAQ Auto-scroll logic ---
  const faqScrollRef = useRef(null);
  const isUserInteracting = useRef(false);
  const scrollSpeed = 0.5; // pixels per frame

  useEffect(() => {
    const container = faqScrollRef.current;
    if (!container) return;

    let animationFrame;

    // Pause auto-scroll on user interaction
    const handleUserScroll = () => {
      isUserInteracting.current = true;
      // Resume auto-scroll after 2 seconds of no interaction
      clearTimeout(container._resumeTimeout);
      container._resumeTimeout = setTimeout(() => {
        isUserInteracting.current = false;
      }, 2000);
    };

    container.addEventListener("wheel", handleUserScroll, { passive: true });
    container.addEventListener("touchstart", handleUserScroll, {
      passive: true,
    });
    container.addEventListener("mousedown", handleUserScroll, {
      passive: true,
    });

    const scrollContainer = document.querySelector(
      '[ref="scrollContainerRef"]'
    );

    if (scrollContainer) {
      let scrollSpeed = 1;
      let isScrolling = true;

      const autoScroll = () => {
        if (!isScrolling) return;

        scrollContainer.scrollTop += scrollSpeed;

        if (
          scrollContainer.scrollTop >=
          scrollContainer.scrollHeight - scrollContainer.clientHeight
        ) {
          scrollContainer.scrollTop = 0;
        }

        requestAnimationFrame(autoScroll);
      };

      scrollContainer.addEventListener("mouseenter", () => {
        isScrolling = false;
      });

      scrollContainer.addEventListener("mouseleave", () => {
        isScrolling = true;
        requestAnimationFrame(autoScroll);
      });

      requestAnimationFrame(autoScroll);
    }

    function scrollStep() {
      if (!container) return;
      if (!isUserInteracting.current) {
        // If reached the end of first content, reset to top
        if (container.scrollTop >= container.scrollHeight / 2) {
          container.scrollTop = 0;
        } else {
          container.scrollTop += scrollSpeed;
        }
      }
      animationFrame = requestAnimationFrame(scrollStep);
    }

    animationFrame = requestAnimationFrame(scrollStep);

    return () => {
      cancelAnimationFrame(animationFrame);
      container.removeEventListener("wheel", handleUserScroll);
      container.removeEventListener("touchstart", handleUserScroll);
      container.removeEventListener("mousedown", handleUserScroll);
      clearTimeout(container._resumeTimeout);
    };
  }, []);

  return (
    <div>
      {/* --- SEO Meta Tags --- */}
      <Head>
        <title>
          Who We Serve | Aeromen – B2B Shirt Manufacturer for Retail, Corporate & Export
        </title>
        <meta
          name="description"
          content="Discover how Aeromen supports retailers, exporters, corporates, and uniform buyers with premium shirts, private label manufacturing, and fast nationwide delivery."
        />
      </Head>
      <SolidHeader />
      <div className="min-h-screen bg-[#F2F4F8] flex flex-col justify-between">
        <div className="flex flex-col lg:flex-row justify-between max-w-[1447px] mx-auto pt-8 lg:pt-16 pb-8 w-full px-4 lg:px-0">
          {/* Left Section */}
          <div
            className="flex flex-col justify-center w-full lg:w-auto mb-8 lg:mb-0"
            style={{ width: "100%", maxWidth: 522 }}
          >
            <h1
              className="font-extrabold text-[24px] sm:text-[40px] lg:text-[48px] leading-[28px] sm:leading-[48px] lg:leading-[56px] tracking-[-0.96px] sm:tracking-[-1.6px] lg:tracking-[-1.92px] font-['Montserrat'] text-[#021137] mb-3 sm:mb-4 text-center lg:text-left"
              style={{ minHeight: "auto", height: "auto" }}
            >
              From High Streets to Hypermarkets - We Deliver
            </h1>
            <p
              className="font-['Open_Sans'] text-[14px] sm:text-[18px] lg:text-[20px] font-medium text-[#021137] mb-4 sm:mb-6 tracking-[-0.56px] sm:tracking-[-0.72px] lg:tracking-[-0.8px] text-center lg:text-left"
              style={{ minHeight: "auto", height: "auto" }}
            >
              Aeromen proudly serves India's most demanding businesses across
              fashion, export, and uniform supply.
            </p>
            <button className="flex justify-center items-center gap-2 w-full max-w-[295px] sm:w-[280px] lg:w-[328px] h-[45px] sm:h-[49px] px-4 py-2 rounded-[12px] bg-[#021137] text-white font-semibold text-base sm:text-lg font-['Montserrat'] shadow-md hover:bg-[#010a1f] transition mx-auto lg:mx-0 whitespace-nowrap">
              Explore Our Client Segments
            </button>
          </div>
          {/* Right Section - Image Grid */}
          <div className="flex flex-col gap-3 lg:gap-4 w-full lg:w-auto">
            {/* Top Row */}
            <div className="grid grid-cols-2 sm:flex sm:flex-row gap-3 lg:gap-4 lg:ml-26.5">
              <Image
                src={getWhoWeServeImageUrl("1.jpg")}
                alt="Premium checked shirts for retail chains"
                width={303}
                height={261}
                className="rounded-[12px] object-cover w-full sm:w-[150px] lg:w-[303px] h-[150px] sm:h-[220px] lg:h-[261px]"
              />
              <Image
                // src={getWhoWeServeImageUrl("2.jpg")}
                src="https://images.unsplash.com/photo-1561053720-76cd73ff22c3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fHNoaXJ0c3xlbnwwfHwwfHx8MA%3D%3D"
                alt="Private label shirt manufacturing in India"
                width={383}
                height={261}
                className="rounded-[12px] object-cover w-full sm:w-[200px] lg:w-[383px] h-[150px] sm:h-[220px] lg:h-[261px]"
              />
            </div>
            {/* Bottom Row */}
            <div className="grid grid-cols-2 sm:flex sm:flex-row gap-3 lg:gap-4">
              <Image
                src={getWhoWeServeImageUrl("3.jpg")}
                alt="Export quality shirts ready for shipment"
                width={303}
                height={261}
                className="rounded-[12px] object-cover w-full sm:w-[150px] lg:w-[303px] h-[150px] sm:h-[220px] lg:h-[261px]"
              />
              <Image
                src={getWhoWeServeImageUrl("4.jpg")}
                alt="Corporate uniform shirts for hotels and offices"
                width={491}
                height={261}
                className="rounded-[12px] object-cover w-full sm:w-[250px] lg:w-[491px] h-[150px] sm:h-[220px] lg:h-[261px]"
              />
            </div>
          </div>
        </div>
        {/* Who We Serve Cards Section */}
        <div className="w-full flex flex-col items-center py-12 bg-[#F8F9FB]">
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 lg:gap-8 w-full max-w-[1300px] px-2 sm:px-4">
            {/* Card 1: Retail Chains */}
            <div className="flex flex-col max-w-[180px] sm:max-w-[413px] w-full p-2 sm:p-6 rounded-[10px] sm:rounded-[12px] border border-[#9EAFC6] bg-white/60 gap-1.5 sm:gap-2 mx-auto">
              <div className="mb-1 sm:mb-2">
                <MdAddBusiness
                  size={22}
                  className="sm:hidden"
                  color="#021137"
                />
                <MdAddBusiness
                  size={32}
                  className="hidden sm:inline"
                  color="#021137"
                />
              </div>
              <div className="h-[22px] sm:h-[30px] w-full text-[#021137] font-['Montserrat'] text-[15px] sm:text-[22px] font-semibold leading-normal tracking-[-0.6px] sm:tracking-[-0.88px]">
                Retail Chains & Stores
              </div>
              <div className="w-full text-[#818181] font-['Open_Sans'] text-[11px] sm:text-[13px] font-normal leading-normal tracking-[-0.44px] sm:tracking-[-0.52px]">
                Reliable shirt supply for fashion retail chains and MBOs across
                India. Our restocking system enables high-volume dispatches
                within 48 hours — ensuring zero stockouts.
              </div>
            </div>
            {/* Card 2: White Label Options */}
            <div className="flex flex-col max-w-[180px] sm:max-w-[413px] w-full p-2 sm:p-6 rounded-[10px] sm:rounded-[12px] border border-[#9EAFC6] bg-white/60 gap-1.5 sm:gap-2 mx-auto">
              <div className="mb-1 sm:mb-2">
                <HiShoppingCart
                  size={22}
                  className="sm:hidden"
                  color="#021137"
                />
                <HiShoppingCart
                  size={32}
                  className="hidden sm:inline"
                  color="#021137"
                />
              </div>
              <div className="h-[22px] sm:h-[30px] w-full text-[#021137] font-['Montserrat'] text-[15px] sm:text-[22px] font-semibold leading-normal tracking-[-0.6px] sm:tracking-[-0.88px]">
                White & Private Label Clients
              </div>
              {/* Added margin-top for mobile to push text down */}
              <div className="w-full text-[#818181] font-['Open_Sans'] text-[10px] sm:text-[12px] font-normal leading-normal tracking-[-0.44px] sm:tracking-[-0.52px] mt-4 sm:mt-0">
                Premium blank shirts delivered without branding — ready for your
                label, tag, and packaging customization. Ideal for private label
                & D2C brands.
              </div>
            </div>
            {/* Card 3: Export Houses */}
            <div className="flex flex-col max-w-[180px] sm:max-w-[413px] w-full p-2 sm:p-6 rounded-[10px] sm:rounded-[12px] border border-[#9EAFC6] bg-white/60 gap-1.5 sm:gap-2 mx-auto">
              <div className="mb-1 sm:mb-2">
                <BsGlobe2 size={22} className="sm:hidden" color="#021137" />
                <BsGlobe2
                  size={32}
                  className="hidden sm:inline"
                  color="#021137"
                />
              </div>
              <div className="h-[22px] sm:h-[30px] w-full text-[#021137] font-['Montserrat'] text-[15px] sm:text-[22px] font-semibold leading-normal tracking-[-0.6px] sm:tracking-[-0.88px]">
                Export Houses
              </div>
              <div className="w-full text-[#818181] font-['Open_Sans'] text-[11px] sm:text-[13px] font-normal leading-normal tracking-[-0.44px] sm:tracking-[-0.52px]">
                Large-scale production for Africa, the Middle East, and
                Southeast Asia. Barcoded, export-ready shirts with consistent
                lead times and global quality compliance.
              </div>
            </div>
            {/* Card 4: Uniform Buyers */}
            <div className="flex flex-col max-w-[180px] sm:max-w-[413px] w-full p-2 sm:p-6 rounded-[10px] sm:rounded-[12px] border border-[#9EAFC6] bg-white/60 gap-1.5 sm:gap-2 mx-auto">
              <div className="mb-1 sm:mb-2">
                <FaTshirt size={22} className="sm:hidden" color="#021137" />
                <FaTshirt
                  size={32}
                  className="hidden sm:inline"
                  color="#021137"
                />
              </div>
              <div className="h-[22px] sm:h-[30px] w-full text-[#021137] font-['Montserrat'] text-[15px] sm:text-[22px] font-semibold leading-normal tracking-[-0.6px] sm:tracking-[-0.88px]">
                Uniform Buyers
              </div>
              <div className="w-full text-[#818181] font-['Open_Sans'] text-[11px] sm:text-[13px] font-normal leading-normal tracking-[-0.44px] sm:tracking-[-0.52px]">
                Uniform shirt solutions for hotels, corporates, schools, and
                hospitality brands. Includes fabric-matching, sizing grids, and
                label printing for easy distribution.
              </div>
            </div>
            {/* Card 5: Boutique Stores */}
            <div className="flex flex-col max-w-[180px] sm:max-w-[413px] w-full p-2 sm:p-6 rounded-[10px] sm:rounded-[12px] border border-[#9EAFC6] bg-white/60 gap-1.5 sm:gap-2 mx-auto">
              <div className="mb-1 sm:mb-2">
                <FaBriefcase size={22} className="sm:hidden" color="#021137" />
                <FaBriefcase
                  size={32}
                  className="hidden sm:inline"
                  color="#021137"
                />
              </div>
              <div className="h-[22px] sm:h-[30px] w-full text-[#021137] font-['Montserrat'] text-[15px] sm:text-[22px] font-semibold leading-normal tracking-[-0.6px] sm:tracking-[-0.88px]">
                Boutique Stores
              </div>
              <div className="w-full text-[#818181] font-['Open_Sans'] text-[11px] sm:text-[13px] font-normal leading-normal tracking-[-0.44px] sm:tracking-[-0.52px]">
                Capsule collections with low MOQs (200–400 pcs) for curated
                fashion boutiques. Perfect for limited-edition, trend-forward
                retail assortments.
              </div>
            </div>
            {/* Card 6: Corporate Orders */}
            <div className="flex flex-col max-w-[180px] sm:max-w-[413px] w-full p-2 sm:p-6 rounded-[10px] sm:rounded-[12px] border border-[#9EAFC6] bg-white/60 gap-1.5 sm:gap-2 mx-auto">
              <div className="mb-1 sm:mb-2">
                <MdLabelImportant
                  size={22}
                  className="sm:hidden"
                  color="#021137"
                />
                <MdLabelImportant
                  size={32}
                  className="hidden sm:inline"
                  color="#021137"
                />
              </div>
              <div className="h-[22px] sm:h-[30px] w-full text-[#021137] font-['Montserrat'] text-[15px] sm:text-[22px] font-semibold leading-normal tracking-[-0.6px] sm:tracking-[-0.88px]">
                Corporate Orders
              </div>
              <div className="w-full text-[#818181] font-['Open_Sans'] text-[11px] sm:text-[13px] font-normal leading-normal tracking-[-0.44px] sm:tracking-[-0.52px]">
                End-to-end uniform shirt programs for large enterprises. Custom
                sizing, logo embroidery, and pan-India delivery — ideal for
                staff wear, events, and promotions.
              </div>
            </div>
          </div>
        </div>
        {/* Who We Serve - Impact Metrics Section */}
        <div className="w-full flex flex-col items-center py-12 bg-[#F8F9FB]">
          <div className="grid grid-cols-3 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 lg:gap-8 w-full max-w-[1300px] px-2 sm:px-4">
            {/* Metric 1: Shirts Delivered */}
            <div className="flex flex-col items-center justify-center gap-1 sm:gap-2 w-full max-w-[180px] sm:max-w-[413px] p-3 sm:p-4 rounded-[10px] sm:rounded-[12px] border border-[#9EAFC6] bg-white/60 mx-auto">
              <span className="text-[26px] sm:text-[32px] lg:text-[36px] font-extrabold text-[#021137] leading-tight">
                2.5M+
              </span>
              <span className="text-[12px] sm:text-[15px] lg:text-[16px] font-medium text-[#021137]">
                Shirts Delivered
              </span>
            </div>
            {/* Metric 2: Active States */}
            <div className="flex flex-col items-center justify-center gap-1 sm:gap-2 w-full max-w-[180px] sm:max-w-[413px] p-3 sm:p-4 rounded-[10px] sm:rounded-[12px] border border-[#9EAFC6] bg-white/60 mx-auto">
              <span className="text-[26px] sm:text-[32px] lg:text-[36px] font-extrabold text-[#021137] leading-tight">
                10+
              </span>
              <span className="text-[12px] sm:text-[15px] lg:text-[16px] font-medium text-[#021137]">
                Active States
              </span>
            </div>
            {/* Metric 3: Trusted Retailers */}
            <div className="flex flex-col items-center justify-center gap-1 sm:gap-2 w-full max-w-[180px] sm:max-w-[413px] p-3 sm:p-4 rounded-[10px] sm:rounded-[12px] border border-[#9EAFC6] bg-white/60 mx-auto">
              <span className="text-[26px] sm:text-[32px] lg:text-[36px] font-extrabold text-[#021137] leading-tight">
                1,000+
              </span>
              <span className="text-[12px] sm:text-[15px] lg:text-[16px] font-medium text-[#021137]">
                Trusted Retailers
              </span>
            </div>
          </div>
        </div>
      </div>
      <section
        style={{
          width: "100%",
          background: "#F8F8F8",
          padding: "24px 0 40px 0",
        }}
      >
        <div className="w-full max-w-[1300px] mx-auto flex flex-col items-center px-4">
          <h2
            style={{
              height: 59,
              alignSelf: "stretch",
              color: "#021137",
              textAlign: "center",
              fontFamily: "Montserrat",
              fontSize: 38,
              fontStyle: "normal",
              fontWeight: 700,
              lineHeight: "44px",
              letterSpacing: "-1.52px",
              marginBottom: 48,
            }}
          >
            Industry Impact
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 w-full">
            {/* Card 1: Fashion Retail */}
            <div
              style={{
                display: "flex",
                height: 190,
                padding: 40,
                justifyContent: "center",
                alignItems: "center",
                gap: 29,
                borderRadius: 24,
                border: "1px solid #021137",
                background: "#F8F8F8",
              }}
              className="flex flex-col items-center justify-center gap-2 sm:gap-[29px] rounded-[16px] sm:rounded-[24px] border border-[#021137] bg-[#F8F8F8] max-w-[160px] sm:max-w-[413px] w-full mx-auto h-[120px] sm:h-[190px] p-2 sm:p-[40px]"
            >
              <div className="flex flex-col items-center justify-center">
                <span className="w-[32px] h-[32px] sm:w-[64px] sm:h-[64px] flex items-center justify-center rounded-full bg-[#021137] mb-1">
                  <FaTshirt size={18} className="sm:hidden" color="#fff" />
                  <FaTshirt
                    size={32}
                    className="hidden sm:inline"
                    color="#fff"
                  />
                </span>
                <div className="text-center">
                  <div className="font-bold text-[13px] sm:text-[20px] font-['Montserrat'] text-[#021137] leading-tight">
                    Retail Chains & Stores
                  </div>
                  <div className="text-[9px] sm:text-[15px] text-[#818181] font-['Open_Sans'] mt-1">
                    Supplying high-quality, durable shirt basics for fast-paced
                    retail.
                  </div>
                </div>
              </div>
            </div>
            {/* Card 2: Exports */}
            <div
              style={{
                display: "flex",
                height: 190,
                padding: 40,
                justifyContent: "center",
                alignItems: "center",
                gap: 29,
                borderRadius: 24,
                border: "1px solid #021137",
                background: "#F8F8F8",
              }}
              className="flex flex-col items-center justify-center gap-2 sm:gap-[29px] rounded-[16px] sm:rounded-[24px] border border-[#021137] bg-[#F8F8F8] max-w-[160px] sm:max-w-[413px] w-full mx-auto h-[120px] sm:h-[190px] p-2 sm:p-[40px]"
            >
              <div className="flex flex-col items-center justify-center">
                <span className="w-[32px] h-[32px] sm:w-[64px] sm:h-[64px] flex items-center justify-center rounded-full bg-[#021137] mb-1">
                  <FaGlobe size={18} className="sm:hidden" color="#fff" />
                  <FaGlobe
                    size={32}
                    className="hidden sm:inline"
                    color="#fff"
                  />
                </span>
                <div className="text-center">
                  <div className="font-bold text-[13px] sm:text-[20px] font-['Montserrat'] text-[#021137] leading-tight">
                    Export Houses
                  </div>
                  <div className="text-[9px] sm:text-[15px] text-[#818181] font-['Open_Sans'] mt-1">
                    Exporting premium 'Made in India' shirts with barcoded
                    packaging and strict QC.
                  </div>
                </div>
              </div>
            </div>
            {/* Card 3: Corporates */}
            <div
              style={{
                display: "flex",
                height: 190,
                padding: 40,
                justifyContent: "center",
                alignItems: "center",
                gap: 29,
                borderRadius: 24,
                border: "1px solid #021137",
                background: "#F8F8F8",
              }}
              className="flex flex-col items-center justify-center gap-2 sm:gap-[29px] rounded-[16px] sm:rounded-[24px] border border-[#021137] bg-[#F8F8F8] max-w-[160px] sm:max-w-[413px] w-full mx-auto h-[120px] sm:h-[190px] p-2 sm:p-[40px]"
            >
              <div className="flex flex-col items-center justify-center">
                <span className="w-[32px] h-[32px] sm:w-[64px] sm:h-[64px] flex items-center justify-center rounded-full bg-[#021137] mb-1">
                  <BsBuilding size={18} className="sm:hidden" color="#fff" />
                  <BsBuilding
                    size={32}
                    className="hidden sm:inline"
                    color="#fff"
                  />
                </span>
                <div className="text-center">
                  <div className="font-bold text-[13px] sm:text-[20px] font-['Montserrat'] text-[#021137] leading-tight">
                    Corporate Orders
                  </div>
                  <div className="text-[9px] sm:text-[15px] text-[#818181] font-['Open_Sans'] mt-1">
                    Tailored uniforms for enterprises — consistent, comfortable,
                    and professional.
                  </div>
                </div>
              </div>
            </div>
            {/* Card 4: Institutions */}
            <div
              style={{
                display: "flex",
                height: 190,
                padding: 40,
                justifyContent: "center",
                alignItems: "center",
                gap: 29,
                borderRadius: 24,
                border: "1px solid #021137",
                background: "#F8F8F8",
              }}
              className="flex flex-col items-center justify-center gap-2 sm:gap-[29px] rounded-[16px] sm:rounded-[24px] border border-[#021137] bg-[#F8F8F8] max-w-[160px] sm:max-w-[413px] w-full mx-auto h-[120px] sm:h-[190px] p-2 sm:p-[40px]"
            >
              <div className="flex flex-col items-center justify-center">
                <span className="w-[32px] h-[32px] sm:w-[64px] sm:h-[64px] flex items-center justify-center rounded-full bg-[#021137] mb-1">
                  <FaGraduationCap
                    size={18}
                    className="sm:hidden"
                    color="#fff"
                  />
                  <FaGraduationCap
                    size={32}
                    className="hidden sm:inline"
                    color="#fff"
                  />
                </span>
                <div className="text-center">
                  <div className="font-bold text-[13px] sm:text-[20px] font-['Montserrat'] text-[#021137] leading-tight">
                    Institutions
                  </div>
                  <div className="text-[9px] sm:text-[15px] text-[#818181] font-['Open_Sans'] mt-1">
                    Long-lasting uniforms for schools and staff with easy
                    reordering.
                  </div>
                </div>
              </div>
            </div>
            {/* Card 5: Hospitality */}
            <div
              style={{
                display: "flex",
                height: 190,
                padding: 40,
                justifyContent: "center",
                alignItems: "center",
                gap: 29,
                borderRadius: 24,
                border: "1px solid #021137",
                background: "#F8F8F8",
              }}
              className="flex flex-col items-center justify-center gap-2 sm:gap-[29px] rounded-[16px] sm:rounded-[24px] border border-[#021137] bg-[#F8F8F8] max-w-[160px] sm:max-w-[413px] w-full mx-auto h-[120px] sm:h-[190px] p-2 sm:p-[40px]"
            >
              <div className="flex flex-col items-center justify-center">
                <span className="w-[32px] h-[32px] sm:w-[64px] sm:h-[64px] flex items-center justify-center rounded-full bg-[#021137] mb-1">
                  <FaPlane size={18} className="sm:hidden" color="#fff" />
                  <FaPlane
                    size={32}
                    className="hidden sm:inline"
                    color="#fff"
                  />
                </span>
                <div className="text-center">
                  <div className="font-bold text-[13px] sm:text-[20px] font-['Montserrat'] text-[#021137] leading-tight">
                    Hospitality
                  </div>
                  <div className="text-[9px] sm:text-[15px] text-[#818181] font-['Open_Sans'] mt-1">
                    Stylish, breathable uniforms for hotels, QSRs, and airlines
                    — built for daily shifts.
                  </div>
                </div>
              </div>
            </div>
            {/* Card 6: Manufacturing */}
            <div
              style={{
                display: "flex",
                height: 190,
                padding: 40,
                justifyContent: "center",
                alignItems: "center",
                gap: 29,
                borderRadius: 24,
                border: "1px solid #021137",
                background: "#F8F8F8",
              }}
              className="flex flex-col items-center justify-center gap-2 sm:gap-[29px] rounded-[16px] sm:rounded-[24px] border border-[#021137] bg-[#F8F8F8] max-w-[160px] sm:max-w-[413px] w-full mx-auto h-[120px] sm:h-[190px] p-2 sm:p-[40px]"
            >
              <div className="flex flex-col items-center justify-center">
                <span className="w-[32px] h-[32px] sm:w-[64px] sm:h-[64px] flex items-center justify-center rounded-full bg-[#021137] mb-1">
                  <IoIosHammer size={18} className="sm:hidden" color="#fff" />
                  <IoIosHammer
                    size={32}
                    className="hidden sm:inline"
                    color="#fff"
                  />
                </span>
                <div className="text-center">
                  <div className="font-bold text-[13px] sm:text-[20px] font-['Montserrat'] text-[#021137] leading-tight">
                    Manufacturing
                  </div>
                  <div className="text-[9px] sm:text-[15px] text-[#818181] font-['Open_Sans'] mt-1">
                    Comfortable, rugged workwear designed for factories and
                    industrial use.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="w-full bg-[#DEE2EB] py-16 lg:py-[65px] flex flex-col items-center justify-center px-4 sm:px-6 lg:px-0">
        <div className="w-full max-w-[1446px] flex flex-col items-center gap-2.5">
          <h2
            className="font-bold text-2xl sm:text-3xl lg:text-[38px] text-[#021137] mb-2 text-center w-full"
            style={{ fontFamily: "Montserrat" }}
          >
            Frequently asked questions
          </h2>
          <div
            className="font-medium text-base sm:text-lg lg:text-xl text-[#021137] mb-8 text-center w-full px-4 sm:px-0"
            style={{ fontFamily: "Open Sans" }}
          >
            Everything B2B buyers need to know about working with Aeromen.
          </div>

          {/* FAQ Cards Grid - Auto-Scrollable Container */}
          <div
            ref={faqScrollRef}
            className="w-full max-w-7xl h-[400px] sm:h-[500px] lg:h-[600px] overflow-y-auto scrollbar-thin scrollbar-thumb-[#223C7C] scrollbar-track-[#DEE2EB] pr-2"
          >
            <div className="flex flex-col gap-4 lg:gap-6 w-full">
              {/* Row 1 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-row gap-4 lg:gap-8">
                {/* Card 1 */}
                <div className="flex w-full lg:w-[632px] min-h-[100px] lg:min-h-[140px] lg:h-32 flex-col justify-center items-center gap-2.5 rounded-xl bg-white p-3 lg:p-6">
                  <div
                    className="font-semibold text-sm lg:text-lg text-[#021137] mb-1.5 self-start"
                    style={{ fontFamily: "Open Sans" }}
                  >
                    What types of businesses do you supply shirts to?
                  </div>
                  <div
                    className="text-[#555] text-xs lg:text-[15px] self-start leading-relaxed"
                    style={{ fontFamily: "Open Sans" }}
                  >
                    We supply to a wide range of B2B buyers including retail
                    chains, e-commerce resellers, exporters, corporate uniform
                    buyers, boutique stores, and private label fashion brands.
                  </div>
                </div>
                {/* Card 2 */}
                <div className="flex w-full lg:w-[632px] min-h-[100px] lg:min-h-[140px] lg:h-32 flex-col justify-center items-center gap-2.5 rounded-xl bg-white p-3 lg:p-6">
                  <div
                    className="font-semibold text-sm lg:text-lg text-[#021137] mb-1.5 self-start"
                    style={{ fontFamily: "Open Sans" }}
                  >
                    What is the minimum order quantity (MOQ)?
                  </div>
                  <div
                    className="text-[#555] text-xs lg:text-[15px] self-start leading-relaxed"
                    style={{ fontFamily: "Open Sans" }}
                  >
                    MOQ for ready stock shirts starts at 150–200 pieces. For
                    made-to-order or custom label production, the MOQ depends on
                    fabric and design but typically starts from 300 pcs.
                  </div>
                </div>
              </div>

              {/* Row 2 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-row gap-4 lg:gap-8">
                {/* Card 3 */}
                <div className="flex w-full lg:w-[632px] min-h-[100px] lg:min-h-[140px] lg:h-32 flex-col justify-center items-center gap-2.5 rounded-xl bg-white p-3 lg:p-6">
                  <div
                    className="font-semibold text-sm lg:text-lg text-[#021137] mb-1.5 self-start"
                    style={{ fontFamily: "Open Sans" }}
                  >
                    Do you offer private label or custom branding?
                  </div>
                  <div
                    className="text-[#555] text-xs lg:text-[15px] self-start leading-relaxed"
                    style={{ fontFamily: "Open Sans" }}
                  >
                    Yes. We provide full private label services — including neck
                    tags, custom barcodes, and brand packaging — ideal for D2C
                    and export clients.
                  </div>
                </div>
                {/* Card 4 */}
                <div className="flex w-full lg:w-[632px] min-h-[100px] lg:min-h-[140px] lg:h-32 flex-col justify-center items-center gap-2.5 rounded-xl bg-white p-3 lg:p-6">
                  <div
                    className="font-semibold text-sm lg:text-lg text-[#021137] mb-1.5 self-start"
                    style={{ fontFamily: "Open Sans" }}
                  >
                    Can we order a sample before placing a bulk order?
                  </div>
                  <div
                    className="text-[#555] text-xs lg:text-[15px] self-start leading-relaxed"
                    style={{ fontFamily: "Open Sans" }}
                  >
                    Yes. We offer fabric swatches as samples so you can assess
                    quality, texture, and finish before placing a bulk order.
                    Ready shirt samples are not provided.
                  </div>
                </div>
              </div>

              {/* Row 3 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-row gap-4 lg:gap-8">
                {/* Card 5 */}
                <div className="flex w-full lg:w-[632px] min-h-[100px] lg:min-h-[140px] lg:h-32 flex-col justify-center items-center gap-2.5 rounded-xl bg-white p-3 lg:p-6">
                  <div
                    className="font-semibold text-sm lg:text-lg text-[#021137] mb-1.5 self-start"
                    style={{ fontFamily: "Open Sans" }}
                  >
                    Do you support fast turnaround or urgent orders?
                  </div>
                  <div
                    className="text-[#555] text-xs lg:text-[15px] self-start leading-relaxed"
                    style={{ fontFamily: "Open Sans" }}
                  >
                    Yes, we support urgent orders and fast turnaround for select
                    styles and volumes. Please contact us for availability and
                    timelines.
                  </div>
                </div>
                {/* Card 6 */}
                <div className="flex w-full lg:w-[632px] min-h-[100px] lg:min-h-[140px] lg:h-32 flex-col justify-center items-center gap-2.5 rounded-xl bg-white p-3 lg:p-6">
                  <div
                    className="font-semibold text-sm lg:text-lg text-[#021137] mb-1.5 self-start"
                    style={{ fontFamily: "Open Sans" }}
                  >
                    Do you ship across India and internationally?
                  </div>
                  <div
                    className="text-[#555] text-xs lg:text-[15px] self-start leading-relaxed"
                    style={{ fontFamily: "Open Sans" }}
                  >
                    Yes, we ship pan-India and to select international
                    destinations with full tracking and reliable logistics
                    partners.
                  </div>
                </div>
              </div>

              {/* Row 4 - Additional FAQs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-row gap-4 lg:gap-8">
                {/* Card 7 */}
                <div className="flex w-full lg:w-[632px] min-h-[100px] lg:min-h-[140px] lg:h-32 flex-col justify-center items-center gap-2.5 rounded-xl bg-white p-3 lg:p-6">
                  <div
                    className="font-semibold text-sm lg:text-lg text-[#021137] mb-1.5 self-start"
                    style={{ fontFamily: "Open Sans" }}
                  >
                    What payment terms do you offer?
                  </div>
                  <div
                    className="text-[#555] text-xs lg:text-[15px] self-start leading-relaxed"
                    style={{ fontFamily: "Open Sans" }}
                  >
                    We offer flexible payment terms including advance payment,
                    partial advance with balance on delivery, and credit terms
                    for established customers. Terms vary based on order volume.
                  </div>
                </div>
                {/* Card 8 */}
                <div className="flex w-full lg:w-[632px] min-h-[100px] lg:min-h-[140px] lg:h-32 flex-col justify-center items-center gap-2.5 rounded-xl bg-white p-3 lg:p-6">
                  <div
                    className="font-semibold text-sm lg:text-lg text-[#021137] mb-1.5 self-start"
                    style={{ fontFamily: "Open Sans" }}
                  >
                    What quality assurance measures do you have?
                  </div>
                  <div
                    className="text-[#555] text-xs lg:text-[15px] self-start leading-relaxed"
                    style={{ fontFamily: "Open Sans" }}
                  >
                    We have a comprehensive QC process including fabric testing,
                    stitching quality checks, size accuracy verification, and
                    final inspection before dispatch.
                  </div>
                </div>
              </div>

              {/* Row 5 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-row gap-4 lg:gap-8">
                {/* Card 9 */}
                <div className="flex w-full lg:w-[632px] min-h-[100px] lg:min-h-[140px] lg:h-32 flex-col justify-center items-center gap-2.5 rounded-xl bg-white p-3 lg:p-6">
                  <div
                    className="font-semibold text-sm lg:text-lg text-[#021137] mb-1.5 self-start"
                    style={{ fontFamily: "Open Sans" }}
                  >
                    Do you offer customization for corporate uniforms?
                  </div>
                  <div
                    className="text-[#555] text-xs lg:text-[15px] self-start leading-relaxed"
                    style={{ fontFamily: "Open Sans" }}
                  >
                    Yes, we offer embroidery, custom sizing, fabric selection,
                    and branded packaging for corporate orders. Minimum
                    quantities apply for customization.
                  </div>
                </div>
                {/* Card 10 */}
                <div className="flex w-full lg:w-[632px] min-h-[100px] lg:min-h-[140px] lg:h-32 flex-col justify-center items-center gap-2.5 rounded-xl bg-white p-3 lg:p-6">
                  <div
                    className="font-semibold text-sm lg:text-lg text-[#021137] mb-1.5 self-start"
                    style={{ fontFamily: "Open Sans" }}
                  >
                    What is your typical delivery timeline?
                  </div>
                  <div
                    className="text-[#555] text-xs lg:text-[15px] self-start leading-relaxed"
                    style={{ fontFamily: "Open Sans" }}
                  >
                    Ready stock orders ship within 48-72 hours. Custom orders
                    typically take 7-15 days depending on complexity and volume.
                    Express delivery available.
                  </div>
                </div>
              </div>

              {/* Row 6 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-row gap-4 lg:gap-8">
                {/* Card 11 */}
                <div className="flex w-full lg:w-[632px] min-h-[100px] lg:min-h-[140px] lg:h-32 flex-col justify-center items-center gap-2.5 rounded-xl bg-white p-3 lg:p-6">
                  <div
                    className="font-semibold text-sm lg:text-lg text-[#021137] mb-1.5 self-start"
                    style={{ fontFamily: "Open Sans" }}
                  >
                    Do you provide size charts and measurements?
                  </div>
                  <div
                    className="text-[#555] text-xs lg:text-[15px] self-start leading-relaxed"
                    style={{ fontFamily: "Open Sans" }}
                  >
                    Yes, we provide detailed size charts for all our shirt
                    styles. We also offer custom sizing for bulk orders to
                    ensure perfect fit for your customers.
                  </div>
                </div>
                {/* Card 12 */}
                <div className="flex w-full lg:w-[632px] min-h-[100px] lg:min-h-[140px] lg:h-32 flex-col justify-center items-center gap-2.5 rounded-xl bg-white p-3 lg:p-6">
                  <div
                    className="font-semibold text-sm lg:text-lg text-[#021137] mb-1.5 self-start"
                    style={{ fontFamily: "Open Sans" }}
                  >
                    What fabrics and materials do you work with?
                  </div>
                  <div
                    className="text-[#555] text-xs lg:text-[15px] self-start leading-relaxed"
                    style={{ fontFamily: "Open Sans" }}
                  >
                    We work with premium cotton, cotton-polyester blends, linen,
                    and performance fabrics. All materials are tested for
                    quality and durability.
                  </div>
                </div>
              </div>

              {/* Row 7 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-row gap-4 lg:gap-8">
                {/* Card 13 */}
                <div className="flex w-full lg:w-[632px] min-h-[100px] lg:min-h-[140px] lg:h-32 flex-col justify-center items-center gap-2.5 rounded-xl bg-white p-3 lg:p-6">
                  <div
                    className="font-semibold text-sm lg:text-lg text-[#021137] mb-1.5 self-start"
                    style={{ fontFamily: "Open Sans" }}
                  >
                    Can you handle large volume orders?
                  </div>
                  <div
                    className="text-[#555] text-xs lg:text-[15px] self-start leading-relaxed"
                    style={{ fontFamily: "Open Sans" }}
                  >
                    Yes, we can handle orders from 200 pieces to 50,000+ pieces.
                    Our production capacity allows us to scale efficiently while
                    maintaining quality standards.
                  </div>
                </div>
                {/* Card 14 */}
                <div className="flex w-full lg:w-[632px] min-h-[100px] lg:min-h-[140px] lg:h-32 flex-col justify-center items-center gap-2.5 rounded-xl bg-white p-3 lg:p-6">
                  <div
                    className="font-semibold text-sm lg:text-lg text-[#021137] mb-1.5 self-start"
                    style={{ fontFamily: "Open Sans" }}
                  >
                    Do you offer after-sales support?
                  </div>
                  <div
                    className="text-[#555] text-xs lg:text-[15px] self-start leading-relaxed"
                    style={{ fontFamily: "Open Sans" }}
                  >
                    Yes, we provide comprehensive after-sales support including
                    order tracking, delivery updates, and assistance with any
                    quality-related concerns.
                  </div>
                </div>
              </div>

              {/* Row 8 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-row gap-4 lg:gap-8">
                {/* Card 15 */}
                <div className="flex w-full lg:w-[632px] min-h-[100px] lg:min-h-[140px] lg:h-32 flex-col justify-center items-center gap-2.5 rounded-xl bg-white p-3 lg:p-6">
                  <div
                    className="font-semibold text-sm lg:text-lg text-[#021137] mb-1.5 self-start"
                    style={{ fontFamily: "Open Sans" }}
                  >
                    What makes Aeromen different from other suppliers?
                  </div>
                  <div
                    className="text-[#555] text-xs lg:text-[15px] self-start leading-relaxed"
                    style={{ fontFamily: "Open Sans" }}
                  >
                    We combine quality manufacturing with technology-driven
                    processes, fast delivery, competitive pricing, and
                    personalized customer service for B2B clients.
                  </div>
                </div>
                {/* Card 16 */}
                <div className="flex w-full lg:w-[632px] min-h-[100px] lg:min-h-[140px] lg:h-32 flex-col justify-center items-center gap-2.5 rounded-xl bg-white p-3 lg:p-6">
                  <div
                    className="font-semibold text-sm lg:text-lg text-[#021137] mb-1.5 self-start"
                    style={{ fontFamily: "Open Sans" }}
                  >
                    How do I get started with my first order?
                  </div>
                  <div
                    className="text-[#555] text-xs lg:text-[15px] self-start leading-relaxed"
                    style={{ fontFamily: "Open Sans" }}
                  >
                    Contact us via WhatsApp, email, or phone. We'll discuss your
                    requirements, share our catalog, and guide you through the
                    ordering process step by step.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="flex w-full max-w-full h-[300px] sm:h-[400px] md:h-[500px] lg:h-[541px] px-2 sm:px-8 md:px-16 lg:px-56 py-4 sm:py-16 lg:py-[76px] flex-col justify-center items-center gap-2.5 relative m-0 rounded-none overflow-hidden">
        {/* Background image and overlay */}
        <Image
          src="https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=1447&q=80"
          alt="Low MOQ boutique shirt collections"
          fill
          className="absolute top-0 left-0 w-full h-[300px] sm:h-[400px] md:h-[500px] lg:h-[541px] object-cover z-0"
          style={{ objectFit: "cover" }}
        />
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100vw",
            background: "rgba(34, 60, 124, 0.75)",
            zIndex: 1,
          }}
          className="h-[300px] sm:h-[400px] md:h-[500px] lg:h-[541px]"
        />

        {/* Middle content */}
        <div
          className="flex flex-col items-center self-stretch relative z-20"
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            alignSelf: "stretch",
            position: "relative",
            zIndex: 2,
            paddingTop: 12,
            paddingBottom: 12,
          }}
        >
          <h2
            className="text-white text-center text-base sm:text-3xl md:text-4xl lg:text-[40px] font-bold leading-tight lg:leading-[48px] tracking-tight lg:tracking-[-1.6px] mb-2 sm:mb-4"
            style={{ fontFamily: "Montserrat" }}
          >
            The Bulk Shirt Partner Trusted by India's Smartest Sellers.
          </h2>
          <p
            className="text-[#E9ECF2] text-center text-xs sm:text-lg lg:text-xl font-normal mb-3 sm:mb-6 lg:mb-8 mt-0 px-2 sm:px-0 leading-relaxed"
            style={{ fontFamily: "Montserrat" }}
          >
            From bustling retail chains to niche fashion brands, Aeromen is the
            B2B
            <span className="hidden sm:inline">
              <br />
            </span>
            <span className="sm:hidden"> </span>
            shirt supplier businesses rely on — for quality, scale, and
            consistency.
          </p>
          <button
            className="text-[#E9ECF2] text-center text-xs sm:text-xl lg:text-[22px] font-semibold tracking-tight lg:tracking-[-0.88px] bg-transparent border-2 border-[#E9ECF2] rounded-xl px-4 sm:px-8 lg:px-9 py-2 sm:py-3 cursor-pointer transition-colors duration-200 hover:bg-[#E9ECF2] hover:text-[#223C7C]"
            style={{ fontFamily: "Montserrat" }}
          >
            Thank you for visiting
          </button>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default Whoweserve;
