"use client";
import SolidHeader from "@/components/shared/SolidHeader";
import Footer from "@/components/shared/Footer";
import React from "react";

// Metadata is exported from the server wrapper page.jsx

// NOTE: Montserrat is already loaded globally in layout.jsx — no need to re-instantiate here.
// NOTE: QuickEnquiry is already rendered globally in layout.jsx — not duplicated here.

const terms = [
  {
    title: "1. Use of the Website",
    content: [
      "This website is intended for business-to-business (B2B) use only.",
      "You agree to use the website for lawful purposes only.",
      "You must not misuse the website by introducing viruses, attempting to hack, or engaging in other harmful activities.",
    ],
  },
  {
    title: "2. Product Information",
    content: [
      "Product descriptions, images, and prices on this website are for reference purposes only.",
      "Actual product appearance, availability, and pricing may vary and will be confirmed by our sales team after enquiry or order submission.",
    ],
  },
  {
    title: "3. Orders and Enquiries",
    content: [
      "Adding products to the cart and submitting details does not constitute a confirmed order.",
      "All orders will be reviewed and confirmed by our sales team offline.",
      "We reserve the right to accept or reject any order.",
    ],
  },
  {
    title: "4. Intellectual Property",
    content: [
      "All content on this website, including logos, product images, text, and graphics, is the property of Aeromen Clothing or its suppliers.",
      "Unauthorized reproduction, distribution, or use of any content is strictly prohibited.",
    ],
  },
  {
    title: "5. Limitation of Liability",
    content: [
      "We strive to ensure all information on the website is accurate but do not guarantee it.",
      "We are not responsible for any loss or damage arising from your use of this website or reliance on its content.",
    ],
  },
  {
    title: "6. Changes to the Website and Terms",
    content: [
      "We may update or change the website and these Terms at any time without prior notice.",
      "Continued use of the website after changes constitutes your acceptance of the updated Terms.",
    ],
  },
  {
    title: "7. Contact Us",
    content: ["If you have any questions regarding these Terms, please contact us."],
  },
];

const TermsPage = () => {
  return (
    <div>
      <SolidHeader />
      <div className="w-full flex justify-center bg-gray-100 py-10 md:py-16">
        <div
          className="w-full bg-white rounded-2xl shadow-md flex flex-col gap-6 mx-2 md:mx-auto"
          style={{ maxWidth: "900px", padding: "clamp(16px, 4vw, 48px)" }}
        >
          <h1 className="text-center font-bold text-[#021137] text-xl md:text-2xl mb-3 tracking-tight">
            Terms &amp; Conditions
          </h1>
          <p className="text-center text-[#021137] text-sm md:text-base mb-4">
            Welcome to Aeromen Clothing. Please read these Terms and Conditions carefully before using this website.
            <br />
            By accessing or using the website, you agree to be bound by these Terms. If you do not agree to any part of the Terms, please do not use the website.
          </p>
          <div className="flex flex-col gap-5">
            {terms.map((section, idx) => (
              <div key={idx}>
                <h2 className="font-semibold text-[#021137] text-base md:text-lg mb-2">
                  {section.title}
                </h2>
                <ul className="pl-5 text-[#021137] text-sm list-disc flex flex-col gap-1">
                  {section.content.map((item, i) => (
                    <li key={i} className="leading-relaxed">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default TermsPage;
