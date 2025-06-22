import Footer from "@/components/shared/Footer";
import SolidHeader from "@/components/shared/SolidHeader";
import React from "react";
import { Montserrat } from 'next/font/google';

const montserrat = Montserrat({
  subsets: ['latin'],
  weights: ['400', '600', '700'],
});

const OrderSummaryPage = () => {
  return (
    <div className={montserrat.className}>
      <SolidHeader />
      <div className="min-h-screen w-full flex flex-col items-center justify-start bg-[#F7F7F8] py-4 px-4 sm:py-6 sm:px-6 lg:px-8">
        {/* Heading */}
        <div
          className="w-full max-w-[1322px] text-center sm:text-left mb-4 sm:mb-6"
          style={{
            color: "#1F3A5C",
            fontSize: "clamp(18px, 4vw, 22px)",
            fontStyle: "normal",
            fontWeight: 600,
            lineHeight: 1.2,
            letterSpacing: "-0.88px",
          }}
        >
          Complete Your Order
        </div>
        
        <div className="w-full max-w-[1322px] flex flex-col lg:flex-row gap-4 sm:gap-6 lg:gap-8">
          {/* Account & Delivery Container */}
          <form
            className="flex flex-col w-full lg:w-[784px] p-4 sm:p-6 lg:p-7 gap-4 rounded-[9px] border border-[#223C7C] bg-white"
          >
            {/* Account */}
            <div className="mb-2">
              <label className="font-semibold text-[14px] sm:text-[15px]" htmlFor="account">
                Account
              </label>
              <input
                id="account"
                type="text"
                placeholder="M3456789@gmail.com"
                className="w-full h-9 sm:h-10 rounded-[8px] border border-[#E0E0E0] px-3 mt-1 bg-[#F7F7F8] text-[14px] sm:text-[15px] focus:outline-none"
              />
            </div>
            
            {/* Delivery */}
            <div className="mb-2">
              <div className="font-semibold text-[16px] sm:text-[18px] mb-2 sm:mb-3">Delivery</div>
              
              {/* Name and Company Row */}
              <div className="flex flex-col sm:flex-row gap-2 mb-2 sm:mb-3">
                <div className="w-full sm:w-1/2 flex flex-col">
                  <input
                    type="text"
                    placeholder="First Name"
                    className="w-full h-9 sm:h-10 rounded-[8px] border border-[#E0E0E0] px-3 text-[14px] sm:text-[15px] focus:outline-none"
                  />
                </div>
                <div className="w-full sm:w-1/2 flex items-center gap-1">
                  <input
                    type="text"
                    placeholder="Company Name"
                    className="w-full h-9 sm:h-10 rounded-[8px] border border-[#E0E0E0] px-3 text-[14px] sm:text-[15px] focus:outline-none"
                  />
                  <span className="text-red-600 text-lg">*</span>
                </div>
              </div>
              
              {/* GST Number */}
              <input
                type="text"
                placeholder="GST Number"
                className="w-full h-9 sm:h-10 rounded-[8px] border border-[#E0E0E0] px-3 mb-2 sm:mb-3 text-[14px] sm:text-[15px] focus:outline-none"
              />
              
              {/* Address */}
              <input
                type="text"
                placeholder="Address"
                className="w-full h-9 sm:h-10 rounded-[8px] border border-[#E0E0E0] px-3 mb-2 sm:mb-3 text-[14px] sm:text-[15px] focus:outline-none"
              />
              
              {/* Apartment */}
              <input
                type="text"
                placeholder="Apartment, suite, etc. (optional)"
                className="w-full h-9 sm:h-10 rounded-[8px] border border-[#E0E0E0] px-3 mb-2 sm:mb-3 text-[14px] sm:text-[15px] focus:outline-none"
              />
              
              {/* City and PIN Code Row */}
              <div className="flex flex-col sm:flex-row gap-2 mb-2 sm:mb-3">
                <div className="w-full sm:w-1/2 flex items-center gap-1">
                  <input
                    type="text"
                    placeholder="City"
                    className="w-full h-9 sm:h-10 rounded-[8px] border border-[#E0E0E0] px-3 text-[14px] sm:text-[15px] focus:outline-none"
                  />
                  <span className="text-red-600 text-lg">*</span>
                </div>
                <input
                  type="text"
                  placeholder="PIN code"
                  className="w-full sm:w-1/2 h-9 sm:h-10 rounded-[8px] border border-[#E0E0E0] px-3 text-[14px] sm:text-[15px] focus:outline-none"
                />
              </div>
              
              {/* Phone Number */}
              <div className="flex gap-2 mb-2 sm:mb-3">
                <div className="w-full sm:w-1/2 flex items-center gap-1">
                  <input
                    type="text"
                    placeholder="Phone number"
                    className="w-full h-9 sm:h-10 rounded-[8px] border border-[#E0E0E0] px-3 text-[14px] sm:text-[15px] focus:outline-none"
                  />
                  <span className="text-red-600 text-lg">*</span>
                </div>
              </div>
            </div>
            
            <button
              type="submit"
              className="flex w-full h-[39px] sm:h-[44px] p-[10px] justify-center items-center gap-2 rounded-[12px] bg-[#223C7C] text-white text-[18px] sm:text-[20px] lg:text-[22px] font-semibold mt-4"
              style={{
                letterSpacing: "-0.88px",
              }}
            >
              Submit Order
            </button>
          </form>
          
          {/* Right Side: Order Summary & Custom Requirements */}
          <div className="flex flex-col gap-4 w-full lg:w-auto">
            {/* Order Summary Container */}
            <div className="w-full lg:w-[522px] rounded-[12px] border border-[#223C7C] bg-white p-4 sm:p-6 flex flex-col">
              <div>
                <div className="text-[20px] sm:text-[22px] lg:text-[24px] font-semibold mb-3 sm:mb-4">
                  Order Summary
                </div>
                
                <div className="flex justify-between text-[16px] sm:text-[17px] lg:text-[18px] mb-2">
                  <span>Subtotal</span>
                  <span>₹2,520.00</span>
                </div>
                
                <div className="flex justify-between text-[16px] sm:text-[17px] lg:text-[18px] mb-2">
                  <span className="text-[#1DBA7C]">Bulk Discount (10%)</span>
                  <span className="text-[#1DBA7C]">-₹252.00</span>
                </div>
                
                <div className="flex justify-between text-[16px] sm:text-[17px] lg:text-[18px] mb-2">
                  <span>Shipping</span>
                  <span className="text-[#1DBA7C]">Free</span>
                </div>
                
                <hr className="my-3 border-[#E0E0E0]" />
                
                <div className="flex justify-between text-[18px] sm:text-[19px] lg:text-[20px] font-semibold mb-3">
                  <span>Total</span>
                  <span>₹2,268.00</span>
                </div>
                
                <div className="text-[14px] sm:text-[15px] mb-2">
                  Spend <span className="font-semibold">₹480</span> more to get 15% off
                </div>
                
                <div className="w-full h-3 bg-[#E0E0E0] rounded-full mb-3">
                  <div
                    className="h-3 bg-[#223C7C] rounded-full"
                    style={{ width: "75%" }}
                  ></div>
                </div>
                
                <input
                  type="text"
                  placeholder="Enter coupon code"
                  className="w-full h-9 sm:h-10 rounded-[8px] border border-[#BDBDBD] px-3 text-[14px] sm:text-[15px] focus:outline-none"
                />
              </div>
            </div>
            
            {/* Custom Requirements */}
            <div className="w-full lg:w-[524px] min-h-[180px] rounded-[12px] border-2 border-[#223C7C] bg-white p-3 sm:p-4 flex flex-col">
              <div className="text-[18px] sm:text-[19px] lg:text-[20px] font-semibold mb-2 sm:mb-3 text-[#223C7C]">
                Custom Requirements
              </div>
              <textarea
                className="w-full flex-1 text-[14px] sm:text-[15px] focus:outline-none resize-none rounded-[12px] border border-[#818181] p-3"
                placeholder='e.g. "Need shirts packed without boxes," "Delivery required by 10th June," or "Separate sizes in labeled cartons."'
              />
            </div>
          </div>
        </div>
      </div>
      <Footer/>
    </div>
  );
};

export default OrderSummaryPage;
