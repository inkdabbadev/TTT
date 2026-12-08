"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

interface InkOrb {
  r: number; g: number; b: number;
  alpha: number;
  speedX: number; speedY: number;
  phase: number;
  radiusFactor: number;
}

// CMYK-derived ink orbs that drift slowly — ink dispersing in water
const ORBS: InkOrb[] = [
  { r: 0,   g: 174, b: 239, alpha: 0.055, speedX: 0.00014, speedY: 0.00009,  phase: 0,    radiusFactor: 0.52 },
  { r: 236, g: 0,   b: 128, alpha: 0.045, speedX: -0.00011,speedY: 0.00016,  phase: 1.57, radiusFactor: 0.48 },
  { r: 255, g: 242, b: 0,   alpha: 0.035, speedX: 0.00009, speedY: -0.00013, phase: 3.14, radiusFactor: 0.44 },
  { r: 255, g: 244, b: 230, alpha: 0.022, speedX: -0.00013,speedY: 0.00011,  phase: 4.71, radiusFactor: 0.60 },
];

interface Props {
  className?: string;
}

export default function InkNoiseCanvas({ className = "" }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let time = 0;
    let w = 0;
    let h = 0;

    const resize = () => {
      w = canvas.offsetWidth;
      h = canvas.offsetHeight;
      canvas.width = w;
      canvas.height = h;
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();

    const draw = () => {
      time++;
      ctx.clearRect(0, 0, w, h);

      for (const orb of ORBS) {
        // Lissajous-like drift — never repeating exactly
        const x = w * 0.5 + Math.sin(time * orb.speedX + orb.phase) * w * 0.42;
        const y = h * 0.5 + Math.cos(time * orb.speedY + orb.phase * 0.63) * h * 0.38;
        const radius = Math.min(w, h) * orb.radiusFactor;

        const g = ctx.createRadialGradient(x, y, 0, x, y, radius);
        g.addColorStop(0,   `rgba(${orb.r},${orb.g},${orb.b},${orb.alpha})`);
        g.addColorStop(0.4, `rgba(${orb.r},${orb.g},${orb.b},${orb.alpha * 0.6})`);
        g.addColorStop(1,   `rgba(${orb.r},${orb.g},${orb.b},0)`);

        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
      }

      rafRef.current = requestAnimationFrame(draw);
    };

    rafRef.current = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafRef.current);
      ro.disconnect();
    };
  }, [reduceMotion]);

  if (reduceMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      className={className}
      aria-hidden="true"
      style={{ display: "block", width: "100%", height: "100%" }}
    />
  );
}
