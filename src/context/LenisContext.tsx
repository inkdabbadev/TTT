"use client";

import React, {
  createContext,
  useContext,
  useRef,
  useCallback,
  type ReactNode,
} from "react";
import Lenis from "lenis";

interface LenisContextValue {
  registerLenis: (instance: Lenis) => void;
  unregisterLenis: () => void;
  getVelocity: () => number;
  getLenis: () => Lenis | null;
}

const LenisContext = createContext<LenisContextValue>({
  registerLenis: () => {},
  unregisterLenis: () => {},
  getVelocity: () => 0,
  getLenis: () => null,
});

export function LenisProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const velocityRef = useRef(0);

  const registerLenis = useCallback((instance: Lenis) => {
    lenisRef.current = instance;
    instance.on("scroll", ({ velocity }: { velocity: number }) => {
      velocityRef.current = velocity;
    });
  }, []);

  const unregisterLenis = useCallback(() => {
    lenisRef.current = null;
    velocityRef.current = 0;
  }, []);

  const getVelocity = useCallback(() => velocityRef.current, []);
  const getLenis = useCallback(() => lenisRef.current, []);

  return (
    <LenisContext.Provider value={{ registerLenis, unregisterLenis, getVelocity, getLenis }}>
      {children}
    </LenisContext.Provider>
  );
}

export function useLenis() {
  return useContext(LenisContext);
}
