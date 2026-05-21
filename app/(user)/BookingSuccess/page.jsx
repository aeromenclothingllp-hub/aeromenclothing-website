// Server Component wrapper — exports noindex metadata for booking confirmation page.
// The page itself lives in BookingSuccessClient.jsx ("use client").
import BookingSuccessClient from "./BookingSuccessClient";

export const metadata = {
  // Template in layout.jsx appends " | Aeromen Clothing LLP" automatically.
  title: "Booking Successful",
  description: "Your shirt order booking with Aeromen Clothing has been placed successfully.",
  robots: { index: false, follow: false },
};

export default function BookingSuccessPage() {
  return <BookingSuccessClient />;
}
