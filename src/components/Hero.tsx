import { ArrowDown, MapPin } from "lucide-react";
import { siteConfig, whatsappUrl } from "@/config/site";
import { ButtonLink } from "./ui/ButtonLink";
import { PhotoFrame } from "./ui/PhotoFrame";
import { WhatsAppIcon } from "./ui/BrandIcons";

export function Hero() {
  return (
    <section
      id="inicio"
      className="noise brand-metallic-stage relative isolate flex min-h-svh items-center overflow-hidden pb-16 pt-28 min-[400px]:pt-[8.5rem] sm:pb-20 sm:pt-32 lg:pb-12 lg:pt-24"
    >
      {/* Fundo: planos geométricos azul-metálico, feixes ciano e malha */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute inset-0 grid-lines [mask-image:radial-gradient(75%_60%_at_60%_30%,#000_20%,transparent_100%)]" />

        {/* Formas geométricas diagonais em azul metálico (inspiradas na identidade visual) */}
        <svg
          className="absolute inset-0 h-full w-full opacity-45"
          viewBox="0 0 1440 900"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <linearGradient id="al-metal-1" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1d3763" stopOpacity="0.55" />
              <stop offset="55%" stopColor="#0c1930" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#030711" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="al-metal-2" x1="1" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#12b5f5" stopOpacity="0.22" />
              <stop offset="50%" stopColor="#132647" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#030711" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="al-cyan-edge" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#4cd4ff" stopOpacity="0" />
              <stop offset="50%" stopColor="#4cd4ff" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#12b5f5" stopOpacity="0" />
            </linearGradient>
          </defs>
          <polygon points="820,0 1440,0 1180,900 540,900" fill="url(#al-metal-1)" />
          <polygon points="1040,120 1440,120 1440,680 780,680" fill="url(#al-metal-2)" />
          <line x1="820" y1="0" x2="540" y2="900" stroke="url(#al-cyan-edge)" strokeWidth="1.2" />
          <line x1="1140" y1="880" x2="1430" y2="620" stroke="url(#al-cyan-edge)" strokeWidth="2" />
        </svg>

        <div className="absolute -right-32 top-[-10%] h-[42rem] w-[42rem] rounded-full bg-[radial-gradient(closest-side,rgba(18,181,245,0.2),transparent)] blur-2xl" />
        <div className="absolute -left-40 bottom-[-20%] h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(closest-side,rgba(2,132,199,0.14),transparent)] blur-2xl" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink-950 to-transparent" />
      </div>

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-x-3 gap-y-5 px-5 min-[400px]:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] sm:gap-x-5 sm:gap-y-8 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-12">
        {/* Texto */}
        <div className="contents lg:col-span-7 lg:block">
          <div className="row-start-1 inline-flex animate-fade-up min-[400px]:col-span-2 sm:col-span-2 lg:col-span-7" style={{ animationDelay: "80ms" }}>
            <p className="brand-flare-bar inline-flex max-w-full flex-wrap items-center gap-x-2.5 gap-y-1 rounded-full px-4 py-2 text-[0.62rem] font-bold uppercase leading-relaxed tracking-[0.14em] text-sand-50 sm:px-5 sm:text-[0.73rem] sm:tracking-[0.22em]">
              <span className="text-gold-300">Arthur Lopes</span>
              <span className="text-gold-300/50" aria-hidden="true">
                |
              </span>
              <span>Gestão estratégica de imóveis</span>
            </p>
          </div>

          <h1
            className="row-start-2 mt-2 text-balance text-[1.85rem] font-extrabold leading-[1.02] tracking-[-0.035em] text-sand-50 animate-fade-up min-[400px]:col-start-1 min-[400px]:row-start-2 min-[400px]:mt-3 min-[400px]:text-[1.5rem] sm:col-start-1 sm:row-start-2 sm:mt-6 sm:text-[2.75rem] lg:col-start-auto lg:row-start-auto lg:mt-5 lg:text-[2.45rem] lg:leading-[1.0] xl:text-[3.05rem] 2xl:text-[3.9rem]"
            style={{ animationDelay: "180ms" }}
          >
            Seu imóvel pode virar uma{" "}
            <em className="font-display font-normal italic text-gold-300 text-gold-glow">mina de dinheiro</em> e você
            não sabe ainda!
          </h1>

          <p
            className="row-start-4 mt-4 max-w-xl text-pretty text-base leading-[1.5] text-sand-200 animate-fade-up min-[400px]:col-span-2 min-[400px]:row-start-3 sm:col-span-2 sm:row-start-3 sm:mt-5 sm:text-lg sm:leading-relaxed lg:col-span-7 lg:row-start-auto lg:mt-4 xl:text-xl"
            style={{ animationDelay: "300ms" }}
          >
            Uno gestão empresarial, inteligência comercial e estratégias de vendas para valorizar seu imóvel, atrair
            mais hóspedes e aumentar suas oportunidades de reservas.
          </p>

          <p
            className="row-start-5 mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm font-semibold tracking-tight text-sand-100 animate-fade-up min-[400px]:col-span-2 min-[400px]:row-start-4 min-[400px]:flex-nowrap min-[400px]:gap-x-2 min-[400px]:text-[0.8rem] sm:col-span-2 sm:row-start-4 sm:gap-x-3 sm:text-[0.95rem] lg:col-span-7 lg:row-start-auto lg:mt-4"
            style={{ animationDelay: "400ms" }}
          >
            <span>Seu patrimônio.</span>
            <span className="size-1.5 rounded-full bg-gold-300 shadow-[0_0_8px_#4cd4ff]" aria-hidden="true" />
            <span>Minha estratégia.</span>
            <span className="size-1.5 rounded-full bg-gold-300 shadow-[0_0_8px_#4cd4ff]" aria-hidden="true" />
            <span className="text-gold-300">Nosso resultado.</span>
          </p>

          <div
            className="row-start-6 mt-6 flex flex-col items-stretch gap-3 min-[400px]:col-span-2 min-[400px]:row-start-5 sm:col-span-2 sm:row-start-5 sm:mt-7 sm:flex-row sm:items-center lg:col-span-7 lg:row-start-auto lg:mt-5 animate-fade-up"
            style={{ animationDelay: "500ms" }}
          >
            <ButtonLink href={whatsappUrl()} size="lg" icon={<WhatsAppIcon className="size-[1.1em]" />} className="w-full sm:w-auto">
              Quero valorizar meu imóvel
            </ButtonLink>
            <ButtonLink href="#servicos" variant="ghost" icon={<ArrowDown className="size-4" />} className="justify-center sm:ml-2">
              Conhecer os serviços
            </ButtonLink>
          </div>
        </div>

        {/* Fotografia */}
        <div
          className="relative col-start-1 row-start-3 mx-auto w-full max-w-[13rem] animate-fade-in min-[400px]:col-start-2 min-[400px]:row-start-2 min-[400px]:max-w-[14rem] sm:col-start-2 sm:row-start-2 sm:max-w-[16rem] lg:col-span-5 lg:col-start-auto lg:row-start-auto lg:mx-0 lg:ml-auto lg:max-w-[400px] xl:max-w-[440px]"
          style={{ animationDelay: "250ms" }}
        >
          <div
            className="absolute -inset-3 -z-10 rounded-[2.4rem] border border-gold-300/20 bg-gradient-to-b from-gold-400/[0.07] to-transparent sm:-inset-4"
            aria-hidden="true"
          />
          <div
            className="absolute -right-6 -top-6 -z-10 size-44 rounded-full bg-gold-400/25 blur-3xl animate-pulse-soft"
            aria-hidden="true"
          />
          <div
            className="absolute -bottom-8 -left-6 -z-10 size-44 rounded-full bg-gold-500/20 blur-3xl"
            aria-hidden="true"
          />
          <PhotoFrame
            src={siteConfig.photos.hero}
            alt="Arthur Lopes, gestor estratégico de imóveis para aluguel por temporada"
            priority
            objectPosition="center 60%"
            caption={{ title: "Arthur Lopes", subtitle: "Gestão estratégica de imóveis" }}
            className="lg:aspect-auto lg:h-[min(78svh,680px)]"
          />

          {/* Selo de atuação — celular e tablet, abaixo da foto (não cobre o rosto) */}
          <div className="mt-5 flex w-full items-start gap-2.5 rounded-2xl border border-gold-300/25 bg-ink-900/80 px-3 py-2 lg:hidden">
            <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-gold-400/15 text-gold-300 ring-1 ring-gold-300/30">
              <MapPin className="size-4" aria-hidden="true" />
            </span>
            <p className="flex min-w-0 flex-1 flex-wrap items-center text-[0.78rem] font-semibold leading-tight text-sand-50">
              {siteConfig.locations.map((city) => (
                <span
                  key={city}
                  className="whitespace-nowrap after:mx-1.5 after:text-gold-300 after:content-['·'] last:after:content-none"
                >
                  {city}
                </span>
              ))}
            </p>
          </div>
        </div>
      </div>

      {/* Indicador de rolagem */}
      <a
        href="#sobre"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-sand-400 transition-colors hover:text-gold-300 min-[1400px]:flex"
        aria-label="Rolar para a próxima seção"
      >
        <span className="relative h-12 w-px overflow-hidden bg-sand-50/15">
          <span className="absolute inset-x-0 top-0 h-full bg-gold-300 animate-scroll-cue" />
        </span>
        Explorar
      </a>
    </section>
  );
}
