"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo } from "react";
import { Sparkles } from "lucide-react";
import { GoogleLogo } from "@/components/GoogleLogo";
import { SearchBar } from "@/components/SearchBar";
import { KnowledgePanel } from "@/components/KnowledgePanel";
import { AiOverviewCard } from "@/components/AiOverviewCard";
import { AiModeBadge } from "@/components/AiModeBadge";
import { getDidYouMean } from "@/lib/spellcheck";
import { searchPortfolio, type SearchTab } from "@/lib/search";

const tabs: { id: SearchTab; label: string }[] = [
  { id: "all", label: "All" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
];

function highlightSnippet(text: string, query: string) {
  if (!query.trim()) return text;
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  let result = text;
  for (const term of terms) {
    const regex = new RegExp(`(${term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi");
    result = result.replace(regex, "|||$1|||");
  }
  const parts = result.split("|||");
  return parts.map((part, i) => {
    const isMatch = terms.some((t) => part.toLowerCase() === t);
    return isMatch ? (
      <mark key={i} className="bg-transparent font-semibold text-[#1f1f1f]">
        {part}
      </mark>
    ) : (
      <span key={i}>{part}</span>
    );
  });
}

export function SearchResultsPage() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") ?? "";
  const tab = (searchParams.get("tab") as SearchTab) ?? "all";
  const isLucky = searchParams.get("lucky") === "1";

  const { results, timeMs } = useMemo(
    () => searchPortfolio(query, tab),
    [query, tab]
  );

  const didYouMean = useMemo(() => getDidYouMean(query), [query]);

  const tabHref = (tabId: SearchTab) => {
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    if (tabId !== "all") params.set("tab", tabId);
    return `/search?${params.toString()}`;
  };

  const showAiOverview =
    tab === "all" &&
    results.length > 0 &&
    (!query.trim() ||
      /yashjeet|ai engineer|aromapure|commerceos|experience|profile|about|who/i.test(
        query
      ));

  return (
    <div className="min-h-screen bg-white">
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-[#e8eaed]">
        <div className="flex items-center gap-4 sm:gap-6 px-4 sm:px-6 pt-3.5 pb-2 max-w-[1200px] mx-auto">
          <Link href="/" className="shrink-0 pt-1 cursor-pointer">
            <GoogleLogo size="small" />
          </Link>
          <SearchBar
            key={`search-${query}-${tab}`}
            defaultValue={query}
            variant="header"
            autoFocus={false}
          />
        </div>

        <nav className="flex gap-1 px-4 sm:px-6 max-w-[1200px] mx-auto overflow-x-auto">
          <Link
            href={tabHref("all")}
            className={[
              "inline-flex items-center gap-1.5 px-3 py-3 text-sm whitespace-nowrap border-b-[3px] transition-colors",
              tab === "all"
                ? "border-[#1a73e8] text-[#1a73e8] font-medium"
                : "border-transparent text-[#444746] hover:text-[#1f1f1f]",
            ].join(" ")}
          >
            <Sparkles size={13} className={tab === "all" ? "text-[#7b61ff]" : "text-[#9aa0a6]"} />
            AI Mode
          </Link>
          {tabs
            .filter((t) => t.id !== "all")
            .map((t) => (
              <Link
                key={t.id}
                href={tabHref(t.id)}
                className={[
                  "px-3 py-3 text-sm whitespace-nowrap border-b-[3px] transition-colors",
                  tab === t.id
                    ? "border-[#1a73e8] text-[#1a73e8] font-medium"
                    : "border-transparent text-[#444746] hover:text-[#1f1f1f]",
                ].join(" ")}
              >
                {t.label}
              </Link>
            ))}
        </nav>
      </header>

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-5 flex flex-col lg:flex-row gap-8">
        <main key={`results-${query}-${tab}`} className="flex-1 min-w-0 max-w-[700px]">
          {didYouMean && didYouMean !== query.toLowerCase().trim() && (
            <p className="text-sm text-[#1f1f1f] mb-4">
              Did you mean:{" "}
              <Link
                href={`/search?q=${encodeURIComponent(didYouMean)}`}
                className="text-[#1a73e8] hover:underline font-medium"
              >
                {didYouMean}
              </Link>
              ?
            </p>
          )}

          <div className="flex flex-wrap items-center gap-2 mb-4">
            <p className="text-sm text-[#80868b]">
              About {results.length.toLocaleString()} results (
              {(timeMs / 1000).toFixed(2)} seconds)
              {isLucky && <span className="ml-2 text-[#1a73e8]">· Feeling lucky</span>}
            </p>
            <AiModeBadge />
          </div>

          {showAiOverview && (
            <div className="mb-7">
              <AiOverviewCard compact />
            </div>
          )}

          {results.length === 0 ? (
            <div className="py-8">
              <p className="text-[#1f1f1f] text-lg mb-2">
                Your search - <strong>{query}</strong> - did not match any documents.
              </p>
              {didYouMean && (
                <p className="text-sm mb-4">
                  Did you mean:{" "}
                  <Link href={`/search?q=${encodeURIComponent(didYouMean)}`} className="text-[#1a73e8] hover:underline">
                    {didYouMean}
                  </Link>
                </p>
              )}
              <ul className="mt-2 text-sm text-[#444746] list-disc pl-5 space-y-1">
                <li>Try &quot;aromapure ai&quot;, &quot;commerceos&quot;, or &quot;rag&quot;</li>
                <li>Press / to focus the search bar</li>
              </ul>
            </div>
          ) : (
            <ol className="space-y-8">
              {results.map((result) => (
                <li key={result.id} className="group">
                  <div className="flex items-center gap-2.5 mb-1.5">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#f1f3f4] text-[10px] font-semibold text-[#444746] uppercase tracking-wide">
                      {result.category.slice(0, 2)}
                    </span>
                    <cite className="text-sm text-[#444746] not-italic truncate">
                      {result.displayUrl.split(" › ")[0]}
                    </cite>
                  </div>
                  <Link
                    href={`/result/${result.id}${query ? `?q=${encodeURIComponent(query)}` : ""}`}
                    className="block"
                  >
                    <h3 className="text-[20px] text-[#1a0dab] group-hover:underline leading-snug line-clamp-2 tracking-tight">
                      {result.title}
                    </h3>
                  </Link>
                  <p className="text-sm text-[#006621] truncate mt-0.5">
                    {result.displayUrl}
                  </p>
                  <p className="text-sm text-[#444746] mt-1.5 leading-relaxed line-clamp-3">
                    {highlightSnippet(result.snippet, query)}
                  </p>
                </li>
              ))}
            </ol>
          )}
        </main>

        <aside className="w-full lg:w-[380px] shrink-0">
          <KnowledgePanel query={query} />
          <p className="mt-3 text-xs text-[#80868b] text-center">
            Knowledge panel · AI Mode index
          </p>
        </aside>
      </div>
    </div>
  );
}
