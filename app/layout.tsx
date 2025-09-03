import type { Metadata, Viewport } from "next";
import "./globals.css";
import { JsonLd } from "./components/JsonLd";
// import { PerformanceAnalytics } from "./components/PerformanceAnalytics";

export const metadata: Metadata = {
  title: "The Tao Life Lodge - Wisconsin Wellness Retreats | Hayward, WI",
  description: "Transform your life at The Tao Life Lodge in Hayward, Wisconsin. Ancient wisdom meets North Woods tranquility. Mindfulness retreats, nature immersion, and personal transformation on beautiful Teal Lake.",
  keywords: [
    "Wisconsin retreat center",
    "Hayward wellness retreat", 
    "mindfulness retreat Wisconsin",
    "nature immersion program",
    "Teal Lake retreat",
    "ancient wisdom modern luxury",
    "personal transformation retreat",
    "Wisconsin meditation center",
    "North Woods wellness",
    "spiritual retreat Hayward"
  ].join(", "),
  authors: [{ name: "Anna Tao", url: "https://thetaolife.com" }],
  creator: "The Tao Life Lodge",
  publisher: "The Tao Life Lodge",
  openGraph: {
    title: "The Tao Life Lodge - Wisconsin Wellness Retreats",
    description: "Ancient wisdom meets North Woods tranquility at our Hayward, WI retreat center. Transform your life through mindfulness, nature immersion, and personalized guidance.",
    url: "https://thetaolife.com",
    siteName: "The Tao Life Lodge",
    images: [
      {
        url: "/images/lodge-hero.jpg",
        width: 1200,
        height: 630,
        alt: "The Tao Life Lodge on Teal Lake, Hayward Wisconsin"
      }
    ],
    locale: "en_US",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "The Tao Life Lodge - Wisconsin Wellness Retreats",
    description: "Ancient wisdom meets North Woods tranquility. Transform your life at our Hayward, WI retreat center.",
    images: ["/images/lodge-hero.jpg"]
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
  },
  alternates: {
    canonical: "https://thetaolife.com"
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#4A1A0F",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/* Preconnect to external domains */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        
        {/* Schema.org structured data */}
        <JsonLd />
        
        {/* Performance hints */}
        <link rel="dns-prefetch" href="//www.google-analytics.com" />
        <link rel="preload" as="style" href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400&family=Inter:wght@300;400;500;600;700&family=Dancing+Script:wght@400;700&family=JetBrains+Mono:wght@400;500;700&display=swap" />
      </head>
      <body className="antialiased bg-lodge-cream text-lodge-smoke">
        {/* <PerformanceAnalytics /> */}
        {children}
      </body>
    </html>
  );
}
