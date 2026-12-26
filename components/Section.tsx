import type { ReactNode } from "react";
import Reveal from "./Reveal";

export default function Section({
  id,
  n,
  kicker,
  title,
  children,
  className = "",
}: {
  id: string;
  n?: string;
  kicker: string;
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`scroll-mt-20 py-20 sm:py-28 ${className}`}>
      <div className="container-x">
        <Reveal>
          <p className="mono-kicker">{n ? `${n} / ${kicker}` : kicker}</p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
        </Reveal>
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}