import { Montserrat, Open_Sans } from "next/font/google";
import "./globals.css";
import Script from "next/script";
import QuickEnquiry from "@/components/shared/QuickEnquiry";
import { CartProvider } from "@/components/shared/CartContext";
import { Analytics } from "@vercel/analytics/next";
import AnalyticsTracker from "@/components/shared/AnalyticsTracker";
import NavigationProgress from "@/components/shared/NavigationProgress";

const BASE_URL = "https://www.aeromenclothing.com";

export const metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default:
      "Premium B2B Shirt Manufacturer & Supplier in India | Aeromen Clothing LLP",
    template: "%s | Aeromen Clothing LLP",
  },
  description:
    "Aeromen Clothing LLP is a trusted B2B shirt manufacturer in India since 1991. Bulk formal, casual & custom shirts with MOQ 200 pcs and fast pan-India delivery. 2.5M+ shirts delivered to 1000+ retailers.",
  keywords: [
    "B2B shirt manufacturer India",
    "bulk shirt supplier",
    "wholesale shirts India",
    "formal shirts bulk order",
    "custom shirt manufacturer",
    "private label shirt India",
    "uniform shirt supplier",
    "Aeromen Clothing",
    "shirt manufacturer Mumbai",
  ],
  authors: [{ name: "Aeromen Clothing LLP" }],
  creator: "Aeromen Clothing LLP",
  publisher: "Aeromen Clothing LLP",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: BASE_URL,
    siteName: "Aeromen Clothing LLP",
    title:
      "Premium B2B Shirt Manufacturer & Supplier in India | Aeromen Clothing LLP",
    description:
      "Bulk formal, casual & custom shirts with MOQ 200 pcs. Trusted B2B partner since 1991. 2.5M+ shirts delivered, 1000+ retailers served pan-India.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Aeromen Clothing LLP — Premium B2B Shirt Manufacturer in India",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Premium B2B Shirt Manufacturer & Supplier in India | Aeromen Clothing LLP",
    description:
      "Bulk formal, casual & custom shirts with MOQ 200 pcs. Trusted B2B partner since 1991.",
    images: ["/og-image.png"],
    creator: "@aeromenclothing",
  },
  alternates: {
    canonical: BASE_URL,
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
    other: [{ rel: "icon", type: "image/png", url: "/favicon-32x32.png" }],
  },
  verification: {
    // Add your Google Search Console verification token here when available
    // google: "your-google-verification-token",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

// Geist fonts removed — not used anywhere in the codebase.
// display:'swap' prevents invisible-text flash (FOIT) during font load.
const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const openSans = Open_Sans({
  subsets: ["latin"],
  variable: "--font-open-sans",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

// Organisation structured data (JSON-LD) — helps Google understand the brand
const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Aeromen Clothing LLP",
  url: BASE_URL,
  logo: `${BASE_URL}/aeromen-card-img1.png`,
  foundingDate: "1991",
  description:
    "Premium B2B shirt manufacturer and supplier in India. Bulk formal, casual and custom shirts with MOQ 200 pcs and pan-India delivery.",
  address: {
    "@type": "PostalAddress",
    addressCountry: "IN",
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+91-73048-62949",
    contactType: "sales",
    availableLanguage: ["English", "Hindi"],
  },
  sameAs: [
    "https://www.facebook.com/profile.php?id=61576689068632",
    "https://www.instagram.com/aeromenclothingllp/",
    "https://www.linkedin.com/company/107423880/",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      {/* viewport is already declared via the exported `viewport` object above;
          no need for a manual <meta> tag — Next.js injects it automatically. */}
      <body
        className={`${montserrat.variable} ${openSans.variable} antialiased`}
      >
        {/* Organisation JSON-LD structured data for Google */}
        <Script
          id="org-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
          strategy="beforeInteractive"
        />

        <CartProvider>
          <NavigationProgress />
          {children}
          <QuickEnquiry />
          <AnalyticsTracker />
        </CartProvider>

        {/* ===== TRACKING SCRIPTS (PRODUCTION ONLY) ===== */}
        {process.env.NODE_ENV === "production" && (
          <>
            {/* -------- Google Analytics (GA4) -------- */}
            <Script
              src="https://www.googletagmanager.com/gtag/js?id=G-JBGE8C38J6"
              strategy="afterInteractive"
            />
            <Script id="ga-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', 'G-JBGE8C38J6', {
                  page_path: window.location.pathname,
                });
              `}
            </Script>

            {/* -------- Meta Pixel -------- */}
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

        {/* -------- Vercel Analytics -------- */}
        <Analytics />
      </body>
    </html>
  );
}
