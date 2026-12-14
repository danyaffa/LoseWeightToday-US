import { Fraunces, Inter } from "next/font/google";
import { site } from "@/lib/site";
import { getSiteUrl } from "@/lib/env";
import "./globals.css";

const serif = Fraunces({ subsets: ["latin"], variable: "--font-serif", display: "swap" });
const sans = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });

const title = "Everyday Protein Ideas | Ariel, Herbalife Independent Distributor";
const description = "Browse Herbalife articles and recipes and watch a short protein video. Visit Ariel’s U.S. Herbalife shop to compare flavors and nutrition labels.";

export const metadata = {
  metadataBase: new URL(getSiteUrl()),
  title,
  description,
  keywords: [
    "Herbalife protein shake",
    "Formula 1 shake",
    "Herbalife Independent Distributor",
    "protein when eating less",
    "Herbalife USA",
    "healthy weight management",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name,
    title,
    description,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true },
  formatDetection: { telephone: true, email: true },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0f4d33",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-US" className={`${serif.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
