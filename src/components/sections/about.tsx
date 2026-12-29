import { CodeXml, GraduationCap, MapPin, Compass, Braces } from "lucide-react";
import { profile } from "@/data/profile";
import { education } from "@/data/education";
import { dictionaries } from "@/i18n/dictionary";
import type { Locale } from "@/types/portfolio";
import { Section } from "../shared/section";
import { Reveal } from "../animations/reveal";

export function About({ locale }: { locale: Locale }) {
  const t = dictionaries[locale],
    school = education[0];
  return (
    <Section id="about" title={t.aboutMe} index={1}>
      <div className="about-grid">
        <Reveal className="bio">
          <p>{profile.biography[locale]}</p>
          {profile.location && (
            <p className="mt-6 flex items-center gap-2 text-base text-muted-foreground">
              <MapPin size={17} />
              {profile.location[locale]}
            </p>
          )}
        </Reveal>
        <div className="bento grid gap-3 sm:grid-cols-2">
          {school && (
            <Reveal className="tile degree sm:col-span-2">
              <GraduationCap />
              <div>
                <span>{school.university}</span>
                <strong>{school.program[locale]}</strong>
              </div>
            </Reveal>
          )}
          <Reveal className="tile" delay={0.07}>
            <Compass />
            <span>{t.career}</span>
            <strong>{profile.goal[locale]}</strong>
          </Reveal>
          <Reveal className="tile" delay={0.14}>
            <CodeXml />
            <span>{t.focus}</span>
            <strong>{profile.focus[locale]}</strong>
          </Reveal>
        </div>
        <Reveal className="interests">
          <h3 className="mb-3 flex items-center gap-2 text-sm text-muted-foreground">
            <Braces size={18} />
            {t.interests}
          </h3>
          <ul className="flex flex-wrap gap-2">
            {profile.interests.map((item) => (
              <li key={item.id} className="badge">
                {item[locale]}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
