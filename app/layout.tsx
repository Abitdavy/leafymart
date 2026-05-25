import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://leafymart.vercel.app"
  ),
  title: {
    default: "LeafyMart — Shop Fresh. Live Better.",
    template: "%s | LeafyMart",
  },
  description:
    "Discover quality products, great prices, and fast delivery right to your doorstep. Trusted by 10,000+ happy customers.",
  keywords: [
    "grocery delivery",
    "fresh food",
    "organic groceries",
    "online supermarket",
    "fast delivery",
    "LeafyMart",
  ],
  authors: [{ name: "LeafyMart" }],
  creator: "LeafyMart",
  openGraph: {
    title: "LeafyMart — Shop Fresh. Live Better.",
    description:
      "Discover quality products, great prices, and fast delivery right to your doorstep.",
    url: "/",
    siteName: "LeafyMart",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "LeafyMart — Shop Fresh. Live Better.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "LeafyMart — Shop Fresh. Live Better.",
    description:
      "Discover quality products, great prices, and fast delivery right to your doorstep.",
    images: ["/og-image.png"],
  },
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
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen bg-white font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
