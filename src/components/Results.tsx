import { BarChart3, BedDouble, CalendarDays, ExternalLink, Quote, Star, TrendingUp } from "lucide-react";
import { cn } from "@/utils/cn";
import { siteConfig } from "@/config/site";
import { hasResults, results } from "@/content/results";
import { BeforeAfter } from "./BeforeAfter";
import { SectionHeading } from "./ui/SectionHeading";
import { Reveal } from "./ui/Reveal";

const metricIcons: Record<string, typeof BarChart3> = {
  "Taxa de ocupação": CalendarDays,
  "Reservas realizadas": BedDouble,
  "Aumento de receita": TrendingUp,
};

function RealResults() {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {results.reviews.length > 0 && (
          <ul className="grid">
          {results.reviews.map((r, i) => (
            <Reveal as="li" key={`${r.author}-${i}`} delay={i * 80} className="flex h-full flex-col rounded-[1.5rem] border border-sand-50/[0.08] bg-ink-900/60 p-7">
              <Quote className="size-6 text-gold-400/70" aria-hidden="true" />
              {r.rating && (
                <div className="mt-4 flex gap-1" aria-label={`${r.rating} de 5 estrelas`}>
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star
                      key={s}
                      className={cn("size-4", s < r.rating! ? "fill-gold-400 text-gold-400" : "text-sand-50/15")}
                      aria-hidden="true"
                    />
                  ))}
                </div>
              )}
              <h3 className="mt-5 text-xl font-extrabold tracking-tight text-sand-50">Avaliações de hóspedes</h3>
              <p className="mt-2 text-sm leading-relaxed text-sand-400">Avaliações reais e verificadas dos nossos imóveis.</p>
              <p className="mt-5 text-pretty text-lg italic leading-relaxed text-sand-200">“{r.quote}”</p>
              <footer className="mt-auto pt-6 text-sm">
                <p className="font-semibold text-sand-50">{r.author}</p>
                {(r.property || r.source) && (
                  <p className="text-sand-500">{[r.property, r.source].filter(Boolean).join(" · ")}</p>
                )}
              </footer>
            </Reveal>
          ))}
          </ul>
        )}

        {results.listings.length > 0 && (
          <ul className="grid">
          {results.listings.map((l, i) => (
            <Reveal as="li" key={l.title} delay={i * 80} className="mx-auto flex h-full w-full max-w-sm items-center justify-center overflow-hidden rounded-[1.5rem] border border-sand-50/[0.08] bg-ink-950 p-3 sm:p-5">
              <img
                src={l.image}
                alt="Anúncios profissionais: divulgação estratégica com fotos de alta qualidade e descrição otimizada."
                loading="lazy"
                decoding="async"
                className="max-h-[28rem] max-w-full object-contain"
              />
              {l.link && (
                <a href={l.link} target="_blank" rel="noopener noreferrer" className="sr-only" aria-label={`Abrir ${l.title}`}>
                  <ExternalLink className="size-4" aria-hidden="true" />
                </a>
              )}
            </Reveal>
          ))}
          </ul>
        )}
      </div>

      {results.metrics.length > 0 && (
        <div className="rounded-[1.5rem] border border-gold-300/25 bg-ink-950/80 p-6 shadow-[0_20px_60px_-36px_rgba(18,181,245,0.5)] sm:p-8">
          <div className="mb-6 flex items-center gap-3">
            <BarChart3 className="size-6 text-gold-300" aria-hidden="true" />
            <div>
              <h3 className="text-xl font-extrabold tracking-tight text-sand-50">Indicadores de desempenho</h3>
              <p className="mt-1 text-sm text-sand-400">Resultados da gestão de imóveis por temporada.</p>
            </div>
          </div>
          <dl className="grid grid-cols-1 gap-5 sm:grid-cols-3 sm:gap-0">
            {results.metrics.map((m) => {
              const Icon = metricIcons[m.label] ?? BarChart3;
              return (
                <div key={m.label} className="flex items-center gap-4 border-sand-50/10 sm:justify-center sm:border-l sm:px-5 first:sm:border-l-0">
                  <Icon className="size-7 shrink-0 text-gold-300" aria-hidden="true" />
                  <div>
                    <dd className="font-display text-3xl font-bold italic text-sand-50 sm:text-4xl">{m.value}</dd>
                    <dt className="mt-1 text-sm font-semibold text-sand-300">{m.label}</dt>
                    {m.note && <p className="mt-1 text-xs text-sand-500">{m.note}</p>}
                  </div>
                </div>
              );
            })}
          </dl>
        </div>
      )}
    </div>
  );
}

export function Results() {
  return (
    <section
      id="resultados"
      className="relative overflow-hidden border-t border-sand-50/[0.06] bg-ink-900/40 py-24 sm:py-32 lg:py-40"
      aria-labelledby="resultados-titulo"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <SectionHeading
              index="04"
              eyebrow="Resultados"
              title={
                <span id="resultados-titulo">
                  Resultados reais.{" "}
                  <span className="font-display font-normal italic text-gold-300">Estratégias aplicadas.</span>
                </span>
              }
            />
          </div>
          <Reveal delay={200} className="lg:col-span-5 lg:pt-20">
            <p className="border-l-2 border-gold-400/70 pl-5 text-pretty text-xl font-semibold leading-snug tracking-tight text-sand-50 sm:text-2xl">
              Não trabalho com promessas de faturamento. Trabalho com estratégia, acompanhamento e melhoria contínua.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 space-y-20 lg:mt-20 lg:space-y-24">
          <BeforeAfter />
          {hasResults && <RealResults />}
        </div>

        {/* Onde atuo */}
        <Reveal delay={120} className="mt-12 flex flex-col gap-4 border-t border-sand-50/[0.06] pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-sand-500">Onde atuo</p>
          <ul className="flex flex-wrap gap-x-7 gap-y-2">
            {siteConfig.locations.map((city) => (
              <li key={city} className="flex items-center gap-2 text-sm font-semibold text-sand-200">
                <span className="size-1.5 rounded-full bg-gold-400" aria-hidden="true" />
                {city}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
