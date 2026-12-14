import { Fraunces, Inter } from "next/font/google";
import { site } from "@/lib/site";
import { getSiteUrl } from "@/lib/env";
import "./globals.css";

const serif = Fraunces({ subsets: ["latin"], variable: "--font-serif", display: "swap" });
const sans = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });

const title = "Protein Support for GLP-1 Users & Smaller Appetites | Shop Herbalife with Ariel";
const description =
  "Eating less? Your body still needs protein every day. Shop Herbalife protein shakes and nutrition with Ariel, a Herbalife Independent Distributor in the US. Call or text +1 424-397-3047.";

export const metadata = {
  metadataBase: new URL(getSiteUrl()),
  title,
  description,
  keywords: [
    "GLP-1 protein",
    "protein shake GLP-1",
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
