"use client";
import GradientHeader from "@/components/shared/GradientHeader";
import SolidHeader from "@/components/shared/SolidHeader";
import Footer from "@/components/shared/Footer";
import React, { useEffect, useState, useRef } from "react";
import Services from "@/components/user/home/services";
import Testimonials from "@/components/user/home/testimonials";
import Collections from "@/components/user/home/collections";
import GridSection from "@/components/user/home/gridsection";
import PartnerLogo from "@/components/user/home/partnerlogo";
import TopPicks from "@/components/user/home/toppicks";
import Days365 from "@/components/user/home/365days";
import ScrollAnimator from "@/components/shared/ScrollAnimator";
import FloatingCameraButton from "@/components/shared/FloatingCameraButton";
import QuickEnquiry from "@/components/shared/QuickEnquiry";

const page = () => {
  // Track if QuickEnquiry is visible
  const [isQuickEnquiryVisible, setIsQuickEnquiryVisible] = useState(false);
  const [isPageLoaded, setIsPageLoaded] = useState(false);
  
  // Create ref for QuickEnquiry section
  const quickEnquiryRef = useRef(null);

  useEffect(() => {
    // Trigger page load animation
    const timer = setTimeout(() => {
      setIsPageLoaded(true);
    }, 100);

    const handleScroll = () => {
      const scrollTop =
        window.pageYOffset || document.documentElement.scrollTop;
      const documentHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercentage = (scrollTop / documentHeight) * 100;
      setIsQuickEnquiryVisible(scrollPercentage > 5); // Changed to 5% as requested
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    
    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearTimeout(timer);
    };
  }, []);

  return (
    <>
      <div 
        className={`transition-all duration-700 ease-out ${
          isPageLoaded 
            ? 'opacity-100 translate-y-0' 
            : 'opacity-0 translate-y-4'
        }`}
      >
        <div 
          className={`transition-all duration-500 delay-100 ease-out ${
            isPageLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <GradientHeader />
        </div>
        
        <div 
          className={`transition-all duration-500 delay-200 ease-out ${
            isPageLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <GridSection />
        </div>
        
        <div 
          className={`transition-all duration-500 delay-300 ease-out ${
            isPageLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <Collections />
        </div>
        
        <div 
          className={`transition-all duration-500 delay-400 ease-out ${
            isPageLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <TopPicks />
        </div>
        
        <div 
          className={`transition-all duration-500 delay-500 ease-out ${
            isPageLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <Services />
        </div>
        
        <div 
          className={`transition-all duration-500 delay-600 ease-out ${
            isPageLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <Days365 />
        </div>
        
        <div 
          className={`transition-all duration-500 delay-700 ease-out ${
            isPageLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <Testimonials />
        </div>
        
        <div 
          className={`transition-all duration-500 delay-800 ease-out ${
            isPageLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <PartnerLogo />
        </div>
        
        <div 
          className={`transition-all duration-500 delay-900 ease-out ${
            isPageLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <Footer />
        </div>
      </div>
      
      {/* QuickEnquiry Section - appears at 5% scroll */}
      {isQuickEnquiryVisible && (
        <div ref={quickEnquiryRef}>
          <QuickEnquiry />
        </div>
      )}
      
      {/* Floating Camera Button */}
      <FloatingCameraButton 
        isQuickEnquiryVisible={isQuickEnquiryVisible} 
        sectionRef={quickEnquiryRef}
      />
    </>
  );
};

export default page;