"use client";

import { useEffect, useRef } from "react";

type CursorWaveProps = {
  cellSize?: number;
  influenceRadiusVmin?: number;
  attackTime?: number;
  releaseTime?: number;
  idleScale?: number;
  minPeakScale?: number;
  maxPeakScale?: number;
  opacity?: number;
  burstSpeed?: number;
  burstThickness?: number;
  backgroundColor?: string;
  className?: string;
};

type Burst = {
  x: number;
  y: number;
  startedAt: number;
};

type ShapeColor = string | { stops: [string, string] };

const SHAPE_COLORS: ShapeColor[] = [
  "#06b6d4",
  "#ef4444",
  "#f97316",
  "#10b981",
  "#6366f1",
  "#eab308",
  "#38bdf8",
  "#ec4899",
  "#94a3b8",
  "#22c55e",
  "#8b5cf6",
  { stops: ["#38bdf8", "#2563eb"] },
  { stops: ["#f97316", "#ef4444"] },
  { stops: ["#34d399", "#059669"] },
  { stops: ["#a78bfa", "#6366f1"] },
  { stops: ["#fde047", "#f59e0b"] },
  { stops: ["#f472b6", "#db2777"] },
];

function cellHash(column: number, row: number, salt: number) {
  const value = Math.sin(column * 127.1 + row * 311.7 + salt * 74.7) * 43758.5453;
  return value - Math.floor(value);
}

function drawShape(
  context: CanvasRenderingContext2D,
  shape: number,
  x: number,
  y: number,
  size: number,
  rotation: number
) {
  const half = size / 2;
  context.save();
  context.translate(x, y);
  context.rotate(rotation);
  context.beginPath();

  if (shape === 0) {
    context.arc(0, 0, half, 0, Math.PI * 2);
  } else if (shape === 1) {
    context.roundRect(-half, -half, size, size, Math.max(1.2, size * 0.18));
  } else if (shape === 2) {
    const corner = Math.max(1.1, size * 0.1);
    context.moveTo(0, -half);
    context.lineTo(half - corner, half - corner * 0.5);
    context.quadraticCurveTo(half, half, half - corner, half);
    context.lineTo(-half + corner, half);
    context.quadraticCurveTo(-half, half, -half + corner * 0.45, half - corner);
    context.lineTo(-corner * 0.45, -half + corner);
    context.quadraticCurveTo(0, -half, corner * 0.45, -half + corner);
    context.closePath();
  } else {
    context.roundRect(-half, -half, size, size, Math.max(1.2, size * 0.18));
  }

  context.fill();
  context.restore();
}

