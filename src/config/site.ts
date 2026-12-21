/**
 * Configurações do site — Arthur Lopes
 *
 * Todos os canais de contato são configuráveis aqui ou por variáveis de
 * ambiente (arquivo `.env`, Vercel ou Cloudflare Pages):
 *
 *   VITE_WHATSAPP_NUMBER=5581999999999   (somente dígitos: DDI + DDD + número)
 *   VITE_INSTAGRAM_URL=https://instagram.com/seu.perfil
 *
 * Nenhum número ou endereço fictício é usado por padrão. Enquanto o número
 * não for configurado, os botões de contato levam o visitante à seção
 * "Contato" da própria página.
 */

const env = import.meta.env as Record<string, string | undefined>;

const onlyDigits = (value?: string) => (value ?? "").replace(/\D/g, "");

export const siteConfig = {
  name: "Arthur Lopes",
  initials: "AL",
  role: "Gestão estratégica de imóveis",
  /** Marca de gestão e consultoria */
  brand: "Método TL",

  /** Número comercial do WhatsApp (somente dígitos). Ex.: "5581999999999" */
  whatsappNumber: onlyDigits(env.VITE_WHATSAPP_NUMBER),

  /** Mensagem pré-preenchida do botão principal */
  whatsappMessage:
    "Olá, Arthur! Conheci seu portfólio e gostaria de conversar sobre a gestão do meu imóvel.",

  /** URL completa do perfil no Instagram. Ex.: "https://instagram.com/perfil" */
  instagramUrl: (env.VITE_INSTAGRAM_URL ?? "").trim(),

  /** Cidades onde Arthur atua */
  locations: ["Carneiros", "Porto de Galinhas", "Gravatá", "Muro Alto"],

  /** Valor inicial dos pacotes (exibido na seção de serviços) */
  packages: {
    from: "349,90",
  },

  /**
   * Fotografias reais de Arthur Lopes.
   * Basta colocar os arquivos em `public/images/` com estes nomes.
   * Enquanto não existirem, um espaço reservado elegante é exibido.
   */
  photos: {
    hero: "/images/arthur-lopes-hero.jpeg",
    about: "/images/fotoarthur.jpeg",
  },
} as const;

export const CONTACT_ANCHOR = "#contato";

/**
 * Gera o link do WhatsApp com mensagem pré-preenchida.
 * Se o número ainda não estiver configurado, direciona para a seção de contato.
 */
export function whatsappUrl(message: string = siteConfig.whatsappMessage): string {
  if (!siteConfig.whatsappNumber) return CONTACT_ANCHOR;
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const hasWhatsApp = Boolean(siteConfig.whatsappNumber);
export const hasInstagram = Boolean(siteConfig.instagramUrl);

/** Mensagens específicas por serviço */
export const serviceMessages = {
  gestaoComercial:
    "Olá, Arthur! Conheci seu portfólio e tenho interesse na Administração de Reservas (15% de comissão) para o meu imóvel.",
  airbnb:
    "Olá, Arthur! Conheci seu portfólio e gostaria de profissionalizar o anúncio do meu imóvel no Airbnb.",
  gestaoCompleta:
    "Olá, Arthur! Conheci seu portfólio e tenho interesse na Gestão Completa para o meu imóvel.",
  fotos:
    "Olá, Arthur! Conheci seu portfólio e gostaria de saber mais sobre fotos e vídeos profissionais para o meu imóvel.",
  avaliacao:
    "Olá, Arthur! Conheci seu portfólio e gostaria de uma avaliação do meu imóvel.",
} as const;

if (import.meta.env.DEV && !siteConfig.whatsappNumber) {
  console.info(
    "[site] Defina VITE_WHATSAPP_NUMBER no arquivo .env para ativar os botões de WhatsApp."
  );
}
