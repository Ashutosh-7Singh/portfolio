import { learning } from "@/data/site";
import Reveal from "./Reveal";

export default function LearningSection() {
  return (
    <section id="learning" className="scroll-mt-20 border-t border-border py-20 sm:py-28">
      <div className="container-x">
        <Reveal>
          <p className="mono-kicker">02 / Always learning</p>
          <h2 className="mt-3 max-w-3xl font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            Every repo is a lesson — <span className="text-gradient">I publish the receipts.</span>
          </h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">{learning.summary}</p>
        </Reveal>

        <Reveal delay={100}>
          <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-4">
            {learning.stats.map((s) => (
              <div key={s.label} className="bg-background p-5 sm:p-7">
                <dd className="font-display text-2xl font-semibold text-accent sm:text-3xl">{s.value}</dd>
                <dt className="mt-2 block font-mono text-[0.66rem] uppercase leading-relaxed tracking-[0.14em] text-muted-foreground">
                  {s.label}
                </dt>
              </div>
            ))}
          </dl>
        </Reveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <Reveal>
              <h3 className="font-display text-xl font-semibold tracking-tight">Learning timeline</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                From the first <code className="font-mono text-xs text-foreground">console.log</code> to LLM
                agents — the path keeps compounding.
              </p>
            </Reveal>
            <Reveal delay={80}>
              <div className="mt-6 flex flex-wrap gap-2">
                {learning.now.map((t) => (
                  <span key={t} className="chip">
                    <span className="size-1 rounded-full bg-accent" />
                    {t}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal delay={60}>
            <ol>
              {learning.tracks.map((t) => (
                <li
                  key={t.title}
                  className="grid gap-2 border-t border-border py-5 first:border-t-0 sm:grid-cols-[120px_1fr] sm:gap-6"
                >
                  <span className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
                    {t.period}
                  </span>
                  <div>
                    <h4 className="flex flex-wrap items-center gap-3 font-display text-lg font-semibold tracking-tight">
                      {t.title}
                      {t.status && (
                        <span className="rounded-full border border-accent/40 px-2 py-0.5 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-accent">
                          {t.status}
                        </span>
                      )}
                    </h4>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{t.note}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>

        <div className="mt-14">
          <Reveal>
            <h3 className="font-display text-xl font-semibold tracking-tight">Side builds, fully public</h3>
            <p className="mt-2 max-w-xl text-sm text-muted-foreground">
              Learning shipped instead of bookmarked — a few recent ones, straight from the streak.
            </p>
          </Reveal>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {learning.featured.map((f, i) => (
              <Reveal key={f.name} delay={i * 80}>
                <a
                  href={f.href}
                  target="_blank"
                  rel="noreferrer"
                  className="card group block h-full p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-muted-foreground">
                      {f.year}
                    </span>
                    <span
                      aria-hidden
                      className="text-muted-foreground transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    >
                      ↗
                    </span>
                  </div>
                  <h4 className="mt-3 font-display text-lg font-semibold tracking-tight">{f.name}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.desc}</p>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}