export default function CursorWave({
  cellSize = 40,
  influenceRadiusVmin = 30,
  attackTime = 0.5,
  releaseTime = 0.6,
  idleScale = 0.12,
  minPeakScale = 3.3,
  maxPeakScale = 3.3,
  opacity = 1,
  burstSpeed = 1200,
  burstThickness = 180,
  backgroundColor = "#080808",
  className = "",
}: CursorWaveProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    const pointer = { x: 0, y: 0, active: false, lastMove: 0 };
    const bursts: Burst[] = [];
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frameId = 0;
    let width = 0;
    let height = 0;
    let pixelRatio = 1;
    let pointerEnvelope = 0;
    let previousFrame = performance.now();

    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      width = bounds.width;
      height = bounds.height;
      pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    };

    const updatePointer = (event: PointerEvent) => {
      const bounds = canvas.getBoundingClientRect();
      pointer.x = event.clientX - bounds.left;
      pointer.y = event.clientY - bounds.top;
      pointer.active = true;
      pointer.lastMove = performance.now();
    };

    const emitBurst = (event: PointerEvent) => {
      updatePointer(event);
      bursts.push({ x: pointer.x, y: pointer.y, startedAt: performance.now() });
    };

    const deactivatePointer = () => {
      pointer.active = false;
    };

    const draw = (now: number) => {
      context.fillStyle = backgroundColor;
      context.fillRect(0, 0, width, height);

      const radius = (Math.min(width, height) * influenceRadiusVmin) / 100;
      const elapsed = Math.min(0.05, Math.max(0, now - previousFrame) / 1000);
      const pointerMoving = pointer.active && now - pointer.lastMove < 110;
      const transitionTime = pointerMoving ? attackTime : releaseTime;
      const envelopeStep = elapsed / Math.max(transitionTime, 0.001);
      pointerEnvelope = pointerMoving
        ? Math.min(1, pointerEnvelope + envelopeStep)
        : Math.max(0, pointerEnvelope - envelopeStep);
      previousFrame = now;
      const columns = Math.ceil(width / cellSize) + 1;
      const rows = Math.ceil(height / cellSize) + 1;

      for (let row = 0; row < rows; row += 1) {
        for (let column = 0; column < columns; column += 1) {
          const x = column * cellSize;
          const y = row * cellSize;
          const driftX = prefersReducedMotion
            ? 0
            : Math.sin(now * 0.00022 + row * 0.46 + column * 0.08) * 1.7;
          const driftY = prefersReducedMotion
            ? 0
            : Math.cos(now * 0.00018 + column * 0.41 + row * 0.06) * 1.4;
          const drawX = x + driftX;
          const drawY = y + driftY;
          const pointerDistance = Math.hypot(drawX - pointer.x, drawY - pointer.y);
          const pointerStrength = Math.max(0, 1 - pointerDistance / radius) * pointerEnvelope;
          let burstStrength = 0;

          for (const burst of bursts) {
            const burstAge = Math.max(0, now - burst.startedAt) / 1000;
            const waveRadius = burstAge * burstSpeed;
            const distanceToWave = Math.abs(
              Math.hypot(drawX - burst.x, drawY - burst.y) - waveRadius
            );
            burstStrength = Math.max(
              burstStrength,
              Math.max(0, 1 - distanceToWave / burstThickness) * Math.max(0, 1 - burstAge / 1.5)
            );
          }

          const strength = Math.min(1, Math.max(pointerStrength, burstStrength));
          const peakScale =
            minPeakScale + (maxPeakScale - minPeakScale) * cellHash(column, row, 1);
          const scale = idleScale + (peakScale - idleScale) * strength;
          const shapeSize = Math.max(1.5, cellSize * 0.14 * scale);
          const colorIndex = Math.floor(cellHash(column, row, 2) * SHAPE_COLORS.length);
          const shape = Math.floor(cellHash(column, row, 3) * 4);
          const rotation = cellHash(column, row, 4) * Math.PI;

          context.globalAlpha = opacity * (0.7 + strength * 0.3);
          const color = SHAPE_COLORS[colorIndex];
          if (typeof color === "string") {
            context.fillStyle = color;
          } else {
            const gradient = context.createLinearGradient(
              0,
              drawY - shapeSize / 2,
              0,
              drawY + shapeSize / 2
            );
            gradient.addColorStop(0, color.stops[0]);
            gradient.addColorStop(1, color.stops[1]);
            context.fillStyle = gradient;
          }
          drawShape(context, shape, drawX, drawY, shapeSize, rotation);

          if (strength > 0.35) {
            context.globalAlpha = opacity * strength * 0.22;
            context.fillStyle = "#ffffff";
            drawShape(
              context,
              shape,
              drawX - shapeSize * 0.12,
              drawY - shapeSize * 0.12,
              shapeSize * 0.55,
              rotation
            );
          }
        }
      }

      context.globalAlpha = 1;

      while (bursts.length && now - bursts[0].startedAt > 1500) bursts.shift();
      frameId = window.requestAnimationFrame(draw);
    };

    resize();
    if (!prefersReducedMotion) {
      window.addEventListener("pointermove", updatePointer, { passive: true });
      window.addEventListener("pointerdown", emitBurst, { passive: true });
      window.addEventListener("pointerleave", deactivatePointer, { passive: true });
    }
    window.addEventListener("resize", resize, { passive: true });
    frameId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("pointermove", updatePointer);
      window.removeEventListener("pointerdown", emitBurst);
      window.removeEventListener("pointerleave", deactivatePointer);
      window.removeEventListener("resize", resize);
    };
  }, [
    attackTime,
    backgroundColor,
    burstSpeed,
    burstThickness,
    cellSize,
    idleScale,
    influenceRadiusVmin,
    maxPeakScale,
    minPeakScale,
    opacity,
    releaseTime,
  ]);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      aria-hidden="true"
    />
  );
}
