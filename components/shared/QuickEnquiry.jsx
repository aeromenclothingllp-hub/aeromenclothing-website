"use client";

import React, { useEffect, useState, useRef } from "react";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaWhatsapp,
  FaChevronDown,
  FaGoogle,
  FaMicrosoft,
  FaYahoo,
  FaDesktop,
} from "react-icons/fa";
import { AiOutlineScan } from "react-icons/ai";

const QuickEnquiry = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [showEmailDropdown, setShowEmailDropdown] = useState(false);
  const dropdownRef = useRef(null);

  const emailAddress = "aeromenclothingllp@gmail.com";

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercentage = (scrollTop / documentHeight) * 100;
      
      if (scrollPercentage > 3) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowEmailDropdown(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    document.addEventListener('mousedown', handleClickOutside);
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const getEmailUrls = () => {
    const encodedEmail = encodeURIComponent(emailAddress);

    return {
      gmail: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodedEmail}`,
      outlook: `https://outlook.live.com/mail/0/deeplink/compose?to=${encodedEmail}`,
      yahoo: `https://compose.mail.yahoo.com/?to=${encodedEmail}`,
      mailto: `mailto:${emailAddress}`
    };
  };

  const emailUrls = getEmailUrls();

  const emailOptions = [
    { 
      name: "Gmail", 
      url: emailUrls.gmail, 
      icon: FaGoogle, 
      color: "text-red-600",
      description: "Open in Gmail web"
    },
    { 
      name: "Outlook Web", 
      url: emailUrls.outlook, 
      icon: FaMicrosoft, 
      color: "text-blue-600",
      description: "Open in Outlook web"
    },
    { 
      name: "Yahoo Mail", 
      url: emailUrls.yahoo, 
      icon: FaYahoo, 
      color: "text-purple-600",
      description: "Open in Yahoo web"
    },
    { 
      name: "Desktop App", 
      url: emailUrls.mailto, 
      icon: FaDesktop, 
      color: "text-gray-600",
      description: "Open in mail app"
    }
  ];

  const handleEmailOptionClick = (url, isMailto = false) => {
    if (isMailto) {
      window.location.href = url;
    } else {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
    setShowEmailDropdown(false);
  };

  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const checkIfDesktop = () => {
      setIsDesktop(window.innerWidth >= 768); // 768px is typical tablet/desktop breakpoint
    };
    
    checkIfDesktop();
    window.addEventListener('resize', checkIfDesktop);
    
    return () => window.removeEventListener('resize', checkIfDesktop);
  }, []);

  if (!isVisible) return null;

  return (
    <div
      className="fixed bottom-0 left-0 w-full z-50 shadow-lg bg-gray-200 flex flex-col sm:flex-row items-center justify-between py-1 sm:py-4 px-1 sm:px-8 lg:px-20 gap-0.5 sm:gap-4 transition-all duration-300 ease-in-out"
      style={{ boxShadow: "0 -2px 8px rgba(0,0,0,0.08)" }}
    >
      <span className="text-black font-semibold text-[15px] sm:text-base text-center sm:text-left">
        Quick Enquiry? Let's Connect.
      </span>
      <div className="flex flex-row gap-2 sm:gap-4 w-full sm:w-auto justify-center sm:justify-end">
        <a href="tel:917304862949" className="flex items-center justify-center gap-0.5 bg-[#021137] text-white px-3 py-2 sm:px-3 sm:py-2 rounded-md text-[13px] sm:text-base font-semibold whitespace-nowrap w-auto min-w-0 hover:bg-[#032055] transition-colors">
          <FaPhoneAlt className="w-5 h-5 sm:w-4 sm:h-4" />
          Call
        </a>
        <a href={`https://wa.me/917304862949?text=${encodeURIComponent("Hi! I would like to know more about your brand.")}`} className="flex items-center justify-center gap-0.5 bg-white text-[#021137] px-3 py-2 sm:px-3 sm:py-2 rounded-md border text-[13px] sm:text-base font-semibold whitespace-nowrap w-auto min-w-0 hover:bg-gray-50 transition-colors">
          <FaWhatsapp className="w-5 h-5 sm:w-4 sm:h-4" />
          WhatsApp
        </a>
        {/* For Sales Button - matches WhatsApp theme, uses scan icon */}
        <a 
          href="/scan" 
          className="flex items-center justify-center gap-0.5 bg-white text-[#021137] px-3 py-2 sm:px-3 sm:py-2 rounded-md border text-[13px] sm:text-base font-semibold whitespace-nowrap w-auto min-w-0 hover:bg-gray-50 transition-colors"
        >
          <AiOutlineScan className="w-5 h-5 sm:w-4 sm:h-4" />
          For Sales
        </a>
      </div>
    </div>
  );
};

export default QuickEnquiry;