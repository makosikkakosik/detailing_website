import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rustam Detailing | Premium Automotive Detailing",
  description:
    "Premium vehicle detailing, ceramic coating, paint protection film, tinting, and restoration services with over 20 years of experience.",
  keywords: [
    "detailing",
    "ceramic coating",
    "paint protection film",
    "window tinting",
    "auto detailing Kazakhstan",
    "premium car care"
  ],
  openGraph: {
    title: "Rustam Detailing",
    description: "Protect, restore, and transform your vehicle with premium detailing specialists.",
    type: "website"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
