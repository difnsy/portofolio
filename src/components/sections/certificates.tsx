import { ArrowUpRight } from "lucide-react";
import { certificates } from "@/data/certificates";
import { dictionaries } from "@/i18n/dictionary";
import type { Locale } from "@/types/portfolio";
import { Section } from "../shared/section";
import { ImageDialog } from "../shared/image-dialog";
import { FilterGrid } from "../shared/filter-grid";

export function Certificates({ locale, index }: { locale: Locale; index: number }) {
  if (!certificates.length) return null;
  const t = dictionaries[locale];
  const options = [
    { key: "all", label: t.all },
    ...Array.from(
      new Map(certificates.map((c) => [c.category.id, c.category[locale]])),
      ([key, label]) => ({ key, label }),
    ),
  ];
  const items = certificates.map((c) => ({
    key: c.image.src,
    category: c.category.id,
    content: (
      <article className="space-y-3">
        <ImageDialog
          title={c.title[locale]}
          src={c.image.src}
          alt={c.image.alt[locale]}
          preview={t.preview}
          close={t.close}
        />
        <h3 className="text-xl font-semibold">{c.title[locale]}</h3>
        <p className="text-sm text-muted-foreground">
          {c.issuer}
          {c.issued && (
            <>
              {" "}
              ·{" "}
              <time dateTime={c.issued}>
                {new Intl.DateTimeFormat(locale, { dateStyle: "long", timeZone: "UTC" }).format(
                  new Date(c.issued),
                )}
              </time>
            </>
          )}
        </p>
        {c.credentialId && (
          <p className="font-mono text-xs wrap-anywhere text-muted-foreground">
            {t.credentialId} · {c.credentialId}
          </p>
        )}
        {c.url && (
          <a
            href={c.url}
            className="inline-flex items-center gap-2 text-sm text-accent-ink"
            target="_blank"
            rel="noopener noreferrer"
          >
            {t.credential}
            <ArrowUpRight size={17} />
          </a>
        )}
      </article>
    ),
  }));
  return (
    <Section id="certificates" title={t.certificates} index={index}>
      <FilterGrid
        options={options}
        items={items}
        label={t.filter}
        empty=""
        className="certificates"
      />
    </Section>
  );
}
