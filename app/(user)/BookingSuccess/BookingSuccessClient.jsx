"use client";
import Link from "next/link";
import { Check, Copy, Info } from "lucide-react";
import { useState, useEffect } from "react";

// Metadata is handled in the server wrapper page.jsx (noindex set there)

const BookingSuccessfulPage = () => {
  const [copied, setCopied] = useState(false);
  const [orderDetails, setOrderDetails] = useState({
    bookingId: "#",
    total: 0,
    shop: "",
    city: "",
  });

  useEffect(() => {
    // Get order details from localStorage
    const storedDetails = localStorage.getItem("orderDetails");
    if (storedDetails) {
      setOrderDetails(JSON.parse(storedDetails));
      // Clear the localStorage after use
      localStorage.removeItem("orderDetails");
      localStorage.removeItem("bookingId");
    }
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(orderDetails.bookingId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy: ", err);
    }
  };

  const orderDate = orderDetails.created_at
    ? new Date(orderDetails.created_at)
    : new Date();

  const formattedDate = orderDate.toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "Asia/Kolkata",
  });

  const formattedTime = orderDate.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
    timeZone: "Asia/Kolkata",
  });

  return (
    <div className="bg-[#F8F9FA] min-h-screen h-screen py-4 sm:py-12 px-2 sm:px-6 flex flex-col justify-center items-center overflow-x-hidden overflow-hidden sm:overflow-auto">
      <div className="flex flex-col justify-center items-center gap-4 sm:gap-6 lg:gap-6 w-full max-w-[751px] -mt-12 sm:mt-0">
        <div className="bg-[#22C55E] rounded-full w-10 h-10 sm:w-12 sm:h-12 lg:w-12 lg:h-12 flex items-center justify-center">
          <svg
            className="w-5 h-5 sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-white"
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

        <h1 className="text-lg sm:text-2xl lg:text-3xl font-bold text-[#021137] text-center">
          Booking Successful!
        </h1>

        <div className="bg-white p-3 sm:p-5 lg:p-6 rounded-lg shadow-md w-full max-w-[90vw] sm:max-w-[751px] flex flex-col gap-3 sm:gap-4 lg:gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-x-8 sm:gap-y-6">
            <div className="flex items-center gap-2">
              <span className="font-medium text-gray-500 text-xs sm:text-sm lg:text-base">
                Order ID:
              </span>
              <span className="font-semibold text-[#021137] text-xs sm:text-sm lg:text-base">
                {orderDetails.bookingId}
              </span>
              <div className="flex items-center gap-1">
                <button
                  title="Copy order ID"
                  className="flex-shrink-0 hover:scale-110 transition-transform duration-200"
                  onClick={handleCopy}
                >
                  {copied ? (
                    <Check
                      size={14}
                      className="sm:w-5 sm:h-5 lg:w-5 lg:h-5 text-green-600"
                    />
                  ) : (
                    <Copy
                      size={14}
                      className="sm:w-5 sm:h-5 lg:w-5 lg:h-5 text-[#021137]"
                    />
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
              <span className="font-medium text-gray-500 text-xs sm:text-sm lg:text-base">
                Time:
              </span>
              <span className="font-semibold text-[#021137] ml-2 text-xs sm:text-sm lg:text-base">
                {formattedTime}
              </span>
            </div>
            <div>
              <span className="font-medium text-gray-500 text-xs sm:text-sm lg:text-base">
                Date:
              </span>
              <span className="font-semibold text-[#021137] ml-2 text-xs sm:text-sm lg:text-base">
                {formattedDate}
              </span>
            </div>
            <div>
              <span className="font-medium text-gray-500 text-xs sm:text-sm lg:text-base">
                Shop:
              </span>
              <span className="font-semibold text-[#021137] ml-2 text-xs sm:text-sm lg:text-base">
                {orderDetails.shop || "N/A"}
              </span>
            </div>
            <div>
              <span className="font-medium text-gray-500 text-xs sm:text-sm lg:text-base">
                Location:
              </span>
              <span className="font-semibold text-[#021137] ml-2 text-xs sm:text-sm lg:text-base">
                {orderDetails.city || "N/A"}
              </span>
            </div>
            <div>
              <span className="font-medium text-gray-500 text-xs sm:text-sm lg:text-base">
                Total Amount:
              </span>
              <span className="font-semibold text-[#021137] ml-2 text-xs sm:text-sm lg:text-base">
                ₹{orderDetails.total.toLocaleString("en-IN")}
              </span>
            </div>
          </div>

          <div className="bg-green-50 text-green-800 p-2 sm:p-3 lg:p-3 rounded-lg w-full flex items-center gap-2 sm:gap-2 lg:gap-2">
            <Info
              size={14}
              className="sm:w-5 sm:h-5 lg:w-5 lg:h-5 text-green-700 flex-shrink-0"
            />
            <p className="font-medium text-xs sm:text-sm lg:text-base">
              No payment required at this stage
            </p>
          </div>
        </div>

        <div className="text-center w-full">
          <h2 className="text-base sm:text-xl lg:text-2xl font-bold text-[#021137] mb-3 sm:mb-4 lg:mb-4">
            What Happens Next?
          </h2>
          <div className="flex justify-center items-center gap-3 sm:gap-10 lg:gap-16 px-2 sm:px-0 -ml-5 sm:ml-0">
            <div className="flex flex-col items-center gap-1.5">
              <div className="w-7 h-7 sm:w-8 sm:h-8 lg:w-8 lg:h-8 bg-[#021137] rounded-full flex items-center justify-center text-white font-bold text-xs sm:text-base lg:text-lg">
                1
              </div>
              <p className="font-medium text-[#021137] text-xs sm:text-sm lg:text-base">
                Order Review
              </p>
            </div>
            <div className="flex flex-col items-center gap-1.5 lg:-ml-4">
              <div className="w-7 h-7 sm:w-8 sm:h-8 lg:w-8 lg:h-8 bg-[#021137] rounded-full flex items-center justify-center text-white font-bold text-xs sm:text-base lg:text-lg">
                2
              </div>
              <p className="font-medium text-[#021137] text-xs sm:text-sm lg:text-base">
                Call Confirmation
              </p>
            </div>
            <div className="flex flex-col items-center gap-1.5">
              <div className="w-7 h-7 sm:w-8 sm:h-8 lg:w-8 lg:h-8 bg-[#021137] rounded-full flex items-center justify-center text-white font-bold text-xs sm:text-base lg:text-lg">
                3
              </div>
              <p className="font-medium text-[#021137] text-xs sm:text-sm lg:text-base">
                Dispatch
              </p>
            </div>
          </div>
        </div>
      </div>

      <Link href="/" className="mt-4 sm:mt-6 lg:mt-8 w-full max-w-[757px]">
        <button className="w-full h-[32px] sm:h-[40px] lg:h-[40px] rounded-[5px] bg-[#021137] text-white font-semibold flex justify-center items-center gap-2 p-2 text-xs sm:text-sm lg:text-base cursor-pointer">
          Back to home page
        </button>
      </Link>
    </div>
  );
};

export default BookingSuccessfulPage;
