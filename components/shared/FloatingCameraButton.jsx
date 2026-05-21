// FloatingCameraButton.jsx
import React, { useMemo } from "react";
import { TbScan } from "react-icons/tb";

// defaultProps is deprecated in React 19 — use default parameter values instead.
const FloatingCameraButton = React.memo(({ isQuickEnquiryVisible = false, sectionHeight = 0 }) => {

  // Memoised style — only recomputes when visibility or height changes
  const buttonStyle = useMemo(() => {
    const bottomPosition =
      isQuickEnquiryVisible && sectionHeight > 0
        ? `${sectionHeight + 55}px`
        : "4.7rem";

    return {
      position: "fixed",
      bottom: bottomPosition,
      right: "1.5rem",
      zIndex: 60,
      background: "#fff",
      borderRadius: "50%",
      boxShadow: "0 4px 16px rgba(0,0,0,0.15)",
      width: "45px",
      height: "45px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      transition: "bottom 0.2s ease-out, box-shadow 0.2s ease, transform 0.2s ease",
      cursor: "pointer",
      border: "1px solid rgba(0,0,0,0.1)",
    };
  }, [isQuickEnquiryVisible, sectionHeight]);

  return (
    <a
      href="/scan/user"
      aria-label="Scan"
      style={buttonStyle}
      className="hover:scale-105 hover:!shadow-[0_6px_24px_rgba(0,0,0,0.22)] active:scale-95"
    >
      <TbScan size={30} color="black" />
    </a>
  );
});

FloatingCameraButton.displayName = "FloatingCameraButton";

export default FloatingCameraButton;
