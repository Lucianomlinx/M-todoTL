import { useRef, type MouseEvent } from "react";
import { Check } from "lucide-react";
import { cn } from "@/utils/cn";
import { Eyebrow } from "./ui/SectionHeading";
import { Reveal } from "./ui/Reveal";

export function Method() {
  return (
    <section
      id="diferencial"
      className="relative overflow-hidden border-t border-sand-50/[0.06] bg-ink-900/40 py-24 sm:py-32 lg:py-40"
      aria-labelledby="diferencial-titulo"
    >
      <div
        className="pointer-events-none absolute right-[-10%] top-[-20%] h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(closest-side,rgba(18,181,245,0.12),transparent)] blur-2xl"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Duas metodologias */}
        <div>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <Reveal>
                <Eyebrow>Metodologia aplicada</Eyebrow>
              </Reveal>
              <Reveal delay={80}>
                <h3
                  id="diferencial-titulo"
                  className="mt-6 text-balance text-3xl font-extrabold leading-[1.08] tracking-[-0.03em] text-sand-50 sm:text-4xl lg:text-[2.75rem]"
                >
                  Duas estratégias,{" "}
                  <span className="font-display font-normal italic text-gold-300">um objetivo.</span>
                </h3>
              </Reveal>
            </div>
            <Reveal delay={160} className="lg:col-span-5 lg:pt-14">
              <p className="text-pretty text-lg leading-relaxed text-sand-300">
                Transformar o potencial do seu imóvel em mais oportunidades de reservas e faturamento.
              </p>
            </Reveal>
          </div>

          <div className="mt-14 space-y-6 lg:mt-16 lg:space-y-8">
            <MethodologyPanel
              number="01"
              title="Metodologia feita por mim"
              tag="Reservas Diretas"
              description="Estratégia desenvolvida por mim, com excelentes resultados, sem depender do Airbnb."
              steps={[
                "Análise Estratégica do Imóvel",
                "Conteúdo Profissional",
                "Marketing e Posicionamento Digital",
                "Construção de Desejo",
                "Qualificação e Negociação",
                "Conversão em Reservas",
                "Experiência e Fidelização",
              ]}
            />
            <MethodologyPanel
              number="02"
              title="Metodologia Airbnb Profissional"
              description="Estratégia personalizada, desenvolvida especificamente para potencializar os resultados do seu imóvel no Airbnb."
              steps={[
                "Visibilidade",
                "Atração",
                "Desejo e Confiança",
                "Qualificação e Negociação",
                "Reserva Confirmada",
              ]}
              highlightLast
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------
   Painel de metodologia com fluxo de etapas
   ------------------------------------------------------------------ */
interface MethodologyPanelProps {
  number: string;
  title: string;
  tag?: string;
  description: string;
  steps: string[];
  highlightLast?: boolean;
}

function MethodologyPanel({
  number,
  title,
  tag,
  description,
  steps,
  highlightLast = false,
}: MethodologyPanelProps) {
  const ref = useRef<HTMLElement>(null);

  const onMove = (e: MouseEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <Reveal className="h-full">
      <article
        ref={ref}
        onMouseMove={onMove}
        className="spotlight-card flex h-full flex-col rounded-[1.75rem] border border-gold-300/20 bg-ink-900/60 p-7 transition-colors duration-500 hover:border-gold-300/45 sm:p-9 lg:p-10"
      >
        <div className="relative flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-5">
            <span className="font-display text-5xl italic leading-none text-gold-300">{number}</span>
            <div>
              <h4 className="text-balance text-2xl font-extrabold tracking-[-0.02em] text-sand-50">{title}</h4>
              <p className="mt-2 max-w-xl text-pretty text-[0.95rem] leading-relaxed text-sand-400">{description}</p>
            </div>
          </div>
          {tag && (
            <span className="inline-flex shrink-0 items-center self-start rounded-full border border-gold-300/40 bg-gold-400/10 px-3.5 py-1.5 text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-gold-300">
              {tag}
            </span>
          )}
        </div>

        <div className="relative mt-10">
          <FlowSteps steps={steps} highlightLast={highlightLast} />
        </div>
      </article>
    </Reveal>
  );
}

function FlowSteps({ steps, highlightLast }: { steps: string[]; highlightLast: boolean }) {
  const isLong = steps.length > 5;
  return (
    <ol
      className={cn(
        "relative grid grid-cols-2 gap-x-3 gap-y-9 sm:grid-cols-3",
        isLong ? "lg:grid-cols-4 xl:grid-cols-7" : "lg:grid-cols-5"
      )}
    >
      {/* Linha conectora (desktop) */}
      <span
        aria-hidden="true"
        className={cn(
          "absolute left-[8%] right-[8%] top-5 hidden h-px bg-gradient-to-r from-gold-400/5 via-gold-400/35 to-gold-400/5",
          isLong ? "xl:block" : "lg:block"
        )}
      />
      {steps.map((step, i) => {
        const highlighted = highlightLast && i === steps.length - 1;
        return (
          <li
            key={step}
            className={cn(
              "relative flex flex-col items-center text-center",
              steps.length % 2 === 1 && i === steps.length - 1 && "col-span-2 sm:col-span-1"
            )}
          >
            <span
              className={cn(
                "relative z-10 grid size-10 shrink-0 place-items-center rounded-full border text-sm font-bold",
                highlighted
                  ? "border-gold-300 bg-gold-400 text-ink-950 shadow-[0_0_26px_-4px_rgba(76,212,255,0.85)]"
                  : "border-gold-300/30 bg-ink-900 text-gold-300"
              )}
            >
              {highlighted ? <Check className="size-4" strokeWidth={3} aria-hidden="true" /> : i + 1}
            </span>
            <span
              className={cn(
                "mt-3 text-pretty text-[0.78rem] leading-snug",
                highlighted ? "font-bold text-gold-300" : "font-medium text-sand-300"
              )}
            >
              {step}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
