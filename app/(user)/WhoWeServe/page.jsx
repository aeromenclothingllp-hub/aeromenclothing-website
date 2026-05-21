// Server Component wrapper — exports metadata so Next.js injects it into SSR HTML.
// The actual interactive page lives in WhoWeServeClient.jsx ("use client").
import WhoWeServeClient from "./WhoWeServeClient";

export const metadata = {
  title: "Who We Serve - B2B Shirt Manufacturer for Retail, Corporate & Export",
  description:
    "Aeromen serves India's most demanding businesses — retail chains, exporters, corporate uniform buyers, boutique stores & private label brands. Premium shirts with fast pan-India delivery.",
  alternates: {
    canonical: "https://www.aeromenclothing.com/WhoWeServe",
  },
  openGraph: {
    title: "Who We Serve | Aeromen Clothing LLP",
    description:
      "Retail chains, export houses, corporate orders, uniform buyers & private label clients — Aeromen is India's trusted B2B shirt partner.",
    url: "https://www.aeromenclothing.com/WhoWeServe",
  },
};

export default function WhoWeServePage() {
  return <WhoWeServeClient />;
}
