import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import Link from "next/link";
import { projects } from "@/data/projects";
import { dictionaries } from "@/i18n/dictionary";
import type { Project, Locale } from "@/types/portfolio";
import { Section, Badges } from "../shared/section";
import { ProjectArt } from "../shared/project-art";
import { FilterGrid } from "../shared/filter-grid";

export function ProjectLinks({ project, locale }: { project: Project; locale: Locale }) {
  const { github, demo } = project;
  return (
    <>
      {github && (
        <a href={github} target="_blank" rel="noopener noreferrer">
          <FaGithub /> GitHub
        </a>
      )}
      {demo && (
        <a href={demo} target="_blank" rel="noopener noreferrer">
          {dictionaries[locale].demo}
          <ArrowUpRight />
        </a>
      )}
    </>
  );
}

function ProjectCard({ project, locale }: { project: Project; locale: Locale }) {
  const t = dictionaries[locale];
  return (
    <article className="project-card">
      <ProjectArt project={project} locale={locale} />
      <div className="project-info">
        <p className="font-mono text-xs text-accent-ink">
          {t[project.category]}
          {project.status && " / " + t[project.status]}
        </p>
        <h3>{project.title}</h3>
        <p className="mb-4 text-muted-foreground">{project.summary[locale]}</p>
        {!!project.stack.length && <Badges items={project.stack} />}
        <div className="project-links">
          <Link
            href={"/projects/" + project.slug}
            className="detail-link"
            aria-label={t.details + " · " + project.title}
          >
            {t.details}
            <ArrowUpRight />
          </Link>
          <ProjectLinks project={project} locale={locale} />
        </div>
      </div>
    </article>
  );
}
export function Projects({ locale, index }: { locale: Locale; index: number }) {
  const t = dictionaries[locale];
  const options = (["all", "web", "mobile", "other"] as const).map((key) => ({
    key,
    label: t[key],
  }));
  const items = projects.map((project) => ({
    key: project.slug,
    category: project.category,
    content: <ProjectCard project={project} locale={locale} />,
  }));
  return (
    <Section id="projects" title={t.work} index={index}>
      <FilterGrid
        options={options}
        items={items}
        empty={t.empty}
        label={t.filter}
        className="projects"
      />
    </Section>
  );
}
