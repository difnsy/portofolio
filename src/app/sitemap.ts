import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { baseUrl } from "@/lib/metadata";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", ...projects.map(({ slug }) => "/projects/" + slug)].map((path) => ({
    url: new URL(path, baseUrl).href,
  }));
}
