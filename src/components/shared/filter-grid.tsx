"use client";
import type { ReactNode } from "react";
import { useState } from "react";
import { cn } from "@/lib/utils";

type FilterOption = { key: string; label: string };
type Item = { key: string; category: string; content: ReactNode };

export function FilterGrid({
  options,
  items,
  empty,
  label,
  className,
}: {
  options: FilterOption[];
  items: Item[];
  empty: string;
  label: string;
  className: string;
}) {
  const [selected, setSelected] = useState("all");
  const results = selected === "all" ? items : items.filter((item) => item.category === selected);
  return (
    <>
      <div role="group" aria-label={label} className="mb-7 flex flex-wrap gap-2">
        {options.map((option) => (
          <button
            type="button"
            key={option.key}
            className="filter"
            aria-pressed={selected === option.key}
            onClick={() => setSelected(option.key)}
          >
            {option.label}
          </button>
        ))}
      </div>
      <div aria-live="polite" aria-atomic="true">
        {results.length ? (
          <div key={selected} className={cn("filter-grid", className)}>
            {results.map((item) => (
              <div className="filter-item" key={item.key}>
                {item.content}
              </div>
            ))}
          </div>
        ) : (
          <p className="border-y border-dashed py-14 text-center text-muted-foreground">{empty}</p>
        )}
      </div>
    </>
  );
}
