import Image from "next/image";
import { ArrowDown, ArrowUpRight, Download, Mouse } from "lucide-react";
import { profile, displayName } from "@/data/profile";
import { dictionaries } from "@/i18n/dictionary";
import type { Locale } from "@/types/portfolio";
import { Button } from "../ui/button";
import { Socials } from "../shared/socials";
import { MonogramArt } from "../shared/monogram-art";
import { InteractiveArt } from "../animations/interactive-art";

export function Hero({ locale }: { locale: Locale }) {
  const t = dictionaries[locale],
    name = displayName(locale);
  return (
    <section id="home" aria-labelledby="hero-title" className="hero">
      <div className="shell hero-shell">
        <div className="hero-grid">
          <div className="hero-text">
            <p className="greeting">{t.greeting}</p>
            <h1 id="hero-title" className={name.length > 12 ? "long-name" : undefined}>
              {name}
              <span className="text-accent">.</span>
            </h1>
            <p className="role">{profile.role[locale]}</p>
            <p className="intro">{profile.introduction[locale]}</p>
            <div className="hero-actions flex flex-wrap gap-3 sm:gap-4">
              <Button asChild>
                <a href="#projects">
                  {t.viewProjects}
                  <ArrowUpRight />
                </a>
              </Button>
              {profile.cv ? (
                <Button variant="outline" asChild>
                  <a href={profile.cv} download>
                    <Download />
                    {t.cv}
                  </a>
                </Button>
              ) : (
                <Button asChild variant="outline">
                  <a href="#about">
                    {t.aboutMe}
                    <ArrowDown />
                  </a>
                </Button>
              )}
            </div>
            <Socials includeEmail />
          </div>
          <InteractiveArt>
            {profile.photo ? (
              <div className="portrait">
                <Image
                  src={profile.photo}
                  alt={name}
                  fill
                  preload
                  fetchPriority="high"
                  sizes="(min-width: 900px) 430px, 80vw"
                  className="object-cover"
                />
              </div>
            ) : (
              <MonogramArt />
            )}
          </InteractiveArt>
        </div>
        <a className="scroll-hint" href="#about">
          <Mouse size={19} strokeWidth={1.5} />
          {t.scroll}
          <ArrowDown size={14} />
        </a>
      </div>
    </section>
  );
}
