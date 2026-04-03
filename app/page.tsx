import type { Metadata } from "next";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import WhyChooseUs from "@/components/WhyChooseUs";
import Testimonials from "@/components/Testimonials";

export const metadata: Metadata = {
  title: "Avanti Parcel Services – Fast, Reliable & Secure Delivery",
  description:
    "India's trusted courier and logistics partner offering express, same-day, and international parcel delivery with real-time tracking.",
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <WhyChooseUs />
      <Testimonials />
    </>
  );
}
