import { SectionHeading } from "./ui/SectionHeading";
import { Reveal } from "./ui/Reveal";

/* Selo circular (marca de domínio de conhecimento) — não representa diploma */
function SkillSeal({ code, index }: { code: string; index: number }) {
  return (
    <div className="relative flex w-full items-center justify-between">
      <span className="relative grid size-14 shrink-0 place-items-center sm:size-[4.75rem]">
        <svg viewBox="0 0 100 100" className="absolute inset-0 size-full" aria-hidden="true">
          <circle cx="50" cy="50" r="47" fill="none" stroke="currentColor" className="text-gold-300/40" strokeWidth="1" strokeDasharray="2 4.5" />
          <circle cx="50" cy="50" r="39.5" fill="none" stroke="currentColor" className="text-gold-300/55" strokeWidth="1.5" />
          <circle cx="50" cy="50" r="35" fill="none" stroke="currentColor" className="text-gold-300/20" strokeWidth="6" />
          <path d="M50 3.5 l3 4 h-6 z" fill="currentColor" className="text-gold-300/70" />
          <path d="M50 96.5 l3 -4 h-6 z" fill="currentColor" className="text-gold-300/70" />
        </svg>
        <span className="font-display text-lg italic leading-none text-gold-300 sm:text-[1.35rem]">{code}</span>
      </span>
      <span className="font-display text-2xl italic leading-none text-sand-50/10 transition-colors duration-500 group-hover:text-gold-300/30 sm:text-3xl">
        0{index + 1}
      </span>
    </div>
  );
}

const skills = [
  { code: "CM", en: "Commercial Management", pt: "Administração de Reservas" },
  { code: "BM", en: "Business Management", pt: "Gestão Empresarial" },
  { code: "SPN", en: "Sales Persuasion & Negotiation", pt: "Persuasão de Vendas e Negociação" },
  { code: "PTM", en: "Paid Traffic Management", pt: "Gestão de Tráfego Pago" },
  { code: "AI", en: "Artificial Intelligence", pt: "Inteligência Artificial aplicada a processos empresariais" },
];

export function Skills() {
  return (
    <section id="conhecimentos" className="relative py-16 sm:py-24 lg:py-40" aria-labelledby="conhecimentos-titulo">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
          <SectionHeading
            index="05"
            eyebrow="Qualificações"
            title={
              <span id="conhecimentos-titulo">
                Conhecimento aplicado ao{" "}
                <span className="font-display font-normal italic text-gold-300">seu negócio.</span>
              </span>
            }
          />
          <Reveal delay={140} className="max-w-sm text-pretty text-base leading-relaxed text-sand-400 lg:pb-2 lg:text-right">
            Áreas de conhecimento que aplico diretamente na gestão e na valorização dos imóveis.
          </Reveal>
        </div>

        {/* Selo de conhecimentos */}
        <ul className="mt-8 grid grid-cols-1 gap-3 min-[360px]:grid-cols-2 sm:mt-14 sm:grid-cols-2 sm:gap-5 lg:mt-16 lg:grid-cols-3 xl:grid-cols-5">
          {skills.map((skill, i) => (
            <Reveal
              as="li"
              key={skill.en}
              delay={i * 80}
              className="h-full"
            >
              <article className="group relative flex h-full flex-col gap-3 overflow-hidden rounded-[1.25rem] border border-sand-50/[0.08] bg-ink-900/50 p-4 transition-all duration-500 ease-out hover:-translate-y-1.5 hover:border-gold-300/45 hover:bg-ink-800/60 hover:shadow-[0_30px_60px_-32px_rgba(18,181,245,0.45)] sm:gap-5 sm:rounded-[1.5rem] sm:p-6">
                <div
                  className="pointer-events-none absolute -right-10 -top-10 size-36 rounded-full bg-gold-400/15 blur-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  aria-hidden="true"
                />
                <SkillSeal code={skill.code} index={i} />
                <div className="relative mt-auto">
                  <span className="block h-px w-full bg-gradient-to-r from-gold-300/50 to-transparent" aria-hidden="true" />
                  <h3 className="mt-4 text-[0.98rem] font-extrabold uppercase leading-tight tracking-[0.04em] text-sand-50">
                    {skill.en}
                  </h3>
                  <p className="mt-2 text-pretty text-[0.82rem] leading-relaxed text-sand-400 sm:min-h-[2.7rem] sm:text-[0.86rem] lg:min-h-[3.6rem]">
                    {skill.pt}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>

        <Reveal delay={120} className="mt-8 flex flex-col items-start gap-4 sm:mt-14 sm:gap-6 lg:flex-row lg:items-center lg:justify-between">
          <p className="max-w-2xl pr-12 text-balance text-xl font-extrabold leading-tight tracking-[-0.02em] text-sand-50 sm:pr-16 sm:text-3xl lg:pr-24">
            Diferentes conhecimentos, um único objetivo:{" "}
            <span className="font-display font-normal italic text-gold-300">melhorar os resultados do seu imóvel.</span>
          </p>
          <span className="h-px w-24 shrink-0 gold-rule lg:w-40" aria-hidden="true" />
        </Reveal>
      </div>
    </section>
  );
}
