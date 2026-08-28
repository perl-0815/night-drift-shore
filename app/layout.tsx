import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

const configuredOrigin = process.env.SITE_URL
  ?? process.env.VERCEL_PROJECT_PRODUCTION_URL
  ?? process.env.VERCEL_URL;
const metadataBase = new URL(
  configuredOrigin
    ? configuredOrigin.startsWith("http") ? configuredOrigin : `https://${configuredOrigin}`
    : "http://localhost:3000",
);

export const metadata: Metadata = {
  metadataBase,
  openGraph: {
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/opengraph-image"],
  },
  robots: {
    index: false,
    follow: false,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#000000",
  colorScheme: "dark",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="zxx">
      <body>{children}</body>
    </html>
  );
}
