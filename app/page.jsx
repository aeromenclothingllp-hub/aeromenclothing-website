"use client";
import GradientHeader from "@/components/shared/GradientHeader";
import SolidHeader from "@/components/shared/SolidHeader";
import Footer from "@/components/shared/Footer";
import React, { useEffect, useState } from "react";
import Services from "@/components/user/home/services";
import Testimonials from "@/components/user/home/testimonials";
import Collections from "@/components/user/home/collections";
import GridSection from "@/components/user/home/gridsection";
import PartnerLogo from "@/components/user/home/partnerlogo";
import TopPicks from "@/components/user/home/toppicks";
import Days365 from "@/components/user/home/365days";
import ScrollAnimator from "@/components/shared/ScrollAnimator";
import FloatingCameraButton from "@/components/shared/FloatingCameraButton";

const page = () => {
  // Track if QuickEnquiry is visible
  const [isQuickEnquiryVisible, setIsQuickEnquiryVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercentage = (scrollTop / documentHeight) * 100;
      setIsQuickEnquiryVisible(scrollPercentage > 10);
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <div>
        {/* <div><a href='/BookingSuccess'>Booking success</a></div>  */}
        {/* <div><a href='/ProductPage'>Product Page</a></div> */}
        {/* <div><a href='/OrderSummary'>Order Summary</a></div>     */}
        <GradientHeader />
        <GridSection />
        <Collections />
        <TopPicks />
        <Services />
        <Days365 />
        <Testimonials />
        <PartnerLogo />
        <Footer />
      </div>
      {/* Floating Camera Button */}
      <FloatingCameraButton isQuickEnquiryVisible={isQuickEnquiryVisible} />
    </>
  );
};

export default page;
