import { dictionaries } from "@/i18n/dictionary";
import { getLocale } from "@/i18n/locale";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export async function generateMetadata() {
  return { title: dictionaries[await getLocale()].missing, robots: { index: false } };
}

export default async function NotFound() {
  const t = dictionaries[await getLocale()];
  return (
    <div className="shell flex min-h-[80svh] flex-col items-start justify-center gap-6 pt-24">
      <p className="greeting">404</p>
      <h1 className="text-4xl font-semibold tracking-tight md:text-6xl">{t.missing}</h1>
      <Button asChild>
        <Link href="/">
          <ArrowLeft />
          {t.returnHome}
        </Link>
      </Button>
    </div>
  );
}
