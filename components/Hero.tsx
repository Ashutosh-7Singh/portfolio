import { site } from "@/data/site";
import Reveal from "./Reveal";
import RoleRotator from "./RoleRotator";
import HeroParallax from "./HeroParallax";
import Magnetic from "./Magnetic";
import CountUp from "./CountUp";

const HEADLINE = [
  { t: "I", g: false },
  { t: "build", g: false },
  { t: "production", g: true },
  { t: "systems", g: true },
  { t: "people", g: false },
  { t: "rely", g: false },
  { t: "on.", g: false },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden className="bg-glow pointer-events-none absolute inset-0" />
      <div aria-hidden className="bg-grid pointer-events-none absolute inset-0" />
      <HeroParallax>
        <div className="container-x relative pb-16 pt-24 sm:pt-32">
          <Reveal>
            <p className="mono-kicker mb-6">
              {site.role} · {site.location} ·{" "}
              <span className="text-accent">{site.availability.replace("Open to ", "")}</span>
            </p>
            <h1 className="flex max-w-4xl flex-wrap gap-x-[0.28em] gap-y-1.5 font-display text-[clamp(2.4rem,7vw,4.6rem)] font-semibold leading-[1.04] tracking-tight">
              {HEADLINE.map((w, i) => (
                <span
                  key={w.t}
                  className={`hero-word ${w.g ? "text-gradient" : ""}`}
                  style={{ animationDelay: `${180 + i * 60}ms` }}
                >
                  {w.t}
                </span>
              ))}
            </h1>
            <p className="mt-5 flex items-center gap-2.5 font-display text-xl font-medium text-muted-foreground sm:text-2xl">
              <span aria-hidden className="relative flex size-2.5 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex size-2.5 rounded-full bg-accent" />
              </span>
              Building <RoleRotator />
            </p>
            <p className="mt-7 max-w-2xl text-sm leading-relaxed text-muted-foreground/85 sm:text-base">
              {site.summary}
            </p>
          </Reveal>

          <Reveal delay={120}>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Magnetic>
                <a
                  href="#projects"
                  className="inline-block rounded-full bg-accent px-7 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-accent-foreground transition-opacity hover:opacity-85"
                >
                  View work
                </a>
              </Magnetic>
              <Magnetic>
                <a
                  href="#contact"
                  className="inline-block rounded-full border border-border px-7 py-3.5 font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:border-accent/50 hover:text-foreground"
                >
                  Contact
                </a>
              </Magnetic>
            </div>
          </Reveal>

          <Reveal delay={200}>
            <dl className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-4">
              {site.stats.map((s) => (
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
          </Reveal>
        </div>
      </HeroParallax>
    </section>
  );
}