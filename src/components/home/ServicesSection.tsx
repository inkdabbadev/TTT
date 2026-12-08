"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import FlowingMenu from "@/components/ui/FlowingMenu";

const items = [
  {
    text: "Technology",
    marquee: "Digital products built for tomorrow • Web & mobile • Software & AI • Automation •",
    meta: "01",
    link: "#contact",
  },
  {
    text: "Media & Creative",
    marquee: "Ideas shaped into experiences • Branding • Content • Digital media •",
    meta: "02",
    link: "#contact",
  },
  {
    text: "Innovation",
    marquee: "New possibilities made practical • Products • Platforms • Emerging tech •",
    meta: "03",
    link: "#contact",
  },
];

const shelf = [
  ["Websites & apps", "Fast, considered web and mobile products.", "Software & AI", "Custom tools, automation and AI workflows.", "Platforms", "Systems that scale with your business."],
  ["Branding", "Identity systems, type and colour that hold together.", "Content", "Posters, social and campaign visuals.", "Packaging", "Shelf-ready design that gets remembered."],
  ["Products", "Ideas turned into working digital products.", "Emerging tech", "Practical use of what's next.", "Prototyping", "Quick builds to test before you commit."],
].map((r) => [0, 2, 4].map((i) => ({ title: r[i], note: r[i + 1] })));

export default function ServicesSection() {
  const [hovered, setHovered] = useState(-1);
  return (
    <section
      id="services"
      className="relative min-h-screen overflow-hidden bg-black px-4 py-24 text-white lg:px-12"
    >
      {/* Center white-blue gradient behind menu */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[38rem] w-[38rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.22)_0%,rgba(0,174,239,0.28)_28%,rgba(0,174,239,0.08)_55%,rgba(0,0,0,0)_72%)] blur-2xl"
      />

      <div className="relative z-10 mx-auto flex min-h-[70vh] max-w-7xl flex-col justify-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ delay: 0.6, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10 font-body text-xs font-bold uppercase tracking-[0.32em] text-white/45"
        >
          What we do
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ delay: 0.9, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="relative h-[60vh] min-h-[420px] w-full overflow-hidden border border-white/10 bg-black/40"
        >
          <FlowingMenu
            items={items}
            bgColor="transparent"
            textColor="#ffffff"
            marqueeBgColor="#ffffff"
            marqueeTextColor="#080808"
            borderColor="rgba(255,255,255,0.14)"
            speed={70}
            direction="left"
            showIndex
            showArrow
            dimInactive
            onHoverChange={setHovered}
          />
        </motion.div>

        {/* Shelf: drops below the menu on hover, cards slide in */}
        <div className="relative mt-4 min-h-[9.5rem]">
          <AnimatePresence mode="wait">
            {hovered >= 0 && (
              <motion.div
                key={hovered}
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden"
              >
                <div className="grid gap-3 border-t border-white/15 pt-4 md:grid-cols-3">
                  {shelf[hovered].map((card, i) => (
                    <motion.div
                      key={card.title}
                      initial={{ x: hovered % 2 ? -60 : 60, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.08 + i * 0.09, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                      className="border border-white/10 bg-white/[0.04] px-5 py-5 backdrop-blur-sm"
                    >
                      <h3 className="font-display text-xl text-white">{card.title}</h3>
                      <p className="mt-2 text-sm text-white/55">{card.note}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}