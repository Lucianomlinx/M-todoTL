import { ArrowUp } from "lucide-react";
import { hasInstagram, hasWhatsApp, siteConfig, whatsappUrl } from "@/config/site";
import { NAV_LINKS } from "./Navbar";
import { InstagramIcon, WhatsAppIcon } from "./ui/BrandIcons";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-sand-50/[0.06] bg-ink-950" aria-label="Rodapé">
      <div className="mx-auto max-w-7xl px-5 pb-16 pt-14 sm:px-8 sm:pb-16 lg:px-12 lg:py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Marca */}
          <div className="md:col-span-5">
            <a href="#inicio" className="inline-flex items-center gap-3" aria-label="Arthur Lopes — início">
              <span className="grid size-10 place-items-center rounded-lg border border-gold-400/40 bg-ink-900 font-display text-xl italic leading-none text-gold-300">
                {siteConfig.initials}
              </span>
              <span className="text-lg font-bold tracking-tight text-sand-50">{siteConfig.name}</span>
            </a>
            <p className="mt-5 max-w-xs text-pretty text-sm leading-relaxed text-sand-400">
              Gestão estratégica de imóveis para aluguel por temporada. Seu patrimônio. Minha estratégia. Nosso
              resultado.
            </p>
            <p className="mt-5 text-[0.66rem] font-semibold uppercase tracking-[0.22em] text-sand-500">
              {siteConfig.brand} <span className="text-sand-50/20">—</span> Gestão e consultoria
            </p>
          </div>

          {/* Navegação */}
          <nav className="md:col-span-3" aria-label="Navegação do rodapé">
            <p className="text-[0.66rem] font-semibold uppercase tracking-[0.22em] text-sand-500">Navegação</p>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-sm text-sand-300 transition-colors hover:text-gold-300">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contato */}
          <div className="md:col-span-4">
            <p className="text-[0.66rem] font-semibold uppercase tracking-[0.22em] text-sand-500">Contato</p>
            <ul className="mt-5 space-y-3">
              <li>
                <a
                  href={whatsappUrl()}
                  {...(hasWhatsApp ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="inline-flex items-center gap-2.5 text-sm text-sand-300 transition-colors hover:text-gold-300"
                >
                  <WhatsAppIcon className="size-4" /> WhatsApp comercial
                </a>
              </li>
              {hasInstagram && (
                <li>
                  <a
                    href={siteConfig.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 text-sm text-sand-300 transition-colors hover:text-gold-300"
                  >
                    <InstagramIcon className="size-4" /> Instagram
                  </a>
                </li>
              )}
            </ul>
            <p className="mt-6 text-[0.66rem] font-semibold uppercase tracking-[0.22em] text-sand-500">Atuação</p>
            <p className="mt-3 flex flex-wrap gap-x-1.5 gap-y-1 text-sm leading-relaxed text-sand-300">
              {siteConfig.locations.map((city) => (
                <span key={city} className="inline-flex items-center gap-1.5 whitespace-nowrap">
                  <span className="size-1 rounded-full bg-gold-400" aria-hidden="true" />
                  {city}
                </span>
              ))}
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-col-reverse items-start justify-between gap-6 border-t border-sand-50/[0.06] pt-7 sm:flex-row sm:items-center">
          <p className="text-xs text-sand-500">
            © {year} {siteConfig.name}. Todos os direitos reservados.
          </p>
          <a
            href="#inicio"
            className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-sand-400 transition-colors hover:text-gold-300"
          >
            Voltar ao topo
            <span className="grid size-8 place-items-center rounded-full border border-sand-50/10 transition-all duration-300 group-hover:border-gold-400/60 group-hover:-translate-y-0.5">
              <ArrowUp className="size-3.5" aria-hidden="true" />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
