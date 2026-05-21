import { Suspense } from "react";
import CollectionsClient from "./CollectionsClient";
import SolidHeader from "@/components/shared/SolidHeader";
import HeroSection from "@/components/user/collections/hero-section";
import Footer from "@/components/shared/Footer";

export const metadata = {
  title: "Shirt Collections - Bulk Formal, Casual & Custom Shirts",
  description:
    "Browse Aeromen's full shirt catalogue: checked, printed, plain, striped, luxury and casual styles. Bulk B2B orders from MOQ 200 pcs with fast pan-India delivery.",
  alternates: {
    canonical: "https://www.aeromenclothing.com/collections",
  },
  openGraph: {
    title: "Shirt Collections | Aeromen Clothing LLP",
    description:
      "Premium bulk shirts for retailers, exporters & corporates. Formal, casual & custom styles. MOQ 200 pcs.",
    url: "https://www.aeromenclothing.com/collections",
  },
};

// Loading component for Suspense fallback
function CollectionsLoading() {
  return (
    <div className="min-h-screen w-full flex justify-center items-center bg-[#F8F8F8]">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#021137]"></div>
    </div>
  );
}

// Server Component - fetches data on the server before sending HTML
export default async function CollectionsPage() {
  let products = [];
  let filters = {};
  let error = null;

  try {
    // Fetch products on the server - skip Next.js cache (uses Redis caching on API)
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || (process.env.VERCEL_URL 
      ? `https://${process.env.VERCEL_URL}` 
      : 'http://localhost:3000');
    
    const response = await fetch(`${baseUrl}/api/products`, {
      cache: 'no-store', // Skip Next.js cache - data is already cached in Redis
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch products: ${response.status}`);
    }

    const data = await response.json();
    products = data.products || [];
    filters = data.filters || {};
  } catch (err) {
    console.error("Error fetching products on server:", err);
    error = err.message;
  }

  // If there's an error, render a fallback with error state
  if (error) {
    return (
      <div>
        <SolidHeader />
        <HeroSection />
        <div className="min-h-screen w-full flex justify-center items-center bg-[#F8F8F8]">
          <div className="text-center">
            <p className="text-red-600 font-medium">
              Error loading products. Please try again later.
            </p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  // Pass pre-fetched data to client component for interactivity
  // Wrapped in Suspense because CollectionsClient uses useSearchParams
  return (
    <Suspense fallback={<CollectionsLoading />}>
      <CollectionsClient initialProducts={products} initialFilters={filters} />
    </Suspense>
  );
}

// Enable ISR with 1 hour revalidation
export const revalidate = 3600;
