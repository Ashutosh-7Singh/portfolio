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

function TerminalCard() {
  const line = "flex-none text-muted-foreground";
  return (
    <div className="card relative overflow-hidden">
      <div className="flex items-center gap-2 border-b border-border px-4 py-3">
        <span className="size-2.5 rounded-full bg-[#ff5f56]/80" />
        <span className="size-2.5 rounded-full bg-[#ffbd2e]/80" />
        <span className="size-2.5 rounded-full bg-[#27c93f]/80" />
        <span className="ml-3 font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
          ashutosh — zsh — git:main
        </span>
      </div>
      <pre className="overflow-x-auto p-5 font-mono text-[11.5px] leading-[1.9] sm:text-xs">
        <span className={line}>
          <span className="text-accent">$</span> whoami
          {"\n"}ashutosh — IoT & full-stack engineer
          {"\n"}
        </span>
        <span className={line}>
          <span className="text-accent">$</span> cat stack.json
          {"\n"}
          <span className="text-muted-foreground">{`{`}</span>
          {"\n"}  <span className="text-foreground">&quot;backend&quot;</span>: <span className="text-muted-foreground">[&quot;Node.js&quot;, &quot;FastAPI&quot;, &quot;Kafka&quot;, &quot;MQTT&quot;]</span>,
          {"\n"}  <span className="text-foreground">&quot;frontend&quot;</span>: <span className="text-muted-foreground">[&quot;React&quot;, &quot;Next.js&quot;, &quot;TypeScript&quot;]</span>,
          {"\n"}  <span className="text-foreground">&quot;data&quot;</span>: <span className="text-muted-foreground">[&quot;PostgreSQL&quot;, &quot;MongoDB&quot;, &quot;Redis&quot;, &quot;VictoriaMetrics&quot;]</span>,
          {"\n"}  <span className="text-foreground">&quot;cloud&quot;</span>: <span className="text-muted-foreground">[&quot;AWS&quot;, &quot;GCP&quot;, &quot;Docker&quot;, &quot;Kubernetes&quot;]</span>
          {"\n"}
          <span className="text-muted-foreground">{`}`}</span>
          {"\n"}
        </span>
        <span className={line}>
          <span className="text-accent">$</span> ./deploy --env=production
          {"\n"}
          <span className="text-accent">✓</span> build passed · tests 80%+ · live
          {"\n"}
        </span>
        <span className="text-accent">$</span>
        <span aria-hidden className="ml-1 inline-block h-[1.05em] w-2 translate-y-[0.18em] animate-pulse bg-accent" />
      </pre>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden className="bg-glow pointer-events-none absolute inset-0" />
      <div aria-hidden className="bg-grid pointer-events-none absolute inset-0" />
      <HeroParallax>
        <div className="container-x relative pb-16 pt-24 sm:pt-32">
          <div className="grid items-start gap-12 lg:grid-cols-[1.12fr_0.88fr]">
            <div>
              <Reveal>
                <p className="mono-kicker mb-6">
                  {site.role} · {site.location} ·{" "}
                  <span className="text-accent">{site.availability.replace("Open to ", "")}</span>
                </p>
                <h1 className="flex max-w-3xl flex-wrap gap-x-[0.28em] gap-y-1.5 font-display text-[clamp(2.4rem,7vw,4.6rem)] font-semibold leading-[1.04] tracking-tight">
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
                <p className="mt-7 max-w-xl text-sm leading-relaxed text-muted-foreground/85 sm:text-base">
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
            </div>

            <Reveal delay={260} className="lg:pt-1">
              <TerminalCard />
            </Reveal>
          </div>

          <Reveal delay={200}>
            <dl className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-4">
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