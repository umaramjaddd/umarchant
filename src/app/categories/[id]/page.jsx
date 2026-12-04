"use client";

import { useState, useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import {
  fetchCategories,
  fetchProducts,
  fetchSubCategories,
} from "@/Redux/Slices/productsSlice";
import { useParams, useSearchParams } from "next/navigation";
import ProductCard from "@/components/ProductCard";

export default function CategoryPage() {
  const dispatch = useDispatch();
  const { categories, products, subCategories, loading } = useSelector(
    (state) => state.products
  );

  useEffect(() => {
    if (categories.length === 0) dispatch(fetchCategories());
    if (subCategories.length === 0) dispatch(fetchSubCategories());
    if (products.length === 0) dispatch(fetchProducts());
  }, [dispatch, categories.length, subCategories.length, products.length]);

  const params = useParams();
  const searchParams = useSearchParams();
  const categoryId = Number(params.id);
  const querySub = Number(searchParams.get("sub")) || null;

  const currentCategory = useMemo(
    () => categories.find((c) => c.id === categoryId),
    [categories, categoryId]
  );

  const filteredSubCategories = useMemo(
    () => subCategories.filter((sub) => sub.category_id === categoryId),
    [subCategories, categoryId]
  );

  // Track user's manual pill/sidebar selection scoped to the current category & URL query
  const [userSelection, setUserSelection] = useState(null);

  const selectedSub = useMemo(() => {
    if (filteredSubCategories.length === 0) return null;

    if (
      userSelection &&
      userSelection.categoryId === categoryId &&
      userSelection.querySub === querySub &&
      filteredSubCategories.some((s) => s.id === userSelection.subId)
    ) {
      return userSelection.subId;
    }

    if (querySub && filteredSubCategories.some((s) => s.id === querySub)) {
      return querySub;
    }

    return filteredSubCategories[0].id;
  }, [filteredSubCategories, userSelection, categoryId, querySub]);

  const handleSelectSub = (subId) => {
    setUserSelection({ categoryId, querySub, subId });
  };

  // Count pieces per sub-category for clear filter badges
  const productCountBySub = useMemo(() => {
    const counts = {};
    for (const prod of products) {
      if (prod.sub_category_id != null) {
        counts[prod.sub_category_id] = (counts[prod.sub_category_id] || 0) + 1;
      }
    }
    return counts;
  }, [products]);

  const filteredProducts = useMemo(
    () => products.filter((p) => p.sub_category_id === selectedSub),
    [products, selectedSub]
  );

  const activeSubCategory = useMemo(
    () => filteredSubCategories.find((s) => s.id === selectedSub) || null,
    [filteredSubCategories, selectedSub]
  );

  if (loading && filteredSubCategories.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center bg-[var(--sf-bg)] px-4">
        <div className="w-9 h-9 border-2 border-[var(--sf-text)] border-t-transparent rounded-full animate-spin" />
        <p className="mt-4 text-[10px] uppercase tracking-[0.28em] text-[var(--sf-text-subtle)] font-semibold">
          Loading Collection...
        </p>
      </div>
    );
  }

  if (!filteredSubCategories.length) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center bg-[var(--sf-bg)] px-4 text-center">
        <p className="text-[var(--sf-text-subtle)] font-editorial italic text-2xl sm:text-3xl tracking-wide">
          Archive Empty
        </p>
        <Link
          href="/products"
          className="mt-5 inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[var(--sf-btn-bg)] text-[var(--sf-btn-text)] text-[10px] uppercase tracking-[0.22em] font-bold hover:bg-[var(--sf-btn-hover)] transition-all"
        >
          Browse All Products
          <ArrowRight size={13} />
        </Link>
      </div>
    );
  }

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16 max-w-7xl mx-auto min-h-screen bg-[var(--sf-bg)] text-[var(--sf-text)] transition-colors duration-500 overflow-x-clip">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] text-[var(--sf-text-subtle)] font-semibold mb-4 sm:mb-6"
      >
        <Link href="/" className="hover:text-[var(--sf-text)] transition-colors">
          Home
        </Link>
        <ChevronRight size={12} className="opacity-60" />
        <Link href="/products" className="hover:text-[var(--sf-text)] transition-colors">
          Products
        </Link>
        <ChevronRight size={12} className="opacity-60" />
        <span className="text-[var(--sf-text)] truncate max-w-[180px] sm:max-w-none">
          {currentCategory?.name || "Collection"}
        </span>
      </nav>

      {/* Responsive Editorial Category Header */}
      <div className="mb-8 sm:mb-12 border-b border-[var(--sf-border)] pb-6 sm:pb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="min-w-0">
          <span className="text-[var(--sf-text-subtle)] text-[10px] uppercase tracking-[0.32em] font-semibold mb-1.5 block">
            Curated Collection
          </span>
          <h1 className="font-editorial font-semibold text-3xl sm:text-5xl lg:text-6xl text-[var(--sf-text)] tracking-tight leading-[1.02] break-words">
            {currentCategory?.name || "Masterpieces"}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {activeSubCategory && (
            <span className="px-3.5 py-1.5 rounded-full bg-[var(--sf-surface-muted)] border border-[var(--sf-border)] text-[10px] uppercase tracking-[0.2em] font-bold text-[var(--sf-text)]">
              {activeSubCategory.name}
            </span>
          )}
          <span className="px-3.5 py-1.5 rounded-full border border-[var(--sf-border)] text-[10px] uppercase tracking-[0.2em] font-semibold text-[var(--sf-text-muted)]">
            {filteredProducts.length}{" "}
            {filteredProducts.length === 1 ? "Piece" : "Pieces"}
          </span>
        </div>
      </div>

      {/* Mobile & Tablet Horizontal Specialty Filter Strip */}
      <div className="lg:hidden mb-7">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-[10px] uppercase tracking-[0.26em] text-[var(--sf-text-subtle)] font-semibold">
            Filter by Specialty
          </h3>
          <span className="text-[9px] uppercase tracking-[0.2em] text-[var(--sf-text-subtle)]">
            {filteredSubCategories.length} Lines
          </span>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap">
          {filteredSubCategories.map((sub) => {
            const isSelected = selectedSub === sub.id;
            const count = productCountBySub[sub.id] || 0;

            return (
              <button
                key={sub.id}
                type="button"
                onClick={() => handleSelectSub(sub.id)}
                className={`shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-full border text-[11px] uppercase tracking-[0.18em] transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? "bg-[var(--sf-btn-bg)] text-[var(--sf-btn-text)] border-[var(--sf-btn-bg)] font-bold shadow-xs"
                    : "bg-[var(--sf-surface)] text-[var(--sf-text-muted)] border-[var(--sf-border)] hover:border-[var(--sf-border-hover)] hover:text-[var(--sf-text)] font-medium"
                }`}
              >
                <span>{sub.name}</span>
                <span
                  className={`text-[9px] px-1.5 py-0.5 rounded-full ${
                    isSelected
                      ? "bg-[var(--sf-bg)]/20 text-[var(--sf-btn-text)]"
                      : "bg-[var(--sf-surface-muted)] text-[var(--sf-text-subtle)]"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start">
        {/* Desktop Sticky Sidebar */}
        <aside className="hidden lg:block w-60 xl:w-64 shrink-0 lg:sticky lg:top-28">
          <h3 className="text-[10px] uppercase tracking-[0.28em] text-[var(--sf-text-subtle)] font-semibold mb-5">
            Filter by Specialty
          </h3>
          <div className="flex flex-col gap-2">
            {filteredSubCategories.map((sub) => {
              const isSelected = selectedSub === sub.id;
              const count = productCountBySub[sub.id] || 0;

              return (
                <button
                  key={sub.id}
                  type="button"
                  onClick={() => handleSelectSub(sub.id)}
                  className={`group flex items-center justify-between text-left text-xs uppercase tracking-[0.18em] transition-all duration-200 relative py-2.5 pr-3 rounded-xl cursor-pointer ${
                    isSelected
                      ? "text-[var(--sf-text)] font-bold pl-6 bg-[var(--sf-surface-muted)] border border-[var(--sf-border)]"
                      : "text-[var(--sf-text-muted)] hover:text-[var(--sf-text)] pl-2 hover:pl-3 border border-transparent"
                  }`}
                >
                  {isSelected && (
                    <span className="absolute left-2.5 top-1/2 -translate-y-1/2 w-2.5 h-[1.5px] bg-[var(--sf-text)]" />
                  )}
                  <span className="truncate pr-2">{sub.name}</span>
                  <span className="text-[10px] text-[var(--sf-text-subtle)] font-semibold shrink-0">
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-8 pt-6 border-t border-[var(--sf-border)]">
            <Link
              href="/products"
              className="group inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] font-bold text-[var(--sf-text-muted)] hover:text-[var(--sf-text)] transition-colors"
            >
              <span>Complete Archive</span>
              <ArrowRight
                size={12}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="flex-1 w-full min-w-0">
          {filteredProducts.length === 0 ? (
            <div className="bg-[var(--sf-bg-soft)] border border-dashed border-[var(--sf-border)] py-16 sm:py-20 px-6 text-center rounded-2xl">
              <p className="text-[var(--sf-text-muted)] font-editorial italic text-xl sm:text-2xl">
                No pieces currently in this selection.
              </p>
              <button
                type="button"
                onClick={() => handleSelectSub(filteredSubCategories[0]?.id)}
                className="mt-5 px-6 py-2.5 rounded-full bg-[var(--sf-btn-bg)] text-[var(--sf-btn-text)] text-[10px] uppercase tracking-[0.22em] font-bold hover:bg-[var(--sf-btn-hover)] transition-all cursor-pointer"
              >
                View First Line
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6">
              {filteredProducts.map((prod) => (
                <ProductCard key={prod.id} product={prod} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
