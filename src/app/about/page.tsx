import type { Metadata } from "next";
import SiteFooter from "@/components/global/SiteFooter";
import AboutClient from "./AboutClient";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "About",
  description: "Third Time Tech and Media Pvt Ltd combines technology, design, creativity and strategy to build meaningful solutions for an evolving digital world.",
  path: "/about",
  keywords: ["about Third Time", "technology and media company", "digital innovation Chennai"],
  image: "/image/generated/wild_flour.png",
});

export default function AboutPage() {
  return (
    <>
      <AboutClient />
      <SiteFooter />
    </>
  );
}
