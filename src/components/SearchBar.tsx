"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Clock, Search, Sparkles, X } from "lucide-react";
import { getAutocompleteSuggestions } from "@/lib/autocomplete";
import { addToSearchHistory, getSearchHistory } from "@/lib/search-history";
import { AiModeBadge } from "@/components/AiModeBadge";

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

  useEffect(() => {
    setQuery(defaultValue);
  }, [defaultValue]);

  useEffect(() => {
    if (variant === "home" && pathname === "/") {
      setQuery("");
      setOpen(false);
      setActiveIndex(-1);
    }
  }, [pathname, variant]);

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
      router.push("/result/profile-main");
      return;
    }

    if (!trimmed) {
      inputRef.current?.focus();
      return;
    }

    addToSearchHistory(trimmed);
    const href = `/search?q=${encodeURIComponent(trimmed)}`;

    if (pathname === "/search") {
      router.replace(href);
      router.refresh();
    } else {
      router.push(href);
    }
  };

  const currentInputValue = () => inputRef.current?.value ?? query;

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (activeIndex >= 0 && suggestions[activeIndex]) {
      pickSuggestion(suggestions[activeIndex]);
      return;
    }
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
        isHeader ? "flex-1 min-w-0 max-w-[720px]" : "max-w-[680px] mx-auto",
      ].join(" ")}
    >
      <form onSubmit={onSubmit} role="search">
        <div
          className={[
            "g-search-shell flex items-center gap-2.5 bg-white rounded-full px-4 transition-all duration-200",
            isHeader ? "h-12" : "h-[52px] sm:h-[56px]",
            open || showDropdown
              ? "g-search-shell-active"
              : "border border-[#e3e3e3] hover:border-transparent hover:shadow-[0_2px_8px_1px_rgba(64,60,67,.16)]",
          ].join(" ")}
        >
          <Search size={18} className="shrink-0 text-[#9aa0a6]" aria-hidden />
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
            placeholder="Ask about AromaPure AI, CommerceOS, RAG, skills..."
            className="flex-1 min-w-0 bg-transparent text-[16px] text-[#1f1f1f] outline-none placeholder:text-[#9aa0a6]"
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
              className="p-1.5 rounded-full hover:bg-[#f1f3f4] text-[#70757a] cursor-pointer"
              aria-label="Clear"
            >
              <X size={16} />
            </button>
          )}
          <div className="hidden sm:block h-6 w-px bg-[#e8eaed]" />
          <button
            type="submit"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#e8f0fe] to-[#f3e8ff] px-3 py-1.5 text-[12px] font-medium text-[#1a73e8] hover:brightness-[0.98] cursor-pointer transition"
            aria-label="Search in AI Mode"
          >
            <Sparkles size={13} className="text-[#7b61ff]" />
            AI Mode
          </button>
        </div>

        {!isHeader && (
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <button
              type="submit"
              className="g-btn-soft"
            >
              Portfolio Search
            </button>
            <button
              type="button"
              onClick={() => navigate(currentInputValue(), true)}
              className="g-btn-soft inline-flex items-center gap-1.5"
            >
              <Sparkles size={14} className="text-[#7b61ff]" />
              AI Overview
            </button>
          </div>
        )}
      </form>

      {showDropdown && (
        <ul
          id="search-suggestions"
          className="absolute top-[calc(100%+6px)] left-0 right-0 py-3 bg-white rounded-[24px] border border-[#e8eaed] shadow-[0_4px_24px_rgba(60,64,67,0.14)] z-50 max-h-80 overflow-y-auto"
          role="listbox"
        >
          {!query.trim() && history.length > 0 && (
            <li className="px-5 py-1.5 text-[11px] font-medium text-[#80868b] flex items-center gap-2">
              Recent
            </li>
          )}
          {query.trim() && (
            <li className="px-5 pb-2">
              <AiModeBadge label="AI Mode suggestions" />
            </li>
          )}
          {suggestions.map((s, i) => (
            <li key={`${s}-${i}`} role="option" aria-selected={i === activeIndex}>
              <button
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => pickSuggestion(s)}
                className={[
                  "w-full flex items-center gap-3 px-5 py-2.5 text-[15px] text-left transition-colors cursor-pointer",
                  i === activeIndex
                    ? "bg-[#f0f4ff] text-[#1a73e8]"
                    : "text-[#1f1f1f] hover:bg-[#f8f9fa]",
                ].join(" ")}
              >
                {!query.trim() ? (
                  <Clock size={15} className="text-[#9aa0a6] shrink-0" />
                ) : (
                  <Search size={15} className="text-[#9aa0a6] shrink-0" />
                )}
                <span className="truncate">{s}</span>
              </button>
            </li>
          ))}
        </ul>
      )}

      {!isHeader && (
        <p className="mt-5 text-center text-xs text-[#80868b]">
          Press{" "}
          <kbd className="px-1.5 py-0.5 rounded-md border border-[#e3e3e3] bg-[#f8f9fa] font-mono text-[10px]">
            /
          </kbd>{" "}
          to focus · powered by AI Mode
        </p>
      )}
    </div>
  );
}
