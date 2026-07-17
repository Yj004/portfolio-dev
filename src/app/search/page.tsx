import { Suspense } from "react";
import { SearchResultsPage } from "@/components/SearchResultsPage";

// Keep search as a static shell; query handling is fully client-side via useSearchParams
export const dynamic = "force-static";

function SearchFallback() {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <div className="flex items-center gap-3 text-[#5f6368]">
        <div className="h-5 w-5 rounded-full border-2 border-[#4285F4] border-t-transparent animate-spin" />
        Searching portfolio...
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<SearchFallback />}>
      <SearchResultsPage />
    </Suspense>
  );
}
