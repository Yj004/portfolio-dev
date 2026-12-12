type GoogleLogoProps = {
  size?: "large" | "small";
  className?: string;
};

/** Google logo palette — exact brand colors */
const GOOGLE_COLORS = {
  blue: "#4285F4",
  red: "#EA4335",
  yellow: "#FBBC04",
  green: "#34A853",
} as const;

/** Yashjeet — 8 letters, Google-style color rhythm */
const letters = [
  { char: "Y", color: GOOGLE_COLORS.blue },
  { char: "a", color: GOOGLE_COLORS.red },
  { char: "s", color: GOOGLE_COLORS.yellow },
  { char: "h", color: GOOGLE_COLORS.blue },
  { char: "j", color: GOOGLE_COLORS.green },
  { char: "e", color: GOOGLE_COLORS.red },
  { char: "e", color: GOOGLE_COLORS.yellow },
  { char: "t", color: GOOGLE_COLORS.blue },
];

export function GoogleLogo({ size = "large", className = "" }: GoogleLogoProps) {
  const isLarge = size === "large";

  return (
    <div
      className={`select-none ${className}`}
      aria-label="Yashjeet"
    >
      <h1
        className={[
          "google-wordmark inline-flex items-baseline",
          isLarge ? "google-wordmark-lg" : "google-wordmark-sm",
        ].join(" ")}
      >
        {letters.map((l, i) => (
          <span
            key={`${l.char}-${i}`}
            className="google-wordmark-letter"
            style={{ color: l.color }}
          >
            {l.char}
          </span>
        ))}
      </h1>
      {isLarge && (
        <p className="mt-4 text-center text-[13px] text-[#80868b] font-normal tracking-normal font-sans">
          AI Mode · Portfolio Search
        </p>
      )}
    </div>
  );
}
