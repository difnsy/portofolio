import { FaGithub, FaLinkedinIn, FaWhatsapp } from "react-icons/fa6";
import { Mail } from "lucide-react";
import { profile } from "@/data/profile";

export function Socials({
  includeEmail = false,
  withLabels = false,
}: {
  includeEmail?: boolean;
  withLabels?: boolean;
}) {
  const links = [
    { href: profile.github, label: "GitHub", Icon: FaGithub },
    { href: profile.linkedin, label: "LinkedIn", Icon: FaLinkedinIn },
    {
      href: profile.whatsapp ? "https://wa.me/" + profile.whatsapp.replace(/\D/g, "") : undefined,
      label: "WhatsApp",
      Icon: FaWhatsapp,
    },
    {
      href: includeEmail && profile.email ? "mailto:" + profile.email : undefined,
      label: "Email",
      Icon: Mail,
    },
  ].filter((link) => link.href);
  if (!links.length) return null;
  return (
    <div className="socials flex flex-wrap gap-2">
      {links.map(({ href, label, Icon }) => (
        <a
          key={label}
          href={href}
          aria-label={label}
          className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 text-muted-foreground transition-colors hover:text-accent-ink"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Icon aria-hidden="true" size={19} />
          {withLabels && <span className="mr-3 text-sm">{label}</span>}
        </a>
      ))}
    </div>
  );
}
