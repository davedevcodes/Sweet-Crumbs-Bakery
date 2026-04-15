import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sweet Crumbs Bakery | Freshly Baked Happiness Every Day",
  description:
    "Sweet Crumbs Bakery in Port Harcourt, Nigeria — artisan cakes, pastries, fresh bread, and cupcakes. Order online or via WhatsApp for pickup or delivery.",
  keywords: [
    "bakery",
    "cakes",
    "pastries",
    "fresh bread",
    "cupcakes",
    "Port Harcourt",
    "Nigeria",
    "artisan bakery",
    "custom cakes",
    "order cake online",
  ],
  openGraph: {
    title: "Sweet Crumbs Bakery",
    description: "Freshly baked happiness every day. Artisan cakes, pastries & bread in Port Harcourt.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
