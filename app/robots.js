// app/robots.js — Next.js App Router robots (auto-served at /robots.txt)
// Docs: https://nextjs.org/docs/app/api-reference/file-conventions/metadata/robots

const BASE_URL = "https://www.aeromenclothing.com";

export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/api/",
          "/api/admin/",
          "/BookingSuccess",
          "/scan",
          "/cart",
          "/OrderSummary",
        ],
      },
    ],
    sitemap: `${BASE_URL}/sitemap.xml`,
    host: BASE_URL,
  };
}
