import type { Metadata } from "next";
import { dictionaries } from "@/i18n/dictionary";
import type { Locale, Project } from "@/types/portfolio";
import { displayName, profile } from "@/data/profile";
import { education } from "@/data/education";

export const baseUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL
      : "http://localhost:3000"),
);

export function metadataFor(locale: Locale, project?: Project): Metadata {
  const name = displayName(locale);
  const title = project
    ? project.title + " | " + name
    : name + " | " + dictionaries[locale].pageTitle;
  const description = project?.summary[locale] ?? profile.introduction[locale];
  const url = project ? "/projects/" + project.slug : "/";
  const image = "/og?lang=" + locale + (project ? "&project=" + project.slug : "");
  return {
    metadataBase: baseUrl,
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      title,
      description,
      url,
      locale: locale === "id" ? "id_ID" : "en_US",
      siteName: name,
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export function personData(locale: Locale) {
  const social = [profile.github, profile.linkedin].filter(Boolean);
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.fullName || undefined,
    url: baseUrl.href,
    description: profile.introduction[locale],
    image: profile.photo ? new URL(profile.photo, baseUrl).href : undefined,
    affiliation: education[0]
      ? { "@type": "CollegeOrUniversity", name: education[0].university }
      : undefined,
    knowsAbout: profile.interests.map((label) => label[locale]),
    sameAs: social.length ? social : undefined,
  }).replace(/</g, "\\u003c");
}
