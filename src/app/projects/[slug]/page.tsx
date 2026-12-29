import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import { getLocale } from "@/i18n/locale";
import { dictionaries } from "@/i18n/dictionary";
import { metadataFor } from "@/lib/metadata";
import { ProjectArt } from "@/components/shared/project-art";
import { ProjectLinks } from "@/components/sections/projects";
import { Badges } from "@/components/shared/section";
import { Reveal } from "@/components/animations/reveal";
import { ImageDialog } from "@/components/shared/image-dialog";

type Props = { params: Promise<{ slug: string }> };
async function projectFrom(params: Props["params"]) {
  const { slug } = await params;
  return projects.find((item) => item.slug === slug) ?? notFound();
}
export async function generateMetadata({ params }: Props) {
  return metadataFor(await getLocale(), await projectFrom(params));
}
export default async function ProjectPage({ params }: Props) {
  const locale = await getLocale(),
    t = dictionaries[locale],
    project = await projectFrom(params);
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  return (
    <article className="shell project-page">
      <Link
        href="/#projects"
        className="inline-flex min-h-11 items-center gap-2 text-sm text-muted-foreground hover:text-accent-ink"
      >
        <ArrowLeft size={17} />
        {t.back}
      </Link>
      <header className="py-8 md:py-12">
        <p className="greeting">
          {t[project.category]}
          {project.status && " / " + t[project.status]}
        </p>
        <h1>
          {project.title}
          <span className="text-accent">.</span>
        </h1>
        {(project.github || project.demo) && (
          <div className="project-links">
            <ProjectLinks locale={locale} project={project} />
          </div>
        )}
      </header>
      <ProjectArt project={project} locale={locale} priority />
      <div className="case-content">
        {(
          [
            "overview",
            "problem",
            "solution",
            "role",
            "features",
            "stack",
            "challenges",
            "outcome",
          ] as const
        ).map((key) => {
          const value = project[key] ?? (key === "overview" ? project.summary : undefined);
          if (!value || (Array.isArray(value) && !value.length)) return null;
          return (
            <Reveal key={key} className="case-row">
              <h2>{t[key]}</h2>
              {key === "stack" ? (
                <Badges items={project.stack} />
              ) : Array.isArray(value) ? (
                <ul className="list-disc space-y-2 pl-5">
                  {project.features?.map((feature) => (
                    <li key={feature.id}>{feature[locale]}</li>
                  ))}
                </ul>
              ) : (
                <p>{value[locale]}</p>
              )}
            </Reveal>
          );
        })}
        {!!project.gallery.length && (
          <section className="py-12">
            <h2 className="mb-6">{t.gallery}</h2>
            <div className="grid gap-6 sm:grid-cols-2">
              {project.gallery.map(({ src, alt }) => (
                <ImageDialog
                  key={src}
                  src={src}
                  alt={alt[locale]}
                  title={alt[locale]}
                  close={t.close}
                  preview={t.preview}
                />
              ))}
            </div>
          </section>
        )}
        {next !== project && (
          <Link href={"/projects/" + next.slug} className="next-project group">
            <div>
              <span className="font-mono text-sm text-muted-foreground">{t.next}</span>
              <h2>{next.title}</h2>
            </div>
            <ArrowRight
              className="shrink-0 transition-transform group-hover:translate-x-1"
              size={26}
            />
          </Link>
        )}
      </div>
    </article>
  );
}
