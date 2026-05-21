import React, { useEffect, useRef } from "react";

// 1. Lifted static dataset to the module level to avoid re-allocating on every render/frame paint
const faqData = [
  {
    question: "What types of businesses do you supply shirts to?",
    answer:
      "We supply to a wide range of B2B buyers including retail chains, e-commerce resellers, exporters, corporate uniform buyers, boutique stores, and private label fashion brands.",
  },
  {
    question: "What is the minimum order quantity (MOQ)?",
    answer:
      "MOQ for ready stock shirts starts at 150–200 pieces. For made-to-order or custom label production, the MOQ depends on fabric and design but typically starts from 300 pcs.",
  },
  {
    question: "Do you offer private label or custom branding?",
    answer:
      "Yes. We provide full private label services — including neck tags, custom barcodes, and brand packaging — ideal for D2C and export clients.",
  },
  {
    question: "Can we order a sample before placing a bulk order?",
    answer:
      "Yes. We offer fabric swatches as samples so you can assess quality, texture, and finish before placing a bulk order. Ready shirt samples are not provided.",
  },
  {
    question: "Do you support fast turnaround or urgent orders?",
    answer:
      "Yes, we support urgent orders and fast turnaround for select styles and volumes. Please contact us for availability and timelines.",
  },
  {
    question: "Do you ship across India and internationally?",
    answer:
      "Yes, we ship pan-India and to select international destinations with full tracking and reliable logistics partners.",
  },
  {
    question: "What payment terms do you offer?",
    answer:
      "We offer flexible payment terms including advance payment, partial advance with balance on delivery, and credit terms for established customers. Terms vary based on order volume.",
  },
  {
    question: "What quality assurance measures do you have?",
    answer:
      "We have a comprehensive QC process including fabric testing, stitching quality checks, size accuracy verification, and final inspection before dispatch.",
  },
  {
    question: "Do you offer customization for corporate uniforms?",
    answer:
      "Yes, we offer embroidery, custom sizing, fabric selection, and branded packaging for corporate orders. Minimum quantities apply for customization.",
  },
  {
    question: "What is your typical delivery timeline?",
    answer:
      "Ready stock orders ship within 48-72 hours. Custom orders typically take 7-15 days depending on complexity and volume. Express delivery available.",
  },
  {
    question: "Do you provide size charts and measurements?",
    answer:
      "Yes, we provide detailed size charts for all our shirt styles. We also offer custom sizing for bulk orders to ensure perfect fit for your customers.",
  },
  {
    question: "What fabrics and materials do you work with?",
    answer:
      "We work with premium cotton, cotton-polyester blends, linen, and performance fabrics. All materials are tested for quality and durability.",
  },
  {
    question: "Can you handle large volume orders?",
    answer:
      "Yes, we can handle orders from 200 pieces to 50,000+ pieces. Our production capacity allows us to scale efficiently while maintaining quality standards.",
  },
  {
    question: "Do you offer after-sales support?",
    answer:
      "Yes, we provide comprehensive after-sales support including order tracking, delivery updates, and assistance with any quality-related concerns.",
  },
  {
    question: "What makes Aeromen different from other suppliers?",
    answer:
      "We combine quality manufacturing with technology-driven processes, fast delivery, competitive pricing, and personalized customer service for B2B clients.",
  },
  {
    question: "How do I get started with my first order?",
    answer:
      "Contact us via WhatsApp, email, or phone. We'll discuss your requirements, share our catalog, and guide you through the ordering process step by step.",
  },
];

// 2. Extracted sub-component out of FAQSection render to prevent DOM re-mounting on every scroll paint
const FAQCard = React.memo(({ question, answer }) => (
  <div className="flex w-full lg:w-[632px] min-h-[100px] lg:min-h-[140px] flex-col justify-center items-center gap-2.5 rounded-xl bg-white p-3 lg:p-6 flex-shrink-0">
    <div
      className="font-semibold text-sm lg:text-lg text-[#021137] mb-1.5 self-start"
      style={{ fontFamily: "Open Sans" }}
    >
      {question}
    </div>
    <div
      className="text-[#555] text-xs lg:text-[15px] self-start leading-relaxed"
      style={{ fontFamily: "Open Sans" }}
    >
      {answer}
    </div>
  </div>
));
FAQCard.displayName = "FAQCard";

