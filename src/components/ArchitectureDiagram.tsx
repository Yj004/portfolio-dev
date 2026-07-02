import { architectureDiagrams } from "@/lib/architecture";

type ArchitectureDiagramProps = {
  slug: string;
};

export function ArchitectureDiagram({ slug }: ArchitectureDiagramProps) {
  const diagram = architectureDiagrams[slug];
  if (!diagram) return null;

  return (
    <section className="mb-10 rounded-xl border border-outline overflow-hidden">
      <div className="px-4 py-3 bg-surface-variant border-b border-outline">
        <h2 className="text-sm font-medium text-text-primary">{diagram.title}</h2>
        <p className="text-xs text-text-secondary mt-0.5">System architecture overview</p>
      </div>
      <div className="p-4 space-y-4 bg-surface">
        <div className="grid sm:grid-cols-2 gap-3">
          {diagram.layers.map((layer) => (
            <div
              key={layer.label}
              className="rounded-lg border border-outline p-3 bg-surface-variant"
            >
              <p className="text-[10px] font-medium uppercase tracking-wide text-google-blue mb-2">
                {layer.label}
              </p>
              <ul className="space-y-1">
                {layer.items.map((item) => (
                  <li key={item} className="text-xs text-text-secondary flex items-center gap-1.5">
                    <span className="h-1 w-1 rounded-full bg-google-blue shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="rounded-lg border border-dashed border-outline p-3">
          <p className="text-[10px] font-medium uppercase tracking-wide text-text-tertiary mb-2">
            Data flows
          </p>
          <ul className="space-y-2">
            {diagram.flows.map((flow) => (
              <li key={flow} className="text-xs text-text-secondary font-mono flex items-center gap-2">
                <span className="text-google-green">→</span>
                {flow}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
