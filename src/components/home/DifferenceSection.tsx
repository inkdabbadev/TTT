"use client";

import React from "react";
import { motion } from "framer-motion";

const reasons = [
  "Purpose",
  "Creativity",
  "Momentum",
];

export default function DifferenceSection() {
  return (
    <section id="about" className="relative min-h-screen w-full bg-ink-black flex flex-col justify-center items-center py-24 border-t border-white/5 overflow-hidden">
      
      {/* Subtle Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-cmyk-magenta/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 lg:px-12 w-full relative z-10 text-center">
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ delay: 0.6, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="font-sans text-cmyk-yellow text-sm uppercase tracking-[0.3em] font-bold mb-12"
        >
          Why Third Time?
        </motion.p>

        <motion.h2 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ delay: 0.9, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-5xl md:text-7xl lg:text-[6rem] leading-[1.1] tracking-tighter text-warm-white"
        >
          WE THINK BEYOND<br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cmyk-cyan via-warm-white to-cmyk-magenta">THE ORDINARY.</span>
        </motion.h2>

        <motion.ul
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ delay: 1.3, duration: 0.8 }}
          className="mx-auto mt-16 grid max-w-5xl gap-4 md:grid-cols-3"
        >
          {reasons.map((reason, index) => (
            <motion.li
              key={reason}
              className="border border-white/10 bg-white/[0.03] px-6 py-8 font-display text-3xl text-white/75 md:text-4xl"
              animate={{ y: [0, -9, 0], borderColor: ["rgba(255,255,255,0.1)", "rgba(255,255,255,0.28)", "rgba(255,255,255,0.1)"] }}
              transition={{ duration: 3.6, delay: index * 0.35, repeat: Infinity, ease: "easeInOut" }}
            >
              {reason}
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
