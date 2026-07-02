import type { projects } from "@/data/portfolio";

export type Project = (typeof projects)[number];

const MOBILE_WIDTH = 390;
const MOBILE_HEIGHT = 844;

type ProjectFrameProps = {
  project: Project;
  variant?: "preview" | "live";
  interactive?: boolean;
  expanded?: boolean;
};

export function ProjectFrame({
  project,
  variant = "live",
  interactive = true,
  expanded = false,
}: ProjectFrameProps) {
  if (project.viewport === "mobile") {
    return (
      <MobilePhoneFrame
        src={project.deployUrl!}
        title={project.name}
        variant={variant}
        interactive={interactive}
        expanded={expanded}
      />
    );
  }

  const height =
    variant === "preview"
      ? "h-[420px]"
      : expanded
        ? "min-h-[calc(100vh-56px)]"
        : "min-h-[calc(100vh-140px)]";

  return (
    <iframe
      src={project.deployUrl!}
      title={`${project.name} live deployment`}
      className={`w-full h-full border-0 ${height}`}
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      loading="lazy"
    />
  );
}

function MobilePhoneFrame({
  src,
  title,
  variant,
  interactive,
  expanded,
}: {
  src: string;
  title: string;
  variant: "preview" | "live";
  interactive: boolean;
  expanded: boolean;
}) {
  const isPreview = variant === "preview";
  const scale = expanded ? 0.92 : isPreview ? 0.55 : 0.78;
  const screenW = Math.round(MOBILE_WIDTH * scale);
  const screenH = Math.round(MOBILE_HEIGHT * scale);
  const bezelPad = Math.round(12 * scale);

  return (
    <div
      className={[
        "flex items-center justify-center w-full",
        isPreview ? "py-4 bg-[#f1f3f4]" : "flex-1 py-8 bg-[#e8eaed]",
        expanded ? "min-h-[calc(100vh-56px)]" : isPreview ? "" : "min-h-[calc(100vh-160px)]",
      ].join(" ")}
    >
      <div className="relative shrink-0" style={{ paddingBottom: isPreview ? 0 : 28 }}>
        <div
          className="relative rounded-[2.5rem] bg-[#1a1a1a] shadow-[0_20px_60px_rgba(0,0,0,0.35)]"
          style={{ padding: bezelPad }}
        >
          <div className="absolute -left-[2px] top-[22%] h-10 w-[3px] rounded-l bg-[#2a2a2a]" />
          <div className="absolute -left-[2px] top-[34%] h-14 w-[3px] rounded-l bg-[#2a2a2a]" />
          <div className="absolute -right-[2px] top-[28%] h-16 w-[3px] rounded-r bg-[#2a2a2a]" />

          <div
            className="relative overflow-hidden rounded-[2rem] bg-white"
            style={{ width: screenW, height: screenH }}
          >
            <div
              className="absolute top-2 left-1/2 -translate-x-1/2 z-10 rounded-full bg-[#1a1a1a]"
              style={{
                height: Math.max(18, 26 * scale),
                width: Math.max(70, 100 * scale),
              }}
            />

            <iframe
              src={src}
              title={title}
              className={[
                "absolute top-0 left-0 border-0 bg-white",
                interactive ? "" : "pointer-events-none",
              ].join(" ")}
              style={{
                width: MOBILE_WIDTH,
                height: MOBILE_HEIGHT,
                transform: `scale(${scale})`,
                transformOrigin: "top left",
              }}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              loading="lazy"
            />
          </div>

          <div
            className="absolute left-1/2 -translate-x-1/2 rounded-full bg-[#555]"
            style={{
              bottom: Math.max(6, bezelPad - 4),
              height: 4,
              width: Math.round(112 * scale),
            }}
          />
        </div>

        {!isPreview && (
          <p className="absolute -bottom-1 left-0 right-0 text-center text-xs text-[#5f6368]">
            Mobile view · {MOBILE_WIDTH}×{MOBILE_HEIGHT}
          </p>
        )}
      </div>
    </div>
  );
}
