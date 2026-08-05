export type Category =
  | "Todos"
  | "Kuripes"
  | "Tepis"
  | "Cachimbos"
  | "Filtros"
  | "Outros";

export type Product = {
  id: string;
  name: string;
  category: Exclude<Category, "Todos">;
  price: number;
  image: string;
  tag: "Novidade" | "Mais Vendido" | null;
  description: string;
};

export const CATEGORIES: Category[] = [
  "Todos",
  "Kuripes",
  "Tepis",
  "Cachimbos",
  "Filtros",
  "Outros",
];

/** WhatsApp do Yawaruna (DDI + DDD + número). */
export const WHATSAPP_NUMBER = "5511991120620";

export const STORE_NAME = "Yawaruna";
export const STORE_TAGLINE = "Instrumentos de Poder";
export const INSTAGRAM_URL = "https://www.instagram.com/yawaruna_tepi/";

/**
 * Logo ativo — troque o arquivo em /public/logo.png
 * Alternativas em /public/logos/ (logo1–logo4.png).
 */
export const LOGO_PATH = "/logo.png";
