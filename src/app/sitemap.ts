import type { MetadataRoute } from "next";
import { content } from "@/content";
import { projectPath, siteConfig } from "@/site-config";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const { origin } = siteConfig;
  if (!origin) return [];
  return ["/", ...content.projects.map(({ slug }) => projectPath(slug))].map((path) => ({ url: new URL(path, origin).href }));
}
