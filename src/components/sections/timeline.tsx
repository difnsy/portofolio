import { GraduationCap, BriefcaseBusiness, MapPin } from "lucide-react";
import { experiences } from "@/data/experience";
import { education } from "@/data/education";
import type { Locale, Localized } from "@/types/portfolio";
import { dictionaries } from "@/i18n/dictionary";
import { Section, Badges } from "../shared/section";
import { Reveal } from "../animations/reveal";

function Notes({ title, items, locale }: { title: string; items?: Localized[]; locale: Locale }) {
  if (!items?.length) return null;
  return (
    <div>
      <h4 className="mb-2 font-medium">{title}</h4>
      <ul className="list-disc space-y-1 pl-5 text-muted-foreground">
        {items.map((item) => (
          <li key={item.id}>{item[locale]}</li>
        ))}
      </ul>
    </div>
  );
}

export function ExperienceSection({ locale, index }: { locale: Locale; index: number }) {
  if (!experiences.length) return null;
  const t = dictionaries[locale];
  return (
    <Section title={t.experience} index={index} id="experience">
      <ol className="timeline">
        {experiences.map((job) => (
          <li key={job.organization + job.period.id}>
            <BriefcaseBusiness aria-hidden="true" />
            <Reveal className="space-y-4">
              <p className="font-mono text-sm text-accent-ink">{job.period[locale]}</p>
              <h3>
                {job.position[locale]} · {job.organization}
              </h3>
              {job.location && (
                <p className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin size={16} />
                  {job.location[locale]}
                </p>
              )}
              <p>{job.description[locale]}</p>
              <Notes items={job.contributions} title={t.contributions} locale={locale} />
              {!!job.stack?.length && <Badges items={job.stack} />}
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function EducationSection({ locale, index }: { locale: Locale; index: number }) {
  if (!education.length) return null;
  const t = dictionaries[locale];
  return (
    <Section title={t.education} id="education" index={index}>
      <ol className="timeline">
        {education.map((school) => (
          <li key={school.university + school.program.id}>
            <GraduationCap aria-hidden="true" />
            <Reveal className="space-y-3">
              {school.period && (
                <p className="font-mono text-sm text-accent-ink">{school.period[locale]}</p>
              )}
              <h3>{school.university}</h3>
              <p className="text-muted-foreground">{school.program[locale]}</p>
              {school.gpa && (
                <p>
                  {t.gpa} · {school.gpa}
                </p>
              )}
              <Notes items={school.activities} title={t.activities} locale={locale} />
              <Notes items={school.achievements} title={t.achievements} locale={locale} />
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
