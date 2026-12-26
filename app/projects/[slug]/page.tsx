import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, nextProject, projects } from "@/data/projects";
import Reveal from "@/components/Reveal";
import ArchitectureDiagram from "@/components/ArchitectureDiagram";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: `${project.name} — ${project.domain}`,
    description: project.tagline,
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return notFound();
  const next = nextProject(slug);

  return (
    <div className="container-x py-16 sm:py-24">
      <Link
        href="/projects"
        className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:text-foreground"
      >
        ← All projects
      </Link>

      <div className="mt-10">
        <p className="mono-kicker">
          {project.domain} · {project.role}
        </p>
        <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight sm:text-6xl">
          {project.name}
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">{project.tagline}</p>
      </div>

      <div
        className="mt-10 flex h-52 items-center justify-center overflow-hidden rounded-2xl sm:h-72"
        style={{ background: `linear-gradient(135deg, ${project.cover[0]}, ${project.cover[1]})` }}
      >
        <span aria-hidden className="font-display text-9xl font-bold text-white/10">
          {project.monogram}
        </span>
      </div>

      {project.architecture && (
        <div className="mt-14">
          <p className="mono-kicker">How it works</p>
          <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight sm:text-3xl">System architecture</h2>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
            The device-to-app telemetry pipeline and analytics stores — as designed and shipped.
          </p>
          <div className="mt-6">
            <ArchitectureDiagram variant={project.slug} />
          </div>
        </div>
      )}

      <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_320px]">
        <div className="space-y-10">
          <div>
            <h2 className="font-display text-2xl font-semibold tracking-tight">Problem</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">{project.problem}</p>
          </div>
          <div>
            <h2 className="font-display text-2xl font-semibold tracking-tight">Solution</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">{project.solution}</p>
          </div>
          <div>
            <h2 className="font-display text-2xl font-semibold tracking-tight">What I built</h2>
            <ul className="mt-4 space-y-3">
              {project.built.map((b, i) => (
                <li key={i} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                  <span aria-hidden className="mt-[0.5em] size-1 shrink-0 rounded-full bg-accent" />
                  {b}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-display text-2xl font-semibold tracking-tight">Key features</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {project.features.map((f) => (
                <div key={f.title} className="card p-5">
                  <h3 className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-accent">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <aside>
          <div className="card p-6">
            <h2 className="font-display text-base font-semibold tracking-tight">Tech stack</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.stack.map((s) => (
                <span key={s} className="chip">{s}</span>
              ))}
            </div>
          </div>
          <div className="card mt-4 p-6">
            <h2 className="font-display text-base font-semibold tracking-tight">Impact</h2>
            <ul className="mt-4 space-y-3">
              {project.impact.map((im, i) => (
                <li key={i} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                  <span aria-hidden className="mt-[0.5em] size-1 shrink-0 rounded-full bg-accent" />
                  {im}
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>

      <nav className="mt-16 border-t border-border pt-10">
        <Reveal>
          <p className="mono-kicker">Next up</p>
          <Link href={`/projects/${next.slug}`} className="group mt-3 flex items-baseline justify-between gap-4">
            <span className="font-display text-2xl font-semibold tracking-tight transition-colors group-hover:text-accent sm:text-4xl">
              {next.name}
            </span>
            <span aria-hidden className="font-display text-3xl text-muted-foreground transition-transform duration-300 group-hover:translate-x-2">
              →
            </span>
          </Link>
          <p className="mt-2 max-w-xl text-sm text-muted-foreground">{next.tagline}</p>
        </Reveal>
      </nav>
    </div>
  );
}