const STORAGE_KEY = "portfolio-search-history";
const MAX_HISTORY = 8;

export function getSearchHistory(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

export function addToSearchHistory(query: string) {
  const q = query.trim();
  if (!q || typeof window === "undefined") return;
  const history = getSearchHistory().filter((h) => h !== q);
  history.unshift(q);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(history.slice(0, MAX_HISTORY)));
}

export function clearSearchHistory() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(STORAGE_KEY);
}
