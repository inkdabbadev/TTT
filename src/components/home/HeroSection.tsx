"use client";

import React, { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import CursorWave from "@/components/ui/CursorWave";

export default function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.95]);

  return (
    <section ref={containerRef} className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-ink-black pt-20 perspective-1000">
      <CursorWave
        cellSize={40}
        influenceRadiusVmin={30}
        attackTime={0.5}
        releaseTime={0.6}
        idleScale={0.12}
        minPeakScale={3.3}
        maxPeakScale={3.3}
        opacity={1}
        burstSpeed={1200}
        burstThickness={180}
        backgroundColor="#080808"
        className="z-0"
      />

      <motion.div
        className="relative z-10 flex flex-col items-center text-center px-4 max-w-5xl mx-auto w-full will-change-transform transform-gpu"
        style={{ y: heroY, opacity: heroOpacity, scale: heroScale }}
      >
        <motion.div
          id="hero-logo"
          className="relative w-[80vw] md:w-[44vw] max-w-[540px] aspect-[271.61/128.51] mb-8 flex justify-center items-center will-change-transform transform-gpu"
          initial={{ opacity: 1, y: 0, scale: 1 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
        >
          <Image
            src="/logo/third-time-logo-full.png"
            alt="Third Time Tech and Media"
            fill
            className="object-contain drop-shadow-[0_0_40px_rgba(255,255,255,0.15)] pointer-events-none"
            priority
          />
        </motion.div>

        <motion.p
          className="mb-4 font-body text-xs font-bold uppercase tracking-[0.3em] text-cmyk-cyan md:text-sm"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.72 }}
        >
          Technology · Creativity · Innovation
        </motion.p>

        <motion.h1
          className="mb-6 font-display text-[clamp(2.8rem,7vw,6.5rem)] leading-[0.92] tracking-tighter text-warm-white"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.82, ease: [0.16, 1, 0.3, 1] }}
        >
          Building What&apos;s Next.
        </motion.h1>

        <motion.p
          className="font-body text-warm-paper/70 text-sm md:text-lg max-w-2xl mx-auto mb-10 leading-relaxed"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.95, ease: [0.16, 1, 0.3, 1] }}
        >
          We bring technology, media and creative thinking together to build meaningful digital experiences, powerful brands and innovative solutions.
        </motion.p>

        <motion.div
          className="flex flex-col items-center gap-3 sm:flex-row"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 1.08 }}
        >
          <Link
            href="#services"
            className="rounded-full bg-warm-white px-6 py-3 font-body text-xs font-bold uppercase tracking-[0.18em] text-ink-black transition-transform duration-300 hover:-translate-y-0.5"
          >
            Explore what we do
          </Link>
          <Link
            href="#contact"
            className="rounded-full border border-white/20 px-6 py-3 font-body text-xs font-bold uppercase tracking-[0.18em] text-warm-white transition-colors duration-300 hover:border-white/50"
          >
            Let&apos;s talk
          </Link>
        </motion.div>

      </motion.div>

    </section>
  );
}
