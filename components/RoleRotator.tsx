"use client";

import { useEffect, useState } from "react";

const ROLES = [
  "real-time vehicle telemetry",
  "geospatial intelligence",
  "hotel platforms",
  "LLM agents",
];

export default function RoleRotator() {
  const [index, setIndex] = useState(0);
  const [shown, setShown] = useState(true);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let hideTimer: number | undefined;
    const interval = window.setInterval(() => {
      setShown(false);
      hideTimer = window.setTimeout(() => {
        setIndex((i) => (i + 1) % ROLES.length);
        setShown(true);
      }, 350);
    }, 2700);
    return () => {
      window.clearInterval(interval);
      window.clearTimeout(hideTimer);
    };
  }, []);

  return (
    <span className="relative inline-block overflow-hidden align-bottom">
      <span className={`inline-block transition-all duration-300 ease-out ${shown ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"}`}>
        → {ROLES[index]}
      </span>
    </span>
  );
}