const CORRECTIONS: Record<string, string> = {
  aromapureair: "aromapureair",
  aromahpureair: "aromahpureair mobile app",
  aromapure: "aromapureair",
  commercos: "commerceos",
  commerce: "commerceos project",
  onesan: "onescan",
  onescaan: "onescan",
  longway: "longway india experience",
  ava: "ava international experience",
  resum: "resume pdf",
  resume: "resume pdf",
  cv: "resume pdf",
  hire: "contact email",
  email: "contact email",
  pythonn: "python",
  fastpi: "fastapi",
  gcp: "gcp backend experience",
};

export function getDidYouMean(query: string): string | null {
  const q = query.toLowerCase().trim();
  if (!q || q.length < 3) return null;

  if (CORRECTIONS[q]) return CORRECTIONS[q];

  for (const [typo, fix] of Object.entries(CORRECTIONS)) {
    if (levenshtein(q, typo) <= 2 && Math.abs(q.length - typo.length) <= 2) {
      return fix;
    }
  }

  return null;
}

function levenshtein(a: string, b: string): number {
  const matrix: number[][] = [];
  for (let i = 0; i <= b.length; i++) matrix[i] = [i];
  for (let j = 0; j <= a.length; j++) matrix[0][j] = j;
  for (let i = 1; i <= b.length; i++) {
    for (let j = 1; j <= a.length; j++) {
      matrix[i][j] =
        b[i - 1] === a[j - 1]
          ? matrix[i - 1][j - 1]
          : Math.min(matrix[i - 1][j - 1], matrix[i][j - 1], matrix[i - 1][j]) + 1;
    }
  }
  return matrix[b.length][a.length];
}
