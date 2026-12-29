import type { IconType } from "react-icons";
import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiBootstrap,
  SiPhp,
  SiLaravel,
  SiNodedotjs,
  SiMysql,
  SiMariadb,
  SiFlutter,
  SiDart,
  SiGit,
  SiGithub,
  SiDocker,
  SiPostman,
  SiLinux,
  SiFigma,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import { Braces } from "lucide-react";
import { skills } from "@/data/skills";
import type { Locale } from "@/types/portfolio";
import { dictionaries } from "@/i18n/dictionary";
import { Tooltip } from "../ui/tooltip";
import { Reveal } from "../animations/reveal";
import { Section } from "../shared/section";

const logos: Record<string, IconType> = {
  HTML: SiHtml5,
  CSS: SiCss,
  JavaScript: SiJavascript,
  TypeScript: SiTypescript,
  React: SiReact,
  "Next.js": SiNextdotjs,
  "Tailwind CSS": SiTailwindcss,
  Bootstrap: SiBootstrap,
  PHP: SiPhp,
  Laravel: SiLaravel,
  "Node.js": SiNodedotjs,
  MySQL: SiMysql,
  MariaDB: SiMariadb,
  Flutter: SiFlutter,
  Dart: SiDart,
  Git: SiGit,
  GitHub: SiGithub,
  Docker: SiDocker,
  Postman: SiPostman,
  "Visual Studio Code": VscVscode,
  Linux: SiLinux,
  Figma: SiFigma,
};
export function Skills({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];
  return (
    <Section id="skills" title={t.skills} index={2}>
      {skills.map(({ category, items }) => (
        <Reveal key={category.id} className="skill-group">
          <h3>{category[locale]}</h3>
          <ul className="flex flex-wrap gap-x-4 gap-y-2 sm:gap-x-7">
            {items.map(({ name, status }) => {
              const Logo = logos[name] ?? Braces;
              return (
                <li key={name}>
                  <Tooltip label={name} className="skill">
                    <Logo size={23} aria-hidden="true" />
                    {name}
                    {status && (
                      <span data-status={status} className="status">
                        {t[status]}
                      </span>
                    )}
                  </Tooltip>
                </li>
              );
            })}
          </ul>
        </Reveal>
      ))}
    </Section>
  );
}
