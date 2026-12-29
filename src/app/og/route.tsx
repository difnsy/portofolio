import { ImageResponse } from "next/og";
import type { NextRequest } from "next/server";
import { displayName, profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { education } from "@/data/education";
import { dictionaries } from "@/i18n/dictionary";

export function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const locale = params.get("lang") === "en" ? "en" : "id";
  const project = projects.find((entry) => entry.slug === params.get("project"));
  const name = displayName(locale);
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        background: "#0a0a0a",
        color: "#fafafa",
        width: "100%",
        height: "100%",
        padding: 90,
        justifyContent: "center",
      }}
    >
      <div style={{ fontSize: 34, color: "#a5b4fc" }}>
        {[dictionaries[locale].portfolio, project ? name : education[0]?.university]
          .filter(Boolean)
          .join(" / ")}
      </div>
      <div style={{ fontSize: 88, fontWeight: 700, letterSpacing: -4, margin: "26px 0" }}>
        {project?.title ?? name}
      </div>
      <div style={{ fontSize: 38, color: "#c5c5ce" }}>
        {project?.summary[locale] ?? profile.role[locale]}
      </div>
    </div>,
    { width: 1200, height: 630 },
  );
}
