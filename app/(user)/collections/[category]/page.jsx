import CategoryClient from "./CategoryClient";

const categoryMap = {
  checks: "Checked Shirts",
  prints: "Printed Shirts",
  stripes: "Striped Shirts",
  plains: "Plain Shirts",
};

// Server Component - fetches data at request time for SSR
export default async function CategoryCollectionsPage({ params }) {
  const resolvedParams = await params;
  const categoryParam = resolvedParams.category?.toLowerCase() || "";
  const categoryLabel = categoryMap[categoryParam] || categoryParam;
  const backendCategory = categoryParam === "plains" ? "Plain Shirts" : categoryLabel;

  // Fetch products on the server
  let products = [];
  let filters = {};

  try {
    // Use absolute URL for server-side fetch
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 
                    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 
                    'http://localhost:3000');
    
    const queryParams = new URLSearchParams({ category: backendCategory });
    const res = await fetch(`${baseUrl}/api/products?${queryParams.toString()}`, {
      cache: 'no-store', // Always get fresh from Redis cache
    });

    if (res.ok) {
      const data = await res.json();
      products = data.products || [];
      filters = data.filters || {};
    }
  } catch (error) {
    console.error("SSR: Error fetching category products:", error);
  }

  return (
    <CategoryClient 
      initialProducts={products}
      initialFilters={filters}
      categoryLabel={categoryLabel}
      categoryParam={categoryParam}
    />
  );
}

// Generate static params for common categories (optional optimization)
export function generateStaticParams() {
  return [
    { category: 'checks' },
    { category: 'prints' },
    { category: 'stripes' },
    { category: 'plains' },
  ];
}

// Enable dynamic rendering for real-time data
export const dynamic = 'force-dynamic';
