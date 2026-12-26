"use client";

import { useEffect, useState } from "react";

export default function Preloader() {
  const [gone, setGone] = useState(false);
  const [dead, setDead] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const id = requestAnimationFrame(() => {
        setGone(true);
        setDead(true);
      });
      return () => cancelAnimationFrame(id);
    }
    const t1 = setTimeout(() => setGone(true), 750);
    const t2 = setTimeout(() => setDead(true), 1350);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  if (dead) return null;

  return (
    <div
      aria-hidden
      className={`pointer-events-none fixed inset-0 z-[100] flex flex-col items-center justify-center gap-4 bg-background transition-opacity duration-500 ${
        gone ? "opacity-0" : "opacity-100"
      }`}
    >
      <span className="font-display text-4xl font-bold tracking-tight text-accent">AS</span>
      <span className="font-mono text-[10px] uppercase tracking-[0.32em] text-muted-foreground">
        Ashutosh Singh
      </span>
      <span className="mt-2 h-px w-28 overflow-hidden bg-border">
        <span className="preloader-bar block h-full bg-accent" />
      </span>
    </div>
  );
}