import { site } from "@/data/site";

const YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="border-t border-border">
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