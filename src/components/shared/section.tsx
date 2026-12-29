import type { ReactNode } from "react";
import { Reveal } from "../animations/reveal";

type SectionProps = { id: string; title: string; children: ReactNode; index?: number };
export function Section({ id, title, children, index }: SectionProps) {
  return (
    <section className="section shell" id={id} aria-labelledby={id + "-heading"}>
      <Reveal className="section-title">
        <h2 id={id + "-heading"}>
          {title}
          <span className="text-accent">.</span>
        </h2>
        {index && (
          <span className="index" aria-hidden="true">
            / {String(index).padStart(2, "0")}
          </span>
        )}
      </Reveal>
      {children}
    </section>
  );
}
export function Badges({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((label) => (
        <li key={label} className="badge">
          {label}
        </li>
      ))}
    </ul>
  );
}
