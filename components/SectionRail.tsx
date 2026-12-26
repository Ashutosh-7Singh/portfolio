"use client";

import { useEffect, useState } from "react";

const SECTIONS: [string, string, string][] = [
  ["projects", "01", "work"],
  ["learning", "02", "learning"],
  ["skills", "03", "skills"],
  ["experience", "04", "journey"],
  ["contact", "05", "contact"],
];

export default function SectionRail() {
  const [active, setActive] = useState("projects");

  useEffect(() => {
    const els = SECTIONS.map(([id]) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(e.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <nav aria-label="Sections" className="fixed left-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-4 xl:flex">
      {SECTIONS.map(([id, n, label]) => {
        const on = active === id;
        return (
          <a
            key={id}
            href={`#${id}`}
            onClick={(e) => {
              e.preventDefault();
              document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
            }}
            className={`group flex items-center gap-3 ${on ? "text-accent" : "text-muted-foreground hover:text-foreground"}`}
          >
            <span className={`font-mono text-[10px] tracking-[0.18em] ${on ? "text-accent" : ""}`}>{n}</span>
            <span className={`h-px transition-all duration-300 ${on ? "w-9 bg-accent" : "w-4 bg-border"}`} />
            <span
              className={`font-mono text-[10px] uppercase tracking-[0.22em] transition-opacity duration-300 ${
                on ? "opacity-100" : "opacity-0 group-hover:opacity-60"
              }`}
            >
              {label}
            </span>
          </a>
        );
      })}
    </nav>
  );
}