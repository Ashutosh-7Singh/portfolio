"use client";

import { useEffect, useRef, useState } from "react";

function parseValue(v: string) {
  const m = /^([^0-9]*)([\d,]+(?:\.\d+)?)(.*)$/.exec(v);
  if (!m) return { prefix: v, num: 0, suffix: "", decimals: 0 };
  const raw = m[2].replace(/,/g, "");
  const decimals = raw.includes(".") ? raw.split(".")[1].length : 0;
  return { prefix: m[1], num: parseFloat(raw), suffix: m[3] || "", decimals };
}

export default function CountUp({ value }: { value: string }) {
  const { prefix, num, suffix, decimals } = parseValue(value);
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(false);
  const [n, setN] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!shown) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const id = requestAnimationFrame(() => setN(num));
      return () => cancelAnimationFrame(id);
    }
    let raf = 0;
    const start = performance.now();
    const dur = 1200;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      setN(num * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [shown, num]);

  return (
    <span ref={ref}>
      {prefix}
      {n.toFixed(decimals).replace(/\B(?=(\d{3})+(?!\d))/, ",")}
      {suffix}
    </span>
  );
}