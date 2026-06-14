import CategoryClient from "./CategoryClient";
import { getProductsByCategory, buildFilterMetadata } from "@/lib/getProducts";

const categoryMap = {
  checks: "Checked Shirts",
  prints: "Printed Shirts",
  stripes: "Striped Shirts",
  plains: "Plain Shirts",
};

// Server Component — reads directly from Redis (no HTTP hop)
export default async function CategoryCollectionsPage({ params }) {
  const resolvedParams = await params;
  const categoryParam = resolvedParams.category?.toLowerCase() || "";
  const categoryLabel = categoryMap[categoryParam] || categoryParam;
  const backendCategory = categoryParam === "plains" ? "Plain Shirts" : categoryLabel;

  let products = [];
  let filters = {};

  try {
    const raw = await getProductsByCategory(backendCategory);
    filters = buildFilterMetadata(raw);
    products = raw.map(({ id, itemCode, itemName, name, title, website,
      price, category, sleeve, sizes, status, image }) => ({
      id, itemCode, itemName, name, title, website,
      price, category, sleeve, sizes, status, image,
    }));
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

// Pre-render known categories at build time
export function generateStaticParams() {
  return [
    { category: "checks" },
    { category: "prints" },
    { category: "stripes" },
    { category: "plains" },
  ];
}

// ISR: re-render at most once every 5 minutes (matches Redis cache TTL)
export const revalidate = 300;
