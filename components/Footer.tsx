import { site } from "@/data/site";

const YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div aria-hidden className="pointer-events-none select-none overflow-hidden px-4 pt-12">
        <p className="whitespace-nowrap text-center font-display text-[11.5vw] font-bold leading-[0.85] tracking-tight text-transparent transition-colors duration-700 [-webkit-text-stroke:1px_var(--border)] hover:[-webkit-text-stroke:1px_var(--accent)]">
          {site.name.toUpperCase()}
        </p>
      </div>
      <div className="container-x flex flex-col items-center justify-between gap-4 py-10 sm:flex-row">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
          © {YEAR} {site.name} · {site.role}
        </p>
        <div className="flex items-center gap-7 font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
          <a href={site.github} target="_blank" rel="noreferrer" className="transition-colors hover:text-foreground">
            GitHub
          </a>
          <a href={site.linkedin} target="_blank" rel="noreferrer" className="transition-colors hover:text-foreground">
            LinkedIn
          </a>
          <a href={`mailto:${site.email}`} className="transition-colors hover:text-foreground">
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}