import { site } from "@/data/site";

export default function Marquee() {
  const items = [...site.marquee, ...site.marquee];
  return (
    <div aria-hidden className="overflow-hidden border-y border-border py-4">
      <div className="animate-marquee flex w-max items-center">
        {items.map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-8 pr-8 font-mono text-[0.7rem] uppercase tracking-[0.2em] text-muted-foreground"
          >
            {item}
            <span className="text-[0.5rem] text-accent">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}