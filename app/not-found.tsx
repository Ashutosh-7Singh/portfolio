import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-x flex min-h-[60vh] flex-col items-center justify-center pb-20 text-center">
      <p className="font-mono text-sm uppercase tracking-[0.3em] text-accent">404</p>
      <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-6xl">Lost in the grid</h1>
      <p className="mt-3 max-w-md text-muted-foreground">
        This cell has no coordinates — the page you asked for doesn&apos;t exist.
      </p>
      <Link
        href="/"
        className="mt-9 rounded-full bg-accent px-7 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-accent-foreground transition-opacity hover:opacity-85"
      >
        ← Back home
      </Link>
    </div>
  );
}