import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import FloatingButtons from "@/components/FloatingButtons";
import OfferPopup from "@/components/OfferPopup";
import Script from "next/script";
import "./globals.css";
import OfferPopup from "@/components/OfferPopup";

export const metadata = {
  metadataBase: new URL("https://regalspabangalore.in"),

  title: {
    default: "Regal Spa Bangalore | Luxury Spa & Massage in Banaswadi",
    template: "%s | Regal Spa Bangalore",
  },

  description:
    "Regal Spa is a premium luxury spa in Banaswadi, Bangalore offering Thai Massage, Swedish Massage, Deep Tissue Massage, Couple Spa, Aromatherapy, Hot Stone Massage and professional wellness therapies in a peaceful and hygienic environment.",

  keywords: [
    "Regal Spa Bangalore",
    "Spa in Banaswadi",
    "Spa Bangalore",
    "Luxury Spa Bangalore",
    "Massage Spa Bangalore",
    "Thai Massage Bangalore",
    "Swedish Massage Bangalore",
    "Deep Tissue Massage Bangalore",
    "Couple Spa Bangalore",
    "Body Massage Bangalore",
    "Spa Near Ram Murthy Nagar",
    "Spa Near OMBR Layout",
    "Spa Near Banaswadi",
    "Massage Centre Bangalore",
    "Wellness Spa Bangalore",
    "Best Spa Bangalore",
    "Luxury Massage Spa",
    "Hot Stone Massage Bangalore",
    "Aromatherapy Bangalore",
    "Body Spa Bangalore",
  ],

  authors: [{ name: "Regal Spa Bangalore" }],

  creator: "Regal Spa Bangalore",
  publisher: "Regal Spa Bangalore",

  alternates: {
    canonical: "/",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  openGraph: {
    title: "Regal Spa Bangalore | Luxury Spa & Massage",
    description:
      "Experience premium Thai Massage, Swedish Massage, Couple Spa, Aromatherapy and luxury wellness treatments at Regal Spa in Banaswadi, Bangalore.",

    url: "https://regalspabangalore.in",
    siteName: "Regal Spa Bangalore",
    locale: "en_IN",
    type: "website",

    images: [
      {
        url: "/logo/Regal Spa BANGALORE  logo .png",
        width: 1200,
        height: 630,
        alt: "Regal Spa Bangalore",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Regal Spa Bangalore | Luxury Spa",
    description:
      "Book your luxury spa experience in Banaswadi, Bangalore.",
    images: ["/logo/Regal Spa BANGALORE  logo .png"],
  },

  icons: {
    icon: "/logo/Regal Spa BANGALORE  logo .png",
    shortcut: "/logo/Regal Spa BANGALORE  logo .png",
    apple: "/logo/Regal Spa BANGALORE  logo .png",
  },

  manifest: "/site.webmanifest",

  category: "Spa & Wellness",

  applicationName: "Regal Spa Bangalore",

  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Regal Spa",
  },

  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },

  other: {
    "theme-color": "#e9b832",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="overflow-x-hidden antialiased">
        {/* Google Ads Tag */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=AW-11535594281"
          strategy="afterInteractive"
        />

        <Script id="google-ads" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            window.gtag = gtag;
            gtag('js', new Date());
            gtag('config', 'AW-11535594281');
          `}
        </Script>

        {/* BookingBot Chat Widget */}
        <Script id="bookingbot-widget" strategy="afterInteractive">
          {`
            (function () {
              const spaId = "619";
              const script = document.createElement("script");
              script.src = "https://chatbot.bookingbot.in/bot.js?spa=" + spaId;
              script.async = true;
              script.setAttribute("data-spa", spaId);
              document.head.appendChild(script);
            })();
          `}
        </Script>

        {/* BookingBot Tracker */}
        <Script
          src="https://api.bookingbot.in/tracker.js"
          strategy="afterInteractive"
          data-business-id="619"
        />

        <Navbar />

        <OfferPopup />

        <main>{children}</main>

        <Footer />

        <FloatingButtons />
      </body>
    </html>
  );
}