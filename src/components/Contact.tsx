import { hasInstagram, hasWhatsApp, serviceMessages, siteConfig, whatsappUrl } from "@/config/site";
import { ButtonLink } from "./ui/ButtonLink";
import { Eyebrow } from "./ui/SectionHeading";
import { Reveal } from "./ui/Reveal";
import { InstagramIcon, WhatsAppIcon } from "./ui/BrandIcons";

export function Contact() {
  const primaryHref = whatsappUrl(serviceMessages.avaliacao);
  const secondaryHref = whatsappUrl();

  return (
    <section
      id="contato"
      className="noise relative isolate overflow-hidden border-t border-sand-50/[0.06] py-28 sm:py-36 lg:py-40"
      aria-labelledby="contato-titulo"
    >
      {/* Fundo */}
      <div className="pointer-events-none absolute inset-0 -z-10 brand-metallic-stage" aria-hidden="true">
        <div className="absolute inset-0 grid-lines [mask-image:radial-gradient(60%_60%_at_50%_50%,#000_10%,transparent_100%)]" />
        <div className="absolute left-1/2 top-1/2 h-[40rem] w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(18,181,245,0.18),transparent)] blur-2xl" />
      </div>

      <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
        <Reveal>
          <Eyebrow index="06" className="justify-center">
            Contato
          </Eyebrow>
        </Reveal>

        <Reveal delay={80}>
          <h2
            id="contato-titulo"
            className="mt-7 text-balance text-5xl font-extrabold leading-[1.0] tracking-[-0.04em] text-sand-50 sm:text-6xl lg:text-[5.5rem]"
          >
            Seu imóvel tem potencial.{" "}
            <span className="font-display font-normal italic text-gold-300 text-gold-glow">Vamos explorar?</span>
          </h2>
        </Reveal>

        <Reveal delay={160}>
          <p className="mx-auto mt-8 max-w-xl text-pretty text-lg leading-relaxed text-sand-300 sm:text-xl">
            Me apresente seu imóvel e descubra como uma gestão estratégica pode ajudar a melhorar seus resultados.
          </p>
        </Reveal>

        <Reveal delay={240} className="mt-11 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <ButtonLink href={primaryHref} size="lg" icon={<WhatsAppIcon className="size-[1.1em]" />} className="w-full sm:w-auto">
            Quero uma avaliação do meu imóvel
          </ButtonLink>
          <ButtonLink href={secondaryHref} variant="secondary" size="lg" className="w-full sm:w-auto">
            Falar com Arthur Lopes
          </ButtonLink>
        </Reveal>

        <Reveal delay={320} className="mt-14">
          <ul className="flex items-center justify-center gap-3">
            {hasWhatsApp && (
              <li>
                <a
                  href={secondaryHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp de Arthur Lopes"
                  className="grid size-12 place-items-center rounded-full border border-sand-50/10 text-sand-300 transition-all duration-300 hover:border-gold-400/60 hover:text-gold-300"
                >
                  <WhatsAppIcon className="size-5" />
                </a>
              </li>
            )}
            {hasInstagram && (
              <li>
                <a
                  href={siteConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram de Arthur Lopes"
                  className="grid size-12 place-items-center rounded-full border border-sand-50/10 text-sand-300 transition-all duration-300 hover:border-gold-400/60 hover:text-gold-300"
                >
                  <InstagramIcon className="size-5" />
                </a>
              </li>
            )}
          </ul>
          <p className="mt-6 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[0.68rem] font-semibold uppercase leading-relaxed tracking-[0.18em] text-sand-500 sm:tracking-[0.24em]">
            {siteConfig.locations.map((city) => (
              <span key={city} className="inline-flex items-center gap-2 whitespace-nowrap">
                <span className="size-1 rounded-full bg-gold-400" aria-hidden="true" />
                {city}
              </span>
            ))}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
