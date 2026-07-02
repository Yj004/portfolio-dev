"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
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
  const inputRef = useRef<HTMLInputElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState(defaultValue);
  const [focused, setFocused] = useState(false);
  const [open, setOpen] = useState(false);
  const [history, setHistory] = useState<string[]>([]);
  const [activeIndex, setActiveIndex] = useState(-1);

  useEffect(() => {
    setQuery(defaultValue);
  }, [defaultValue]);

  useEffect(() => {
    if (focused) setHistory(getSearchHistory());
  }, [focused]);

  const suggestions = query.trim()
    ? getAutocompleteSuggestions(query)
    : history;

  const showDropdown = open && focused && suggestions.length > 0;

  const navigate = (q: string, lucky = false) => {
    const trimmed = q.trim() || "yashjeet singh software engineer";
    addToSearchHistory(trimmed);
    setOpen(false);
    if (lucky) {
      router.push("/result/profile-main");
      return;
    }
    router.push(`/search?q=${encodeURIComponent(trimmed)}`);
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    navigate(query);
  };

  const pickSuggestion = (s: string) => {
    setQuery(s);
    navigate(s);
  };

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (!showDropdown) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => Math.min(i + 1, suggestions.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter" && activeIndex >= 0) {
      e.preventDefault();
      pickSuggestion(suggestions[activeIndex]);
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  };

  const isHeader = variant === "header";

  return (
    <div ref={wrapRef} className={`relative w-full ${isHeader ? "max-w-[584px]" : "max-w-[584px] mx-auto"}`}>
      <form onSubmit={onSubmit}>
        <div
          className={[
            "flex items-center gap-3 bg-surface border border-outline rounded-full px-4 transition-shadow",
            isHeader ? "h-11" : "h-[46px] sm:h-[50px]",
            focused
              ? "shadow-[0_2px_8px_1px_rgba(64,60,67,.24)] border-transparent"
              : "hover:shadow-[0_1px_6px_rgba(32,33,36,.28)] hover:border-transparent",
          ].join(" ")}
        >
          <Search size={20} className="shrink-0 text-text-tertiary" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setOpen(true);
              setActiveIndex(-1);
            }}
            onFocus={() => {
              setFocused(true);
              setOpen(true);
            }}
            onBlur={() => setFocused(false)}
            onKeyDown={onKeyDown}
            autoFocus={autoFocus}
            placeholder="Search portfolio..."
            className="flex-1 bg-transparent text-base text-text-primary outline-none placeholder:text-text-tertiary"
            aria-label="Search"
            aria-expanded={showDropdown}
            aria-autocomplete="list"
            role="combobox"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                inputRef.current?.focus();
              }}
              className="p-1 rounded-full hover:bg-surface-variant text-text-secondary"
              aria-label="Clear"
            >
              <X size={18} />
            </button>
          )}
          <button
            type="button"
            className="p-1 rounded-full hover:bg-surface-variant text-google-blue hidden sm:block"
            aria-label="Voice search"
            onClick={() => navigate(query)}
          >
            <Mic size={20} />
          </button>
        </div>

        {!isHeader && (
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <button
              type="submit"
              className="px-5 py-2.5 text-sm text-text-primary bg-surface-variant border border-transparent rounded hover:border-outline hover:shadow-sm"
            >
              Portfolio Search
            </button>
            <button
              type="button"
              onClick={() => navigate(query, true)}
              className="px-5 py-2.5 text-sm text-text-primary bg-surface-variant border border-transparent rounded hover:border-outline hover:shadow-sm"
            >
              I&apos;m Feeling Lucky
            </button>
          </div>
        )}
      </form>

      {showDropdown && (
        <ul
          className="absolute top-full left-0 right-0 mt-1 py-2 bg-surface rounded-lg border border-outline google-shadow-2 z-50 max-h-72 overflow-y-auto"
          role="listbox"
        >
          {!query.trim() && history.length > 0 && (
            <li className="px-4 py-1.5 text-[10px] font-medium uppercase tracking-wide text-text-tertiary">
              Recent searches
            </li>
          )}
          {suggestions.map((s, i) => (
            <li key={s} role="option" aria-selected={i === activeIndex}>
              <button
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => pickSuggestion(s)}
                className={[
                  "w-full flex items-center gap-3 px-4 py-2.5 text-sm text-left transition-colors",
                  i === activeIndex ? "bg-google-blue-light text-google-blue" : "text-text-primary hover:bg-surface-variant",
                ].join(" ")}
              >
                {!query.trim() ? (
                  <Clock size={14} className="text-text-tertiary shrink-0" />
                ) : (
                  <Search size={14} className="text-text-tertiary shrink-0" />
                )}
                <span className="truncate">{s}</span>
              </button>
            </li>
          ))}
        </ul>
      )}

      {!isHeader && (
        <p className="mt-4 text-center text-xs text-text-tertiary">
          Press <kbd className="px-1.5 py-0.5 rounded border border-outline bg-surface-variant font-mono text-[10px]">/</kbd> to focus search
        </p>
      )}
    </div>
  );
}
