"use client"
import React, { useState } from 'react';
import { Search, User, ShoppingCart, Menu, X } from 'lucide-react';

const SolidHeader = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="w-full bg-white border-b border-gray-100">
      {/* Top bar with contact info and icons */}
      <div className="w-full px-4 md:px-6 py-3 flex justify-between items-center">
      <div className="text-sm text-white hidden md:block" style={{
          color: '#000000',
          fontFamily: 'Montserrat, sans-serif',
          fontSize: '16px',
          fontStyle: 'normal',
          fontWeight: 400,
          lineHeight: 'normal',
          letterSpacing: '-0.64px'
        }}>
          Contact us
        </div>
        <div className="flex items-center space-x-2 md:space-x-4">
          <button className="p-2 hover:bg-gray-50 rounded-full transition-colors hidden md:block">
            <ShoppingCart className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </div>

      {/* Main header with logo - Modified for mobile layout */}
      <div className="w-full px-4 md:px-6 py-4 md:py-6">
        <div className="flex justify-between items-center md:justify-center">
          {/* Logo container */}
          <div className="flex items-center">
            <img 
              src="black-logo.svg" 
              alt="Aeromen Logo" 
              className="h-8 md:h-12 object-contain"
            />
          </div>
          {/* Mobile icons container */}
          <div className="flex items-center space-x-2 md:hidden">
            <button className="p-2 hover:bg-gray-50 rounded-full transition-colors">
              <ShoppingCart className="w-5 h-5 text-gray-600" />
            </button>
            <button 
              className="p-2 hover:bg-gray-50 rounded-full transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5 text-gray-600" />
              ) : (
                <Menu className="w-5 h-5 text-gray-600" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Navigation menu */}
      <nav className="w-full px-4 md:px-6 pb-4">
        {/* Desktop Navigation */}
        <div className="hidden md:flex justify-center">
          <ul className="flex items-center space-x-6 lg:space-x-12">
            <li>
              <a 
                href="#" 
                className="text-black hover:text-gray-600 transition-colors duration-200"
                style={{
                  fontFamily: 'Montserrat, sans-serif',
                  fontSize: 'clamp(16px, 1.5vw, 22px)',
                  fontWeight: 400,
                  lineHeight: '26px',
                  letterSpacing: '-0.88px'
                }}
              >
                Who We Are
              </a>
            </li>
            <li>
              <a 
                href="#" 
                className="text-black hover:text-gray-600 transition-colors duration-200"
                style={{
                  fontFamily: 'Montserrat, sans-serif',
                  fontSize: 'clamp(16px, 1.5vw, 22px)',
                  fontWeight: 400,
                  lineHeight: '26px',
                  letterSpacing: '-0.88px'
                }}
              >
                Collections
              </a>
            </li>
            <li>
              <a 
                href="#" 
                className="text-black hover:text-gray-600 transition-colors duration-200"
                style={{
                  fontFamily: 'Montserrat, sans-serif',
                  fontSize: 'clamp(16px, 1.5vw, 22px)',
                  fontWeight: 400,
                  lineHeight: '26px',
                  letterSpacing: '-0.88px'
                }}
              >
                Client Segments
              </a>
            </li>
            <li>
              <a 
                href="#" 
                className="text-black hover:text-gray-600 transition-colors duration-200"
                style={{
                  fontFamily: 'Montserrat, sans-serif',
                  fontSize: 'clamp(16px, 1.5vw, 22px)',
                  fontWeight: 400,
                  lineHeight: '26px',
                  letterSpacing: '-0.88px'
                }}
              >
                Catalog
              </a>
            </li>
          </ul>
        </div>

        {/* Mobile Navigation */}
        <div className={`md:hidden ${isMobileMenuOpen ? 'block' : 'hidden'}`}>
          <ul className="flex flex-col space-y-4 py-4">
            <li>
              <a 
                href="#" 
                className="text-black hover:text-gray-600 transition-colors duration-200 block text-center"
                style={{
                  fontFamily: 'Montserrat, sans-serif',
                  fontSize: '18px',
                  fontWeight: 400,
                  lineHeight: '26px',
                  letterSpacing: '-0.88px'
                }}
              >
                Who We Are
              </a>
            </li>
            <li>
              <a 
                href="#" 
                className="text-black hover:text-gray-600 transition-colors duration-200 block text-center"
                style={{
                  fontFamily: 'Montserrat, sans-serif',
                  fontSize: '18px',
                  fontWeight: 400,
                  lineHeight: '26px',
                  letterSpacing: '-0.88px'
                }}
              >
                Collections
              </a>
            </li>
            <li>
              <a 
                href="#" 
                className="text-black hover:text-gray-600 transition-colors duration-200 block text-center"
                style={{
                  fontFamily: 'Montserrat, sans-serif',
                  fontSize: '18px',
                  fontWeight: 400,
                  lineHeight: '26px',
                  letterSpacing: '-0.88px'
                }}
              >
                Client Segments
              </a>
            </li>
            <li>
              <a 
                href="#" 
                className="text-black hover:text-gray-600 transition-colors duration-200 block text-center"
                style={{
                  fontFamily: 'Montserrat, sans-serif',
                  fontSize: '18px',
                  fontWeight: 400,
                  lineHeight: '26px',
                  letterSpacing: '-0.88px'
                }}
              >
                Catalog
              </a>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
};

export default SolidHeader;