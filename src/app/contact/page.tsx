import type { Metadata } from "next";
import Navigation from "@/components/global/Navigation";
import SiteFooter from "@/components/global/SiteFooter";
import ContactSection from "@/components/sections/ContactSection";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Contact",
  description: "Start a conversation with Third Time about technology, media, creative work or digital innovation.",
  path: "/contact",
  keywords: ["contact Third Time", "technology media collaboration", "digital innovation company contact"],
  image: "/image/generated/food.png",
});

export default function ContactPage() {
  return (
    <div data-nav-theme="light" className="relative min-h-screen overflow-hidden bg-[#F9665B] text-ink">

      <main className="relative z-10 pt-18 pb-10 md:pt-24 md:pb-16">
        <ContactSection mode="simple" />
      </main>
      <SiteFooter />
    </div>
  );
}
