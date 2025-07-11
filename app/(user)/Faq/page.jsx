"use client"
import Footer from '@/components/shared/Footer'
import SolidHeader from '@/components/shared/SolidHeader'
import React, { useState } from 'react'
import { FaWhatsapp } from 'react-icons/fa'
import QuickEnquiry from '@/components/shared/QuickEnquiry'

// Simple FAQItem component for collapsible FAQ entries
const FAQItem = ({ question, answer }) => (
  <div
    className="faq-item"
    style={{
      background: '#F8F8F8',
      borderRadius: '8px',
      boxShadow: '0 1px 4px rgba(0,0,0,0.04)',
      marginBottom: '12px',
      padding: '20px 24px',
    }}
  >
    <div className="faq-question" style={{ fontWeight: 600, fontSize: 'clamp(1rem, 2vw, 1.1rem)', marginBottom: '10px' }}>
      {question}
    </div>
    <div className="faq-answer" style={{ color: '#555', fontSize: 'clamp(0.9rem, 1.5vw, 1rem)' }}>{answer}</div>
  </div>
);

const page = () => {
  return (
    <div>
      <SolidHeader/>
      <div
        style={{
          width: '100%',
          background: 'lightgray',
          display: 'flex',
          justifyContent: 'center',
          padding: 'clamp(20px, 5vw, 40px) 0',
        }}
      >
        <div
          style={{
            width: '100%',
            maxWidth: '1088px',
            minHeight: 'auto',
            flexShrink: 0,
            background: 'transparent',
            borderRadius: '16px',
            padding: 'clamp(16px, 3vw, 32px)',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
            marginBottom: 'clamp(20px, 5vw, 40px)',
            boxSizing: 'border-box',
          }}
        >
          <FAQItem question="What is the minimum order quantity (MOQ)?" answer="We accept bulk orders starting from 150-200 pieces. For private label or custom orders, MOQs may vary slightly based on design." />
          <FAQItem question="Do you offer ready stock?" answer="Yes, we stock popular shirt styles available for immediate dispatch (within 7 working days). Look for the Ready Stock tag." />
          <FAQItem question="How long do forwarding orders take?" answer="Forwarding or made-to-order shirts take 25-30 days depending on volume and detailing." />
          <FAQItem question="Can I get my own brand label on the shirts?" answer="Yes. We support private labeling including neck tags, barcode-ready packaging, and other branding customizations." />
          <FAQItem question="Where do you source your fabric from?" answer="All fabrics come from top-tier Indian mills like Arvind, Raymond, and Monty — ensuring consistent quality." />
          <FAQItem question="Do you supply uniforms for corporates or institutions?" answer="Absolutely. We offer corporate, staff, and institutional uniform manufacturing with full customization." />
          <FAQItem question="What payment terms do you offer?" answer="New clients: Advance payments. Existing clients: 30-60 day credit cycles based on relationship history." />
          <FAQItem question="How do I place a bulk order?" answer="Use our Bulk Order Form or message us via WhatsApp for faster assistance." />
          <FAQItem question="Do you ship across India?" answer="Yes. We ship pan-India via trusted logistics with full tracking and updates." />
          <FAQItem question="How do I download the product catalog?" answer="Click the Download Catalog button on the top menu for pricing, MOQ, and styles available." />
        </div>
      </div>
      {/* Add extra margin for separation, especially on mobile */}
      <div style={{ height: '32px' }} />
      <div
        style={{
          width: '100%',
          maxWidth: '1442px',
          height: 'auto',
          minHeight: 'auto',
          flexShrink: 0,
          margin: '0 auto clamp(20px, 5vw, 40px) auto',
          background: '#F8F8F8',
          borderRadius: '16px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 2px 16px rgba(0,0,0,0.1)',
          padding: 'clamp(16px, 3vw, 24px)',
        }}
      >
        <h2 className="still-questions-heading" style={{ fontWeight: 700, fontSize: 'clamp(1.3rem, 3vw, 2rem)', marginBottom: '12px', textAlign: 'center' }}>Still Have Questions?</h2>
        <p className="still-questions-p" style={{ fontSize: 'clamp(0.9rem, 2vw, 1.1rem)', color: '#555', marginBottom: '24px', textAlign: 'center' }}>
          Our team is here to help. Contact us through your preferred channel.
        </p>
        <a
          href="https://wa.me/917304862949"
          target="_blank"
          rel="noopener noreferrer"
          className="whatsapp-link"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            background: '#075E54',
            color: 'white',
            fontWeight: 600,
            fontSize: 'clamp(0.95rem, 2vw, 1.1rem)',
            borderRadius: '8px',
            padding: 'clamp(8px, 2vw, 14px) clamp(16px, 3vw, 32px)',
            textDecoration: 'none',
            boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
            width: 'fit-content',
            maxWidth: '100%',
            whiteSpace: 'nowrap',
          }}
        >
          <FaWhatsapp style={{ marginRight: '10px', fontSize: 'clamp(1.2rem, 2vw, 1.5rem)' }} /> Chat on WhatsApp
        </a>
      </div>
      <style jsx>{`
        @media (max-width: 1200px) {
          div[style*='maxWidth: 1088px'] {
            max-width: 90vw !important;
          }
          div[style*='maxWidth: 1442px'] {
            max-width: 95vw !important;
          }
        }
        @media (max-width: 800px) {
          div[style*='maxWidth: 1088px'] {
            max-width: 95vw !important;
          }
          div[style*='maxWidth: 1442px'] {
            max-width: 98vw !important;
          }
        }
        @media (max-width: 600px) {
          div[style*='maxWidth: 1088px'] {
            max-width: 98vw !important;
          }
          div[style*='maxWidth: 1442px'] {
            max-width: 98vw !important;
          }
          .faq-item {
            padding: 16px !important;
          }
          .faq-question {
            font-size: 0.95rem !important;
          }
          .faq-answer {
            font-size: 0.85rem !important;
          }
          .still-questions-heading {
            font-size: 1.2rem !important;
          }
          .still-questions-p {
            font-size: 0.9rem !important;
          }
          .whatsapp-link {
            font-size: 0.9rem !important;
            padding: 10px 16px !important;
          }
          .whatsapp-link svg {
            font-size: 1.1rem !important;
          }
        }
      `}</style>
      <Footer/>
      <QuickEnquiry />
    </div>
  )
}

export default page