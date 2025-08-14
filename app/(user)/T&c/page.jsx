"use client";
import SolidHeader from '@/components/shared/SolidHeader';
import Footer from '@/components/shared/Footer';
import QuickEnquiry from '@/components/shared/QuickEnquiry';
import React from 'react';
import { Montserrat } from 'next/font/google';

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-montserrat',
});

const terms = [
  {
    title: '1. Use of the Website',
    content: [
      'This website is intended for business-to-business (B2B) use only.',
      'You agree to use the website for lawful purposes only.',
      'You must not misuse the website by introducing viruses, attempting to hack, or engaging in other harmful activities.'
    ]
  },
  {
    title: '2. Product Information',
    content: [
      'Product descriptions, images, and prices on this website are for reference purposes only.',
      'Actual product appearance, availability, and pricing may vary and will be confirmed by our sales team after enquiry or order submission.'
    ]
  },
  {
    title: '3. Orders and Enquiries',
    content: [
      'Adding products to the cart and submitting details does not constitute a confirmed order.',
      'All orders will be reviewed and confirmed by our sales team offline.',
      'We reserve the right to accept or reject any order.'
    ]
  },
  {
    title: '4. Intellectual Property',
    content: [
      'All content on this website, including logos, product images, text, and graphics, is the property of Aeromen Clothing or its suppliers.',
      'Unauthorized reproduction, distribution, or use of any content is strictly prohibited.'
    ]
  },
  {
    title: '5. Limitation of Liability',
    content: [
      'We strive to ensure all information on the website is accurate but do not guarantee it.',
      'We are not responsible for any loss or damage arising from your use of this website or reliance on its content.'
    ]
  },
  {
    title: '6. Changes to the Website and Terms',
    content: [
      'We may update or change the website and these Terms at any time without prior notice.',
      'Continued use of the website after changes constitutes your acceptance of the updated Terms.'
    ]
  },
  {
    title: '7. Contact Us',
    content: [
      'If you have any questions regarding these Terms, please contact us.'
    ]
  }
];

const TermsPage = () => {
  return (
    <div className={montserrat.className}>
      <SolidHeader />
      <div
        className="w-full flex justify-center bg-gray-100"
        style={{
          padding: 'clamp(24px, 6vw, 64px) 0',
        }}
      >
        <div
          className="w-full bg-white rounded-2xl shadow-md flex flex-col gap-6 box-border"
          style={{
            maxWidth: '900px',
            padding: 'clamp(16px, 4vw, 48px)',
            margin: '0 8px',
          }}
        >
          <h1
            className="text-center font-bold text-[#021137]"
            style={{
              fontSize: 'clamp(1.05rem, 3vw, 1.7rem)',
              marginBottom: '12px',
              letterSpacing: '-1px',
              color: '#021137',
            }}
          >
            Terms & Conditions
          </h1>
          <p
            className="text-center text-[#021137]"
            style={{
              fontSize: 'clamp(0.92rem, 2vw, 1rem)',
              marginBottom: '24px',
              color: '#021137',
            }}
          >
            Welcome to Aeromen Clothing. Please read these Terms and Conditions carefully before using this website.<br />
            By accessing or using the website, you agree to be bound by these Terms. If you do not agree to any part of the Terms, please do not use the website.
          </p>
          <div className="flex flex-col gap-5">
            {terms.map((section, idx) => (
              <div key={idx}>
                <h2
                  className="font-semibold text-[#021137]"
                  style={{
                    fontSize: 'clamp(0.98rem, 1.5vw, 1.08rem)',
                    marginBottom: '8px',
                    color: '#021137',
                  }}
                >
                  {section.title}
                </h2>
                <ul
                  className="pl-5 text-[#021137]"
                  style={{
                    fontSize: 'clamp(0.85rem, 1.2vw, 0.98rem)',
                    margin: 0,
                    color: '#021137',
                  }}
                >
                  {section.content.map((item, i) => (
                    <li key={i} style={{ marginBottom: '6px', lineHeight: 1.6 }}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
      <QuickEnquiry />
      <style jsx>{`
        @media (max-width: 600px) {
          div[class*='bg-white'] {
            padding: 8px !important;
            border-radius: 10px !important;
            box-shadow: 0 1px 6px rgba(0,0,0,0.06) !important;
          }
          h1 {
            font-size: 0.95rem !important;
          }
          h2 {
            font-size: 0.85rem !important;
          }
          ul {
            font-size: 0.82rem !important;
          }
        }
      `}</style>
    </div>
  );
};

export default TermsPage;
