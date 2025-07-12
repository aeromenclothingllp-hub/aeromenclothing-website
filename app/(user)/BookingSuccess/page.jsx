'use client';
import Link from 'next/link';
import { Check, Copy, Info } from 'lucide-react';
import { useState } from 'react';

const BookingSuccessfulPage = () => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText('#BK123456');
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy: ', err);
    }
  };

  return (
    <div className="bg-[#F8F9FA] min-h-screen h-screen py-4 sm:py-12 px-2 sm:px-6 flex flex-col justify-center items-center overflow-x-hidden overflow-hidden sm:overflow-auto">
      <div className="flex flex-col justify-center items-center gap-4 sm:gap-8 lg:gap-10 w-full max-w-[751px] -mt-12 sm:mt-0">
        
        <div className="bg-[#22C55E] rounded-full w-10 h-10 sm:w-14 sm:h-14 lg:w-16 lg:h-16 flex items-center justify-center">
          <svg 
            className="w-5 h-5 sm:w-8 sm:h-8 lg:w-10 lg:h-10 text-white" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="3"
          >
            <path 
              d="M5 12L10 17L19 8" 
              strokeDasharray="30" 
              strokeDashoffset="30" 
              className="animate-[draw_1s_ease-in-out_forwards]"
            />
          </svg>
        </div>

        <h1 className="text-lg sm:text-3xl lg:text-4xl font-bold text-gray-800 text-center">
          Booking Successful!
        </h1>

        <div className="bg-white p-3 sm:p-6 lg:p-8 rounded-lg shadow-md w-full max-w-[90vw] sm:max-w-[751px] flex flex-col gap-3 sm:gap-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-x-8 sm:gap-y-6">
            <div className="flex items-center gap-2">
                <span className="font-medium text-gray-500 text-xs sm:text-base">Booking ID:</span>
                <span className="font-semibold text-gray-800 text-xs sm:text-base">#BK123456</span>
                <div className="flex items-center gap-1">
                  <button 
                    title="Copy booking ID" 
                    className="flex-shrink-0 hover:scale-110 transition-transform duration-200"
                    onClick={handleCopy}
                  >
                      {copied ? (
                        <Check size={14} className="sm:w-5 sm:h-5 text-green-600" />
                      ) : (
                        <Copy size={14} className="sm:w-5 sm:h-5 text-[#223C7C]" />
                      )}
                  </button>
                  {copied && (
                    <span className="text-green-600 text-xs font-medium animate-fade-in">
                      Copied!
                    </span>
                  )}
                </div>
            </div>
            <div>
              <span className="font-medium text-gray-500 text-xs sm:text-base">Time:</span>
              <span className="font-semibold text-gray-800 ml-2 text-xs sm:text-base">10:00 AM</span>
            </div>
            <div>
              <span className="font-medium text-gray-500 text-xs sm:text-base">Date:</span>
              <span className="font-semibold text-gray-800 ml-2 text-xs sm:text-base">September 15, 2023</span>
            </div>
            <div>
              <span className="font-medium text-gray-500 text-xs sm:text-base">Location:</span>
              <span className="font-semibold text-gray-800 ml-2 text-xs sm:text-base">Mumbai</span>
            </div>
          </div>
        
          <div className="bg-green-50 text-green-800 p-2 sm:p-4 rounded-lg w-full flex items-center gap-2 sm:gap-3">
            <Info size={14} className="sm:w-5 sm:h-5 text-green-700 flex-shrink-0" />
            <p className="font-medium text-xs sm:text-base">No payment required at this stage</p>
          </div>
        </div>

        <div className="text-center w-full">
          <h2 className="text-base sm:text-2xl font-bold text-black mb-3 sm:mb-6">
            What Happens Next?
          </h2>
          <div className="flex justify-center items-center gap-3 sm:gap-18 lg:gap-39 px-2 sm:px-0 -ml-5 sm:ml-0">
            <div className="flex flex-col items-center gap-1.5">
              <div className="w-7 h-7 sm:w-10 sm:h-10 bg-[#223C7C] rounded-full flex items-center justify-center text-white font-bold text-xs sm:text-lg">
                1
              </div>
              <p className="font-medium text-gray-800 text-xs sm:text-base">Order Review</p>
            </div>
            <div className="flex flex-col items-center gap-1.5 lg:-ml-6">
              <div className="w-7 h-7 sm:w-10 sm:h-10 bg-[#223C7C] rounded-full flex items-center justify-center text-white font-bold text-xs sm:text-lg">
                2
              </div>
              <p className="font-medium text-gray-800 text-xs sm:text-base">Call Confirmation</p>
            </div>
            <div className="flex flex-col items-center gap-1.5">
              <div className="w-7 h-7 sm:w-10 sm:h-10 bg-[#223C7C] rounded-full flex items-center justify-center text-white font-bold text-xs sm:text-lg">
                3
              </div>
              <p className="font-medium text-gray-800 text-xs sm:text-base">Dispatch</p>
            </div>
          </div>
        </div>
      </div>
      
      <Link href="/" className="mt-4 sm:mt-8 lg:mt-10 w-full max-w-[757px]">
        <button className="w-full h-[32px] sm:h-[45px] rounded-[5px] bg-[#223C7C] text-white font-semibold flex justify-center items-center gap-2 p-2 text-xs sm:text-base cursor-pointer">
          Back to home page
        </button>
      </Link>
    </div>
  );
};

export default BookingSuccessfulPage;
