import { Mail } from "lucide-react";
import { profile } from "@/data/profile";
import type { Locale } from "@/types/portfolio";
import { dictionaries } from "@/i18n/dictionary";
import { Socials } from "../shared/socials";
import { CopyEmail } from "../shared/copy-email";
import { Button } from "../ui/button";
import { Reveal } from "../animations/reveal";

export function Contact({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];
  const { email, github, linkedin, whatsapp } = profile;
  return (
    <section id="contact" aria-labelledby="contact-title" className="shell section contact">
      <Reveal>
        <p className="greeting">{t.contact}</p>
        <h2 id="contact-title">
          {t.collaboration.slice(0, -1)}
          <span className="text-accent">.</span>
        </h2>
        {email && (
          <div className="my-6 flex flex-wrap items-center gap-4">
            <Button asChild>
              <a href={"mailto:" + email}>
                <Mail />
                {t.send}
              </a>
            </Button>
            <CopyEmail address={email} label={t.copy} success={t.copied} failure={t.copyFailed} />
          </div>
        )}
        <Socials withLabels />
        {!email && !github && !linkedin && !whatsapp && (
          <p className="text-muted-foreground">{t.noContact}</p>
        )}
      </Reveal>
    </section>
  );
}
