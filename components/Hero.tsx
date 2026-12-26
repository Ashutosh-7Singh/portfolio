import { site } from "@/data/site";
import Reveal from "./Reveal";
import RoleRotator from "./RoleRotator";
import HeroParallax from "./HeroParallax";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden className="bg-glow pointer-events-none absolute inset-0" />
      <div aria-hidden className="bg-grid pointer-events-none absolute inset-0" />
      <HeroParallax>
        <div className="container-x relative pb-16 pt-24 sm:pt-32">
          <Reveal>
            <p className="mono-kicker mb-6">
              {site.role} · {site.location}
            </p>
            <h1 className="max-w-4xl font-display text-[clamp(2.4rem,7vw,4.6rem)] font-semibold leading-[1.04] tracking-tight">
              I build <span className="text-gradient">production systems</span> people rely on.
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
              <a
                href="#projects"
                className="rounded-full bg-accent px-7 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-accent-foreground transition-opacity hover:opacity-85"
              >
                View work
              </a>
              <a
                href="#contact"
                className="rounded-full border border-border px-7 py-3.5 font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:border-accent/50 hover:text-foreground"
              >
                Contact
              </a>
            </div>
          </Reveal>

          <Reveal delay={200}>
            <dl className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-4">
              {site.stats.map((s) => (
                <div key={s.label} className="bg-background p-5 sm:p-7">
                  <dd className="font-display text-2xl font-semibold text-accent sm:text-3xl">{s.value}</dd>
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