"use client";
import { useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useTheme } from "next-themes";
import { Menu, Moon, Sun, Globe2, Download } from "lucide-react";
import { m } from "motion/react";
import { useNavigation } from "@/hooks/use-navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import type { Locale } from "@/types/portfolio";
import type { Dictionary } from "@/i18n/dictionary";
import type { ReactNode } from "react";

type NavKey = "home" | "about" | "experience" | "projects" | "contact";
type HeaderProps = {
  locale: Locale;
  labels: Pick<
    Dictionary,
    NavKey | "navigation" | "cv" | "light" | "dark" | "language" | "menu" | "close"
  >;
  hasExperience: boolean;
  cv?: string;
  brand: ReactNode;
};

export function Header({ locale, labels, hasExperience, cv, brand }: HeaderProps) {
  const ids = useMemo<NavKey[]>(
    () =>
      hasExperience
        ? ["home", "about", "experience", "projects", "contact"]
        : ["home", "about", "projects", "contact"],
    [hasExperience],
  );
  const { active, scrolled } = useNavigation(ids);
  const { resolvedTheme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const [pending, startTransition] = useTransition();
  const router = useRouter();
  function changeLocale() {
    document.cookie =
      "locale=" + (locale === "id" ? "en" : "id") + "; Max-Age=31536000; Path=/; SameSite=Lax";
    startTransition(() => router.refresh());
  }
  function switchTheme() {
    document.documentElement.classList.add("theme-switch");
    setTheme(resolvedTheme === "light" ? "dark" : "light");
    window.setTimeout(() => document.documentElement.classList.remove("theme-switch"), 400);
  }
  return (
    <header className={cn("site-header", scrolled && "is-scrolled")}>
      <div className="navbar shell">
        <Link href="/#home" aria-label={labels.home} className="inline-flex min-h-11 items-center">
          {brand}
        </Link>
        <nav
          className="hidden items-center gap-[clamp(1.2rem,2.8vw,2.7rem)] lg:flex"
          aria-label={labels.navigation}
        >
          {ids.map((id) => (
            <Link
              key={id}
              className="nav-link"
              href={"/#" + id}
              aria-current={active === id ? "location" : undefined}
            >
              {labels[id]}
              {active === id && (
                <m.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  className="active-line"
                  transition={{ duration: 0.28, ease: "easeOut" }}
                />
              )}
            </Link>
          ))}
        </nav>
        <div className="flex items-center justify-end gap-0.5 sm:gap-2">
          <Button
            variant="ghost"
            size="sm"
            aria-label={locale.toUpperCase() + " · " + labels.language}
            title={labels.language}
            disabled={pending}
            onClick={changeLocale}
            className="min-h-11 gap-2 px-2 font-mono text-sm font-medium"
          >
            <Globe2 className="size-[18px]!" />
            {locale.toUpperCase()}
          </Button>
          <span className="mx-0.5 h-5 w-px bg-border sm:mx-1" />
          <Button variant="ghost" size="icon" onClick={switchTheme}>
            <span className="inline-flex dark:hidden">
              <Moon className="size-5!" />
              <span className="sr-only">{labels.dark}</span>
            </span>
            <span className="hidden dark:inline-flex">
              <Sun className="size-5!" />
              <span className="sr-only">{labels.light}</span>
            </span>
          </Button>
          {cv && (
            <Button size="sm" asChild className="hidden lg:inline-flex">
              <a href={cv} download>
                <Download />
                {labels.cv}
              </a>
            </Button>
          )}
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button className="lg:hidden" variant="ghost" size="icon" aria-label={labels.menu}>
                <Menu className="size-5!" />
              </Button>
            </DialogTrigger>
            <DialogContent className="mobile-menu" closeLabel={labels.close}>
              <DialogTitle className="mb-4 pt-0.5 font-mono text-sm text-muted-foreground">
                {labels.navigation}
              </DialogTitle>
              <nav aria-label={labels.navigation} className="flex flex-col">
                {ids.map((id) => (
                  <DialogClose asChild key={id}>
                    <Link
                      className="border-t py-3.5 text-lg font-medium aria-[current]:text-accent-ink"
                      href={"/#" + id}
                      aria-current={active === id ? "location" : undefined}
                    >
                      {labels[id]}
                    </Link>
                  </DialogClose>
                ))}
                {cv && (
                  <DialogClose asChild>
                    <Button asChild className="mt-3">
                      <a href={cv} download>
                        <Download />
                        {labels.cv}
                      </a>
                    </Button>
                  </DialogClose>
                )}
              </nav>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </header>
  );
}
