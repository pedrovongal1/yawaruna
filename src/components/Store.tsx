"use client";

import { useMemo, useState } from "react";
import type { Category, Product } from "@/lib/types";
import { Header } from "./Header";
import { CategoryNav } from "./CategoryNav";
import { Hero } from "./Hero";
import { ProductGrid } from "./ProductGrid";
import { Footer } from "./Footer";

type StoreProps = {
  products: Product[];
};

export function Store({ products }: StoreProps) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<Category>("Todos");

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();

    return products.filter((product) => {
      const matchesCategory =
        category === "Todos" || product.category === category;
      const matchesSearch =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [products, search, category]);

  return (
    <>
      <Header search={search} onSearchChange={setSearch} />
      <CategoryNav active={category} onChange={setCategory} />
      <main className="flex-1">
        <Hero />
        <section
          id="vitrine"
          className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14"
        >
          <div className="mb-8 flex flex-col gap-2 sm:mb-10">
            <h2 className="font-display text-3xl tracking-wide text-[var(--ink)] uppercase sm:text-4xl">
              Instrumentos
            </h2>
            <p className="text-sm text-[var(--muted)]">
              {filtered.length}{" "}
              {filtered.length === 1
                ? "peça disponível"
                : "peças disponíveis"}
            </p>
          </div>
          <ProductGrid products={filtered} />
        </section>
      </main>
      <Footer />
    </>
  );
}
