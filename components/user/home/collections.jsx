"use client"

import React, { useState, useEffect } from 'react';
import { Montserrat } from 'next/font/google';
import Link from 'next/link';

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-montserrat',
});

// Helper function for image URLs
const STATIC_ASSETS_BASE_URL = process.env.NEXT_PUBLIC_STATIC_ASSETS_URL;
const getHomeImageUrl = (imageName) => {
  if (imageName.startsWith("http")) return imageName;
  return `${STATIC_ASSETS_BASE_URL}/home/${imageName}`;
};

// Updated collectionsData with static images
const collectionsData = [
  {
    label: 'Checks',
    img: getHomeImageUrl('6.jpg'),
    hoverImg: getHomeImageUrl('7.png'),
  },
  {
    label: 'Prints',
    img: getHomeImageUrl('8.jpg'),
    hoverImg: getHomeImageUrl('9.jpg'),
  },
  {
    label: 'Stripes',
    img: getHomeImageUrl('10.jpg'),
    hoverImg: getHomeImageUrl('11.jpg'),
  },
  {
    label: 'Plains',
    img: getHomeImageUrl('12.jpg'),
    hoverImg: getHomeImageUrl('13.jpg'),
  },
];

const headingStyle = {
  width: '375.072px',
  height: '45px',
  flexShrink: 0,
  color: '#021137',
  textAlign: 'center',
  fontSize: '36px',
  fontStyle: 'normal',
  fontWeight: 700,
  lineHeight: '44px',
  letterSpacing: '-1.44px',
  margin: '0 auto',
  marginBottom: '12px',
};

const subheadingStyle = {
  textAlign: 'center',
  color: '#021137',
  fontSize: '18px',
  marginBottom: '32px',
};

const containerStyle = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  padding: '40px 0',
};

const cardsRowStyle = {
  display: 'flex',
  gap: '24px',
  justifyContent: 'center',
  flexWrap: 'wrap', // Added for better mobile fallback
};

const cardOuterStyle = {
  width: '242.339px',
  height: '323px',
  borderRadius: '12px',
  flexShrink: 0,
  position: 'relative',
  overflow: 'hidden',
  cursor: 'pointer',
  display: 'flex',
  alignItems: 'flex-end',
  justifyContent: 'center',
  transition: 'box-shadow 0.2s',
  background: '#eee',
  margin: '0 15px', // Added spacing between cards
};

const imgStyle = {
  position: 'absolute',
  top: 0,
  left: 0,
  width: '100%',
  height: '100%',
  objectFit: 'cover',
  transition: 'opacity 0.5s ease',
  zIndex: 1,
};

const labelStyle = {
  position: 'absolute',
  bottom: '24px',
  left: '0',
  width: '100%',
  color: '#fff',
  fontWeight: 700,
  fontSize: '40px',
  textAlign: 'center',
  textShadow: '0 2px 8px rgba(0,0,0,0.4)',
  letterSpacing: '-1.2px',
  zIndex: 2,
};

const mobileCardsRowStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(2, 140px)',
  gap: '16px',
  justifyContent: 'center',
  width: '100%',
  margin: '0 auto',
};

const mobileCardOuterStyle = {
  width: '140px',
  height: '180px',
  borderRadius: '10px',
  position: 'relative',
  overflow: 'hidden',
  cursor: 'pointer',
  display: 'flex',
  alignItems: 'flex-end',
  justifyContent: 'center',
  background: '#eee',
  boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
  transition: 'box-shadow 0.2s',
};

const mobileLabelStyle = {
  position: 'absolute',
  bottom: '12px',
  left: '0',
  width: '100%',
  color: '#fff',
  fontWeight: 700,
  fontSize: '18px',
  textAlign: 'center',
  textShadow: '0 2px 8px rgba(0,0,0,0.4)',
  letterSpacing: '-1.2px',
  zIndex: 2,
};

const CollectionCard = ({ label, img, hoverImg, isMobile }) => {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      style={isMobile ? mobileCardOuterStyle : cardOuterStyle}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <img
        src={img}
        alt={label}
        style={{ ...imgStyle, opacity: hovered ? 0 : 1 }}
        draggable={false}
      />
      <img
        src={hoverImg}
        alt={label + ' hover'}
        style={{ ...imgStyle, opacity: hovered ? 1 : 0 }}
        draggable={false}
      />
      <span style={isMobile ? mobileLabelStyle : labelStyle}>{label}</span>
    </div>
  );
};

const Collections = () => {
  const [isMobile, setIsMobile] = useState(null); // Changed to null initially
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    // Set client-side flag
    setIsClient(true);
    
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 600);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Don't render until we know the screen size
  if (!isClient || isMobile === null) {
    return (
      <section style={containerStyle} className={montserrat.variable}>
        <div style={{ height: '400px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div>Loading...</div>
        </div>
      </section>
    );
  }

  if (isMobile) {
    // 2 cards per row, always 3 rows for 5 cards
    const rows = [];
    for (let i = 0; i < collectionsData.length; i += 2) {
      rows.push(collectionsData.slice(i, i + 2));
    }
    
    return (
      <section style={containerStyle} className={montserrat.variable}>
        <h2 style={{...headingStyle, fontSize: '22px', lineHeight: '28px', width: '90vw', height: 'auto', color: '#021137'}}>Our Collections</h2>
        <div style={{...subheadingStyle, fontSize: '13px', marginBottom: '18px', color: '#021137'}}>Explore our most-ordered styles, designed to move quickly off your shelves.</div>
        {rows.map((row, idx) => {
          // If this is the last row and only one card, use flexbox to center
          const isLastRow = idx === rows.length - 1 && row.length === 1;
          return (
            <div
              key={idx}
              style={
                isLastRow
                  ? {
                      display: 'flex',
                      justifyContent: 'center',
                      gap: '16px',
                      width: '100%',
                      margin: '0 auto',
                      marginBottom: idx !== rows.length - 1 ? '28px' : 0,
                    }
                  : {
                      ...mobileCardsRowStyle,
                      marginBottom: idx !== rows.length - 1 ? '28px' : 0,
                    }
              }
            >
              {row.map((col) => (
                <Link key={col.label} href={`/collections/${col.label.toLowerCase().replace(/\s+/g, '')}`} style={{ textDecoration: 'none' }}>
                  <CollectionCard {...col} isMobile={true} />
                </Link>
              ))}
            </div>
          );
        })}
        <div
          style={{
            width: '90vw',
            maxWidth: '320px',
            height: '1px',
            background: 'var(--Blue-blue-300, #728BAB)',
            margin: '18px auto 0',
          }}
        />
      </section>
    );
  }

  // Desktop/tablet: original layout
  return (
    <section style={containerStyle} className={montserrat.variable}>
      <h2 style={headingStyle}>Our Collections</h2>
      <div style={subheadingStyle}>
        Explore our most-ordered styles, designed to move quickly off your shelves.
      </div>
      <div style={cardsRowStyle}>
        {collectionsData.map((col) => (
          <Link key={col.label} href={`/collections/${col.label.toLowerCase().replace(/\s+/g, '')}`} style={{ textDecoration: 'none' }}>
            <CollectionCard {...col} isMobile={false} />
          </Link>
        ))}
      </div>
      <div
        style={{
          width: '1277px',
          height: '1px',
          background: 'var(--Blue-blue-300, #728BAB)',
          margin: '40px auto 0',
        }}
      />
    </section>
  );
};

export default Collections;