// Server Component wrapper — exports metadata for SSR title/description injection.
// The interactive FAQ page lives in FaqClient.jsx ("use client").
import FaqClient from "./FaqClient";

export const metadata = {
  title: "Frequently Asked Questions - B2B Shirt Orders & Manufacturing",
  description:
    "Got questions about bulk shirt orders, MOQ, private labeling, delivery timelines, or payment terms? Find answers to all common B2B buyer queries here.",
  alternates: {
    canonical: "https://www.aeromenclothing.com/Faq",
  },
};

export default function FaqPage() {
  return <FaqClient />;
}