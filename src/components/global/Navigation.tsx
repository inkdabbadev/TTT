"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { type MouseEvent as ReactMouseEvent, useCallback, useEffect, useRef, useState } from "react";
import { useCursor } from "@/context/CursorContext";

const links = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "Services", href: "/#services" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

const ease = [0.16, 1, 0.3, 1] as const;

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const [transitioning, setTransitioning] = useState(false);
  const panelRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const timersRef = useRef<number[]>([]);
  const reduceMotion = useReducedMotion();
  const router = useRouter();
  const { setVariant } = useCursor();
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && close();
    const onPointer = (event: PointerEvent) => {
      const target = event.target as Node;
      if (buttonRef.current?.contains(target)) return;
      if (panelRef.current && !panelRef.current.contains(target)) close();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [close, open]);

  useEffect(
    () => () => {
      timersRef.current.forEach((timer) => window.clearTimeout(timer));
    },
    []
  );

  const navigate = useCallback(
    (event: ReactMouseEvent<HTMLAnchorElement>, href: string) => {
      event.preventDefault();
      if (transitioning) return;
      close();

      if (reduceMotion) {
        router.push(href);
        return;
      }

      setTransitioning(true);
      timersRef.current.push(
        window.setTimeout(() => router.push(href), 590),
        window.setTimeout(() => setTransitioning(false), 1050)
      );
    },
    [close, reduceMotion, router, transitioning]
  );

  return (
    <div className="pointer-events-none fixed inset-0 z-[100] overflow-hidden">
      <header className="absolute inset-x-0 top-0 z-30 flex items-start justify-between px-5 py-5 sm:px-8 sm:py-7">
        <Link
          href="/"
          aria-label="Third Time home"
          className="pointer-events-auto"
          onClick={close}
          onMouseEnter={() => setVariant("ENTER")}
          onMouseLeave={() => setVariant("default")}
        >
          <Image
            src="/logo/third-time-logo-full.png"
            alt="Third Time Tech and Media"
            width={620}
            height={230}
            priority
            className={`h-auto w-[8.8rem] object-contain transition-[filter] duration-300 sm:w-[10.5rem] ${open ? "max-lg:brightness-0" : ""}`}
          />
        </Link>

        <button
          ref={buttonRef}
          type="button"
          aria-expanded={open}
          aria-controls="staggered-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className={`pointer-events-auto relative z-40 flex items-center gap-2 bg-transparent font-body text-sm font-semibold uppercase tracking-[0.12em] ${open ? "text-black" : "text-white"}`}
          onPointerDown={(event) => event.stopPropagation()}
          onClick={(event) => {
            event.stopPropagation();
            setOpen((value) => !value);
          }}
          onMouseEnter={() => setVariant("ENTER")}
          onMouseLeave={() => setVariant("default")}
        >
          <span className="relative h-[1em] w-[3.4rem] overflow-hidden text-right leading-none">
            <motion.span
              className="absolute right-0 top-0 flex flex-col items-end"
              animate={{ y: open ? "-50%" : "0%" }}
              transition={{ duration: 0.55, ease }}
            >
              <span className="h-[1em]">Menu</span>
              <span className="h-[1em]">Close</span>
            </motion.span>
          </span>
          <motion.span
            aria-hidden
            className="relative block h-4 w-4"
            animate={{ rotate: open ? 225 : 0 }}
            transition={{ duration: open ? 0.8 : 0.35, ease }}
          >
            <span className="absolute left-0 top-1/2 h-0.5 w-full -translate-y-1/2 rounded-full bg-current" />
            <span className="absolute left-1/2 top-0 h-full w-0.5 -translate-x-1/2 rounded-full bg-current" />
          </motion.span>
        </button>
      </header>

      <AnimatePresence>
        {open && (
          <>
            {["#FF9FFC", "#B163E9"].map((color, index) => (
              <motion.div
                key={color}
                aria-hidden
                className="absolute inset-y-0 right-0 z-10 w-full lg:w-[min(38vw,30rem)]"
                style={{ backgroundColor: color }}
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ duration: 0.52, delay: index * 0.07, ease }}
              />
            ))}

            <motion.aside
              id="staggered-menu"
              ref={panelRef}
              className="pointer-events-auto absolute inset-y-0 right-0 z-20 flex w-full flex-col overflow-y-auto bg-white px-6 pb-7 pt-28 text-black sm:px-8 sm:pb-9 lg:w-[min(38vw,30rem)]"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.65, delay: 0.14, ease }}
            >
              <nav className="mt-4" aria-label="Main navigation">
                <ol className="flex flex-col gap-1 [counter-reset:menu]">
                  {links.map((link, index) => (
                    <motion.li
                      key={link.label}
                      className="overflow-hidden [counter-increment:menu]"
                      initial={reduceMotion ? false : { y: "125%", rotate: 7 }}
                      animate={{ y: 0, rotate: 0 }}
                      transition={{ duration: 0.9, delay: 0.27 + index * 0.08, ease }}
                    >
                      <Link
                        href={link.href}
                        onClick={(event) => navigate(event, link.href)}
                        className="flex items-start justify-between font-display text-[clamp(3rem,6vw,4.6rem)] font-semibold uppercase leading-[0.92] tracking-[-0.055em] transition-colors hover:text-[#B163E9]"
                      >
                        <span>{link.label}</span>
                        <span className="mt-1 font-body text-xs font-medium tracking-normal text-[#B163E9] before:content-[counter(menu,decimal-leading-zero)]" />
                      </Link>
                    </motion.li>
                  ))}
                </ol>
              </nav>

              <motion.a
                href="#"
                className="mt-auto pt-12 font-body text-base font-medium transition-colors hover:text-[#B163E9]"
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.65, duration: 0.5, ease }}
              >
                Instagram
              </motion.a>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {transitioning && (
          <motion.div
            aria-hidden
            className="pointer-events-auto absolute inset-0 z-50 bg-[linear-gradient(115deg,#FF9FFC_0%,#B163E9_55%,#080808_100%)]"
            initial={{ clipPath: "circle(0% at calc(100% - 2.5rem) 2.5rem)" }}
            animate={{ clipPath: "circle(150vmax at calc(100% - 2.5rem) 2.5rem)" }}
            exit={{ clipPath: "circle(0% at 50% 50%)" }}
            transition={{ duration: 0.62, ease }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
