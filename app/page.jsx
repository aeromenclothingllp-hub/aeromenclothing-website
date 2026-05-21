// Server Component — exports metadata and renders the interactive HomeClient.
// Keeping page.jsx as a server component means Next.js can inject <title>,
// <meta description>, and OG tags into the server-rendered HTML.
import HomeClient from "./HomeClient";

export const metadata = {
  // absolute bypasses the layout template ("%s | Aeromen Clothing LLP") —
  // this page already has the full brand name, so we don't want it duplicated.
  title: {
    absolute:
      "Premium B2B Shirt Manufacturer & Supplier in India | Aeromen Clothing LLP",
  },
  description:
    "Aeromen Clothing LLP — India's trusted B2B shirt manufacturer since 1991. Bulk formal, casual & custom shirts. MOQ 200 pcs, fast delivery, 1000+ retailers served pan-India.",
  alternates: {
    canonical: "https://www.aeromenclothing.com",
  },
};

export default function HomePage() {
  return <HomeClient />;
}