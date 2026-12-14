import { Fraunces, Inter } from "next/font/google";
import { site } from "@/lib/site";
import { getSiteUrl, getVerification } from "@/lib/env";
import { seo } from "@/lib/seo";
import "./globals.css";

const serif = Fraunces({ subsets: ["latin"], variable: "--font-serif", display: "swap" });
const sans = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });

const { title, description } = seo;

export const metadata = {
  metadataBase: new URL(getSiteUrl()),
  title,
  description,
  keywords: seo.keywords,
  applicationName: site.name,
  authors: [{ name: site.distributorName }],
  creator: site.distributorName,
  category: "health & nutrition",
  verification: getVerification(),
  alternates: { canonical: "/", types: { "text/plain": "/llms.txt" } },
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name,
    title,
    description,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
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
