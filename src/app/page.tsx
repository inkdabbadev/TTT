import type { Metadata } from "next";
import { contactDetails, seoDescription } from "@/data/site-content";
import { createMetadata, SITE_URL } from "@/lib/seo";
export const metadata: Metadata = {
  ...createMetadata({
    title: "Third Time – Technology, Media & Innovation",
    description: seoDescription,
    path: "/",
    keywords: [
      "technology and media company",
      "digital innovation company",
      "creative technology Chennai",
      "software and media solutions",
      "Third Time Tech and Media",
    ],
    image: "/image/generated/agni_masala.png",
  }),
  title: {
    absolute: "Third Time – Technology, Media & Innovation",
  },
};

import HeroSection from "@/components/home/HeroSection";
import ServicesSection from "@/components/home/ServicesSection";
import DifferenceSection from "@/components/home/DifferenceSection";
import ContactSection from "@/components/home/ContactSection";
import Footer from "@/components/global/Footer";

export default async function Home() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CreativeAgency",
    name: "Third Time Tech and Media Pvt Ltd",
    description: seoDescription,
    url: SITE_URL,
    slogan: "Technology Meets Creativity",
    image: `${SITE_URL}/image/generated/agni_masala.png`,
    areaServed: "India",
    knowsAbout: [
      "Website and software development",
      "Mobile applications",
      "AI solutions and automation",
      "Branding and content creation",
      "Digital products and innovation",
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <main className="flex flex-col bg-ink-black text-warm-white">
        {/* 1st Page: Hero Section */}
        <HeroSection />

        {/* Sections after the opening screen stack as the next one moves into view. */}
        <div className="relative isolate bg-ink-black">
          <div className="sticky top-0 z-10 overflow-hidden rounded-t-[1.4rem] shadow-[0_-18px_55px_rgba(0,0,0,0.38)] md:rounded-t-[2rem]">
            <ServicesSection />
          </div>

          <div className="sticky top-3 z-20 overflow-hidden rounded-t-[1.4rem] border-t border-white/10 shadow-[0_-22px_65px_rgba(0,0,0,0.52)] md:top-4 md:rounded-t-[2rem]">
            <DifferenceSection />
          </div>

          <div className="relative z-30 overflow-hidden rounded-t-[1.4rem] border-t border-white/10 bg-ink-black shadow-[0_-26px_75px_rgba(0,0,0,0.62)] md:rounded-t-[2rem]">
            <ContactSection />
          </div>
        </div>

        <Footer />
      </main>
    </>
  );
}
