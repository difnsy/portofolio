import localFont from "next/font/local";
import type { ReactNode } from "react";
import { Providers } from "@/providers/providers";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Brand } from "@/components/shared/brand";
import { getLocale } from "@/i18n/locale";
import { dictionaries } from "@/i18n/dictionary";
import { profile } from "@/data/profile";
import { experiences } from "@/data/experience";
import "./globals.css";

const GeistSans = localFont({
  src: "../../node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-geist-sans",
});
const GeistMono = localFont({
  src: "../../node_modules/@fontsource-variable/geist-mono/files/geist-mono-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-geist-mono",
});

export default async function RootLayout({ children }: { children: ReactNode }) {
  const locale = await getLocale();
  const {
    home,
    about,
    experience,
    projects,
    contact,
    menu,
    close,
    language,
    navigation,
    cv,
    light,
    dark,
    skip,
  } = dictionaries[locale];
  return (
    <html
      lang={locale}
      data-scroll-behavior="smooth"
      className={GeistSans.variable + " " + GeistMono.variable}
      suppressHydrationWarning
    >
      <body id="top">
        <Providers>
          <a href="#main" className="skip">
            {skip}
          </a>
          <Header
            labels={{
              home,
              about,
              experience,
              projects,
              contact,
              menu,
              close,
              language,
              navigation,
              cv,
              light,
              dark,
            }}
            locale={locale}
            hasExperience={!!experiences.length}
            cv={profile.cv}
            brand={<Brand />}
          />
          <main id="main">{children}</main>
          <Footer locale={locale} />
        </Providers>
      </body>
    </html>
  );
}
