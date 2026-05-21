// Server Component wrapper — exports metadata for SSR title/description injection.
// The interactive Terms page lives in TcClient.jsx ("use client").
import TcClient from "./TcClient";

export const metadata = {
  // Template in layout.jsx appends " | Aeromen Clothing LLP" automatically.
  title: "Terms & Conditions",
  description:
    "Read the terms and conditions governing use of the Aeromen Clothing website, B2B product orders, intellectual property, and limitation of liability.",
  alternates: {
    canonical: "https://www.aeromenclothing.com/T&c",
  },
  robots: {
    index: true,
    follow: false,
  },
};

export default function TcPage() {
  return <TcClient />;
}
