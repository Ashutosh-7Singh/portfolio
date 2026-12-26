import type { Metadata } from "next";
import { projects } from "@/data/projects";
import ProjectCard from "@/components/ProjectCard";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Products",
  description: "Three production platforms across hotel, telematics, and geospatial domains.",
};

export default function ProjectsPage() {
  return (
    <div className="container-x py-20 sm:py-28">
      <Reveal>
        <p className="mono-kicker">Portfolio</p>
        <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
          Products I built
        </h1>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          Three production platforms, each running real workloads — across hotel, telematics, and geospatial
          domains.
        </p>
      </Reveal>
      <div className="mt-14 grid gap-8 lg:grid-cols-3">
        {projects.map((p, i) => (
          <Reveal key={p.slug} delay={i * 90}>
            <ProjectCard project={p} />
          </Reveal>
        ))}
      </div>
    </div>
  );
}