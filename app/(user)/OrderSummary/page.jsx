"use client";
import Footer from "@/components/shared/Footer";
import SolidHeader from "@/components/shared/SolidHeader";
import React from "react";
import QuickEnquiry from "@/components/shared/QuickEnquiry";

const OrderSummaryPage = () => {
  return (
    <div className="font-montserrat">
      <SolidHeader />
      <div className="min-h-screen w-full flex flex-col items-center justify-start bg-[#F7F7F8] py-3 px-3 sm:py-6 sm:px-6 lg:px-8">
        {/* Heading */}
        <div
          className="w-full max-w-[1322px] text-center sm:text-left mb-3 sm:mb-6"
          style={{
            color: "#1F3A5C",
            fontSize: "clamp(16px, 3.5vw, 22px)",
            fontStyle: "normal",
            fontWeight: 600,
            lineHeight: 1.2,
            letterSpacing: "-0.88px",
          }}
        >
          Complete Your Order
        </div>
        
        <div className="w-full max-w-[1322px] flex flex-col lg:flex-row gap-3 sm:gap-6 lg:gap-8">
          {/* Account & Delivery Container */}
          <form
            className="flex flex-col w-full lg:w-[784px] p-3 sm:p-6 lg:p-7 gap-3 sm:gap-4 rounded-[9px] border border-[#223C7C] bg-white"
          >
            {/* Account */}
            <div className="mb-2">
              <label className="font-semibold text-[13px] sm:text-[15px]" htmlFor="account">
                Reference
              </label>
              <textarea
                id="account"
                placeholder="How did you get to know about Aeromen? (e.g., Agent, Distributor, Salesperson, Social Media, Website, etc.)"
                className="w-full min-h-[56px] sm:min-h-[40px] max-h-16 sm:max-h-24 rounded-[8px] border border-[#E0E0E0] px-2 py-2 mt-1 bg-[#F7F7F8] text-[13px] sm:text-[15px] focus:outline-none resize-none overflow-y-auto"
                rows="3"
              />
            </div>
            
            {/* Delivery */}
            <div className="mb-2">
              <div className="font-semibold text-[15px] sm:text-[18px] mb-2 sm:mb-3">Delivery</div>
              
              {/* Name and Company Row */}
              <div className="flex flex-col sm:flex-row gap-2 mb-2 sm:mb-3">
                
                <div className="w-full sm:w-1/2 flex items-center gap-1">
                  <input
                    type="text"
                    placeholder="Shop Name"
                    className="w-full h-8 sm:h-10 rounded-[8px] border border-[#E0E0E0] px-2 sm:px-3 text-[13px] sm:text-[15px] focus:outline-none"
                  />
                  <span className="text-red-600 text-base sm:text-lg">*</span>
                </div>
                <div className="w-full sm:w-1/2 flex flex-col">
                  <input
                    type="text"
                    placeholder="Owner's Name"
                    className="w-full h-8 sm:h-10 rounded-[8px] border border-[#E0E0E0] px-2 sm:px-3 text-[13px] sm:text-[15px] focus:outline-none"
                  />
                </div>
              </div>
              
              {/* GST Number */}
              <input
                type="text"
                placeholder="GST Number"
                className="w-full h-8 sm:h-10 rounded-[8px] border border-[#E0E0E0] px-2 sm:px-3 mb-2 sm:mb-3 text-[13px] sm:text-[15px] focus:outline-none"
              />
              
              {/* Address */}
              <input
                type="text"
                placeholder="Address"
                className="w-full h-8 sm:h-10 rounded-[8px] border border-[#E0E0E0] px-2 sm:px-3 mb-2 sm:mb-3 text-[13px] sm:text-[15px] focus:outline-none"
              />
              
              {/* Apartment */}
              <input
                type="text"
                placeholder="Apartment, suite, etc. (optional)"
                className="w-full h-8 sm:h-10 rounded-[8px] border border-[#E0E0E0] px-2 sm:px-3 mb-2 sm:mb-3 text-[13px] sm:text-[15px] focus:outline-none"
              />
              
              {/* City and PIN Code Row */}
              <div className="flex flex-col sm:flex-row gap-2 mb-2 sm:mb-3">
                <div className="w-full sm:w-1/2 flex items-center gap-1">
                  <input
                    type="text"
                    placeholder="City"
                    className="w-full h-8 sm:h-10 rounded-[8px] border border-[#E0E0E0] px-2 sm:px-3 text-[13px] sm:text-[15px] focus:outline-none"
                  />
                  <span className="text-red-600 text-base sm:text-lg">*</span>
                </div>
                <input
                  type="text"
                  placeholder="PIN code"
                  className="w-full sm:w-1/2 h-8 sm:h-10 rounded-[8px] border border-[#E0E0E0] px-2 sm:px-3 text-[13px] sm:text-[15px] focus:outline-none"
                />
              </div>
              
              {/* Phone Number */}
              <div className="flex gap-2 mb-2 sm:mb-3">
                <div className="w-full sm:w-1/2 flex items-center gap-1">
                  <input
                    type="text"
                    placeholder="Phone number"
                    className="w-full h-8 sm:h-10 rounded-[8px] border border-[#E0E0E0] px-2 sm:px-3 text-[13px] sm:text-[15px] focus:outline-none"
                  />
                  <span className="text-red-600 text-base sm:text-lg">*</span>
                </div>
              </div>
            </div>
            
            <button
              type="submit"
              className="flex w-full h-[36px] sm:h-[44px] p-[8px] sm:p-[10px] justify-center items-center gap-2 rounded-[12px] bg-[#223C7C] text-white text-[16px] sm:text-[20px] lg:text-[22px] font-semibold mt-3 sm:mt-4"
              style={{
                letterSpacing: "-0.88px",
              }}
            >
              Submit Order
            </button>
          </form>
          
          {/* Right Side: Order Summary & Custom Requirements */}
          <div className="flex flex-col gap-3 sm:gap-4 w-full lg:w-auto">
            {/* Order Summary Container */}
            <div className="w-full lg:w-[522px] h-fit flex-shrink-0 rounded-xl border border-[#223C7C] bg-white p-3 sm:p-5">
              <h2 className="text-lg sm:text-[1.35rem] font-semibold mb-3 sm:mb-5">Order Summary</h2>
              <div className="space-y-2 sm:space-y-3 text-sm sm:text-[1.08rem]">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>₹2,520.00</span>
                </div>
                <div className="flex justify-between text-[#047857]">
                  <span>Retailers Discount (<span style={{ background: '#FEF08A', fontWeight: 'bold', borderRadius: '3px', padding: '0 2px' }}>~</span>37%)</span>
                  <span>-₹932.40</span>
                </div>
                <hr className="my-2 sm:my-3" />
                <div className="flex justify-between font-bold">
                  <span>Total</span>
                  <span>₹1,587.60</span>
                </div>
              </div>

              <div className="mt-3 sm:mt-5 p-2 sm:p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                <p className="text-xs sm:text-sm text-yellow-800 font-medium">
                  Note: The above prices are tentative and not fixed. Final pricing will be confirmed upon order confirmation.
                </p>
              </div>
            </div>
            
            {/* Custom Requirements */}
            <div className="w-full lg:w-[524px] min-h-[135px] sm:min-h-[155px] rounded-[12px] border-2 border-[#223C7C] bg-white p-2.5 sm:p-3.5 flex flex-col">
              <div className="text-[15px] sm:text-[17px] lg:text-[18px] font-semibold mb-2 sm:mb-2.5 text-[#223C7C]">
                Custom Requirements
              </div>
              <textarea
                className="w-full flex-1 text-[13px] sm:text-[15px] focus:outline-none resize-none rounded-[12px] border border-[#818181] p-1.5 sm:p-2.5"
                placeholder='e.g. "Need shirts packed without boxes," "Delivery required by 10th June," or "Separate sizes in labeled cartons."'
              />
            </div>
          </div>
        </div>
      </div>
      <Footer />
      <QuickEnquiry />
    </div>
  );
};

export default OrderSummaryPage;
