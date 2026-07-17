"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Clock, Mic, Search, X } from "lucide-react";
import { getAutocompleteSuggestions } from "@/lib/autocomplete";
import { addToSearchHistory, getSearchHistory } from "@/lib/search-history";

type SearchBarProps = {
  defaultValue?: string;
  autoFocus?: boolean;
  variant?: "home" | "header";
};

export function SearchBar({
  defaultValue = "",
  autoFocus = false,
  variant = "home",
}: SearchBarProps) {
  const router = useRouter();
  const pathname = usePathname();
  const inputRef = useRef<HTMLInputElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState(defaultValue);
  const [open, setOpen] = useState(false);
  const [history, setHistory] = useState<string[]>([]);
  const [activeIndex, setActiveIndex] = useState(-1);

  // Keep input in sync with URL / parent (fixes stale value after back nav)
  useEffect(() => {
    setQuery(defaultValue);
  }, [defaultValue]);

  // Home: always clear when returning to "/"
  useEffect(() => {
    if (variant === "home" && pathname === "/") {
      setQuery("");
      setOpen(false);
      setActiveIndex(-1);
    }
  }, [pathname, variant]);

  // Fix browser back-forward cache restoring an old input value
  useEffect(() => {
    const onPageShow = (event: PageTransitionEvent) => {
      if (event.persisted) {
        setQuery(variant === "home" ? "" : defaultValue);
        setOpen(false);
        setActiveIndex(-1);
      }
    };
    window.addEventListener("pageshow", onPageShow);
    return () => window.removeEventListener("pageshow", onPageShow);
  }, [defaultValue, variant]);

  const suggestions = query.trim()
    ? getAutocompleteSuggestions(query)
    : history;

  const showDropdown = open && suggestions.length > 0;

  const navigate = (q: string, lucky = false) => {
    const trimmed = q.trim();
    setOpen(false);
    setActiveIndex(-1);

    if (lucky) {
      if (trimmed) addToSearchHistory(trimmed);
      // Land on the profile result page (pre-rendered in production)
      router.push("/result/profile-main");
      return;
    }

    if (!trimmed) {
      inputRef.current?.focus();
      return;
    }

    addToSearchHistory(trimmed);
    const href = `/search?q=${encodeURIComponent(trimmed)}`;

    // Same route + new query: replace + refresh so production doesn't keep old results
    if (pathname === "/search") {
      router.replace(href);
      router.refresh();
    } else {
      router.push(href);
    }
  };

  const currentInputValue = () =>
    inputRef.current?.value ?? query;

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (activeIndex >= 0 && suggestions[activeIndex]) {
      pickSuggestion(suggestions[activeIndex]);
      return;
    }
    // Read from DOM so we never submit a stale React state value
    navigate(currentInputValue());
  };

  const pickSuggestion = (s: string) => {
    setQuery(s);
    navigate(s);
  };

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
        setActiveIndex(-1);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      setOpen(false);
      setActiveIndex(-1);
      return;
    }

    if (!showDropdown) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => (i + 1) % suggestions.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => (i <= 0 ? suggestions.length - 1 : i - 1));
    }
  };

  const isHeader = variant === "header";

  return (
    <div
      ref={wrapRef}
      className={[
        "relative w-full",
        isHeader ? "flex-1 min-w-0 max-w-[690px]" : "max-w-[584px] mx-auto",
      ].join(" ")}
    >
      <form onSubmit={onSubmit} role="search">
        <div
          className={[
            "flex items-center gap-3 bg-white border border-[#dfe1e5] rounded-full px-4 transition-shadow",
            isHeader ? "h-11" : "h-[46px] sm:h-[50px]",
            open
              ? "shadow-[0_2px_8px_1px_rgba(64,60,67,.24)] border-transparent"
              : "hover:shadow-[0_1px_6px_rgba(32,33,36,.28)] hover:border-transparent",
          ].join(" ")}
        >
          <Search size={20} className="shrink-0 text-[#9aa0a6]" aria-hidden />
          <input
            ref={inputRef}
            type="text"
            name="q"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setOpen(true);
              setActiveIndex(-1);
            }}
            onFocus={() => {
              setHistory(getSearchHistory());
              setOpen(true);
            }}
            onKeyDown={onKeyDown}
            autoFocus={autoFocus}
            autoComplete="off"
            spellCheck={false}
            placeholder="Search portfolio..."
            className="flex-1 min-w-0 bg-transparent text-base text-[#202124] outline-none placeholder:text-[#9aa0a6]"
            aria-label="Search"
            aria-expanded={showDropdown}
            aria-autocomplete="list"
            aria-controls="search-suggestions"
            role="combobox"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setOpen(true);
                setActiveIndex(-1);
                inputRef.current?.focus();
              }}
              className="p-1 rounded-full hover:bg-[#f1f3f4] text-[#70757a] cursor-pointer"
              aria-label="Clear"
            >
              <X size={18} />
            </button>
          )}
          <button
            type="button"
            className="p-1 rounded-full hover:bg-[#f1f3f4] text-[#4285f4] hidden sm:flex cursor-pointer"
            aria-label="Search"
            onClick={() => navigate(currentInputValue())}
          >
            <Mic size={20} />
          </button>
        </div>

        {!isHeader && (
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <button
              type="submit"
              className="px-5 py-2.5 text-sm text-[#3c4043] bg-[#f8f9fa] border border-transparent rounded hover:border-[#dadce0] hover:shadow-sm cursor-pointer"
            >
              Portfolio Search
            </button>
            <button
              type="button"
              onClick={() => navigate(currentInputValue(), true)}
              className="px-5 py-2.5 text-sm text-[#3c4043] bg-[#f8f9fa] border border-transparent rounded hover:border-[#dadce0] hover:shadow-sm cursor-pointer"
            >
              I&apos;m Feeling Lucky
            </button>
          </div>
        )}
      </form>

      {showDropdown && (
        <ul
          id="search-suggestions"
          className="absolute top-full left-0 right-0 mt-1 py-2 bg-white rounded-lg border border-[#dadce0] google-shadow-2 z-50 max-h-72 overflow-y-auto"
          role="listbox"
        >
          {!query.trim() && history.length > 0 && (
            <li className="px-4 py-1.5 text-[10px] font-medium uppercase tracking-wide text-[#70757a]">
              Recent searches
            </li>
          )}
          {suggestions.map((s, i) => (
            <li key={`${s}-${i}`} role="option" aria-selected={i === activeIndex}>
              <button
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => pickSuggestion(s)}
                className={[
                  "w-full flex items-center gap-3 px-4 py-2.5 text-sm text-left transition-colors cursor-pointer",
                  i === activeIndex
                    ? "bg-[#e8f0fe] text-[#1a73e8]"
                    : "text-[#202124] hover:bg-[#f1f3f4]",
                ].join(" ")}
              >
                {!query.trim() ? (
                  <Clock size={14} className="text-[#9aa0a6] shrink-0" />
                ) : (
                  <Search size={14} className="text-[#9aa0a6] shrink-0" />
                )}
                <span className="truncate">{s}</span>
              </button>
            </li>
          ))}
        </ul>
      )}

      {!isHeader && (
        <p className="mt-4 text-center text-xs text-[#70757a]">
          Press{" "}
          <kbd className="px-1.5 py-0.5 rounded border border-[#dadce0] bg-[#f8f9fa] font-mono text-[10px]">
            /
          </kbd>{" "}
          to focus search
        </p>
      )}
    </div>
  );
}
