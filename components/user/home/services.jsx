"use client"
import React from "react";
import { FaTruck, FaBoxOpen, FaShieldAlt } from "react-icons/fa";
import { MdOutlineSupportAgent } from "react-icons/md";

const services = [
  {
    icon: <FaTruck size={48} color="#021137" />,
    title: "Fast Shipping",
    desc: "Swift delivery tailored for bulk & wholesale buyers.",
  },
  {
    icon: <FaBoxOpen size={48} color="#021137" />,
    title: "Ready Stock",
    desc: "Massive inventory always available no waiting",
  },
  {
    icon: <FaShieldAlt size={48} color="#021137" />,
    title: "Quality Assured",
    desc: "Top-tier fabrics with durable, high-quality stitching.",
  },
  {
    icon: <MdOutlineSupportAgent size={48} color="#021137" />,
    title: "24/7 Support",
    desc: "Always-on support from our expert assistance team.",
  },
];

const responsiveStyles = `
  .services-container {
    display: flex;
    width: 100%;
    max-width: 1447px;
    min-width: 0;
    height: auto;
    padding: 54px 80px;
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
    flex-shrink: 0;
    background: #FFF;
    box-sizing: border-box;
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0,0,0,0.04);
    margin: 0 auto;
  }
  .services-row {
    display: flex;
    align-items: center;
    gap: 21px;
    width: 100%;
    height: 100%;
    justify-content: space-between;
  }
  .service-item {
    display: flex;
    width: 305px;
    flex-direction: column;
    align-items: center;
    gap: 12px;
    text-align: center;
    position: relative;
    min-width: 0;
    flex: 1 1 0;
  }
  .service-title {
    font-weight: 600;
    font-size: 24px;
    margin-top: 8px;
    color: #021137;
  }
  .service-desc {
    color: #021137;
    font-size: 16px;
    line-height: 1.3;
  }
  @media (max-width: 1100px) {
    .services-container {
      padding: 40px 24px;
    }
    .services-row {
      gap: 12px;
    }
    .service-item {
      width: 220px;
    }
    .service-title {
      font-size: 20px;
      color: #021137;
    }
    .service-desc {
      font-size: 15px;
      color: #021137;
    }
  }
  @media (max-width: 800px) {
    .services-container {
      padding: 32px 8px;
    }
    .services-row {
      flex-wrap: wrap;
      gap: 16px;
      justify-content: center;
    }
    .service-item {
      width: 45vw;
      min-width: 180px;
      max-width: 320px;
    }
    .service-item svg {
      width: 38px;
      height: 38px;
    }
    .service-title {
      font-size: 19px;
      color: #021137;
    }
    .service-desc {
      font-size: 14px;
      color: #021137;
    }
  }
  @media (max-width: 600px) {
    .services-container {
      padding: 18px 2vw;
      border-radius: 0;
      box-shadow: none;
    }
    .services-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
      align-items: stretch;
    }
    .service-item {
      width: 100%;
      max-width: 100%;
      min-width: 0;
      padding: 10px 0;
    }
    .service-item svg {
      width: 32px;
      height: 32px;
    }
    .service-title {
      font-size: 16px;
      color: #021137;
    }
    .service-desc {
      font-size: 13px;
      color: #021137;
    }
  }
`;

const Services = () => {
  return (
    <>
      <style>{responsiveStyles}</style>
      <div className="services-container">
        <div className="services-row">
          {services.map((service, idx) => (
            <div className="service-item" key={service.title}>
              {service.icon}
              <div className="service-title">{service.title}</div>
              <div className="service-desc">{service.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Services;
