"use client";
import Footer from "@/components/shared/Footer";
import SolidHeader from "@/components/shared/SolidHeader";
import React, { useState } from "react";
import { FaWhatsapp } from "react-icons/fa";

// Simple FAQItem component for collapsible FAQ entries
const FAQItem = ({ question, answer }) => (
  <div className="bg-[#F8F8F8] rounded-lg shadow-sm mb-3 px-6 py-5">
    <div className="font-semibold text-base leading-snug mb-2">{question}</div>
    <div className="text-[#555] text-sm leading-relaxed">{answer}</div>
  </div>
);

// Metadata is exported from the server wrapper page.jsx

const FaqPage = () => {
  return (
    <div>
      <SolidHeader />
      <div className="w-full bg-gray-200 flex justify-center py-8 md:py-10">
        <div
          className="w-full max-w-[1088px] px-4 sm:px-6 md:px-8 flex flex-col gap-4 mb-8"
          style={{ boxSizing: "border-box" }}
        >
          <h1 className="text-2xl font-bold text-[#021137] mb-2">
            Frequently Asked Questions
          </h1>
          <FAQItem
            question="What is the minimum order quantity (MOQ)?"
            answer="We accept bulk orders starting from 150-200 pieces. For private label or custom orders, MOQs may vary slightly based on design."
          />
          <FAQItem
            question="Do you offer ready stock?"
            answer="Yes, we stock popular shirt styles available for immediate dispatch (within 7 working days). Look for the Ready Stock tag."
          />
          <FAQItem
            question="How long do forwarding orders take?"
            answer="Forwarding or made-to-order shirts take 25-30 days depending on volume and detailing."
          />
          <FAQItem
            question="Can I get my own brand label on the shirts?"
            answer="Yes. We support private labeling including neck tags, barcode-ready packaging, and other branding customizations."
          />
          <FAQItem
            question="Where do you source your fabric from?"
            answer="All fabrics come from top-tier Indian mills like Arvind, Raymond, and Monty — ensuring consistent quality."
          />
          <FAQItem
            question="Do you supply uniforms for corporates or institutions?"
            answer="Absolutely. We offer corporate, staff, and institutional uniform manufacturing with full customization."
          />
          <FAQItem
            question="What payment terms do you offer?"
            answer="New clients: Advance payments. Existing clients: 30-60 day credit cycles based on relationship history."
          />
          <FAQItem
            question="How do I place a bulk order?"
            answer="Use our Bulk Order Form or message us via WhatsApp for faster assistance."
          />
          <FAQItem
            question="Do you ship across India?"
            answer="Yes. We ship pan-India via trusted logistics with full tracking and updates."
          />
          <FAQItem
            question="How do I download the product catalog?"
            answer="Click the Download Catalog button on the top menu for pricing, MOQ, and styles available."
          />
        </div>
      </div>

      {/* Still Have Questions CTA */}
      <div className="h-8" />
      <div className="w-full max-w-[1442px] mx-auto mb-8 md:mb-10 bg-[#F8F8F8] rounded-2xl shadow-md flex flex-col items-center justify-center py-6 px-4">
        <h2 className="font-bold text-2xl md:text-3xl text-center mb-3">
          Still Have Questions?
        </h2>
        <p className="text-sm md:text-base text-[#555] mb-6 text-center">
          Our team is here to help. Contact us through your preferred channel.
        </p>
        <a
          href="https://wa.me/917304862949"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center bg-[#075E54] text-white font-semibold text-base rounded-lg px-8 py-3 no-underline shadow-sm hover:bg-[#064940] transition-colors whitespace-nowrap"
        >
          <FaWhatsapp className="mr-2 text-xl" />
          Chat on WhatsApp
        </a>
      </div>

      <Footer />
      {/* QuickEnquiry is already rendered globally in layout.jsx */}
    </div>
  );
};

export default FaqPage;