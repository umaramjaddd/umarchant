// src/components/AllProducts.jsx
"use client";

import { useSelector } from "react-redux";
import ProductCard from "./ProductCard";
import Link from "next/link";

export default function AllProducts({ title = "BEST SELLERS", showAll = "no" }) {
  const { products, loading } = useSelector((state) => state.products);

  const displayProducts = showAll === "yes" ? products : products.slice(0, 12);
  const formattedTitle =
    title === "Our Masterpieces" ? "Featured Collection" : title;

  return (
    <section className="py-16 bg-[var(--sf-bg)] border-t border-[var(--sf-border)] transition-colors duration-500">
      {/* Editorial Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 pb-5 border-b border-[var(--sf-border)] gap-4">
        <div>
          <span className="text-[10px] uppercase tracking-[0.32em] text-[var(--sf-text-subtle)] font-semibold block mb-2">
            02 / Studio Archive
          </span>
          <h2 className="font-editorial font-semibold text-3xl md:text-5xl text-[var(--sf-text)] tracking-tight leading-none">
            {formattedTitle}
          </h2>
        </div>
        <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--sf-text-muted)] font-medium">
          {displayProducts.length} Bespoke Pieces
        </p>
      </div>

      {loading && products.length === 0 ? (
        <div className="flex justify-center py-24 bg-[var(--sf-bg)]">
          <div className="w-8 h-8 border-2 border-[var(--sf-text)] border-t-transparent rounded-full animate-spin" />
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {displayProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

      {/* Explore All Button */}
      {showAll === "no" && products.length > 12 && (
        <div className="mt-16 text-center">
          <Link href="/products">
            <button className="px-10 py-4 bg-[var(--sf-btn-bg)] text-[var(--sf-btn-text)] border border-[var(--sf-btn-bg)] font-semibold tracking-[0.25em] uppercase text-[11px] text-center rounded-full hover:bg-[var(--sf-btn-hover)] hover:scale-[1.02] transition-all duration-300 cursor-pointer inline-block shadow-[var(--sf-card-shadow)]">
              View Complete Archive
            </button>
          </Link>
        </div>
      )}
    </section>
  );
}
