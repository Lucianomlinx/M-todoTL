import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/utils/cn";
import { siteConfig, whatsappUrl } from "@/config/site";
import { WhatsAppIcon } from "./ui/BrandIcons";

export const NAV_LINKS = [
  { label: "Sobre", href: "#sobre" },
  { label: "Diferencial", href: "#diferencial" },
  { label: "Serviços", href: "#servicos" },
  { label: "Resultados", href: "#resultados" },
  { label: "Conhecimentos", href: "#conhecimentos" },
  { label: "Contato", href: "#contato" },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");

  // Fundo translúcido após rolagem
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Destaque da seção ativa
  useEffect(() => {
    const sections = ["#inicio", ...NAV_LINKS.map((l) => l.href)]
      .map((href) => document.querySelector<HTMLElement>(href))
      .filter((el): el is HTMLElement => Boolean(el));
    if (sections.length === 0 || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        }
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  // Trava a rolagem e fecha com ESC quando o menu móvel está aberto
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-gold-400 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-ink-950"
      >
        Ir para o conteúdo
      </a>

      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled || open
            ? "border-b border-sand-50/[0.06] bg-ink-950/75 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        )}
      >
        <nav
          className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between px-5 sm:px-8 lg:h-20 lg:px-12"
          aria-label="Navegação principal"
        >
          {/* Marca */}
          <a href="#inicio" className="group flex items-center gap-3" aria-label="Arthur Lopes — início">
            <span className="grid size-9 place-items-center rounded-lg border border-gold-400/40 bg-ink-900 font-display text-lg italic leading-none text-gold-300 transition-colors duration-300 group-hover:border-gold-300">
              {siteConfig.initials}
            </span>
            <span className="flex flex-col leading-none">
              <span className="text-[0.95rem] font-bold tracking-tight text-sand-50">{siteConfig.name}</span>
              <span className="mt-1 hidden text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-sand-400 xl:block">
                {siteConfig.role}
              </span>
            </span>
          </a>

          {/* Links — desktop */}
          <ul className="hidden items-center gap-4 lg:flex xl:gap-7">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-current={active === link.href ? "true" : undefined}
                    className={cn(
                      "link-underline text-[0.78rem] font-medium tracking-wide transition-colors duration-300 xl:text-[0.84rem]",
                    active === link.href ? "text-sand-50" : "text-sand-400 hover:text-sand-50"
                  )}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* CTA + menu */}
          <div className="flex items-center gap-3">
            <a
              href={whatsappUrl()}
              {...(whatsappUrl().startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              aria-label="Falar comigo"
              className="hidden items-center gap-2 rounded-full border border-gold-400/50 px-3 py-2 text-[0.82rem] font-semibold text-gold-300 transition-all duration-300 hover:bg-gold-400 hover:text-ink-950 lg:inline-flex xl:px-4"
            >
              <WhatsAppIcon className="size-4" />
              <span className="hidden xl:inline">Falar comigo</span>
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="menu-mobile"
              aria-label={open ? "Fechar menu" : "Abrir menu"}
              className="grid size-11 place-items-center rounded-full border border-sand-50/10 text-sand-50 transition-colors hover:border-gold-400/50 lg:hidden"
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Menu móvel */}
      <div
        id="menu-mobile"
        inert={!open}
        aria-hidden={!open}
        className={cn(
          "fixed inset-0 z-[45] flex flex-col bg-ink-950/95 px-6 pb-10 pt-28 backdrop-blur-2xl transition-all duration-500 ease-out lg:hidden",
          open ? "visible opacity-100" : "invisible opacity-0"
        )}
      >
        <ul className="flex flex-col gap-1">
          {NAV_LINKS.map((link, i) => (
            <li
              key={link.href}
              style={{ transitionDelay: open ? `${80 + i * 50}ms` : "0ms" }}
              className={cn(
                "border-b border-sand-50/[0.06] transition-all duration-500 ease-out",
                open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
              )}
            >
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between py-4 text-2xl font-bold tracking-tight text-sand-50"
              >
                {link.label}
                <span className="font-display text-base italic text-gold-400">0{i + 1}</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-auto space-y-4">
          <a
            href={whatsappUrl()}
            onClick={() => setOpen(false)}
            {...(whatsappUrl().startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="flex w-full items-center justify-center gap-2.5 rounded-full bg-gold-400 px-6 py-4 text-base font-semibold text-ink-950"
          >
            <WhatsAppIcon className="size-5" />
            Falar com Arthur Lopes
          </a>
          <p className="flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1 text-center text-[0.68rem] font-medium uppercase leading-relaxed tracking-[0.16em] text-sand-500">
            {siteConfig.locations.map((city) => (
              <span key={city} className="inline-flex items-center gap-1.5 whitespace-nowrap">
                <span className="size-1 rounded-full bg-gold-400" aria-hidden="true" />
                {city}
              </span>
            ))}
          </p>
        </div>
      </div>
    </>
  );
}
