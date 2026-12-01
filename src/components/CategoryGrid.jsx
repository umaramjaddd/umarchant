// src/components/CategoryGrid.jsx
"use client";

import { useSelector } from "react-redux";
import CategoryCard from "@/components/CategoryCard";

export default function CategoryGrid() {
  const { categories, loading } = useSelector((state) => state.products);

  if (loading && categories.length === 0)
    return (
      <div className="py-24 flex flex-col items-center bg-[var(--sf-bg)]">
        <div className="animate-spin rounded-full h-9 w-9 border-2 border-[var(--sf-text)] border-t-transparent" />
        <p className="mt-4 text-[var(--sf-text-subtle)] font-sans uppercase text-[10px] tracking-[0.28em] font-semibold">
          Loading Collections...
        </p>
      </div>
    );

  return (
    <section className="py-16 bg-[var(--sf-bg)] transition-colors duration-500">
      {/* Editorial Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 pb-5 border-b border-[var(--sf-border)] gap-4">
        <div>
          <span className="text-[10px] uppercase tracking-[0.32em] text-[var(--sf-text-subtle)] font-bold block mb-2">
            01 / Product Lines
          </span>
          <h2 className="font-editorial font-bold text-3xl md:text-5xl text-[var(--sf-text)] tracking-tight leading-none">
            Product <span className="italic font-semibold text-[var(--sf-text-muted)]">Categories</span>
          </h2>
        </div>
        <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--sf-text-muted)] font-semibold">
          Custom Hoodies, Sportswear &amp; Streetwear
        </p>
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {categories.map((cat) => (
          <CategoryCard key={cat.id} category={cat} />
        ))}
      </div>
    </section>
  );
}
