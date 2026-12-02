import type { Metadata, Viewport } from "next";
import { Lora, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { HOTEL_BRAND } from "@/lib/hotel-data";
import {
  BING_VERIFICATION_TOKEN,
  GSC_VERIFICATION_TOKEN,
  SEO_METADATA,
  SITE_URL,
} from "@/lib/seo-config";
import { HotelJsonLd } from "@/components/seo/HotelJsonLd";
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { Preloader } from "@/components/motion/Preloader";
import { BookingProvider } from "@/components/booking/BookingContext";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { GlobalFloatingCta } from "@/components/layout/GlobalFloatingCta";
import { BackToTop } from "@/components/layout/BackToTop";
import { DesktopFloatingBookingBar } from "@/components/booking/BookingWidget";
import { BookingBottomSheet } from "@/components/booking/BookingBottomSheet";

const lora = Lora({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-lora",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SEO_METADATA.title,
    template: SEO_METADATA.titleTemplate,
  },
  description: SEO_METADATA.description,
  keywords: SEO_METADATA.keywords,
  authors: [{ name: HOTEL_BRAND.fullName, url: SITE_URL }],
  creator: HOTEL_BRAND.fullName,
  publisher: HOTEL_BRAND.fullName,
  applicationName: HOTEL_BRAND.name,
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: `${HOTEL_BRAND.name} Puri`,
    title: SEO_METADATA.title,
    description: SEO_METADATA.description,
    images: [
      {
        url: SEO_METADATA.ogImage,
        width: 1200,
        height: 675,
        alt: "Shakuntala Palace Puri — Modern Indian Coastal Luxury Boutique Hotel near Golden Beach",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SEO_METADATA.title,
    description: SEO_METADATA.description,
    images: [SEO_METADATA.ogImage],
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
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: HOTEL_BRAND.name,
  },
  verification: {
    ...(GSC_VERIFICATION_TOKEN ? { google: GSC_VERIFICATION_TOKEN } : {}),
    ...(BING_VERIFICATION_TOKEN
      ? { other: { "msvalidate.01": BING_VERIFICATION_TOKEN } }
      : {}),
  },
  other: {
    "geo.region": "IN-OR",
    "geo.placename": "Puri, Odisha",
    "geo.position": `${HOTEL_BRAND.coordinates.lat};${HOTEL_BRAND.coordinates.lng}`,
    ICBM: `${HOTEL_BRAND.coordinates.lat}, ${HOTEL_BRAND.coordinates.lng}`,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#102D2F" },
    { media: "(prefers-color-scheme: dark)", color: "#102D2F" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-IN"
      suppressHydrationWarning
      className={`${lora.variable} ${plusJakarta.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              'try{if(sessionStorage.getItem("sp_preloader_seen")==="1"){document.documentElement.dataset.preloaded="1"}}catch(e){}',
          }}
        />
        <link
          rel="alternate"
          type="text/plain"
          title="LLMs.txt — AI Summary"
          href="/llms.txt"
        />
        <link
          rel="alternate"
          type="text/plain"
          title="LLMs-full.txt — Complete Hospitality Dossier"
          href="/llms-full.txt"
        />
      </head>
      <body className="min-h-screen bg-ivory text-obsidian font-sans antialiased">
        <HotelJsonLd />
        <GoogleAnalytics />
        <MotionProvider>
          <Preloader />
          <BookingProvider>
            <Navbar />
            <main id="main-content">{children}</main>
            <Footer />
            <MobileBottomNav />
            <DesktopFloatingBookingBar />
            <GlobalFloatingCta />
            <BackToTop />
            <BookingBottomSheet />
          </BookingProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
