export type Lang = 'es' | 'en' | 'pt';

export interface RouteParams {
  lang: Lang;
  slug?: string;
  type?: string;
  category?: string;
}
