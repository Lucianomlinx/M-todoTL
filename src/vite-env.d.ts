/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Número comercial do WhatsApp (somente dígitos: DDI + DDD + número) */
  readonly VITE_WHATSAPP_NUMBER?: string;
  /** URL completa do perfil no Instagram */
  readonly VITE_INSTAGRAM_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
