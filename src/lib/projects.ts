import { projects } from "@/data/portfolio";

export function getProjectBySlug(slug: string) {
  return projects.find((p) => p.slug === slug) ?? null;
}

export function getProjectByResultId(resultId: string) {
  const slug = resultId.replace("proj-", "");
  return getProjectBySlug(slug);
}

export function projectLivePath(slug: string) {
  return `/project/${slug}`;
}
