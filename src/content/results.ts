/**
 * Conteúdo da seção de resultados.
 *
 * Mantenha avaliações e métricas alinhadas às informações fornecidas e
 * autorizadas para divulgação. Imagens ficam em `public/images/resultados/`.
 */

export interface GuestReview {
  /** Avaliação autêntica do hóspede */
  quote: string;
  /** Nome ou iniciais do hóspede */
  author: string;
  /** Plataforma de origem. Ex.: "Airbnb" */
  source?: string;
  /** Imóvel avaliado */
  property?: string;
  /** Nota de 1 a 5 */
  rating?: 1 | 2 | 3 | 4 | 5;
}

export interface PerformanceMetric {
  /** Nome do indicador. Ex.: "Taxa de ocupação" */
  label: string;
  /** Valor real. Ex.: "82%" */
  value: string;
  /** Contexto. Ex.: "alta temporada 2025" */
  note?: string;
}

export interface ListingExample {
  /** Título do anúncio */
  title: string;
  /** Captura ou fotografia do anúncio */
  image: string;
  /** Link opcional para o anúncio */
  link?: string;
}

export const results = {
  reviews: [
    {
      quote: "Tudo impecável! O imóvel superou nossas expectativas. Com certeza voltaremos!",
      author: "Hóspede",
      rating: 5,
    },
  ] as GuestReview[],
  metrics: [
    { value: "+90%", label: "Taxa de ocupação" },
    { value: "+120", label: "Reservas realizadas" },
    { value: "+35%", label: "Aumento de receita" },
  ] as PerformanceMetric[],
  listings: [
    {
      title: "Anúncios profissionais",
      image: "/images/resultados/anuncio-profissional.jpg",
    },
  ] as ListingExample[],
};

export const hasResults =
  results.reviews.length > 0 ||
  results.metrics.length > 0 ||
  results.listings.length > 0;
