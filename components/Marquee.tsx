export default function Marquee({ items }: { items: string[] }) {
  return (
    <div
      aria-hidden
      className="overflow-hidden border-y border-border py-5 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
    >
      <div className="marquee-track flex w-max items-center">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex items-center gap-10 pr-10">
            {items.map((t) => (
              <span
                key={`${copy}-${t}`}
                className="flex items-center gap-10 whitespace-nowrap font-mono text-[0.7rem] uppercase tracking-[0.22em] text-muted-foreground"
              >
                {t}
                <span className="text-[0.6rem] text-accent">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}