import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export const metadata: Metadata = {
  metadataBase: new URL("https://avantiparcel.com"),
  title: {
    default: "Avanti Parcel Services – Fast, Reliable & Secure Delivery",
    template: "%s | Avanti Parcel Services",
  },
  description:
    "Avanti Parcel Services offers express, same-day, and international courier delivery across India and worldwide. Track your shipment in real time.",
  keywords: ["courier service", "parcel delivery", "track shipment", "express delivery", "logistics India", "Avanti Parcel"],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://avantiparcel.com",
    title: "Avanti Parcel Services – Fast, Reliable & Secure Delivery",
    description: "Express, same-day, and international courier delivery.",
    siteName: "Avanti Parcel Services",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700;800&family=DM+Sans:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
