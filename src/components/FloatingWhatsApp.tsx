import { useEffect, useState } from "react";
import { cn } from "@/utils/cn";
import { hasWhatsApp, whatsappUrl } from "@/config/site";
import { WhatsAppIcon } from "./ui/BrandIcons";

/**
 * Botão flutuante de WhatsApp — aparece após a primeira dobra e se esconde
 * quando a seção de contato está visível (para não duplicar a chamada).
 */
export function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false);
  const [nearContact, setNearContact] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.7);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const target = document.querySelector("#contato");
    if (!target || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => setNearContact(entry.isIntersecting), {
      threshold: 0.25,
    });
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  const show = visible && !nearContact;

  return (
    <a
      href={whatsappUrl()}
      {...(hasWhatsApp ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      aria-label="Falar com Arthur Lopes pelo WhatsApp"
      tabIndex={show ? 0 : -1}
      className={cn(
        "group fixed bottom-[max(1.15rem,env(safe-area-inset-bottom))] right-4 z-30 hidden items-center gap-0 rounded-full bg-gradient-to-r from-gold-400 to-gold-300 p-3.5 text-ink-950 shadow-[0_18px_40px_-12px_rgba(18,181,245,0.75)] transition-all duration-500 ease-out hover:brightness-110 sm:flex sm:right-7",
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      )}
    >
      <WhatsAppIcon className="size-6" />
      <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold transition-all duration-500 ease-out group-hover:ml-2.5 group-hover:max-w-[12rem] group-focus-visible:ml-2.5 group-focus-visible:max-w-[12rem]">
        Falar com Arthur
      </span>
    </a>
  );
}
