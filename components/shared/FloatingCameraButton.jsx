import React from "react";
import PropTypes from "prop-types";
import { TbScan } from "react-icons/tb";

const FloatingCameraButton = ({ isQuickEnquiryVisible }) => (
  <a
    href="/scan/user"
    aria-label="Scan"
    style={{
      position: 'fixed',
      bottom: isQuickEnquiryVisible ? '4.9rem' : '1rem',
      right: '2rem',
      zIndex: 50,
      background: '#fff',
      borderRadius: '50%',
      boxShadow: '0 4px 16px rgba(0,0,0,0.15)',
      width: '45px',
      height: '45px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      transition: 'box-shadow 0.2s, bottom 0.3s',
    }}
    onMouseOver={e => (e.currentTarget.style.boxShadow = '0 6px 24px rgba(0,0,0,0.22)')}
    onMouseOut={e => (e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,0.15)')}
  >
    <TbScan size={30} color="black" />
  </a>
);

FloatingCameraButton.propTypes = {
  isQuickEnquiryVisible: PropTypes.bool,
};

export default FloatingCameraButton; 