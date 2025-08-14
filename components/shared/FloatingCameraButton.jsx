// FloatingCameraButton.js
import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";
import { TbScan } from "react-icons/tb";

const FloatingCameraButton = ({ isQuickEnquiryVisible, sectionRef }) => {
  const [sectionHeight, setSectionHeight] = useState(0);

  useEffect(() => {
    if (!isQuickEnquiryVisible || !sectionRef?.current) {
      setSectionHeight(0);
      return;
    }

    // Update position immediately when section becomes visible
    const updatePosition = () => {
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        setSectionHeight(rect.height);
      }
    };

    // Initial position update with small delay to ensure DOM is ready
    const timeoutId = setTimeout(updatePosition, 50);

    // Listen to scroll and resize for real-time updates
    const handleScroll = () => {
      updatePosition();
    };

    const handleResize = () => {
      updatePosition();
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize);

    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, [sectionRef, isQuickEnquiryVisible]);

  const getButtonStyle = () => {
    let bottomPosition;

    // If section is visible, position button above it
    if (isQuickEnquiryVisible && sectionHeight > 0) {
      bottomPosition = `${sectionHeight + 55}px`; // Increased from 20px to 40px margin above QuickEnquiry section
    } else {
      // Default positioning when section is not visible - moved up
      bottomPosition = "4.7rem"; // Changed from "1rem" to "2rem"
    }

    return {
      position: "fixed",
      bottom: bottomPosition,
      right: "1.5rem", // Changed from "2rem" to "1.5rem" to move button more to the right
      zIndex: 60, // Higher than QuickEnquiry's z-index (50)
      background: "#fff",
      borderRadius: "50%",
      boxShadow: "0 4px 16px rgba(0,0,0,0.15)",
      width: "45px",
      height: "45px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      transition:
        "bottom 0.2s ease-out, box-shadow 0.2s ease, transform 0.2s ease",
      cursor: "pointer",
      border: "1px solid rgba(0,0,0,0.1)",
    };
  };

  const handleMouseEnter = (e) => {
    e.currentTarget.style.boxShadow = "0 6px 24px rgba(0,0,0,0.22)";
    e.currentTarget.style.transform = "scale(1.05)";
  };

  const handleMouseLeave = (e) => {
    e.currentTarget.style.boxShadow = "0 4px 16px rgba(0,0,0,0.15)";
    e.currentTarget.style.transform = "scale(1)";
  };

  return (
    <a
      href="/scan/user"
      aria-label="Scan"
      style={getButtonStyle()}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <TbScan size={30} color="black" />
    </a>
  );
};

FloatingCameraButton.propTypes = {
  isQuickEnquiryVisible: PropTypes.bool,
  sectionRef: PropTypes.object,
};

FloatingCameraButton.defaultProps = {
  isQuickEnquiryVisible: false,
  sectionRef: null,
};

export default FloatingCameraButton;
