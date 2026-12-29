"use client";

import { useEffect, useId, useState, type ReactNode } from "react";

export function Tooltip({
  label,
  children,
  className,
}: {
  label: string;
  children: ReactNode;
  className?: string;
}) {
  const id = useId();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    function dismiss(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", dismiss);
    return () => document.removeEventListener("keydown", dismiss);
  }, [open]);
  return (
    <span
      tabIndex={0}
      className={"relative " + (className ?? "")}
      aria-describedby={open ? id : undefined}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
    >
      {children}
      {open && (
        <span
          role="tooltip"
          id={id}
          className="absolute bottom-full left-1/2 z-10 -translate-x-1/2 pb-1 whitespace-nowrap"
        >
          <span className="block rounded-md bg-foreground px-3 py-1.5 font-sans text-sm text-background shadow-md">
            {label}
          </span>
        </span>
      )}
    </span>
  );
}
