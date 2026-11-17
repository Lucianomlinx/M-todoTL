import { useRef, type MouseEvent } from "react";
import { ArrowRight, Camera, Check, Home, Layers, MessageSquareMore } from "lucide-react";
import { cn } from "@/utils/cn";
import { serviceMessages, siteConfig, whatsappUrl } from "@/config/site";
import { ButtonLink } from "./ui/ButtonLink";
import { SectionHeading } from "./ui/SectionHeading";
import { Reveal } from "./ui/Reveal";
import { WhatsAppIcon } from "./ui/BrandIcons";

interface Service {
  number: string;
  title: string;
  badge: string;
  icon: typeof Home;
  headline: string;
  description: string[];
  benefitsLabel?: string;
  benefits: string[];
  closing?: string;
  cta: string;
  message: string;
  featured?: boolean;
}

const services: Service[] = [
  {
    number: "01",
    title: "Administração de Reservas",
    badge: "15% de comissão",
    icon: MessageSquareMore,
    headline: "Seu imóvel gera reservas. Eu ganho junto com você.",
    description: [
      "Cuido da divulgação, atendimento, negociação e fechamento das reservas.",
      "Sem mensalidade ou pagamento antecipado pela gestão. Você paga apenas 15% sobre as reservas realizadas, conforme o acordo.",
    ],
    benefits: ["Divulgação", "Atendimento", "Negociação", "Fechamento das reservas"],
    cta: "Quero contratar a gestão",
    message: serviceMessages.gestaoComercial,
  },
  {
    number: "02",
    title: "Airbnb Profissional",
    badge: "Otimização de anúncio",
    icon: Home,
    headline: "Seu anúncio precisa se destacar, não apenas existir.",
    description: [
      "Otimizo títulos, descrições, fotografias, precificação e posicionamento para tornar seu Airbnb mais atrativo e competitivo.",
      "Trabalho para melhorar a experiência dos hóspedes, conquistar boas avaliações e buscar os critérios do selo Preferido dos Hóspedes, sem prometer sua obtenção.",
    ],
    benefits: ["Títulos e descrições", "Fotografias", "Precificação", "Posicionamento"],
    cta: "Profissionalizar meu Airbnb",
    message: serviceMessages.airbnb,
  },
  {
    number: "03",
    title: "Gestão Completa",
    badge: "Fotos e vídeos inclusos",
    icon: Layers,
    headline: "Tudo que seu imóvel precisa. Em um único serviço.",
    description: [],
    benefitsLabel: "Inclui",
    benefits: [
      "Fotos e vídeos profissionais.",
      "Criação e otimização do Airbnb.",
      "Divulgação e administração comercial.",
      "Atendimento e gestão de reservas.",
      "Estratégias para aumentar oportunidades.",
      "Excel financeiro automatizado.",
    ],
    closing: "Uma gestão completa para você ter menos trabalho e mais controle.",
    cta: "Quero a gestão completa",
    message: serviceMessages.gestaoCompleta,
    featured: true,
  },
  {
    number: "04",
    title: "Fotos e Vídeos Profissionais",
    badge: "Fotografia & vídeo",
    icon: Camera,
    headline: "Seu imóvel precisa impressionar antes mesmo da primeira visita.",
    description: [
      "Produção de fotografias profissionais, vídeos de apresentação e tours pelo imóvel, valorizando seus ambientes, estrutura e diferenciais.",
      "Imagens pensadas para destacar sua propriedade no Airbnb, nas redes sociais e em outros canais de divulgação.",
    ],
    benefits: ["Fotografias profissionais", "Vídeos de apresentação", "Tours pelo imóvel"],
    closing: "A primeira impressão pode ser o primeiro passo para uma nova reserva.",
    cta: "Quero fotos profissionais",
    message: serviceMessages.fotos,
  },
];

