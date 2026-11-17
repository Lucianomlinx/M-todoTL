import { siteConfig } from "@/config/site";
import { Eyebrow } from "./ui/SectionHeading";
import { Reveal } from "./ui/Reveal";

const facts = [
  { label: "Idade", value: "24 anos" },
  { label: "Experiência", value: "Negócios, gestão e vendas" },
  {
    label: "Atuação",
    value: siteConfig.locations.map((city) => city.replace(/ /g, "\u00A0")).join(", "),
  },
];

export function About() {
  return (
    <section id="sobre" className="relative py-24 sm:py-32 lg:py-40" aria-labelledby="sobre-titulo">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-4xl">
          <Reveal>
            <Eyebrow index="01">Quem sou eu?</Eyebrow>
          </Reveal>
          <Reveal delay={80}>
            <h2
              id="sobre-titulo"
              className="mt-6 text-5xl font-extrabold leading-[1.02] tracking-[-0.035em] text-sand-50 sm:text-6xl lg:text-7xl"
            >
              Prazer, <span className="font-display font-normal italic text-gold-300">Arthur Lopes.</span>
            </h2>
          </Reveal>

          <Reveal delay={160} className="mt-8 max-w-2xl space-y-5 text-pretty text-lg leading-relaxed text-sand-300">
            <p>
              Aos 24 anos, construí minha trajetória profissional em diferentes áreas, desde funções operacionais e
              atendimento ao cliente até vendas, gestão e consultoria empresarial.
            </p>
            <p>
              Minha entrada no mercado de hospedagens começou quando descobri o potencial financeiro do meu próprio
              empreendimento.
            </p>
            <p>
              Hoje, transformei todo esse conhecimento em uma metodologia própria de gestão e comercialização de
              imóveis, combinando estratégia, marketing e vendas para potencializar resultados em diferentes
              propriedades.
            </p>
          </Reveal>

          <Reveal delay={220} className="mt-8 max-w-2xl border-l-2 border-gold-300/50 pl-5">
            <blockquote className="font-display text-xl italic leading-snug text-sand-100 sm:text-2xl">
              “Não quero apenas anunciar imóveis. Quero fazer cada propriedade alcançar seu melhor potencial.”
            </blockquote>
          </Reveal>

          <Reveal delay={280} className="mt-10">
            <dl className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-sand-50/[0.08] bg-sand-50/[0.06] sm:grid-cols-3">
              {facts.map((fact) => (
                <div key={fact.label} className="bg-ink-950 px-5 py-4">
                  <dt className="text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-sand-500">{fact.label}</dt>
                  <dd className="mt-1.5 text-[0.92rem] font-semibold leading-snug text-sand-100">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
