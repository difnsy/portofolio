import { cookies } from "next/headers";
import type { Locale } from "@/types/portfolio";

export async function getLocale(): Promise<Locale> {
  return (await cookies()).get("locale")?.value === "en" ? "en" : "id";
}
