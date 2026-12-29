import { getLocale } from "@/i18n/locale";
import { metadataFor, personData } from "@/lib/metadata";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Skills } from "@/components/sections/skills";
import { ExperienceSection, EducationSection } from "@/components/sections/timeline";
import { Projects } from "@/components/sections/projects";
import { Certificates } from "@/components/sections/certificates";
import { Contact } from "@/components/sections/contact";
import { experiences } from "@/data/experience";
import { education } from "@/data/education";

export async function generateMetadata() {
  return metadataFor(await getLocale());
}

export default async function HomePage() {
  const locale = await getLocale();
  const projectIndex = experiences.length ? 4 : 3;
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: personData(locale) }} />
      <Hero locale={locale} />
      <About locale={locale} />
      <Skills locale={locale} />
      <ExperienceSection locale={locale} index={3} />
      <Projects locale={locale} index={projectIndex} />
      <EducationSection locale={locale} index={projectIndex + 1} />
      <Certificates locale={locale} index={projectIndex + (education.length ? 2 : 1)} />
      <Contact locale={locale} />
    </>
  );
}
