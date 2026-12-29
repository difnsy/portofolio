import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { Socials } from "../shared/socials";
import { Brand } from "../shared/brand";
import { displayName } from "@/data/profile";
import type { Locale } from "@/types/portfolio";
import { dictionaries } from "@/i18n/dictionary";

export function Footer({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];
  return (
    <footer className="border-t">
      <div className="shell flex flex-wrap items-center justify-between gap-x-6 gap-y-3 py-8">
        <div className="flex items-center gap-4">
          <Link href="/#home" aria-label={t.home} className="inline-flex min-h-11 items-center">
            <Brand />
          </Link>
          <small className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} {displayName(locale)}
          </small>
        </div>
        <p className="order-last w-full font-mono text-xs text-muted-foreground md:order-none md:w-auto">
          {t.built}
        </p>
        <Socials includeEmail />
        <a
          href="#top"
          aria-label={t.top}
          title={t.top}
          className="grid size-11 place-items-center rounded-full border transition hover:border-accent hover:text-accent-ink"
        >
          <ArrowUp size={19} />
        </a>
      </div>
    </footer>
  );
}
