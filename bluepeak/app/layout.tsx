import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://bluepeak.digital"),
  title: {
    default: "BluePeak Digital — Premium Websites for Landscaping Companies",
    template: "%s — BluePeak Digital",
  },
  description:
    "BluePeak Digital is the specialist web design agency for landscaping companies. We build enterprise-grade, high-converting websites that win premium clients.",
  keywords: [
    "landscaping website design",
    "landscaping web design agency",
    "lawn care websites",
    "landscaping marketing",
    "premium website design",
  ],
  openGraph: {
    title: "BluePeak Digital — Premium Websites for Landscaping Companies",
    description:
      "The specialist web design agency for landscaping companies. Enterprise-grade websites engineered to win premium clients.",
    type: "website",
    locale: "en_US",
    siteName: "BluePeak Digital",
  },
  twitter: {
    card: "summary_large_image",
    title: "BluePeak Digital — Premium Websites for Landscaping Companies",
    description:
      "The specialist web design agency for landscaping companies. Websites engineered to win premium clients.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${sora.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
