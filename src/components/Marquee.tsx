import { siteConfig } from "@/config/site";

const items = [...siteConfig.locations, "Gestão estratégica de imóveis", "Aluguel por temporada"];

export function Marquee() {
  const track = [...items, ...items];
  return (
    <div
      className="relative overflow-hidden border-y border-sand-50/[0.06] bg-ink-900/40 py-4"
      aria-label={`Atuação: ${siteConfig.locations.join(", ")}`}
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ink-950 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ink-950 to-transparent" />
      <div className="flex w-max animate-marquee gap-10 motion-reduce:animate-none" aria-hidden="true">
        {track.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="flex items-center gap-10 whitespace-nowrap text-[0.72rem] font-semibold uppercase tracking-[0.26em] text-sand-400"
          >
            {item}
            <span className="size-1.5 rotate-45 bg-gold-400/70" />
          </span>
        ))}
      </div>
    </div>
  );
}
