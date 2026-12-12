import { clients } from "@/data/portfolio";

type ClientLogosProps = {
  title?: string;
  subtitle?: string;
};

export function ClientLogos({
  title = "Trusted by enterprise clients",
  subtitle,
}: ClientLogosProps) {
  return (
    <section aria-label={title} className="w-full">
      <div className="mb-4">
        <h2 className="g-section-title">{title}</h2>
        {subtitle && <p className="g-section-sub">{subtitle}</p>}
      </div>
      <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {clients.map((client) => (
          <li
            key={client.name}
            className="group flex h-24 flex-col items-center justify-center gap-2 g-card p-4"
          >
            {client.logo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={client.logo}
                alt={`${client.name} logo`}
                loading="lazy"
                className="max-h-10 w-auto max-w-[80%] object-contain opacity-80 grayscale transition group-hover:opacity-100 group-hover:grayscale-0"
              />
            ) : (
              <span className="text-center text-sm font-medium text-[#202124]">
                {client.name}
              </span>
            )}
            <span className="text-[10px] uppercase tracking-wide text-[#70757a]">
              {client.sector}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
