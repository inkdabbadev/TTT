"use client";

import { useEffect, useId, useRef, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";

type Direction = "Down" | "Up";
type ExpandFrom = "Center" | "Left" | "Right";
type Easing = "Out" | "InOut" | "Linear" | "ExpoOut";

type NeonRevealProps = {
  children: ReactNode;
  colors?: string[];
  backgroundColor?: string;
  direction?: Direction;
  expandFrom?: ExpandFrom;
  easing?: Easing;
  duration?: number;
  delay?: number;
  thickness?: number;
  glow?: number;
  spill?: number;
  reach?: number;
  intensity?: number;
  feather?: number;
  inset?: number;
  length?: number;
  hum?: number;
  flicker?: number;
  mirrored?: boolean;
  interactive?: boolean;
  intro?: boolean;
  paused?: boolean;
  className?: string;
  triggerKey?: number;
};

type RenderSettings = {
  tubeColor: string;
  lightColor: string;
  backgroundColor: string;
  direction: Direction;
  expandFrom: ExpandFrom;
  easing: Easing;
  duration: number;
  delay: number;
  thickness: number;
  glow: number;
  spill: number;
  reach: number;
  intensity: number;
  feather: number;
  inset: number;
  length: number;
  hum: number;
  flicker: number;
  mirrored: boolean;
  interactive: boolean;
  intro: boolean;
  paused: boolean;
};

function applyEasing(value: number, easing: Easing) {
  const x = Math.max(0, Math.min(1, value));

  switch (easing) {
    case "Linear":
      return x;
    case "InOut":
      return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
    case "ExpoOut":
      return x === 1 ? 1 : 1 - Math.pow(2, -10 * x);
    case "Out":
    default:
      return 1 - Math.pow(1 - x, 3);
  }
}

function hexWithAlpha(hex: string, alpha: number) {
  const clean = (hex || "#B163E9").replace("#", "");
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((character) => character + character)
          .join("")
      : clean.padEnd(6, "0");
  const number = Number.parseInt(full, 16);
  const red = (number >> 16) & 255;
  const green = (number >> 8) & 255;
  const blue = number & 255;
  const clampedAlpha = Math.max(0, Math.min(1, alpha)).toFixed(3);

  return `rgba(${red}, ${green}, ${blue}, ${clampedAlpha})`;
}

export default function NeonReveal({
  children,
  colors = ["#FF9FFC", "#B163E9"],
  backgroundColor = "#0a0a0a",
  direction = "Down",
  expandFrom = "Center",
  easing = "Out",
  duration = 2500,
  delay = 300,
  thickness = 3,
  glow = 1,
  spill = 1,
  reach = 1,
  intensity = 1,
  feather = 0.15,
  inset = 24,
  length = 0.9,
  hum = 1,
  flicker = 1,
  mirrored = false,
  interactive = true,
  intro = true,
  paused = false,
  className = "",
  triggerKey = 0,
}: NeonRevealProps) {
  const uniqueId = useId().replace(/:/g, "");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerXRef = useRef<number | null>(null);
  const elapsedRef = useRef(0);
  const propsRef = useRef<RenderSettings>({
    tubeColor: colors[0] || "#FF9FFC",
    lightColor: colors[1] || "#B163E9",
    backgroundColor,
    direction,
    expandFrom,
    easing,
    duration,
    delay,
    thickness,
    glow,
    spill,
    reach,
    intensity,
    feather,
    inset,
    length,
    hum,
    flicker,
    mirrored,
    interactive,
    intro,
    paused,
  });

  useEffect(() => {
    propsRef.current = {
      tubeColor: colors[0] || "#FF9FFC",
      lightColor: colors[1] || "#B163E9",
      backgroundColor,
      direction,
      expandFrom,
      easing,
      duration,
      delay,
      thickness,
      glow,
      spill,
      reach,
      intensity,
      feather,
      inset,
      length,
      hum,
      flicker,
      mirrored,
      interactive,
      intro,
      paused,
    };
  }, [
    colors,
    backgroundColor,
    direction,
    expandFrom,
    easing,
    duration,
    delay,
    thickness,
    glow,
    spill,
    reach,
    intensity,
    feather,
    inset,
    length,
    hum,
    flicker,
    mirrored,
    interactive,
    intro,
    paused,
  ]);

  useEffect(() => {
    elapsedRef.current = 0;
  }, [triggerKey, intro]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    let animationId = 0;
    let previousTime = performance.now();
    let width = 0;
    let height = 0;

    const resize = () => {
      const bounds = container.getBoundingClientRect();
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      width = bounds.width;
      height = bounds.height;
      canvas.width = Math.floor(width * pixelRatio);
      canvas.height = Math.floor(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    };

    const drawFixture = (
      isBottom: boolean,
      litFraction: number,
      brightness: number,
      pointerPosition: number | null
    ) => {
      const settings = propsRef.current;
      const clampedLength = Math.max(0.1, Math.min(1, settings.length));
      const fullTubeWidth = width * clampedLength;
      const tubeCenterX = width * 0.5;
      const tubeLeft = tubeCenterX - fullTubeWidth * 0.5;
      const tubeRight = tubeCenterX + fullTubeWidth * 0.5;
      const tubeY = isBottom ? height - settings.inset : settings.inset;
      const directionSign = isBottom ? -1 : 1;

      context.save();
      context.strokeStyle = "rgba(255, 255, 255, 0.14)";
      context.lineWidth = Math.max(1.5, settings.thickness * 0.85);
      context.lineCap = "round";
      context.beginPath();
      context.moveTo(tubeLeft, tubeY);
      context.lineTo(tubeRight, tubeY);
      context.stroke();

      context.strokeStyle = `${settings.lightColor}26`;
      context.beginPath();
      context.moveTo(tubeLeft, tubeY);
      context.lineTo(tubeRight, tubeY);
      context.stroke();
      context.restore();

      if (litFraction <= 0.001 || brightness <= 0.001) return;

      const litWidth = fullTubeWidth * litFraction;
      let litStartX = tubeLeft;
      let litEndX = tubeRight;

      if (settings.expandFrom === "Center") {
        litStartX = tubeCenterX - litWidth * 0.5;
        litEndX = tubeCenterX + litWidth * 0.5;
      } else if (settings.expandFrom === "Left") {
        litEndX = tubeLeft + litWidth;
      } else {
        litStartX = tubeRight - litWidth;
      }

      const litMiddleX = (litStartX + litEndX) * 0.5;
      const coneDepth = Math.max(40, height * 0.72 * settings.reach);
      const slantFlare = (36 + 115 * settings.spill) * (0.35 + 0.65 * litFraction);
      const pointerSkew =
        settings.interactive && pointerPosition !== null
          ? (pointerPosition - 0.5) * 48 * settings.spill
          : 0;
      const endY = tubeY + directionSign * coneDepth;
      const endLeftX = litStartX - slantFlare + pointerSkew;
      const endRightX = litEndX + slantFlare + pointerSkew;
      const featherPixels = Math.max(4, settings.feather * 135);
      const alpha = Math.min(1, brightness * settings.intensity);

      context.save();
      context.globalCompositeOperation = "screen";
      context.filter = `blur(${featherPixels}px)`;
      context.beginPath();
      context.moveTo(litStartX, tubeY);
      context.lineTo(litEndX, tubeY);
      context.lineTo(endRightX, endY);
      context.lineTo(endLeftX, endY);
      context.closePath();

      const coneGradient = context.createLinearGradient(
        litMiddleX,
        tubeY,
        litMiddleX + pointerSkew * 0.5,
        endY
      );
      coneGradient.addColorStop(0, hexWithAlpha(settings.tubeColor, Math.min(0.95, 0.88 * alpha)));
      coneGradient.addColorStop(0.16, hexWithAlpha(settings.lightColor, Math.min(0.85, 0.62 * alpha)));
      coneGradient.addColorStop(0.48, hexWithAlpha(settings.lightColor, Math.min(0.55, 0.26 * alpha)));
      coneGradient.addColorStop(0.78, hexWithAlpha(settings.lightColor, Math.min(0.25, 0.07 * alpha)));
      coneGradient.addColorStop(1, "rgba(0,0,0,0)");
      context.fillStyle = coneGradient;
      context.fill();

      context.beginPath();
      context.moveTo(litStartX, tubeY);
      context.lineTo(litEndX, tubeY);
      context.lineTo(litEndX + slantFlare * 0.45 + pointerSkew * 0.6, tubeY + directionSign * coneDepth * 0.55);
      context.lineTo(litStartX - slantFlare * 0.45 + pointerSkew * 0.6, tubeY + directionSign * coneDepth * 0.55);
      context.closePath();

      const coreGradient = context.createLinearGradient(
        litMiddleX,
        tubeY,
        litMiddleX,
        tubeY + directionSign * coneDepth * 0.55
      );
      coreGradient.addColorStop(0, hexWithAlpha(settings.tubeColor, Math.min(0.95, 0.85 * alpha)));
      coreGradient.addColorStop(0.35, hexWithAlpha(settings.lightColor, Math.min(0.7, 0.42 * alpha)));
      coreGradient.addColorStop(1, "rgba(0,0,0,0)");
      context.fillStyle = coreGradient;
      context.fill();
      context.restore();

      context.save();
      context.globalCompositeOperation = "screen";
      if (settings.glow > 0.01) {
        context.shadowColor = settings.lightColor;
        context.shadowBlur = 26 * settings.glow;
        context.strokeStyle = hexWithAlpha(settings.tubeColor, Math.min(1, 0.9 * alpha));
        context.lineWidth = settings.thickness + 2;
        context.lineCap = "round";
        context.beginPath();
        context.moveTo(litStartX, tubeY);
        context.lineTo(litEndX, tubeY);
        context.stroke();
      }

      context.shadowColor = settings.tubeColor;
      context.shadowBlur = 10 * Math.max(0.2, settings.glow);
      context.strokeStyle = hexWithAlpha(settings.tubeColor, Math.min(1, alpha));
      context.lineWidth = settings.thickness;
      context.lineCap = "round";
      context.beginPath();
      context.moveTo(litStartX, tubeY);
      context.lineTo(litEndX, tubeY);
      context.stroke();

      context.shadowBlur = 4;
      context.shadowColor = "#ffffff";
      context.strokeStyle = `rgba(255, 255, 255, ${Math.min(1, 0.96 * alpha)})`;
      context.lineWidth = Math.max(1.2, settings.thickness * 0.52);
      context.beginPath();
      context.moveTo(litStartX, tubeY);
      context.lineTo(litEndX, tubeY);
      context.stroke();
      context.restore();
    };

    const render = (now: number) => {
      const elapsedSeconds = Math.min(0.05, Math.max(0.001, (now - previousTime) / 1000));
      previousTime = now;
      const settings = propsRef.current;

      if (!settings.paused) elapsedRef.current += elapsedSeconds * 1000;

      context.clearRect(0, 0, width, height);
      if (settings.backgroundColor && settings.backgroundColor !== "transparent") {
        context.fillStyle = settings.backgroundColor;
        context.fillRect(0, 0, width, height);
      }

      let litFraction = 1;
      let brightness = 1;

      if (settings.intro) {
        const startDelay = Math.max(0, settings.delay);
        const flickerWindow = settings.flicker > 0.02 ? 520 : 0;
        const elapsed = elapsedRef.current;

        if (elapsed < startDelay) {
          litFraction = 0;
          brightness = 0;
        } else if (elapsed < startDelay + flickerWindow) {
          const progress = (elapsed - startDelay) / flickerWindow;
          litFraction = 0.14;
          const pulse =
            Math.sin(progress * Math.PI * 9) * 0.45 +
            Math.cos(progress * Math.PI * 17) * 0.35 +
            0.45;
          const rawFlicker = Math.max(0.08, Math.min(1, pulse));
          brightness = 1 - settings.flicker + settings.flicker * rawFlicker;
        } else {
          const growthTime = elapsed - (startDelay + flickerWindow);
          const rawProgress = settings.duration > 0 ? growthTime / settings.duration : 1;
          const easedProgress = applyEasing(rawProgress, settings.easing);
          const startFraction = flickerWindow > 0 ? 0.14 : 0.02;
          litFraction = startFraction + (1 - startFraction) * easedProgress;
        }
      }

      if (settings.hum > 0.01 && brightness > 0.5) {
        const humWave = Math.sin(now * 0.045) * 0.018 + Math.sin(now * 0.11) * 0.012;
        brightness = Math.max(0.2, brightness + humWave * settings.hum);
      }

      const pointerPosition =
        pointerXRef.current !== null && width > 0 ? pointerXRef.current / width : null;

      if (settings.mirrored) {
        drawFixture(false, litFraction, brightness, pointerPosition);
        drawFixture(true, litFraction, brightness, pointerPosition);
      } else {
        drawFixture(settings.direction === "Up", litFraction, brightness, pointerPosition);
      }

      animationId = window.requestAnimationFrame(render);
    };

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(container);
    animationId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animationId);
      observer.disconnect();
    };
  }, []);

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!interactive || !containerRef.current) return;
    const bounds = containerRef.current.getBoundingClientRect();
    pointerXRef.current = event.clientX - bounds.left;
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => {
        pointerXRef.current = null;
      }}
      className={`relative flex flex-col items-center justify-center overflow-hidden select-none ${className}`}
      style={{ backgroundColor }}
    >
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 h-full w-full" />

      <div className="relative z-10 flex flex-col items-center justify-center px-6 text-center">
        {children}
      </div>

      <svg className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.025] mix-blend-overlay">
        <filter id={`neon-grain-${uniqueId}`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#neon-grain-${uniqueId})`} />
      </svg>
    </div>
  );
}
