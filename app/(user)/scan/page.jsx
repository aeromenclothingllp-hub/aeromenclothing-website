"use client"
import React, { useRef, useState } from 'react';
import SolidHeader from "@/components/shared/SolidHeader";
import Footer from "@/components/shared/Footer";
import QuickEnquiry from "@/components/shared/QuickEnquiry";
import { FaCamera } from "react-icons/fa";

const SIZES = ['S', 'M', 'L', 'XL', '2XL', '3XL', '4XL', '5XL', '6XL'];

export default function ScanPage() {
  const videoRef = useRef(null);
  const [cameraOpen, setCameraOpen] = useState(false);
  const [stream, setStream] = useState(null);
  const [scannedItems, setScannedItems] = useState([]);
  const [selectedSizes, setSelectedSizes] = useState([]); // global size selection
  const [sizeQuantities, setSizeQuantities] = useState({}); // { size: quantity }

  // Simulate scanning: generate a fake product
  const handleScan = () => {
    const fakeProduct = {
      id: Date.now(),
      name: `Product ${scannedItems.length + 1}`,
    };
    setScannedItems([...scannedItems, fakeProduct]);
  };

  // Toggle size selection globally
  const handleSizeToggle = (size) => {
    setSelectedSizes((prev) => {
      if (prev.includes(size)) {
        // Remove size and its quantity
        setSizeQuantities((q) => {
          const newQ = { ...q };
          delete newQ[size];
          return newQ;
        });
        return prev.filter((s) => s !== size);
      } else {
        setSizeQuantities((q) => ({ ...q, [size]: 1 }));
        return [...prev, size];
      }
    });
  };

  // Increment quantity for a size
  const handleIncrement = (size) => {
    setSizeQuantities((prev) => ({ ...prev, [size]: (prev[size] || 1) + 1 }));
  };

  // Decrement quantity for a size (min 1)
  const handleDecrement = (size) => {
    setSizeQuantities((prev) => {
      if (!prev[size] || prev[size] <= 1) return prev;
      return { ...prev, [size]: prev[size] - 1 };
    });
  };

  // Open camera
  const handleOpenCamera = async () => {
    setCameraOpen(true);
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      try {
        // Try to open the back camera first
        const mediaStream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: { exact: "environment" } }
        });
        setStream(mediaStream);
        if (videoRef.current) {
          videoRef.current.srcObject = mediaStream;
        }
      } catch (err) {
        // If back camera is not available, fall back to any camera
        try {
          const mediaStream = await navigator.mediaDevices.getUserMedia({ video: true });
          setStream(mediaStream);
          if (videoRef.current) {
            videoRef.current.srcObject = mediaStream;
          }
        } catch (err2) {
          alert('Camera access denied or not available.');
        }
      }
    }
  };

  // Stop camera
  const handleCloseCamera = () => {
    setCameraOpen(false);
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
  };

  // Add to cart (demo: alert)
  const handleAddToCart = () => {
    if (!scannedItems.length) return alert('No items to add!');
    if (!selectedSizes.length) return alert('Please select at least one size!');
    // Create cart entries for each product × each selected size × quantity
    const cartEntries = scannedItems.flatMap((item) =>
      selectedSizes.flatMap((size) =>
        Array.from({ length: sizeQuantities[size] || 1 }, (_, i) => `${item.name} - Size: ${size} (Qty: ${i + 1})`)
      )
    );
    alert(
      `Added ${cartEntries.length} items to cart:\n` + cartEntries.join("\n")
    );
    setScannedItems([]);
    setSelectedSizes([]);
    setSizeQuantities({});
  };

  return (
    <div className="bg-[#F8F8F8] min-h-screen flex flex-col font-montserrat">
      <SolidHeader />
      <main className="flex-1 flex flex-col items-center w-full px-2 sm:px-4 pt-6 pb-10">
        <div className="w-full max-w-2xl bg-yellow-100 border-l-4 border-yellow-500 text-yellow-900 p-4 mb-6 rounded">
          <strong>Note:</strong> This scan page is for salespersons only. If you are a user, please use the <a href="/scan/user" className="underline text-blue-700">User Scan Page</a>.
        </div>
        <div className="w-full max-w-2xl bg-white rounded-xl shadow-lg p-4 sm:p-8 flex flex-col items-center fade-in-up">
          <h1 className="text-2xl md:text-3xl font-bold mb-4 text-center text-[#223C7C] tracking-tight">Scan Products</h1>
          {/* Camera Icon or Camera View */}
          {!cameraOpen ? (
            <button
              onClick={handleOpenCamera}
              className="bg-[#223C7C] hover:bg-blue-800 text-white rounded-full p-4 mb-4 shadow-lg transition-colors"
              aria-label="Open Camera"
            >
              {/* Camera Icon */}
              <FaCamera className="w-8 h-8" />
            </button>
          ) : (
            <div className="w-full flex flex-col items-center mb-4">
              <video ref={videoRef} autoPlay playsInline className="w-full max-w-xs sm:max-w-md h-48 sm:h-64 bg-black rounded-lg mb-2" />
              <div className="flex gap-2 w-full justify-center">
                <button
                  onClick={handleScan}
                  className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded shadow font-semibold"
                >
                  Scan Item
                </button>
                <button
                  onClick={handleCloseCamera}
                  className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded shadow font-semibold"
                >
                  Close Camera
                </button>
              </div>
            </div>
          )}
          {/* Size Multi-Select Area */}
          <div className="w-full max-w-xs sm:max-w-md mb-4">
            <p className="mb-2 font-medium text-[#223C7C]">Select sizes to apply to all scanned items:</p>
            <div className="flex flex-wrap gap-2 mb-2">
              {SIZES.map((size) => {
                const selected = selectedSizes.includes(size);
                return (
                  <button
                    key={size}
                    type="button"
                    className={`w-12 h-9 border rounded text-sm font-medium transition-colors duration-150 ${
                      selected
                        ? "border-[#223C7C] bg-[#223C7C] text-white"
                        : "border-[#B0B0B0] bg-white text-[#222]"
                    }`}
                    onClick={() => handleSizeToggle(size)}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
            {/* Per-size quantity counters */}
            {selectedSizes.length > 0 && (
              <div className="flex flex-wrap gap-3 items-center">
                {selectedSizes.map((size) => (
                  <div key={size} className="flex items-center gap-1 bg-gray-100 rounded px-2 py-1">
                    <span className="font-semibold text-[#223C7C] mr-1">{size}</span>
                    <button
                      type="button"
                      className="w-7 h-7 rounded bg-gray-200 hover:bg-gray-300 text-lg font-bold flex items-center justify-center"
                      onClick={() => handleDecrement(size)}
                      aria-label="Decrease quantity"
                    >
                      -
                    </button>
                    <span className="w-5 text-center">{sizeQuantities[size]}</span>
                    <button
                      type="button"
                      className="w-7 h-7 rounded bg-gray-200 hover:bg-gray-300 text-lg font-bold flex items-center justify-center"
                      onClick={() => handleIncrement(size)}
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
          {/* Scanned Items List */}
          <div className="w-full max-w-xs sm:max-w-md bg-[#F8F8F8] rounded-lg shadow-inner p-4 mb-4">
            <h2 className="text-lg font-semibold mb-2 text-[#223C7C]">Scanned Items</h2>
            {scannedItems.length === 0 ? (
              <p className="text-gray-500">No items scanned yet.</p>
            ) : (
              <ul className="flex flex-col gap-3">
                {scannedItems.map((item) => (
                  <li key={item.id} className="font-medium text-[#222] py-2 border-b last:border-b-0 flex items-center justify-between">
                    <span>{item.name}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
          {/* Add to Cart Button */}
          <button
            onClick={handleAddToCart}
            className="w-full max-w-xs sm:max-w-md bg-[#223C7C] hover:bg-blue-800 text-white px-6 py-3 rounded-lg font-semibold shadow transition-colors text-lg"
          >
            Add to Cart
          </button>
        </div>
      </main>
      <Footer />
      <QuickEnquiry />
    </div>
  );
}
