import type { Product } from "./types";
import fallbackProducts from "@/data/products.json";

/** Planilha pública — cadastro diário do Yawaruna. */
export const SHEET_ID =
  process.env.NEXT_PUBLIC_SHEET_ID ??
  "1K_yGUXhC3OJ-twUDy8jzQv-5uidV-mMmTlmVaXeg4OI";

export const SHEET_GID = process.env.NEXT_PUBLIC_SHEET_GID ?? "0";

const CSV_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/export?format=csv&gid=${SHEET_GID}`;

const HEADER_ALIASES: Record<string, keyof RowFields> = {
  id: "id",
  nome: "name",
  name: "name",
  categoria: "category",
  category: "category",
  preco: "price",
  preço: "price",
  price: "price",
  imagem: "image",
  image: "image",
  foto: "image",
  tag: "tag",
  descricao: "description",
  descrição: "description",
  description: "description",
};

type RowFields = {
  id: string;
  name: string;
  category: string;
  price: string;
  image: string;
  tag: string;
  description: string;
};

const VALID_CATEGORIES = new Set([
  "Kuripes",
  "Tepis",
  "Cachimbos",
  "Filtros",
  "Outros",
]);

function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    const next = text[i + 1];

    if (inQuotes) {
      if (char === '"' && next === '"') {
        cell += '"';
        i++;
      } else if (char === '"') {
        inQuotes = false;
      } else {
        cell += char;
      }
      continue;
    }

    if (char === '"') {
      inQuotes = true;
    } else if (char === ",") {
      row.push(cell.trim());
      cell = "";
    } else if (char === "\n") {
      row.push(cell.trim());
      if (row.some((value) => value !== "")) rows.push(row);
      row = [];
      cell = "";
    } else if (char !== "\r") {
      cell += char;
    }
  }

  row.push(cell.trim());
  if (row.some((value) => value !== "")) rows.push(row);

  return rows;
}

function normalizeHeader(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function parsePrice(value: string): number | null {
  const cleaned = value
    .replace(/R\$\s?/gi, "")
    .replace(/\s/g, "")
    .replace(/\./g, "")
    .replace(",", ".");
  const price = Number(cleaned);
  return Number.isFinite(price) ? price : null;
}

function normalizeCategory(value: string): Product["category"] | null {
  const trimmed = value.trim();
  if (VALID_CATEGORIES.has(trimmed)) {
    return trimmed as Product["category"];
  }
  return null;
}

function normalizeTag(value: string): Product["tag"] {
  const trimmed = value.trim();
  if (!trimmed) return null;
  const lower = trimmed.toLowerCase();
  if (lower.includes("novidade")) return "Novidade";
  if (lower.includes("vendido") || lower.includes("mais")) return "Mais Vendido";
  return null;
}

export function normalizeImageUrl(url: string): string {
  const trimmed = url.trim();
  if (!trimmed) return "";

  if (trimmed.startsWith("/")) return trimmed;

  const fileMatch =
    trimmed.match(/\/file\/d\/([^/]+)/) ||
    trimmed.match(/[?&]id=([^&]+)/);

  if (fileMatch?.[1] && trimmed.includes("drive.google.com")) {
    return `https://drive.google.com/uc?export=view&id=${fileMatch[1]}`;
  }

  return trimmed;
}

function rowsToProducts(rows: string[][]): Product[] {
  if (rows.length < 2) return [];

  const headers = rows[0].map(normalizeHeader);
  const indexMap: Partial<Record<keyof RowFields, number>> = {};

  headers.forEach((header, index) => {
    const key = HEADER_ALIASES[header];
    if (key) indexMap[key] = index;
  });

  if (indexMap.name === undefined || indexMap.price === undefined) {
    return [];
  }

  const products: Product[] = [];

  for (let i = 1; i < rows.length; i++) {
    const row = rows[i];
    const get = (key: keyof RowFields) =>
      indexMap[key] !== undefined ? (row[indexMap[key]!] ?? "").trim() : "";

    const name = get("name");
    const price = parsePrice(get("price"));
    const category = normalizeCategory(get("category") || "Kuripes");
    const image = normalizeImageUrl(get("image"));

    if (!name || price === null || !category) continue;

    products.push({
      id: get("id") || `sheet-${i}`,
      name,
      category,
      price,
      image: image || "/products/kur-001.jpg",
      tag: normalizeTag(get("tag")),
      description: get("description"),
    });
  }

  return products;
}

export async function fetchProductsFromSheet(): Promise<Product[]> {
  const response = await fetch(CSV_URL, {
    next: { revalidate: 60 },
    headers: { Accept: "text/csv" },
  });

  if (!response.ok) {
    throw new Error(`Falha ao ler a planilha (${response.status})`);
  }

  const text = await response.text();
  if (!text.trim()) return [];

  return rowsToProducts(parseCsv(text));
}

export async function getProducts(): Promise<Product[]> {
  try {
    const fromSheet = await fetchProductsFromSheet();
    if (fromSheet.length > 0) return fromSheet;
  } catch (error) {
    console.warn("Planilha indisponível, usando products.json:", error);
  }

  return fallbackProducts as Product[];
}
