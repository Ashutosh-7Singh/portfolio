"use client";

import Link from "next/link";
import type { MouseEvent } from "react";
import type { Project } from "@/data/projects";

function CoverArt({ project }: { project: Project }) {
  switch (project.slug) {
    case "supra-teletrack":
      return (
        <svg viewBox="0 0 360 200" fill="none" stroke="currentColor" strokeWidth="2" className="text-white" aria-hidden>
          <path d="M70 150a100 100 0 0 1 160-60" strokeOpacity=".5" strokeLinecap="round" />
          <path d="M150 90 128 62" stroke="#a3e635" strokeLinecap="round" />
          <path d="M228 150a68 68 0 0 0-26-52" strokeOpacity=".25" />
          <circle cx="310" cy="44" r="26" strokeOpacity=".35" />
          <circle cx="310" cy="44" r="46" strokeOpacity=".18" />
          <circle cx="310" cy="44" r="5" fill="currentColor" />
          <circle cx="330" cy="26" r="3.5" fill="#a3e635" />
          <circle cx="292" cy="64" r="3" fill="currentColor" />
          <path d="M20 120h52v14H20zm60 14h40v14H80z" strokeOpacity=".25" />
          <path d="M20 168h110" strokeOpacity=".2" />
        </svg>
      );
    case "terra-grid":
      return (
        <svg viewBox="0 0 360 200" fill="none" stroke="currentColor" strokeWidth="2" className="text-white" aria-hidden>
          <path d="M20 20h38v38H20zm0 48h38v38H20zm0 48h38v38H20z" strokeOpacity=".3" />
          <path d="M20 30h170v130" strokeOpacity=".2" />
          <path d="M190 30c40-10 120 10 150 40v40" strokeOpacity=".3" />
          <g strokeOpacity=".55">
            <circle cx="196" cy="34" r="3" />
            <circle cx="224" cy="40" r="2.5" />
            <circle cx="252" cy="50" r="3" />
            <circle cx="284" cy="62" r="2.5" />
            <circle cx="318" cy="72" r="3" fill="#a3e635" />
          </g>
          <g strokeOpacity=".3">
            <circle cx="210" cy="60" r="2" />
            <circle cx="240" cy="74" r="2.5" />
            <circle cx="272" cy="86" r="2" />
          </g>
          <rect x="248" y="140" width="92" height="12" rx="6" strokeOpacity=".4" />
          <rect x="248" y="158" width="92" height="12" rx="6" strokeOpacity=".25" />
          <rect x="248" y="176" width="92" height="12" rx="6" strokeOpacity=".15" />
        </svg>
      );
    case "skillviz":
      return (
        <svg viewBox="0 0 360 200" fill="none" stroke="currentColor" strokeWidth="2" className="text-white" aria-hidden>
          <path d="M34 168V92h22v76zm36 0V56h22v112zm36 0v-96h22v96z" strokeOpacity=".35" strokeLinejoin="round" />
          <path d="M34 92h64" strokeOpacity=".15" strokeDasharray="4 6" />
          <path d="M170 168a40 40 0 0 1 38-48" strokeOpacity=".5" />
          <path d="M208 120a40 40 0 0 1 38 48" strokeOpacity=".2" />
          <line x1="204" y1="76" x2="204" y2="96" stroke="#a3e635" />
          <line x1="212" y1="64" x2="212" y2="108" stroke="#a3e635" />
          <circle cx="212" cy="64" r="3.5" fill="#a3e635" />
          <rect x="258" y="104" width="78" height="76" rx="10" strokeOpacity=".4" />
          <path d="M270 120h30m-30 12h22m8 20h30m-38 12h26" strokeOpacity=".25" />
          <circle cx="330" cy="46" r="20" strokeOpacity=".3" />
          <circle cx="330" cy="46" r="4" fill="#a3e635" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 360 200" fill="none" stroke="currentColor" strokeWidth="2" className="text-white" aria-hidden>
          <path d="M20 168h220" strokeOpacity=".25" />
          <rect x="24" y="120" width="86" height="44" rx="10" strokeOpacity=".5" />
          <rect x="36" y="132" width="30" height="6" rx="3" strokeOpacity=".3" />
          <rect x="36" y="146" width="48" height="5" rx="2.5" strokeOpacity=".2" />
          <path d="M300 40c0-16 12-28 28-28s28 12 28 28c0 18-28 44-28 44s-28-26-28-44Z" strokeOpacity=".65" />
          <circle cx="328" cy="40" r="9" fill="#a3e635" />
          <path d="M150 180q40-70 128-40" strokeOpacity=".35" />
          <circle cx="150" cy="180" r="4" fill="currentColor" />
          <circle cx="278" cy="140" r="4" fill="#a3e635" />
        </svg>
      );
  }
}

export default function ProjectCard({ project }: { project: Project }) {
  const handleMove = (e: MouseEvent<HTMLAnchorElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.transform = `perspective(900px) rotateX(${((0.5 - py) * 7).toFixed(2)}deg) rotateY(${((px - 0.5) * 7).toFixed(2)}deg)`;
  };

  const handleLeave = (e: MouseEvent<HTMLAnchorElement>) => {
    e.currentTarget.style.transform = "";
  };

  return (
    <Link
      href={`/projects/${project.slug}`}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="card card-glow group block overflow-hidden will-change-transform"
    >
      <div
        className="relative flex h-52 items-center justify-center sm:h-60"
        style={{ background: `linear-gradient(135deg, ${project.cover[0]}, ${project.cover[1]})` }}
      >
        <div className="pointer-events-none absolute -bottom-8 -right-6 w-[62%] opacity-25 transition-all duration-500 group-hover:scale-105 group-hover:opacity-40">
          <CoverArt project={project} />
        </div>
        <span
          aria-hidden
          className="font-display text-8xl font-bold text-white/10 transition-transform duration-500 group-hover:scale-110"
        >
          {project.monogram}
        </span>
        <span className="absolute left-5 top-5 font-mono text-[0.62rem] uppercase tracking-[0.2em] text-white/60">
          {project.domain}
        </span>
        <span className="absolute right-5 top-5 rounded-full border border-white/25 px-3 py-1 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-white/75">
          {project.timeline}
        </span>
      </div>
      <div className="p-6 sm:p-8">
        <h3 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">{project.name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{project.tagline}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {project.stack.slice(0, 5).map((s) => (
            <span key={s} className="chip">{s}</span>
          ))}
          {project.stack.length > 5 && <span className="chip">+{project.stack.length - 5}</span>}
        </div>
        <p className="mt-6 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-accent">
          Read case study
          <span className="inline-block transition-transform duration-300 group-hover:translate-x-1"> →</span>
        </p>
      </div>
    </Link>
  );
}