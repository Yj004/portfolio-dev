import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { ProjectLiveView } from "@/components/ProjectLiveView";
import { getProjectBySlug } from "@/lib/projects";

function LiveFallback() {
  return (
    <div className="min-h-screen bg-surface flex items-center justify-center">
      <div className="flex items-center gap-3 text-text-secondary">
        <div className="h-5 w-5 rounded-full border-2 border-google-blue border-t-transparent animate-spin" />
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
      <div className="min-h-screen bg-surface flex flex-col items-center justify-center px-6">
        <p className="text-lg text-text-primary">Project not found</p>
        <Link href="/search?q=projects" className="mt-4 text-google-blue hover:underline">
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
