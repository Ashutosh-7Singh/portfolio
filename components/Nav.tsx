"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import ThemeToggle from "./ThemeToggle";

const LINKS: [string, string][] = [
  ["projects", "Work"],
  ["learning", "Learning"],
  ["skills", "Skills"],
  ["experience", "Journey"],
  ["contact", "Contact"],
];

export default function Nav() {
  const [active, setActive] = useState("");

  useEffect(() => {
    const els = LINKS.map(([id]) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(e.target.id);
        }
      },
      { rootMargin: "-38% 0px -55% 0px", threshold: 0 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/75 backdrop-blur-md">
      <nav className="container-x flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="grid size-8 place-items-center rounded-lg bg-accent font-mono text-[0.7rem] font-bold text-accent-foreground">
            AS
          </span>
          <span className="hidden font-display text-base font-semibold tracking-tight sm:inline">
            Ashutosh Singh
          </span>
        </Link>
        <div className="flex items-center gap-1 font-mono text-[0.7rem] uppercase tracking-[0.18em] sm:gap-7">
          {LINKS.map(([id, label]) => {
            const on = active === id;
            return (
              <Link
                key={id}
                href={`/#${id}`}
                aria-current={on ? "true" : undefined}
                className={`relative hidden px-2 transition-colors sm:inline ${
                  on ? "text-accent" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {label}
                <span
                  aria-hidden
                  className={`absolute -bottom-[1.45rem] left-1/2 h-px -translate-x-1/2 bg-accent transition-all duration-300 ${
                    on ? "w-full" : "w-0"
                  }`}
                />
              </Link>
            );
          })}
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}