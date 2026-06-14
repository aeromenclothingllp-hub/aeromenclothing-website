"use client";
import GradientHeader from "@/components/shared/GradientHeader";
import Footer from "@/components/shared/Footer";
import React, { useEffect, useLayoutEffect, useState } from "react";
import Services from "@/components/user/home/services";
import Testimonials from "@/components/user/home/testimonials";
import Collections from "@/components/user/home/collections";
import GridSection from "@/components/user/home/gridsection";
import PartnerLogo from "@/components/user/home/partnerlogo";
import TopPicks from "@/components/user/home/toppicks";
import Days365 from "@/components/user/home/365days";
import FloatingCameraButton from "@/components/shared/FloatingCameraButton";

// QuickEnquiry is already rendered globally in layout.jsx — no need to duplicate here.

const HomeClient = () => {
  const [isPageLoaded, setIsPageLoaded] = useState(false);

  useEffect(() => {
    // Trigger page load animation after first paint
    const timer = setTimeout(() => setIsPageLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  // Ensure page always starts at the top — prevents scroll-restoration
  // from landing mid-page after a hard reload.
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const fadeClass = (delay = "") =>
    `transition-all duration-500 ease-out${delay} ${
      isPageLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
    }`;

  return (
    <>
      <div className={`transition-all duration-700 ease-out ${isPageLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
        <div className={fadeClass(" delay-100")}>
          <GradientHeader />
        </div>

        <div className={fadeClass(" delay-200")}>
          <GridSection />
        </div>

        <div className={fadeClass(" delay-300")}>
          <Collections />
        </div>

        <div className={fadeClass(" delay-400")}>
          <TopPicks />
        </div>

        {/* Below-fold sections get content-visibility:auto via .below-fold */}
        <div className={`below-fold ${fadeClass(" delay-500")}`}>
          <Services />
        </div>

        <div className={`below-fold ${fadeClass(" delay-600")}`}>
          <Days365 />
        </div>

        <div className={`below-fold ${fadeClass(" delay-700")}`}>
          <Testimonials />
        </div>

        <div className={`below-fold ${fadeClass(" delay-800")}`}>
          <PartnerLogo />
        </div>

        <div className={`below-fold ${fadeClass(" delay-900")}`}>
          <Footer />
        </div>
      </div>

      {/* Floating Camera / Scan Button */}
      <FloatingCameraButton />
    </>
  );
};

export default HomeClient;
