/**
 * page.jsx — Server Component wrapper for the product detail page.
 *
 * Pre-fetches the product directly from Redis (no HTTP round-trip) and passes
 * it as `initialProduct` to ProductPageClient.  The client component skips its
 * own useEffect fetch when initialProduct is already available, eliminating
 * the 1-2 second data-fetch waterfall.
 */

import { getProductById } from "@/lib/getProducts";
import ProductPageClient from "./ProductPageClient";

export default async function ProductPageWrapper({ params }) {
  const resolvedParams = await params;
  const productId = resolvedParams.productId;

  let initialProduct = null;
  try {
    initialProduct = await getProductById(productId);
  } catch (e) {
    console.error("[ProductPage SSR] Failed to pre-fetch product:", e.message);
  }

  // If pre-fetch failed, initialProduct is null and the client falls back to
  // its own useEffect fetch (same behaviour as before — no breakage).
  return <ProductPageClient initialProduct={initialProduct} />;
}

// ISR: re-render at most once every 5 minutes per product
export const revalidate = 300;
