import { Suspense } from "react";
import { ResultDetailPage } from "@/components/ResultDetailPage";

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