function ServiceCard({ service, index }: { service: Service; index: number }) {
  const ref = useRef<HTMLElement>(null);
  const Icon = service.icon;

  const onMove = (e: MouseEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <Reveal delay={(index % 2) * 100} className="h-full">
      <article
        ref={ref}
        onMouseMove={onMove}
        className={cn(
          "spotlight-card group flex h-full flex-col rounded-[1.75rem] border bg-ink-900/70 p-7 transition-all duration-500 ease-out sm:p-9 lg:p-10",
          "hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-30px_rgba(0,0,0,0.8)]",
          service.featured
            ? "border-gold-300/45 shadow-[0_0_0_1px_rgba(76,212,255,0.12),0_40px_80px_-38px_rgba(18,181,245,0.32)] hover:border-gold-300/75"
            : "border-sand-50/[0.08] hover:border-gold-400/45"
        )}
        aria-labelledby={`servico-${service.number}`}
      >
        {/* Cabeçalho */}
        <div className="relative flex items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <span className="font-display text-3xl italic leading-none text-gold-300">{service.number}</span>
            <span className="grid size-11 place-items-center rounded-xl border border-sand-50/10 bg-ink-800 text-sand-300 transition-colors duration-500 group-hover:border-gold-400/40 group-hover:text-gold-300">
              <Icon className="size-5" aria-hidden="true" strokeWidth={1.75} />
            </span>
          </div>
          <span
            className={cn(
              "rounded-full border px-3 py-1 text-[0.66rem] font-semibold uppercase tracking-[0.16em]",
              service.featured
                ? "border-gold-400/50 bg-gold-400/10 text-gold-300"
                : "border-sand-50/10 bg-sand-50/[0.03] text-sand-400"
            )}
          >
            {service.badge}
          </span>
        </div>

        <h3
          id={`servico-${service.number}`}
          className="relative mt-7 text-2xl font-extrabold tracking-[-0.02em] text-sand-50 sm:text-[1.75rem]"
        >
          {service.title}
        </h3>
        <p className="relative mt-3 text-pretty text-lg font-medium leading-snug text-sand-100">{service.headline}</p>

        {service.description.length > 0 && (
          <div className="relative mt-5 space-y-3 text-pretty text-[0.95rem] leading-relaxed text-sand-400">
            {service.description.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        )}

        {/* Benefícios */}
        <div className="relative mt-6">
          {service.benefitsLabel && (
            <p className="mb-3 text-[0.66rem] font-semibold uppercase tracking-[0.2em] text-sand-500">
              {service.benefitsLabel}
            </p>
          )}
          <ul
            className={cn(
              "grid gap-x-6 gap-y-2.5",
              service.benefits.length > 4 ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1 sm:grid-cols-2"
            )}
          >
            {service.benefits.map((benefit) => (
              <li key={benefit} className="flex items-start gap-2.5 text-[0.92rem] text-sand-200">
                <span className="mt-[3px] grid size-4 shrink-0 place-items-center rounded-full bg-gold-400/15 text-gold-300">
                  <Check className="size-2.5" strokeWidth={3} aria-hidden="true" />
                </span>
                {benefit}
              </li>
            ))}
          </ul>
        </div>

        {service.closing && (
          <p className="relative mt-6 border-l-2 border-gold-400/60 pl-4 text-[0.95rem] font-semibold leading-snug text-sand-100">
            {service.closing}
          </p>
        )}

        {/* CTA */}
        <div className="relative mt-auto pt-8">
          <ButtonLink
            href={whatsappUrl(service.message)}
            variant={service.featured ? "primary" : "secondary"}
            icon={<WhatsAppIcon className="size-[1.05em]" />}
            className="w-full sm:w-auto"
          >
            {service.cta}
          </ButtonLink>
        </div>
      </article>
    </Reveal>
  );
}

export function Services() {
  return (
    <section id="servicos" className="relative py-24 sm:py-32 lg:py-40" aria-labelledby="servicos-titulo">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            index="03"
            eyebrow="Meus serviços"
            title={
              <span id="servicos-titulo">
                Serviços pensados para o seu imóvel{" "}
                <span className="font-display font-normal italic text-gold-300">render mais.</span>
              </span>
            }
          />
          <Reveal delay={200} className="max-w-sm text-pretty text-base leading-relaxed text-sand-400 lg:pb-2 lg:text-right">
            Escolha o nível de apoio ideal para o seu imóvel — da administração de reservas à gestão completa.
          </Reveal>
        </div>

        {/* Faixa de preço */}
        <Reveal delay={140} className="mt-10">
          <div className="brand-flare-bar flex flex-wrap items-center justify-between gap-x-6 gap-y-1 rounded-full px-5 py-4 sm:px-9">
            <span className="text-[0.62rem] font-bold uppercase tracking-[0.16em] text-sand-100 sm:text-[0.75rem] sm:tracking-[0.28em]">
              Pacotes a partir de
            </span>
            <span className="font-display text-3xl italic leading-none text-gold-300 text-gold-glow sm:text-[2.1rem]">
              R$ {siteConfig.packages.from}
            </span>
          </div>
        </Reveal>

        {/* Recomendação de início, integrada à apresentação dos pacotes */}
        <Reveal delay={180} className="mt-7">
          <aside
            aria-labelledby="recomendacao-titulo"
            className="grid grid-cols-1 gap-6 border-y border-gold-300/20 py-7 sm:py-8 lg:grid-cols-12 lg:items-center lg:gap-10"
          >
            <div className="lg:col-span-4">
              <p className="text-[0.66rem] font-bold uppercase tracking-[0.2em] text-gold-300">
                Minha recomendação
              </p>
              <h3
                id="recomendacao-titulo"
                className="mt-3 max-w-sm text-balance text-xl font-extrabold leading-snug tracking-[-0.02em] text-sand-50 sm:text-2xl"
              >
                Comece pela Administração de Reservas.
              </h3>
              <p className="mt-3 flex items-baseline gap-2">
                <span className="font-display text-4xl italic leading-none text-gold-300 text-gold-glow">15%</span>
                <span className="text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-sand-400">
                  de comissão por reserva
                </span>
              </p>
              <a
                href="#servico-01"
                className="group mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-sand-200 transition-colors hover:text-gold-300 focus-visible:text-gold-300"
              >
                Conhecer o serviço
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </a>
            </div>

            <div className="space-y-3 text-pretty text-[0.92rem] leading-relaxed text-sand-300 sm:text-[0.96rem] lg:col-span-8 lg:border-l lg:border-sand-50/10 lg:pl-8">
              <p>
                Minha recomendação é começar pela <strong className="font-semibold text-sand-50">Administração de Reservas</strong>,
                onde você paga apenas <strong className="font-semibold text-gold-200">15% de comissão sobre as reservas que eu conseguir para você</strong>.
              </p>
              <p>
                Eu cuido de toda a estratégia para gerar reservas e, com o dinheiro que meu próprio trabalho trouxer
                para o seu imóvel, você poderá investir nos meus serviços mais completos.
              </p>
              <p className="border-l-2 border-gold-300/50 pl-4 font-medium text-sand-100">
                Ou seja, meu próprio serviço gera a receita que pode financiar as próximas melhorias do seu negócio,
                sem precisar investir em tudo de uma vez.
              </p>
            </div>
          </aside>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:mt-14 lg:grid-cols-2 lg:gap-8">
          {services.map((service, i) => (
            <ServiceCard key={service.number} service={service} index={i} />
          ))}
        </div>

        {/* Observação sobre fotografias */}
        <Reveal delay={120} className="mt-10">
          <aside className="flex flex-col gap-5 rounded-2xl border border-sand-50/[0.08] bg-ink-900/50 p-6 sm:flex-row sm:items-start sm:gap-6 sm:p-7">
            <span className="grid size-10 shrink-0 place-items-center rounded-full border border-gold-400/30 text-gold-300">
              <Camera className="size-4" aria-hidden="true" strokeWidth={1.75} />
            </span>
            <div>
              <h4 className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-gold-400">
                Observação sobre fotografias
              </h4>
              <div className="mt-3 space-y-2 text-pretty text-[0.95rem] leading-relaxed text-sand-400">
                <p>Para uma divulgação profissional, recomendamos fotografias de qualidade.</p>
                <p>
                  O proprietário pode contratar esse serviço com Arthur Lopes ou escolher outro profissional de sua
                  preferência.
                </p>
                <p className="text-sand-200">No pacote de Gestão Completa, fotos e vídeos já estão incluídos.</p>
              </div>
            </div>
          </aside>
        </Reveal>
      </div>
    </section>
  );
}
