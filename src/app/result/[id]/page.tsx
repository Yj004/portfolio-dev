import { Suspense } from "react";
import { ResultDetailPage } from "@/components/ResultDetailPage";
import { getAllResultIds } from "@/lib/search";

export function generateStaticParams() {
  return getAllResultIds().map((id) => ({ id }));
}

// Pre-render all known result pages so production does not need a dynamic server function
export const dynamic = "force-static";
export const dynamicParams = false;

function DetailFallback() {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <div className="flex items-center gap-3 text-[#5f6368]">
        <div className="h-5 w-5 rounded-full border-2 border-[#4285F4] border-t-transparent animate-spin" />
        Loading...
      </div>
    </div>
  );
}

export default async function ResultPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <Suspense fallback={<DetailFallback />}>
      <ResultDetailPage id={id} />
    </Suspense>
  );
}
