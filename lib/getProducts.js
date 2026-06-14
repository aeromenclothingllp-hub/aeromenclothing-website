/**
 * lib/getProducts.js
 *
 * Server-only module — reads products directly from Upstash Redis (or falls
 * back to the HTTP API when Redis is unavailable).  Used by all Server
 * Components so they avoid the extra HTTP round-trip to /api/products.
 */

import { Redis } from "@upstash/redis";
import pako from "pako";

const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL,
  token: process.env.UPSTASH_REDIS_REST_TOKEN,
});

const CACHE_KEY = "products:all";

const CLOUDFRONT_DOMAIN = process.env.NEXT_PUBLIC_CLOUDFRONT_DOMAIN;

function getImageUrl(itemCode) {
  if (CLOUDFRONT_DOMAIN) return `https://${CLOUDFRONT_DOMAIN}/${itemCode}-1.jpg`;
  return `/api/images/${itemCode}`;
}

function hydrateImages(products) {
  return products.map((p) => ({
    ...p,
    image: getImageUrl(p.itemCode || p.id),
    images: [getImageUrl(p.itemCode || p.id)],
  }));
}

/**
 * Returns all products, reading directly from Redis (no HTTP hop).
 * Falls back to the HTTP API if Redis is unavailable.
 */
export async function getAllProductsDirect() {
  try {
    const raw = await redis.get(CACHE_KEY);

    if (raw) {
      let products;
      if (typeof raw === "string" && raw.length > 100) {
        const buffer = Buffer.from(raw, "base64");
        const decompressed = pako.inflate(buffer, { to: "string" });
        products = JSON.parse(decompressed);
      } else {
        products = Array.isArray(raw) ? raw : [];
      }
      return hydrateImages(products);
    }
  } catch (e) {
    console.error("[getProducts] Redis read failed, falling back to API:", e.message);
  }

  // Fallback: call own HTTP API (cold-cache situation)
  const baseUrl =
    process.env.NEXT_PUBLIC_BASE_URL ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");

  const res = await fetch(`${baseUrl}/api/products`, {
    next: { revalidate: 300 }, // cache at the fetch level for 5 min
  });

  if (!res.ok) throw new Error(`API fallback failed: ${res.status}`);
  const data = await res.json();
  return data.products || [];
}

/**
 * Returns products filtered by category (client-side string match).
 */
export async function getProductsByCategory(categoryLabel) {
  const all = await getAllProductsDirect();
  if (!categoryLabel) return all;
  const lower = categoryLabel.toLowerCase();
  return all.filter((p) => p.category?.toLowerCase().includes(lower));
}

/**
 * Returns a single product by itemCode / barcode, reading from Redis directly.
 */
export async function getProductById(id) {
  // 1. Try the dedicated per-product Redis key first (fastest path)
  try {
    const cached = await redis.get(`product:${id}`);
    if (cached && cached !== "not_found") {
      const p = typeof cached === "string" ? JSON.parse(cached) : cached;
      return {
        ...p,
        image: getImageUrl(p.itemCode || p.id),
        images: [getImageUrl(p.itemCode || p.id)],
      };
    }
    if (cached === "not_found") return null;
  } catch (e) {
    // continue to bulk lookup
  }

  // 2. Scan all products as fallback
  const all = await getAllProductsDirect();
  return (
    all.find(
      (p) =>
        p.itemCode === id ||
        p.id === id ||
        p.barcode === id
    ) || null
  );
}

/**
 * Builds filter metadata from a product list (pure function, no I/O).
 */
export function buildFilterMetadata(products) {
  const categories = {};
  const sleeves = {};
  const statuses = {};
  const colors = new Set();
  let minPrice = Infinity;
  let maxPrice = 0;

  for (const p of products) {
    if (p.category) categories[p.category] = (categories[p.category] || 0) + 1;
    if (p.sleeve) sleeves[p.sleeve] = (sleeves[p.sleeve] || 0) + 1;
    if (p.status) statuses[p.status] = (statuses[p.status] || 0) + 1;
    p.colors?.forEach((c) => colors.add(c));
    if (p.price > 0) {
      if (p.price < minPrice) minPrice = p.price;
      if (p.price > maxPrice) maxPrice = p.price;
    }
  }

  return {
    categories,
    sleeves,
    statuses,
    colors: Array.from(colors),
    priceRange:
      minPrice !== Infinity ? { minPrice, maxPrice } : { minPrice: 0, maxPrice: 2000 },
    totalProducts: products.length,
  };
}
