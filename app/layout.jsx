import { Geist, Geist_Mono, Montserrat, Open_Sans } from "next/font/google";
import "./globals.css";
import Script from "next/script";
import QuickEnquiry from "@/components/shared/QuickEnquiry";
import { CartProvider } from "@/components/shared/CartContext";
import { Analytics } from "@vercel/analytics/next";
// import CookieBanner from "@/components/CookieBanner"; // Optional if you want cookie consent

export const metadata = {
  title: "Aeromen Clothing LLP",
  description: "",
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  weight: ["400", "500", "700"],
});

const openSans = Open_Sans({
  subsets: ["latin"],
  variable: "--font-open-sans",
  weight: ["400", "500", "700"],
});

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${montserrat.variable} ${openSans.variable} antialiased`}
      >
        <CartProvider>
          {children}
          {/* QuickEnquiry component - appears on all pages */}
          <QuickEnquiry />
        </CartProvider>
        {/* Cookie Banner if required */}
        {/* <CookieBanner /> */}
        {/* Meta Pixel Script - fires only in production */}
        {process.env.NODE_ENV === "production" && (
          <>
            <Script id="meta-pixel" strategy="afterInteractive">
              {`
                !function(f,b,e,v,n,t,s)
                {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
                n.callMethod.apply(n,arguments):n.queue.push(arguments)};
                if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
                n.queue=[];t=b.createElement(e);t.async=!0;
                t.src=v;s=b.getElementsByTagName(e)[0];
                s.parentNode.insertBefore(t,s)}(window, document,'script',
                'https://connect.facebook.net/en_US/fbevents.js');
                fbq('init', '1432776504526743');
                fbq('track', 'PageView');
              `}
            </Script>
            {/* Noscript fallback */}
            <noscript>
              <img
                height="1"
                width="1"
                style={{ display: "none" }}
                src="https://www.facebook.com/tr?id=1432776504526743&ev=PageView&noscript=1"
              />
            </noscript>
          </>
        )}
        <Analytics />
      </body>
    </html>
  );
}
