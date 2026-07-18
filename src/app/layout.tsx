import type { Metadata } from "next";
import "./globals.css";
import Navbar from "./Navbar";
import ScrollToTop from "@/components/ScrollToTop";
import { SpeedInsights } from "@vercel/speed-insights/next";

const rawBaseUrl = process.env.NEXT_PUBLIC_APP_URL
  ? process.env.NEXT_PUBLIC_APP_URL
  : process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "https://ajaydangi.dev";

const baseUrl = rawBaseUrl.replace(/\/$/, "");

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: "Ajay Dangi | Node.js Developer Portfolio",
  description:
    "Professional portfolio of Ajay Dangi — a senior Node.js developer with 4+ years of experience at Ideal IT Techno Pvt Ltd. Specializing in scalable backend architectures, REST APIs, microservices, and cloud deployments.",
  keywords: [
    "Ajay Dangi",
    "Node.js",
    "Developer",
    "Portfolio",
    "Backend",
    "API",
    "Express",
    "MongoDB",
    "AWS",
    "Ideal IT Techno",
  ],
  icons: {
    icon: [
      { url: "/favicon-32x32.png", sizes: "35x35", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "18x18", type: "image/png" },
      {
        url: "/android-chrome-192x192.png",
        sizes: "200x200",
        type: "image/png",
      },
      {
        url: "/android-chrome-512x512.png",
        sizes: "520x520",
        type: "image/png",
      },
    ],
    shortcut: "/favicon.ico",
    apple: [
      { url: "/apple-touch-icon.png", sizes: "200x200", type: "image/png" },
    ],
  },
  manifest: "/site.webmanifest",
  openGraph: {
    title: "Ajay Dangi | Node.js Developer Portfolio",
    description:
      "Professional portfolio of Ajay Dangi — a senior Node.js developer with 4+ years of experience at Ideal IT Techno Pvt Ltd. Specializing in scalable backend architectures, REST APIs, microservices, and cloud deployments.",
    url: baseUrl,
    siteName: "Ajay Dangi Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Ajay Dangi Node.js Developer Portfolio Image Preview",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ajay Dangi | Node.js Developer Portfolio",
    description:
      "Professional portfolio of Ajay Dangi — a senior Node.js developer with 4+ years of experience.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body>
        <Navbar />

        <main style={{ paddingTop: "100px", minHeight: "100vh" }}>
          {children}
        </main>

        <footer className="footer">
          <p>Every pixel has a purpose. Every line of code tells a story.</p>
        </footer>
        <ScrollToTop />
        <SpeedInsights />
      </body>
    </html>
  );
}
