"use client";
import React, { useRef, useState } from "react";
import SolidHeader from "@/components/shared/SolidHeader";
import Footer from "@/components/shared/Footer";
import QuickEnquiry from "@/components/shared/QuickEnquiry";
import { FaCamera } from "react-icons/fa";
import { useRouter } from "next/navigation";

export default function UserScanPage() {
  const videoRef = useRef(null);
  const [cameraOpen, setCameraOpen] = useState(false);
  const [scanned, setScanned] = useState(false);
  const router = useRouter();

  // Open camera
  const handleOpenCamera = async () => {
    setCameraOpen(true);
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      try {
        // Try to open the back (environment) camera first
        const mediaStream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: { exact: "environment" } }
        });
        if (videoRef.current) {
          videoRef.current.srcObject = mediaStream;
        }
      } catch (err) {
        // Fallback to default camera if environment camera is not available
        try {
          const mediaStream = await navigator.mediaDevices.getUserMedia({ video: true });
          if (videoRef.current) {
            videoRef.current.srcObject = mediaStream;
          }
        } catch (err) {
          alert("Camera access denied or not available.");
        }
      }
    }
  };

  // Simulate scan and redirect
  const handleScan = () => {
    setScanned(true);
    // Simulate barcode scan and redirect to product page (hardcoded for now)
    setTimeout(() => {
      router.push("/ProductPage?id=12345");
    }, 1000);
  };

  // Stop camera
  const handleCloseCamera = () => {
    setCameraOpen(false);
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject;
      stream.getTracks().forEach((track) => track.stop());
      videoRef.current.srcObject = null;
    }
  };

  return (
    <div className="bg-[#F8F8F8] min-h-screen flex flex-col font-montserrat">
      <SolidHeader />
      <main className="flex-1 flex flex-col items-center w-full px-2 sm:px-4 pt-6 pb-10">
        <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-6 flex flex-col items-center fade-in-up">
          <h1 className="text-2xl md:text-3xl font-bold mb-6 text-center text-[#223C7C] tracking-tight">Scan Product</h1>
          {!cameraOpen ? (
            <button
              onClick={handleOpenCamera}
              className="bg-[#223C7C] hover:bg-blue-800 text-white rounded-full p-6 mb-4 shadow-lg transition-colors"
              aria-label="Open Camera"
            >
              <FaCamera className="w-10 h-10" />
            </button>
          ) : (
            <div className="w-full flex flex-col items-center mb-4">
              <video ref={videoRef} autoPlay playsInline className="w-full max-w-xs sm:max-w-md h-48 sm:h-64 bg-black rounded-lg mb-2" />
              <div className="flex gap-2 w-full justify-center">
                <button
                  onClick={handleScan}
                  className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded shadow font-semibold"
                  disabled={scanned}
                >
                  {scanned ? "Scanning..." : "Scan Barcode"}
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
          <p className="text-gray-500 text-center mt-4">Point your camera at the product barcode to scan and view product details.</p>
        </div>
      </main>
      <Footer />
      <QuickEnquiry />
    </div>
  );
} 