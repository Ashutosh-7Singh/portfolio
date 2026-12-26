import Link from "next/link";
import type { Project } from "@/data/projects";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link href={`/projects/${project.slug}`} className="card group block overflow-hidden">
      <div
        className="relative flex h-52 items-center justify-center sm:h-60"
        style={{ background: `linear-gradient(135deg, ${project.cover[0]}, ${project.cover[1]})` }}
      >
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