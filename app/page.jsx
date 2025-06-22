import GradientHeader from "@/components/shared/GradientHeader";
import SolidHeader from "@/components/shared/SolidHeader";
import Footer from "@/components/shared/Footer";
import React from "react";
import Services from "@/components/user/home/services";
import Testimonials from "@/components/user/home/testimonials";
import Collections from "@/components/user/home/collections";
import GridSection from "@/components/user/home/gridsection";
import PartnerLogo from "@/components/user/home/partnerlogo";
import TopPicks from "@/components/user/home/toppicks";
import Days365 from "@/components/user/home/365days";

const page = () => {
  return (
    <div>
      {/* <div><a href='/BookingSuccess'>click</a></div>  */}
      {/* <div><a href='/OrderSummary'>click</a></div> */}
      <div className="fade-in">
        <GradientHeader />
      </div>
      <div className="fade-in-up-delay-1">
        <GridSection />
      </div>
      <div className="fade-in-up-delay-2">
        <Collections />
      </div>
      <div className="fade-in-up-delay-3">
        <TopPicks />
      </div>
      <div className="fade-in-up-delay-4">
        <Services />
      </div>
      <div className="fade-in-up-delay-5">
        <Days365 />
      </div>
      <div className="fade-in-up-delay-5">
        <Testimonials />
      </div>
      <div className="fade-in-up-delay-6">
        <PartnerLogo />
      </div>
      <div className="fade-in">
        <Footer />
      </div>
    </div>
  );
};

export default page;
