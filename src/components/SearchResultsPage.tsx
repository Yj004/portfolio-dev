"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo } from "react";
import { GoogleLogo } from "@/components/GoogleLogo";
import { SearchBar } from "@/components/SearchBar";
import { KnowledgePanel } from "@/components/KnowledgePanel";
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
      <mark key={i} className="bg-transparent font-medium text-text-primary">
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

  return (
    <div className="min-h-screen bg-white">
      <header className="sticky top-0 z-50 bg-white border-b border-[#ebebeb] pb-0">
        <div className="flex items-center gap-4 sm:gap-6 px-4 sm:px-6 pt-4 pb-2 max-w-[1200px] mx-auto">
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
          {tabs.map((t) => (
            <Link
              key={t.id}
              href={tabHref(t.id)}
              className={[
                "px-3 py-3 text-sm whitespace-nowrap border-b-[3px] transition-colors",
                tab === t.id
                  ? "border-google-blue text-google-blue font-medium"
                  : "border-transparent text-text-secondary hover:text-text-primary",
              ].join(" ")}
            >
              {t.label}
            </Link>
          ))}
        </nav>
      </header>

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-4 flex flex-col lg:flex-row gap-8">
        <main key={`results-${query}-${tab}`} className="flex-1 min-w-0 max-w-[652px]">
          {didYouMean && didYouMean !== query.toLowerCase().trim() && (
            <p className="text-sm text-text-primary mb-4">
              Did you mean:{" "}
              <Link
                href={`/search?q=${encodeURIComponent(didYouMean)}`}
                className="text-google-blue hover:underline font-medium"
              >
                {didYouMean}
              </Link>
              ?
            </p>
          )}

          <p className="text-sm text-text-secondary mb-4">
            About {results.length.toLocaleString()} results ({(timeMs / 1000).toFixed(2)} seconds)
            {isLucky && <span className="ml-2 text-google-blue">· Feeling lucky</span>}
          </p>

          {results.length === 0 ? (
            <div className="py-8">
              <p className="text-text-primary text-lg mb-2">
                Your search - <strong>{query}</strong> - did not match any documents.
              </p>
              {didYouMean && (
                <p className="text-sm mb-4">
                  Did you mean:{" "}
                  <Link href={`/search?q=${encodeURIComponent(didYouMean)}`} className="text-google-blue hover:underline">
                    {didYouMean}
                  </Link>
                </p>
              )}
              <ul className="mt-2 text-sm text-text-secondary list-disc pl-5 space-y-1">
                <li>Try &quot;resume pdf&quot;, &quot;commerceos&quot;, or &quot;onescan&quot;</li>
                <li>Press / to focus the search bar</li>
              </ul>
            </div>
          ) : (
            <ol className="space-y-7">
              {results.map((result) => (
                <li key={result.id}>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="flex h-[26px] w-[26px] items-center justify-center rounded-full bg-surface-variant text-[10px] font-medium text-text-secondary uppercase">
                      {result.category.slice(0, 2)}
                    </span>
                    <cite className="text-sm text-text-primary not-italic truncate">
                      {result.displayUrl.split(" › ")[0]}
                    </cite>
                  </div>
                  <Link
                    href={`/result/${result.id}${query ? `?q=${encodeURIComponent(query)}` : ""}`}
                    className="block group"
                  >
                    <h3 className="text-xl text-[#1a0dab] group-hover:underline leading-snug line-clamp-2">
                      {result.title}
                    </h3>
                  </Link>
                  <p className="text-sm text-[#006621] truncate mt-0.5">
                    {result.displayUrl}
                  </p>
                  <p className="text-sm text-text-secondary mt-1 leading-relaxed line-clamp-3">
                    {highlightSnippet(result.snippet, query)}
                  </p>
                </li>
              ))}
            </ol>
          )}
        </main>

        <aside className="w-full lg:w-[380px] shrink-0">
          <KnowledgePanel query={query} />
          <p className="mt-3 text-xs text-text-tertiary text-center">
            Knowledge panel · Portfolio index
          </p>
        </aside>
      </div>
    </div>
  );
}
