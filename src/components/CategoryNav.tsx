"use client";

import { CATEGORIES, type Category } from "@/lib/types";

type CategoryNavProps = {
  active: Category;
  onChange: (category: Category) => void;
};

export function CategoryNav({ active, onChange }: CategoryNavProps) {
  return (
    <nav
      aria-label="Categorias"
      className="border-b border-[var(--border)] bg-[var(--bg-elevated)]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <ul className="scrollbar-hide -mx-4 flex gap-2 overflow-x-auto px-4 py-3 sm:mx-0 sm:justify-center sm:gap-3 sm:overflow-visible sm:px-0">
          {CATEGORIES.map((category) => {
            const isActive = category === active;
            return (
              <li key={category} className="shrink-0">
                <button
                  type="button"
                  onClick={() => onChange(category)}
                  className={`rounded-full px-4 py-2 text-sm tracking-wide transition ${
                    isActive
                      ? "bg-[var(--leaf)] text-white shadow-sm"
                      : "bg-[var(--panel)] text-[var(--muted-ink)] hover:bg-[var(--leaf-soft)] hover:text-[var(--ink)]"
                  }`}
                >
                  {category}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
