"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";

const loaderEase = [0.16, 1, 0.3, 1] as const;

export default function Preloader() {
  const reduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (reduceMotion) {
      setVisible(false);
      return;
    }

    const timer = window.setTimeout(() => setVisible(false), 2600);
    return () => window.clearTimeout(timer);
  }, [reduceMotion]);

  if (reduceMotion || !visible) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden bg-[#0a0a0a]"
      initial={{ clipPath: "inset(0 0 0% 0 round 0 0 0 0)" }}
      animate={{
        clipPath: [
          "inset(0 0 0% 0 round 0 0 0 0)",
          "inset(0 0 0% 0 round 0 0 0 0)",
          "inset(0 0 100% 0 round 0 0 2rem 2rem)",
        ],
      }}
      transition={{ duration: 2.6, times: [0, 0.76, 1], ease: loaderEase }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(177,99,233,0.14),transparent_32%),radial-gradient(circle_at_50%_55%,rgba(255,159,252,0.07),transparent_44%)]" />
      <div className="relative flex h-full w-full items-center justify-center px-6">
        <motion.div
          className="relative w-[min(76vw,35rem)] will-change-transform"
          initial={{ opacity: 0, scale: 0.94, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.15, delay: 0.12, ease: loaderEase }}
        >
          <Image
            src="/logo/third-time-logo-full.png"
            alt="Third Time Tech and Media"
            width={620}
            height={230}
            priority
            className="relative z-10 h-auto w-full drop-shadow-[0_14px_26px_rgba(177,99,233,0.18)]"
          />
          <motion.div
            className="mx-auto mt-10 h-px w-24 overflow-hidden bg-white/15"
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.7, delay: 0.55, ease: loaderEase }}
          >
            <motion.div
              className="h-full bg-gradient-to-r from-[#FF9FFC] to-[#B163E9]"
              initial={{ x: "-100%" }}
              animate={{ x: "100%" }}
              transition={{ duration: 1.2, delay: 0.72, ease: "easeInOut" }}
            />
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}
