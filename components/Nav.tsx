import Link from "next/link";
import ThemeToggle from "./ThemeToggle";

export default function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/75 backdrop-blur-md">
      <nav className="container-x flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="grid size-8 place-items-center rounded-lg bg-accent font-mono text-[0.7rem] font-bold text-accent-foreground">
            AS
          </span>
          <span className="hidden font-display text-base font-semibold tracking-tight sm:inline">
            Ashutosh Singh
          </span>
        </Link>
        <div className="flex items-center gap-1 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-muted-foreground sm:gap-7">
          <Link href="/#projects" className="hidden px-2 transition-colors hover:text-foreground sm:inline">
            Work
          </Link>
          <Link href="/#skills" className="hidden px-2 transition-colors hover:text-foreground sm:inline">
            Skills
          </Link>
          <Link href="/#learning" className="hidden px-2 transition-colors hover:text-foreground sm:inline">
            Learning
          </Link>
          <Link href="/#experience" className="hidden px-2 transition-colors hover:text-foreground sm:inline">
            Journey
          </Link>
          <Link href="/#contact" className="px-2 transition-colors hover:text-foreground">
            Contact
          </Link>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}