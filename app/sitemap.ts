import type { MetadataRoute } from "next";
import { projectCases } from "@/lib/project-cases";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", ...projectCases.map(project => `/projects/${project.slug}`)].map(path => ({
    url: new URL(path, "https://ssswdev-portfolio.vercel.app").href,
  }));
}
