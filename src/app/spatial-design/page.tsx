import React from 'react';
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Technology & Innovation | THIRD TIME",
  description: "Digital solutions, emerging technologies and platforms designed for what comes next.",
  path: "/spatial-design",
});

export default function SpatialDesignPage() {
  return (
    <main className="min-h-screen bg-ink-black text-warm-white flex flex-col items-center justify-center pt-24 px-4">
      <h1 className="font-display text-5xl md:text-7xl tracking-tighter mb-6 text-center uppercase">Technology &amp; Innovation.</h1>
      <p className="text-white/60 font-sans text-xl md:text-2xl max-w-2xl text-center">
        Digital products, platforms and emerging technology work are being curated for this space.
      </p>
    </main>
  );
}