// 3. Helper function raised outside to make the JSX clean
const renderFAQRows = (dataSet, keyPrefix = "") => {
  const rows = [];
  for (let i = 0; i < dataSet.length; i += 2) {
    rows.push(
      <div
        key={`${keyPrefix}row-${i}`}
        className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-8 w-full"
      >
        <FAQCard question={dataSet[i].question} answer={dataSet[i].answer} />
        {dataSet[i + 1] && (
          <FAQCard
            question={dataSet[i + 1].question}
            answer={dataSet[i + 1].answer}
          />
        )}
      </div>
    );
  }
  return rows;
};

const FAQSection = () => {
  const faqScrollRef = useRef(null);
  const isUserInteracting = useRef(false);

  useEffect(() => {
    const container = faqScrollRef.current;
    if (!container) return;

    let animationFrame;
    let lastTimestamp = null;

    // Always start at the top
    container.scrollTop = 0;

    const handleUserScroll = () => {
      isUserInteracting.current = true;
      clearTimeout(container._resumeTimeout);
      container._resumeTimeout = setTimeout(() => {
        isUserInteracting.current = false;
      }, 2000);
    };

    container.addEventListener("wheel", handleUserScroll, { passive: true });
    container.addEventListener("touchstart", handleUserScroll, { passive: true });
    container.addEventListener("mousedown", handleUserScroll, { passive: true });
    container.addEventListener("scroll", handleUserScroll, { passive: true });

    function scrollStep(timestamp) {
      if (!container) return;

      if (!lastTimestamp) lastTimestamp = timestamp;
      const elapsed = timestamp - lastTimestamp;
      lastTimestamp = timestamp;

      if (!isUserInteracting.current) {
        const scrollHeight = container.scrollHeight;
        const clientHeight = container.clientHeight;
        const maxScroll = scrollHeight - clientHeight;

        // Loop back to start when halfway through duplicated content
        if (container.scrollTop >= maxScroll / 2) {
          container.scrollTop = 0;
        } else {
          // Cap elapsed delta to ~64ms to prevent giant leaps if returning from a background tab
          const safeElapsed = Math.min(elapsed, 64);
          container.scrollTop += 0.5 * (safeElapsed / 16.67); // ~0.5px per 60fps frame
        }
      }
      animationFrame = requestAnimationFrame(scrollStep);
    }

    animationFrame = requestAnimationFrame(scrollStep);

    return () => {
      cancelAnimationFrame(animationFrame);
      container.removeEventListener("wheel", handleUserScroll);
      container.removeEventListener("touchstart", handleUserScroll);
      container.removeEventListener("mousedown", handleUserScroll);
      container.removeEventListener("scroll", handleUserScroll);
      clearTimeout(container._resumeTimeout);
    };
  }, []);

  return (
    <section className="w-full bg-[#DEE2EB] py-16 lg:py-[65px] flex flex-col items-center justify-center px-4 sm:px-6 lg:px-0">
      <div className="w-full max-w-[1446px] flex flex-col items-center gap-2.5">
        <h2
          className="font-bold text-2xl sm:text-3xl lg:text-[38px] text-[#021137] mb-2 text-center w-full"
          style={{ fontFamily: "Montserrat" }}
        >
          Frequently asked questions
        </h2>
        <div
          className="font-medium text-base sm:text-lg lg:text-xl text-[#021137] mb-8 text-center w-full px-4 sm:px-0"
          style={{ fontFamily: "Open Sans" }}
        >
          Everything B2B buyers need to know about working with Aeromen.
        </div>

        {/* FAQ Cards Grid - Auto-Scrollable Container */}
        <div
          ref={faqScrollRef}
          className="w-full max-w-7xl h-[400px] sm:h-[500px] lg:h-[600px] overflow-y-auto pr-2"
          style={{
            scrollBehavior: "auto", // Disable smooth scroll for manual control
            overflowX: "hidden", // Hide horizontal scrollbar
          }}
        >
          <div className="flex flex-col gap-4 lg:gap-6 w-full">
            {/* Original content */}
            {renderFAQRows(faqData, "original-")}

            {/* Duplicate content for seamless looping */}
            {renderFAQRows(faqData, "duplicate-")}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
