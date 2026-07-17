import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { ProjectLiveView } from "@/components/ProjectLiveView";
import { getProjectBySlug } from "@/lib/projects";
import { projects } from "@/data/portfolio";

export function generateStaticParams() {
  return projects
    .filter((p) => "deployUrl" in p && Boolean(p.deployUrl))
    .map((p) => ({ slug: p.slug }));
}

export const dynamic = "force-static";
export const dynamicParams = false;

function LiveFallback() {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <div className="flex items-center gap-3 text-[#5f6368]">
        <div className="h-5 w-5 rounded-full border-2 border-[#4285F4] border-t-transparent animate-spin" />
        Loading project...
      </div>
    </div>
  );
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center px-6">
        <p className="text-lg text-[#202124]">Project not found</p>
        <Link href="/search?q=projects" className="mt-4 text-[#1a73e8] hover:underline">
          ← Back to search
        </Link>
      </div>
    );
  }

  if (!("deployUrl" in project) || !project.deployUrl) {
    redirect(`/result/proj-${slug}`);
  }

  return (
    <Suspense fallback={<LiveFallback />}>
      <ProjectLiveView project={project} />
    </Suspense>
  );
}
