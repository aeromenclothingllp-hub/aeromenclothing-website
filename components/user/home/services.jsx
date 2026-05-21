"use client";
import React from "react";
import { FaTruck, FaBoxOpen, FaShieldAlt } from "react-icons/fa";
import { MdOutlineSupportAgent } from "react-icons/md";

const services = [
  {
    icon: (
      <FaTruck className="w-12 h-12 max-[800px]:w-[38px] max-[800px]:h-[38px] max-[600px]:w-8 max-[600px]:h-8 text-[#021137] flex-shrink-0" />
    ),
    title: "Fast Shipping",
    desc: "Swift delivery tailored for bulk & wholesale buyers.",
  },
  {
    icon: (
      <FaBoxOpen className="w-12 h-12 max-[800px]:w-[38px] max-[800px]:h-[38px] max-[600px]:w-8 max-[600px]:h-8 text-[#021137] flex-shrink-0" />
    ),
    title: "Ready Stock",
    desc: "Massive inventory always available no waiting",
  },
  {
    icon: (
      <FaShieldAlt className="w-12 h-12 max-[800px]:w-[38px] max-[800px]:h-[38px] max-[600px]:w-8 max-[600px]:h-8 text-[#021137] flex-shrink-0" />
    ),
    title: "Quality Assured",
    desc: "Top-tier fabrics with durable, high-quality stitching.",
  },
  {
    icon: (
      <MdOutlineSupportAgent className="w-12 h-12 max-[800px]:w-[38px] max-[800px]:h-[38px] max-[600px]:w-8 max-[600px]:h-8 text-[#021137] flex-shrink-0" />
    ),
    title: "24/7 Support",
    desc: "Always-on support from our expert assistance team.",
  },
];

const Services = () => {
  return (
    <div className="w-full max-w-[1447px] min-w-0 h-auto bg-white rounded-lg shadow-[0_2px_8px_rgba(0,0,0,0.04)] mx-auto px-20 py-[54px] max-[1100px]:px-6 max-[1100px]:py-10 max-[800px]:px-2 max-[800px]:py-8 max-[600px]:px-[2vw] max-[600px]:py-[18px] max-[600px]:rounded-none max-[600px]:shadow-none">
      <div className="w-full h-full flex items-center justify-between gap-[21px] max-[1100px]:gap-3 max-[800px]:flex-wrap max-[800px]:justify-center max-[800px]:gap-4 max-[600px]:grid max-[600px]:grid-cols-2 max-[600px]:gap-4 max-[600px]:items-stretch">
        {services.map((service) => (
          <div
            className="flex flex-col items-center text-center relative min-w-0 flex-1 w-[305px] gap-3 max-[1100px]:w-[220px] max-[800px]:w-[45vw] max-[800px]:min-w-[180px] max-[800px]:max-w-[320px] max-[600px]:w-full max-[600px]:max-w-full max-[600px]:min-w-0 max-[600px]:py-2.5"
            key={service.title}
          >
            {service.icon}
            <div className="font-semibold text-2xl mt-2 text-[#021137] max-[1100px]:text-zxl max-[800px]:text-[19px] max-[600px]:text-base">
              {service.title}
            </div>
            <div className="text-[#021137] text-base leading-[1.3] max-[1100px]:text-[15px] max-[800px]:text-sm max-[600px]:text-[13px]">
              {service.desc}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default React.memo(Services);
