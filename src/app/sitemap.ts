import type { MetadataRoute } from "next";
import { projects } from "@/data/portfolio";
import { getAllResultIds } from "@/lib/search";
import { getAllSkillSlugs } from "@/lib/skill-blueprints";

const BASE_URL = "https://www.yashjeet.space";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/search`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
  ];

  const skillRoutes: MetadataRoute.Sitemap = getAllSkillSlugs().map((slug) => ({
    url: `${BASE_URL}/skill/${slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  const projectRoutes: MetadataRoute.Sitemap = projects
    .filter((p) => "deployUrl" in p && Boolean(p.deployUrl))
    .map((p) => ({
      url: `${BASE_URL}/project/${p.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
    }));

  const resultRoutes: MetadataRoute.Sitemap = getAllResultIds().map((id) => ({
    url: `${BASE_URL}/result/${id}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: id.startsWith("proj-") || id === "profile-main" ? 0.9 : 0.7,
  }));

  return [...staticRoutes, ...skillRoutes, ...projectRoutes, ...resultRoutes];
}
