import React from 'react';
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Media & Creative | THIRD TIME",
  description: "Branding, content, design and media experiences that bring ideas to life.",
  path: "/visuals",
});

export default function VisualsPage() {
  return (
    <main className="min-h-screen bg-ink-black text-warm-white flex flex-col items-center justify-center pt-24 px-4">
      <h1 className="font-display text-6xl md:text-8xl tracking-tighter mb-6 text-center">MEDIA &amp; CREATIVE.</h1>
      <p className="text-white/60 font-sans text-xl md:text-2xl max-w-2xl text-center">
        Branding, content, design and media experiences are being curated for this space.
      </p>
    </main>
  );
}
