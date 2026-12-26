import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import CountUp from "@/components/CountUp";
import Section from "@/components/Section";
import Reveal from "@/components/Reveal";
import ProjectCard from "@/components/ProjectCard";
import LearningSection from "@/components/LearningSection";
import { projects } from "@/data/projects";
import { site } from "@/data/site";

export default function Home() {
  return (
    <main>
      <Hero />
      <Marquee items={site.marquee} />
      <Section id="projects" n="01" kicker="Portfolio" title="Products I built">
        <div className="grid gap-10">
          {projects.map((p, i) => (
            <Reveal key={p.slug} delay={i * 80}>
              <ProjectCard project={p} />
            </Reveal>
          ))}
        </div>
      </Section>

      <LearningSection />
      <Section id="skills" n="03" kicker="Toolkit" title="Skills & technologies" className="border-t border-border">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {site.skills.map((g) => (
            <div key={g.group} className="card p-6">
              <h3 className="font-display text-base font-semibold tracking-tight">{g.group}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {g.items.map((item) => (
                  <span key={item} className="chip">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
        <Reveal>
          <div className="card mt-4 p-6">
            <h3 className="font-display text-base font-semibold tracking-tight">Certifications</h3>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
              {site.certifications.map((c) => (
                <li key={c.name} className="text-sm text-muted-foreground">
                  {c.href ? (
                    <a
                      href={c.href}
                      target="_blank"
                      rel="noreferrer"
                      className="transition-colors hover:text-foreground hover:underline"
                    >
                      {c.name}
                    </a>
                  ) : (
                    c.name
                  )}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </Section>

      <Section id="experience" n="04" kicker="Journey" title="Experience & education" className="border-t border-border">
        <dl className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-4">
          {site.impact.map((s) => (
            <div key={s.label} className="bg-background p-5 sm:p-7">
              <dd className="font-display text-2xl font-semibold text-accent sm:text-3xl">
                <CountUp value={s.value} />
              </dd>
              <dt className="mt-2 block font-mono text-[0.66rem] uppercase leading-relaxed tracking-[0.14em] text-muted-foreground">
                {s.label}
              </dt>
            </div>
          ))}
        </dl>
        <div className="card mt-6 p-6 sm:p-8">
          {site.experience.map((e) => (
            <div key={e.role} className="grid gap-6 sm:grid-cols-[240px_1fr]">
              <div>
                <h3 className="font-display text-xl font-semibold tracking-tight">{e.role}</h3>
                <p className="mt-2 font-mono text-xs uppercase tracking-[0.16em] text-accent">{e.period}</p>
              </div>
              <ul className="space-y-3 text-sm leading-relaxed text-muted-foreground">
                {e.points.map((p) => (
                  <li key={p} className="flex gap-3">
                    <span aria-hidden className="mt-[0.5em] size-1 shrink-0 rounded-full bg-accent" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="card p-6">
            <h3 className="font-display text-base font-semibold tracking-tight">Education</h3>
            <p className="mt-3 text-sm font-medium">{site.education.degree}</p>
            <p className="mt-1 text-sm text-muted-foreground">{site.education.school}</p>
            <p className="mt-2 font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
              {site.education.note}
            </p>
          </div>
          <div className="card p-6">
            <h3 className="font-display text-base font-semibold tracking-tight">How I work</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Event-driven microservices, real-time systems, and geospatial pipelines — engineered with typed
              contracts, automated tests, and CI/CD quality gates before anything ships.
            </p>
          </div>
        </div>
      </Section>

      <section id="contact" className="scroll-mt-20 border-t border-border">
        <div className="container-x py-24 text-center sm:py-32">
          <Reveal>
            <p className="mono-kicker">Contact</p>
            <h2 className="mx-auto mt-4 max-w-3xl font-display text-3xl font-semibold tracking-tight sm:text-5xl">
              Let&apos;s build something people rely on.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-muted-foreground">{site.availability}.</p>
            <p className="mt-6 font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
              {site.email} · {site.phone}
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a
                href={`mailto:${site.email}`}
                className="rounded-full bg-accent px-7 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-accent-foreground transition-opacity hover:opacity-85"
              >
                Email
              </a>
              <a
                href={site.linkedin}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-border px-7 py-3.5 font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:border-accent/50 hover:text-foreground"
              >
                LinkedIn
              </a>
              <a
                href={site.github}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-border px-7 py-3.5 font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:border-accent/50 hover:text-foreground"
              >
                GitHub ↗
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}