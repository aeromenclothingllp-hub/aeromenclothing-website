"use client";
import Footer from "@/components/shared/Footer";
import SolidHeader from "@/components/shared/SolidHeader";
import PartnerLogo from "@/components/user/home/partnerlogo";
import React from "react";
import { BsGlobe2, BsBuilding } from "react-icons/bs";
import { FaBriefcase, FaTshirt, FaMapMarkerAlt } from "react-icons/fa";
import { HiShoppingCart } from "react-icons/hi";
import { MdAddBusiness, MdLabelImportant } from "react-icons/md";
import { FaGlobe, FaGraduationCap, FaPlane } from "react-icons/fa";
import { IoIosHammer } from "react-icons/io";

const Whoweserve = () => {
  return (
    <div>
      <SolidHeader />
      <div className="min-h-screen bg-[#F2F4F8] flex flex-col justify-between">
        <div className="flex flex-col lg:flex-row justify-between max-w-[1447px] mx-auto pt-8 lg:pt-16 pb-8 w-full px-4 lg:px-0">
          {/* Left Section */}
          <div
            className="flex flex-col justify-center w-full lg:w-auto mb-8 lg:mb-0"
            style={{ width: "100%", maxWidth: 522 }}
          >
            <h1
              className="font-extrabold text-[24px] sm:text-[40px] lg:text-[48px] leading-[28px] sm:leading-[48px] lg:leading-[56px] tracking-[-0.96px] sm:tracking-[-1.6px] lg:tracking-[-1.92px] font-['Montserrat'] text-black mb-3 sm:mb-4 text-center lg:text-left"
              style={{ minHeight: "auto", height: "auto" }}
            >
              From High Streets to
              <br />
              Hypermarkets — We
              <br />
              Deliver
            </h1>
            <p
              className="font-['Open_Sans'] text-[14px] sm:text-[18px] lg:text-[20px] font-medium text-black mb-4 sm:mb-6 tracking-[-0.56px] sm:tracking-[-0.72px] lg:tracking-[-0.8px] text-center lg:text-left"
              style={{ minHeight: "auto", height: "auto" }}
            >
              Aeromen proudly serves India's most demanding businesses across
              fashion, export, and uniform supply.
            </p>
            <button className="flex justify-center items-center gap-2 w-full max-w-[200px] sm:w-[280px] lg:w-[328px] h-[45px] sm:h-[49px] px-4 py-2 rounded-[12px] bg-[#223C7C] text-white font-semibold text-base sm:text-lg font-['Montserrat'] shadow-md hover:bg-[#1a2f5c] transition mx-auto lg:mx-0 whitespace-nowrap">
              Explore Our Clients
            </button>
          </div>
          {/* Right Section - Image Grid */}
          <div className="flex flex-col gap-3 lg:gap-4 w-full lg:w-auto">
            {/* Top Row */}
            <div className="grid grid-cols-2 sm:flex sm:flex-row gap-3 lg:gap-4 lg:ml-26.5">
              <img
                src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80"
                alt="Fashion Store Unsplash"
                className="rounded-[12px] object-cover w-full sm:w-[150px] lg:w-[303px] h-[150px] sm:h-[220px] lg:h-[261px]"
              />
              <img
                src="https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=800&q=80"
                alt="Business Meeting Unsplash"
                className="rounded-[12px] object-cover w-full sm:w-[200px] lg:w-[383px] h-[150px] sm:h-[220px] lg:h-[261px]"
              />
            </div>
            {/* Bottom Row */}
            <div className="grid grid-cols-2 sm:flex sm:flex-row gap-3 lg:gap-4">
              <img
                src="https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=800&q=80"
                alt="Textile Factory Unsplash"
                className="rounded-[12px] object-cover w-full sm:w-[150px] lg:w-[303px] h-[150px] sm:h-[220px] lg:h-[261px]"
              />
              <img
                src="https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=800&q=80"
                alt="Shirts Unsplash"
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
                  color="#223C7C"
                />
                <MdAddBusiness
                  size={32}
                  className="hidden sm:inline"
                  color="#223C7C"
                />
              </div>
              <div className="h-[22px] sm:h-[30px] w-full text-[#223C7C] font-['Montserrat'] text-[15px] sm:text-[22px] font-semibold leading-normal tracking-[-0.6px] sm:tracking-[-0.88px]">
                Retail Chains
              </div>
              <div className="w-full text-[#818181] font-['Open_Sans'] text-[11px] sm:text-[13px] font-normal leading-normal tracking-[-0.44px] sm:tracking-[-0.52px]">
                Consistent shirt supply for pan-India fashion stores and MBOs.
                We support high-volume restocking cycles with 48-hour dispatch
                capability.
              </div>
            </div>
            {/* Card 2: White Label Options */}
            <div className="flex flex-col max-w-[180px] sm:max-w-[413px] w-full p-2 sm:p-6 rounded-[10px] sm:rounded-[12px] border border-[#9EAFC6] bg-white/60 gap-1.5 sm:gap-2 mx-auto">
              <div className="mb-1 sm:mb-2">
                <HiShoppingCart
                  size={22}
                  className="sm:hidden"
                  color="#223C7C"
                />
                <HiShoppingCart
                  size={32}
                  className="hidden sm:inline"
                  color="#223C7C"
                />
              </div>
              <div className="h-[22px] sm:h-[30px] w-full text-[#223C7C] font-['Montserrat'] text-[15px] sm:text-[22px] font-semibold leading-normal tracking-[-0.6px] sm:tracking-[-0.88px]">
                White Label Options
              </div>
              <div className="w-full text-[#818181] font-['Open_Sans'] text-[11px] sm:text-[13px] font-normal leading-normal tracking-[-0.44px] sm:tracking-[-0.52px]">
                We supply premium shirts without any branding — ready for you to
                customize with your own labels and packaging.
              </div>
            </div>
            {/* Card 3: Export Houses */}
            <div className="flex flex-col max-w-[180px] sm:max-w-[413px] w-full p-2 sm:p-6 rounded-[10px] sm:rounded-[12px] border border-[#9EAFC6] bg-white/60 gap-1.5 sm:gap-2 mx-auto">
              <div className="mb-1 sm:mb-2">
                <BsGlobe2 size={22} className="sm:hidden" color="#223C7C" />
                <BsGlobe2
                  size={32}
                  className="hidden sm:inline"
                  color="#223C7C"
                />
              </div>
              <div className="h-[22px] sm:h-[30px] w-full text-[#223C7C] font-['Montserrat'] text-[15px] sm:text-[22px] font-semibold leading-normal tracking-[-0.6px] sm:tracking-[-0.88px]">
                Export Houses
              </div>
              <div className="w-full text-[#818181] font-['Open_Sans'] text-[11px] sm:text-[13px] font-normal leading-normal tracking-[-0.44px] sm:tracking-[-0.52px]">
                Bulk production for Africa, Middle East, and Southeast Asia.
                Barcoded, export-ready packaging with reliable lead times and
                QC.
              </div>
            </div>
            {/* Card 4: Uniform Buyers */}
            <div className="flex flex-col max-w-[180px] sm:max-w-[413px] w-full p-2 sm:p-6 rounded-[10px] sm:rounded-[12px] border border-[#9EAFC6] bg-white/60 gap-1.5 sm:gap-2 mx-auto">
              <div className="mb-1 sm:mb-2">
                <FaTshirt size={22} className="sm:hidden" color="#223C7C" />
                <FaTshirt
                  size={32}
                  className="hidden sm:inline"
                  color="#223C7C"
                />
              </div>
              <div className="h-[22px] sm:h-[30px] w-full text-[#223C7C] font-['Montserrat'] text-[15px] sm:text-[22px] font-semibold leading-normal tracking-[-0.6px] sm:tracking-[-0.88px]">
                Uniform Buyers
              </div>
              <div className="w-full text-[#818181] font-['Open_Sans'] text-[11px] sm:text-[13px] font-normal leading-normal tracking-[-0.44px] sm:tracking-[-0.52px]">
                Corporate shirts for hotels, staff, and educational
                institutions. Custom fit, fabric-matched batches with label and
                size-run support.
              </div>
            </div>
            {/* Card 5: Boutique Stores */}
            <div className="flex flex-col max-w-[180px] sm:max-w-[413px] w-full p-2 sm:p-6 rounded-[10px] sm:rounded-[12px] border border-[#9EAFC6] bg-white/60 gap-1.5 sm:gap-2 mx-auto">
              <div className="mb-1 sm:mb-2">
                <FaBriefcase size={22} className="sm:hidden" color="#223C7C" />
                <FaBriefcase
                  size={32}
                  className="hidden sm:inline"
                  color="#223C7C"
                />
              </div>
              <div className="h-[22px] sm:h-[30px] w-full text-[#223C7C] font-['Montserrat'] text-[15px] sm:text-[22px] font-semibold leading-normal tracking-[-0.6px] sm:tracking-[-0.88px]">
                Boutique Stores
              </div>
              <div className="w-full text-[#818181] font-['Open_Sans'] text-[11px] sm:text-[13px] font-normal leading-normal tracking-[-0.44px] sm:tracking-[-0.52px]">
                Low MOQ collections tailored for curated, trend-driven stores.
                We offer 200–400 pcs of niche designs ideal for seasonal drops.
              </div>
            </div>
            {/* Card 6: Corporate Orders */}
            <div className="flex flex-col max-w-[180px] sm:max-w-[413px] w-full p-2 sm:p-6 rounded-[10px] sm:rounded-[12px] border border-[#9EAFC6] bg-white/60 gap-1.5 sm:gap-2 mx-auto">
              <div className="mb-1 sm:mb-2">
                <MdLabelImportant
                  size={22}
                  className="sm:hidden"
                  color="#223C7C"
                />
                <MdLabelImportant
                  size={32}
                  className="hidden sm:inline"
                  color="#223C7C"
                />
              </div>
              <div className="h-[22px] sm:h-[30px] w-full text-[#223C7C] font-['Montserrat'] text-[15px] sm:text-[22px] font-semibold leading-normal tracking-[-0.6px] sm:tracking-[-0.88px]">
                Corporate Orders
              </div>
              <div className="w-full text-[#818181] font-['Open_Sans'] text-[11px] sm:text-[13px] font-normal leading-normal tracking-[-0.44px] sm:tracking-[-0.52px]">
                Tailored shirt programs for companies needing consistent quality
                across staff uniforms. Available with custom sizing, embroidery,
                and packaging — with delivery support across India.
              </div>
            </div>
          </div>
        </div>
      </div>
      <section
        style={{
          width: "100%",
          height: "auto",
          background: "#EAEEF3",
        }}
        className="rounded-none"
      >
        <div className="flex flex-row items-center justify-between w-full max-w-[1447px] h-full px-2 sm:px-8 py-3 sm:py-4 lg:py-8 gap-1 sm:gap-6 lg:gap-0 lg:flex-row lg:w-[1447px] lg:px-8 lg:pt-6">
          <div className="flex flex-col items-center flex-1 max-w-xs w-full min-w-[100px]">
            <span className="text-[15px] sm:text-xl md:text-3xl font-bold text-[#22346E]">
              2.5M+
            </span>
            <span className="mt-0.5 text-[11px] sm:text-sm md:text-base font-medium text-[#22346E] whitespace-nowrap">
              <span className="block sm:hidden">orders</span>
              <span className="hidden sm:block">Orders Delivered</span>
            </span>
          </div>
          <div className="flex flex-col items-center flex-1 max-w-xs w-full min-w-[100px]">
            <span className="text-[15px] sm:text-2xl md:text-3xl font-bold text-[#22346E]">
              10+
            </span>
            <span className="mt-0.5 text-[11px] sm:text-sm md:text-base font-medium text-[#22346E] whitespace-nowrap">
              <span className="block sm:hidden">states</span>
              <span className="hidden sm:block">States Served</span>
            </span>
          </div>
          <div className="flex flex-col items-center flex-1 max-w-xs w-full min-w-[100px]">
            <span className="text-[15px] sm:text-2xl md:text-3xl font-bold text-[#22346E]">
              1,000+
            </span>
            <span className="mt-0.5 text-[11px] sm:text-sm md:text-base font-medium text-[#22346E] whitespace-nowrap">
              <span className="block sm:hidden">retailers</span>
              <span className="hidden sm:block">Retailers Onboarded</span>
            </span>
          </div>
        </div>
      </section>
      <section
        style={{
          width: "100%",
          background: "#F8F8F8",
          padding: "24px 0 30px 0",
        }}
      >
        <div className="w-full max-w-[1235px] mx-auto px-4">
          <h2
            style={{
              height: 59,
              alignSelf: "stretch",
              color: "#000",
              textAlign: "center",
              fontFamily: "Montserrat",
              fontSize: 38,
              fontStyle: "normal",
              fontWeight: 700,
              lineHeight: "44px",
              letterSpacing: "-1.52px",
              marginBottom: 40,
            }}
          >
            Success Stories
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
            {/* Card 1 */}
            <div className="flex flex-col items-center justify-center gap-2 sm:gap-[13px] rounded-[16px] sm:rounded-[24px] border border-[#DEE2EB] bg-white max-w-[160px] sm:max-w-[352px] w-full mx-auto min-h-[140px] sm:h-[301px] p-2 sm:p-[34px_19px]">
              <div className="flex flex-col items-center justify-center">
                <span className="w-[32px] h-[32px] sm:w-[48px] sm:h-[48px] flex items-center justify-center rounded-full bg-[#223C7C] mb-1">
                  <FaMapMarkerAlt
                    size={18}
                    className="sm:hidden"
                    color="#fff"
                  />
                  <FaMapMarkerAlt
                    size={28}
                    className="hidden sm:inline"
                    color="#fff"
                  />
                </span>
                <div className="text-center">
                  <span className="font-bold text-[13px] sm:text-[17px] font-['Montserrat'] text-black leading-tight">
                    Retail Chain in Maharashtra
                  </span>
                </div>
              </div>
              <div className="text-[13px] sm:text-[28px] font-bold text-[#223C7C] font-['Montserrat'] leading-5 sm:leading-8 text-center w-full">
                8,500 pcs/month
              </div>
              <div className="text-[9px] sm:text-[14px] text-[#818181] font-['Open_Sans'] text-center w-full">
                Started with 600 pcs/month — scaled to 8,500/month in 5 months
              </div>
              <button className="flex justify-center items-center text-white text-[10px] sm:text-[14px] font-semibold mt-2 w-[80px] sm:w-[141px] h-[24px] sm:h-[38px] rounded-[10px] sm:rounded-[19px] bg-[#1A2D5D]">
                13x Growth
              </button>
            </div>
            {/* Card 2 */}
            <div className="flex flex-col items-center justify-center gap-2 sm:gap-[7px] rounded-[16px] sm:rounded-[24px] border border-[#DEE2EB] bg-white max-w-[160px] sm:max-w-[352px] w-full mx-auto min-h-[140px] sm:h-[301px] p-2 sm:p-[34px_19px]">
              <div className="flex flex-col items-center justify-center">
                <span className="w-[32px] h-[32px] sm:w-[48px] sm:h-[48px] flex items-center justify-center rounded-full bg-[#223C7C] mb-1">
                  <FaMapMarkerAlt
                    size={18}
                    className="sm:hidden"
                    color="#fff"
                  />
                  <FaMapMarkerAlt
                    size={28}
                    className="hidden sm:inline"
                    color="#fff"
                  />
                </span>
                <div className="text-center">
                  <span className="font-bold text-[13px] sm:text-[17px] font-['Montserrat'] text-black leading-tight">
                    Punjab Based Online Retailer
                  </span>
                </div>
              </div>
              <div className="text-[13px] sm:text-[28px] font-bold text-[#223C7C] font-['Montserrat'] leading-5 sm:leading-8 text-center w-full">
                3x Sales
              </div>
              <div className="text-[9px] sm:text-[14px] text-[#818181] font-['Open_Sans'] text-center w-full">
                Tripled their sales with Aeromen's fast delivery and wholesale
                pricing.
              </div>
              <button className="flex justify-center items-center text-white text-[10px] sm:text-[14px] font-semibold mt-2 w-[80px] sm:w-[141px] h-[24px] sm:h-[38px] rounded-[10px] sm:rounded-[19px] bg-[#1A2D5D]">
                300% Growth
              </button>
            </div>
            {/* Card 3 */}
            <div className="flex flex-col items-center justify-center gap-2 sm:gap-[7px] rounded-[16px] sm:rounded-[24px] border border-[#DEE2EB] bg-white max-w-[160px] sm:max-w-[352px] w-full mx-auto min-h-[140px] sm:h-[301px] p-2 sm:p-[34px_19px]">
              <div className="flex flex-col items-center justify-center">
                <span className="w-[32px] h-[32px] sm:w-[48px] sm:h-[48px] flex items-center justify-center rounded-full bg-[#223C7C] mb-1">
                  <FaMapMarkerAlt
                    size={18}
                    className="sm:hidden"
                    color="#fff"
                  />
                  <FaMapMarkerAlt
                    size={28}
                    className="hidden sm:inline"
                    color="#fff"
                  />
                </span>
                <div className="text-center">
                  <span className="font-bold text-[13px] sm:text-[17px] font-['Montserrat'] text-black leading-tight">
                    Export House in Mumbai
                  </span>
                </div>
              </div>
              <div className="text-[13px] sm:text-[28px] font-bold text-[#223C7C] font-['Montserrat'] leading-5 sm:leading-8 text-center w-full">
                5 Markets
              </div>
              <div className="text-[9px] sm:text-[14px] text-[#818181] font-['Open_Sans'] text-center w-full">
                Started shipping to 5 countries using Aeromen's export
                packaging.
              </div>
              <button className="flex justify-center items-center text-white text-[10px] sm:text-[14px] font-semibold mt-2 w-[80px] sm:w-[141px] h-[24px] sm:h-[38px] rounded-[10px] sm:rounded-[19px] bg-[#1A2D5D]">
                500% Growth
              </button>
            </div>
            {/* Card 4 */}
            <div className="flex flex-col items-center justify-center gap-2 sm:gap-[7px] rounded-[16px] sm:rounded-[24px] border border-[#DEE2EB] bg-white max-w-[160px] sm:max-w-[352px] w-full mx-auto min-h-[140px] sm:h-[301px] p-2 sm:p-[34px_19px]">
              <div className="flex flex-col items-center justify-center">
                <span className="w-[32px] h-[32px] sm:w-[48px] sm:h-[48px] flex items-center justify-center rounded-full bg-[#223C7C] mb-1">
                  <FaMapMarkerAlt
                    size={18}
                    className="sm:hidden"
                    color="#fff"
                  />
                  <FaMapMarkerAlt
                    size={28}
                    className="hidden sm:inline"
                    color="#fff"
                  />
                </span>
                <div className="text-center">
                  <span className="font-bold text-[13px] sm:text-[17px] font-['Montserrat'] text-black leading-tight">
                    Boutique in Bangalore
                  </span>
                </div>
              </div>
              <div className="text-[12px] sm:text-[24px] font-bold text-[#223C7C] font-['Montserrat'] leading-5 sm:leading-8 text-center w-full">
                Saved 40% on Inventory
              </div>
              <div className="text-[9px] sm:text-[14px] text-[#818181] font-['Open_Sans'] text-center w-full">
                Reduced stock costs by 40% without lowering product quality.
              </div>
              <button className="flex justify-center items-center text-white text-[10px] sm:text-[14px] font-semibold mt-2 w-[80px] sm:w-[141px] h-[24px] sm:h-[38px] rounded-[10px] sm:rounded-[19px] bg-[#1A2D5D]">
                40% Savings
              </button>
            </div>
            {/* Card 5 */}
            <div className="flex flex-col items-center justify-center gap-2 sm:gap-[7px] rounded-[16px] sm:rounded-[24px] border border-[#DEE2EB] bg-white max-w-[160px] sm:max-w-[352px] w-full mx-auto min-h-[140px] sm:h-[301px] p-2 sm:p-[34px_19px]">
              <div className="flex flex-col items-center justify-center">
                <span className="w-[32px] h-[32px] sm:w-[48px] sm:h-[48px] flex items-center justify-center rounded-full bg-[#223C7C] mb-1">
                  <FaMapMarkerAlt
                    size={18}
                    className="sm:hidden"
                    color="#fff"
                  />
                  <FaMapMarkerAlt
                    size={28}
                    className="hidden sm:inline"
                    color="#fff"
                  />
                </span>
                <div className="text-center">
                  <span className="font-bold text-[13px] sm:text-[17px] font-['Montserrat'] text-black leading-tight">
                    Vista Hotels
                  </span>
                </div>
              </div>
              <div className="text-[12px] sm:text-[24px] font-bold text-[#223C7C] font-['Montserrat'] leading-5 sm:leading-8 text-center w-full">
                99.4% Accuracy
              </div>
              <div className="text-[9px] sm:text-[14px] text-[#818181] font-['Open_Sans'] text-center w-full">
                Delivered 99.4% size-accurate uniforms across 65 properties
              </div>
              <button className="flex justify-center items-center text-white text-[10px] sm:text-[14px] font-semibold mt-2 w-[80px] sm:w-[141px] h-[24px] sm:h-[38px] rounded-[10px] sm:rounded-[19px] bg-[#1A2D5D]">
                99.4% Accuracy
              </button>
            </div>
            {/* Card 6 */}
            <div className="flex flex-col items-center justify-center gap-2 sm:gap-[7px] rounded-[16px] sm:rounded-[24px] border border-[#DEE2EB] bg-white max-w-[160px] sm:max-w-[352px] w-full mx-auto min-h-[140px] sm:h-[301px] p-2 sm:p-[34px_19px]">
              <div className="flex flex-col items-center justify-center">
                <span className="w-[32px] h-[32px] sm:w-[48px] sm:h-[48px] flex items-center justify-center rounded-full bg-[#223C7C] mb-1">
                  <FaMapMarkerAlt
                    size={18}
                    className="sm:hidden"
                    color="#fff"
                  />
                  <FaMapMarkerAlt
                    size={28}
                    className="hidden sm:inline"
                    color="#fff"
                  />
                </span>
                <div className="text-center">
                  <span className="font-bold text-[13px] sm:text-[17px] font-['Montserrat'] text-black leading-tight">
                    ShirtLab (D2C)
                  </span>
                </div>
              </div>
              <div className="text-[12px] sm:text-[24px] font-bold text-[#223C7C] font-['Montserrat'] leading-5 sm:leading-8 text-center w-full">
                ₹1 Cr in Sales
              </div>
              <div className="text-[9px] sm:text-[14px] text-[#818181] font-['Open_Sans'] text-center w-full">
                Generated ₹1 Cr in sales within days of launch, thanks to fast
                turnaround and quality.
              </div>
              <button className="flex justify-center items-center text-white text-[10px] sm:text-[14px] font-semibold mt-2 w-[80px] sm:w-[141px] h-[24px] sm:h-[38px] rounded-[10px] sm:rounded-[19px] bg-[#1A2D5D]">
                100% Success
              </button>
            </div>
          </div>
        </div>
      </section>
      {/* Geographic Reach Section */}
      <section className="w-full flex justify-center items-center bg-[#F7F9FB] pt-4 pb-16 md:py-16">
        <div className="flex flex-col w-full max-w-[1447px] px-4">
          <h2 className="text-center font-extrabold text-[32px] md:text-[40px] lg:text-[43px] leading-[40px] md:leading-[56px] tracking-[-1.2px] md:tracking-[-1.92px] font-['Montserrat'] text-black mb-10">
            Our Geographic Reach
          </h2>
          <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-8 w-full">
            {/* Map */}
            <div
              className="rounded-[16px] overflow-hidden shadow-md w-full md:w-[60%] mb-6 md:mb-0"
              style={{ maxWidth: 800, height: 320, minHeight: 220 }}
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3766.66711423446!2d72.86322387520978!3d19.253334281988113!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7b164f9477b0f%3A0xdab8f699a39b304d!2sAEROMEN!5e0!3m2!1sen!2sin!4v1751114992093!5m2!1sen!2sin"
                width="100%"
                height="320"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Aeromen Location Map"
              ></iframe>
            </div>
            {/* Key Statistics Card */}
            <div className="bg-white rounded-[20px] shadow-md p-6 md:p-10 flex flex-col gap-6 w-full md:w-[40%] max-w-[380px] md:mr-0">
              <h3 className="text-xl md:text-2xl font-bold text-[#223C7C] mb-2">
                Key Statistics
              </h3>
              <div className="flex flex-col gap-4 text-base md:text-lg text-[#222]">
                <div className="flex items-center gap-3">
                  <FaTshirt className="text-[#223C7C]" size={22} />
                  <span>10M+ Shirts Shipped</span>
                </div>
                <div className="flex items-center gap-3">
                  <FaMapMarkerAlt className="text-[#223C7C]" size={22} />
                  <span>30+ Indian Cities</span>
                </div>
                <div className="flex items-center gap-3">
                  <BsGlobe2 className="text-[#223C7C]" size={22} />
                  <span>12 Export Destinations</span>
                </div>
                <div className="flex items-center gap-3">
                  <FaBriefcase className="text-[#223C7C]" size={22} />
                  <span>5 Industries</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Call-to-Action Section */}
      <section
        style={{
          width: "100%",
          background: "#223C7C",
          padding: 0,
        }}
      >
        <div className="w-full max-w-[1100px] mx-auto flex flex-col items-center px-4 py-6 md:py-12">
          <h2
            className="text-white text-center font-['Montserrat'] text-base sm:text-2xl md:text-[26px] font-bold leading-[22px] sm:leading-[32px] tracking-[-0.5px] sm:tracking-[-1px] mb-4 sm:mb-6 w-full"
            style={{ width: "100%" }}
          >
            Want shirts that meet your market's demand and your margin goals?
          </h2>
          <div className="flex flex-row gap-2 sm:gap-4 w-full justify-center items-center">
            <button
              onClick={() => {
                const formElement = document.getElementById("enquiry-form");
                if (formElement) {
                  formElement.scrollIntoView({ behavior: "smooth" });
                }
              }}
              style={{
                borderRadius: 12,
                background: "#E6ECF7",
                color: "#223C7C",
                fontFamily: "Montserrat",
                fontWeight: 600,
                fontSize: 13,
                padding: "6px 10px",
                border: "none",
                boxShadow: "0 2px 8px 0 rgba(34, 60, 124, 0.08)",
                transition: "background 0.2s",
                cursor: "pointer",
                width: "100%",
                maxWidth: "155px",
              }}
              className="hover:bg-[#d1dbe9] focus:outline-none w-full sm:w-auto text-xs sm:text-base py-2 sm:py-2 px-2 sm:px-4 whitespace-nowrap"
            >
              Get a Custom Quote
            </button>
            <button
              onClick={() => {
                window.open(
                  "https://wa.me/917304862949",
                  "_blank",
                  "noopener,noreferrer"
                );
              }}
              style={{
                borderRadius: 12,
                background: "#B1D5CB",
                color: "#047857",
                fontFamily: "Montserrat",
                fontWeight: 600,
                fontSize: 13,
                padding: "6px 10px",
                border: "none",
                boxShadow: "0 2px 8px 0 rgba(34, 60, 124, 0.08)",
                transition: "background 0.2s",
                cursor: "pointer",
                width: "100%",
                maxWidth: "155px",
              }}
              className="hover:bg-[#9fc8bb] focus:outline-none w-full sm:w-auto text-xs sm:text-base py-2 sm:py-2 px-2 sm:px-4 whitespace-nowrap"
            >
              Book WhatsApp Call
            </button>
          </div>
        </div>
      </section>
      <PartnerLogo />
      {/* Industry Impact Section */}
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
              color: "#000",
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
                border: "1px solid #223C7C",
                background: "#F8F8F8",
              }}
              className="flex flex-col items-center justify-center gap-2 sm:gap-[29px] rounded-[16px] sm:rounded-[24px] border border-[#223C7C] bg-[#F8F8F8] max-w-[160px] sm:max-w-[413px] w-full mx-auto h-[120px] sm:h-[190px] p-2 sm:p-[40px]"
            >
              <div className="flex flex-col items-center justify-center">
                <span className="w-[32px] h-[32px] sm:w-[64px] sm:h-[64px] flex items-center justify-center rounded-full bg-[#223C7C] mb-1">
                  <FaTshirt size={18} className="sm:hidden" color="#fff" />
                  <FaTshirt
                    size={32}
                    className="hidden sm:inline"
                    color="#fff"
                  />
                </span>
                <div className="text-center">
                  <div className="font-bold text-[13px] sm:text-[20px] font-['Montserrat'] text-black leading-tight">
                    Fashion Retail
                  </div>
                  <div className="text-[9px] sm:text-[15px] text-[#818181] font-['Open_Sans'] mt-1">
                    Powering the retail revolution with quality basics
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
                border: "1px solid #223C7C",
                background: "#F8F8F8",
              }}
              className="flex flex-col items-center justify-center gap-2 sm:gap-[29px] rounded-[16px] sm:rounded-[24px] border border-[#223C7C] bg-[#F8F8F8] max-w-[160px] sm:max-w-[413px] w-full mx-auto h-[120px] sm:h-[190px] p-2 sm:p-[40px]"
            >
              <div className="flex flex-col items-center justify-center">
                <span className="w-[32px] h-[32px] sm:w-[64px] sm:h-[64px] flex items-center justify-center rounded-full bg-[#223C7C] mb-1">
                  <FaGlobe size={18} className="sm:hidden" color="#fff" />
                  <FaGlobe
                    size={32}
                    className="hidden sm:inline"
                    color="#fff"
                  />
                </span>
                <div className="text-center">
                  <div className="font-bold text-[13px] sm:text-[20px] font-['Montserrat'] text-black leading-tight">
                    Exports
                  </div>
                  <div className="text-[9px] sm:text-[15px] text-[#818181] font-['Open_Sans'] mt-1">
                    Global reach with local quality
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
                border: "1px solid #223C7C",
                background: "#F8F8F8",
              }}
              className="flex flex-col items-center justify-center gap-2 sm:gap-[29px] rounded-[16px] sm:rounded-[24px] border border-[#223C7C] bg-[#F8F8F8] max-w-[160px] sm:max-w-[413px] w-full mx-auto h-[120px] sm:h-[190px] p-2 sm:p-[40px]"
            >
              <div className="flex flex-col items-center justify-center">
                <span className="w-[32px] h-[32px] sm:w-[64px] sm:h-[64px] flex items-center justify-center rounded-full bg-[#223C7C] mb-1">
                  <BsBuilding size={18} className="sm:hidden" color="#fff" />
                  <BsBuilding
                    size={32}
                    className="hidden sm:inline"
                    color="#fff"
                  />
                </span>
                <div className="text-center">
                  <div className="font-bold text-[13px] sm:text-[20px] font-['Montserrat'] text-black leading-tight">
                    Corporates
                  </div>
                  <div className="text-[9px] sm:text-[15px] text-[#818181] font-['Open_Sans'] mt-1">
                    Professional uniforms for leading companies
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
                border: "1px solid #223C7C",
                background: "#F8F8F8",
              }}
              className="flex flex-col items-center justify-center gap-2 sm:gap-[29px] rounded-[16px] sm:rounded-[24px] border border-[#223C7C] bg-[#F8F8F8] max-w-[160px] sm:max-w-[413px] w-full mx-auto h-[120px] sm:h-[190px] p-2 sm:p-[40px]"
            >
              <div className="flex flex-col items-center justify-center">
                <span className="w-[32px] h-[32px] sm:w-[64px] sm:h-[64px] flex items-center justify-center rounded-full bg-[#223C7C] mb-1">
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
                  <div className="font-bold text-[13px] sm:text-[20px] font-['Montserrat'] text-black leading-tight">
                    Institutions
                  </div>
                  <div className="text-[9px] sm:text-[15px] text-[#818181] font-['Open_Sans'] mt-1">
                    Educational uniforms for millions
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
                border: "1px solid #223C7C",
                background: "#F8F8F8",
              }}
              className="flex flex-col items-center justify-center gap-2 sm:gap-[29px] rounded-[16px] sm:rounded-[24px] border border-[#223C7C] bg-[#F8F8F8] max-w-[160px] sm:max-w-[413px] w-full mx-auto h-[120px] sm:h-[190px] p-2 sm:p-[40px]"
            >
              <div className="flex flex-col items-center justify-center">
                <span className="w-[32px] h-[32px] sm:w-[64px] sm:h-[64px] flex items-center justify-center rounded-full bg-[#223C7C] mb-1">
                  <FaPlane size={18} className="sm:hidden" color="#fff" />
                  <FaPlane
                    size={32}
                    className="hidden sm:inline"
                    color="#fff"
                  />
                </span>
                <div className="text-center">
                  <div className="font-bold text-[13px] sm:text-[20px] font-['Montserrat'] text-black leading-tight">
                    Hospitality
                  </div>
                  <div className="text-[9px] sm:text-[15px] text-[#818181] font-['Open_Sans'] mt-1">
                    Premium uniforms for service industry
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
                border: "1px solid #223C7C",
                background: "#F8F8F8",
              }}
              className="flex flex-col items-center justify-center gap-2 sm:gap-[29px] rounded-[16px] sm:rounded-[24px] border border-[#223C7C] bg-[#F8F8F8] max-w-[160px] sm:max-w-[413px] w-full mx-auto h-[120px] sm:h-[190px] p-2 sm:p-[40px]"
            >
              <div className="flex flex-col items-center justify-center">
                <span className="w-[32px] h-[32px] sm:w-[64px] sm:h-[64px] flex items-center justify-center rounded-full bg-[#223C7C] mb-1">
                  <IoIosHammer size={18} className="sm:hidden" color="#fff" />
                  <IoIosHammer
                    size={32}
                    className="hidden sm:inline"
                    color="#fff"
                  />
                </span>
                <div className="text-center">
                  <div className="font-bold text-[13px] sm:text-[20px] font-['Montserrat'] text-black leading-tight">
                    Manufacturing
                  </div>
                  <div className="text-[9px] sm:text-[15px] text-[#818181] font-['Open_Sans'] mt-1">
                    Quality basics for industrial workforce
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* FAQ Section - Added Before Footer */}
      <section className="w-full bg-[#DEE2EB] py-16 lg:py-[65px] flex flex-col items-center justify-center px-4 sm:px-6 lg:px-0">
        <div className="w-full max-w-[1446px] flex flex-col items-center gap-2.5">
          <h2
            className="font-bold text-2xl sm:text-3xl lg:text-[38px] text-black mb-2 text-center w-full"
            style={{ fontFamily: "Montserrat" }}
          >
            Frequently asked questions
          </h2>
          <div
            className="font-medium text-base sm:text-lg lg:text-xl text-[#223C7C] mb-8 text-center w-full px-4 sm:px-0"
            style={{ fontFamily: "Open Sans" }}
          >
            Everything B2B buyers need to know about working with Aeromen.
          </div>

          {/* FAQ Cards Grid - Scrollable Container */}
          <div className="w-full max-w-7xl h-[400px] sm:h-[500px] lg:h-[600px] overflow-y-auto scrollbar-thin scrollbar-thumb-[#223C7C] scrollbar-track-[#DEE2EB] pr-2">
            <div className="flex flex-col gap-4 lg:gap-6 w-full">
              {/* Row 1 */}
              <div className="grid grid-cols-2 lg:flex lg:flex-row gap-4 lg:gap-8">
                {/* Card 1 */}
                <div className="flex w-full lg:w-[632px] min-h-[100px] lg:min-h-[140px] lg:h-32 flex-col justify-center items-center gap-2.5 rounded-xl bg-white p-3 lg:p-6">
                  <div
                    className="font-semibold text-sm lg:text-lg text-[#222] mb-1.5 self-start"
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
                    className="font-semibold text-sm lg:text-lg text-[#222] mb-1.5 self-start"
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
              <div className="grid grid-cols-2 lg:flex lg:flex-row gap-4 lg:gap-8">
                {/* Card 3 */}
                <div className="flex w-full lg:w-[632px] min-h-[100px] lg:min-h-[140px] lg:h-32 flex-col justify-center items-center gap-2.5 rounded-xl bg-white p-3 lg:p-6">
                  <div
                    className="font-semibold text-sm lg:text-lg text-[#222] mb-1.5 self-start"
                    style={{ fontFamily: "Open Sans" }}
                  >
                    Do you offer private label or custom branding?
                  </div>
                  <div
                    className="text-[#555] text-xs lg:text-[15px] self-start leading-relaxed"
                    style={{ fontFamily: "Open Sans" }}
                  >
                    Yes. We provide full private label services — including neck
                    tags, custom barcodes, and brand packaging — ideal for D2C and
                    export clients.
                  </div>
                </div>
                {/* Card 4 */}
                <div className="flex w-full lg:w-[632px] min-h-[100px] lg:min-h-[140px] lg:h-32 flex-col justify-center items-center gap-2.5 rounded-xl bg-white p-3 lg:p-6">
                  <div
                    className="font-semibold text-sm lg:text-lg text-[#222] mb-1.5 self-start"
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
              <div className="grid grid-cols-2 lg:flex lg:flex-row gap-4 lg:gap-8">
                {/* Card 5 */}
                <div className="flex w-full lg:w-[632px] min-h-[100px] lg:min-h-[140px] lg:h-32 flex-col justify-center items-center gap-2.5 rounded-xl bg-white p-3 lg:p-6">
                  <div
                    className="font-semibold text-sm lg:text-lg text-[#222] mb-1.5 self-start"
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
                    className="font-semibold text-sm lg:text-lg text-[#222] mb-1.5 self-start"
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
              <div className="grid grid-cols-2 lg:flex lg:flex-row gap-4 lg:gap-8">
                {/* Card 7 */}
                <div className="flex w-full lg:w-[632px] min-h-[100px] lg:min-h-[140px] lg:h-32 flex-col justify-center items-center gap-2.5 rounded-xl bg-white p-3 lg:p-6">
                  <div
                    className="font-semibold text-sm lg:text-lg text-[#222] mb-1.5 self-start"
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
                    className="font-semibold text-sm lg:text-lg text-[#222] mb-1.5 self-start"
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
              <div className="grid grid-cols-2 lg:flex lg:flex-row gap-4 lg:gap-8">
                {/* Card 9 */}
                <div className="flex w-full lg:w-[632px] min-h-[100px] lg:min-h-[140px] lg:h-32 flex-col justify-center items-center gap-2.5 rounded-xl bg-white p-3 lg:p-6">
                  <div
                    className="font-semibold text-sm lg:text-lg text-[#222] mb-1.5 self-start"
                    style={{ fontFamily: "Open Sans" }}
                  >
                    Do you offer customization for corporate uniforms?
                  </div>
                  <div
                    className="text-[#555] text-xs lg:text-[15px] self-start leading-relaxed"
                    style={{ fontFamily: "Open Sans" }}
                  >
                    Yes, we offer embroidery, custom sizing, fabric selection, 
                    and branded packaging for corporate orders. Minimum quantities 
                    apply for customization.
                  </div>
                </div>
                {/* Card 10 */}
                <div className="flex w-full lg:w-[632px] min-h-[100px] lg:min-h-[140px] lg:h-32 flex-col justify-center items-center gap-2.5 rounded-xl bg-white p-3 lg:p-6">
                  <div
                    className="font-semibold text-sm lg:text-lg text-[#222] mb-1.5 self-start"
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
              <div className="grid grid-cols-2 lg:flex lg:flex-row gap-4 lg:gap-8">
                {/* Card 11 */}
                <div className="flex w-full lg:w-[632px] min-h-[100px] lg:min-h-[140px] lg:h-32 flex-col justify-center items-center gap-2.5 rounded-xl bg-white p-3 lg:p-6">
                  <div
                    className="font-semibold text-sm lg:text-lg text-[#222] mb-1.5 self-start"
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
                    className="font-semibold text-sm lg:text-lg text-[#222] mb-1.5 self-start"
                    style={{ fontFamily: "Open Sans" }}
                  >
                    What fabrics and materials do you work with?
                  </div>
                  <div
                    className="text-[#555] text-xs lg:text-[15px] self-start leading-relaxed"
                    style={{ fontFamily: "Open Sans" }}
                  >
                    We work with premium cotton, cotton-polyester blends, 
                    linen, and performance fabrics. All materials are tested 
                    for quality and durability.
                  </div>
                </div>
              </div>

              {/* Row 7 */}
              <div className="grid grid-cols-2 lg:flex lg:flex-row gap-4 lg:gap-8">
                {/* Card 13 */}
                <div className="flex w-full lg:w-[632px] min-h-[100px] lg:min-h-[140px] lg:h-32 flex-col justify-center items-center gap-2.5 rounded-xl bg-white p-3 lg:p-6">
                  <div
                    className="font-semibold text-sm lg:text-lg text-[#222] mb-1.5 self-start"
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
                    className="font-semibold text-sm lg:text-lg text-[#222] mb-1.5 self-start"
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
              <div className="grid grid-cols-2 lg:flex lg:flex-row gap-4 lg:gap-8">
                {/* Card 15 */}
                <div className="flex w-full lg:w-[632px] min-h-[100px] lg:min-h-[140px] lg:h-32 flex-col justify-center items-center gap-2.5 rounded-xl bg-white p-3 lg:p-6">
                  <div
                    className="font-semibold text-sm lg:text-lg text-[#222] mb-1.5 self-start"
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
                    className="font-semibold text-sm lg:text-lg text-[#222] mb-1.5 self-start"
                    style={{ fontFamily: "Open Sans" }}
                  >
                    How do I get started with my first order?
                  </div>
                  <div
                    className="text-[#555] text-xs lg:text-[15px] self-start leading-relaxed"
                    style={{ fontFamily: "Open Sans" }}
                  >
                    Contact us via WhatsApp, email, or phone. We'll discuss 
                    your requirements, share our catalog, and guide you through 
                    the ordering process step by step.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="flex w-full max-w-full h-[300px] sm:h-[400px] md:h-[500px] lg:h-[541px] px-2 sm:px-8 md:px-16 lg:px-56 py-4 sm:py-16 lg:py-[76px] flex-col justify-center items-center gap-2.5 relative m-0 rounded-none overflow-hidden">
        {/* Background image and overlay */}
        <img
          src="https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=1447&q=80"
          alt="Warehouse"
          className="absolute top-0 left-0 w-full h-[300px] sm:h-[400px] md:h-[500px] lg:h-[541px] object-cover z-0"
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
