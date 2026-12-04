"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { useSelector } from "react-redux";
import { ArrowRight, ArrowUpRight, Layers, Sparkles } from "lucide-react";

/**
 * Renders a Next.js Image (local or remote) with a subtle icon fallback when no src is present.
 */
function MediaThumb({ src, alt, className = "", sizes = "160px" }) {
  if (!src) {
    return (
      <div
        className={`w-full h-full flex items-center justify-center bg-[var(--sf-surface-muted)] text-[var(--sf-text-subtle)] ${className}`}
      >
        <Layers size={16} strokeWidth={1.5} />
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt || "Collection preview"}
      fill
      sizes={sizes}
      className={className}
    />
  );
}

export default function ProductsFlyout({ onClose, onMouseEnter, onMouseLeave }) {
  const { categories, subCategories, products, loading } = useSelector(
    (state) => state.products
  );

  const [hoveredCatId, setHoveredCatId] = useState(null);
  const [hoveredSubId, setHoveredSubId] = useState(null);

  // Sync default active category when categories load or flyout opens
  const activeCategory = useMemo(() => {
    if (!categories || categories.length === 0) return null;
    return categories.find((c) => c.id === hoveredCatId) || categories[0];
  }, [categories, hoveredCatId]);

  // Sub-categories belonging to the currently active category
  const activeSubCategories = useMemo(() => {
    if (!activeCategory) return [];
    return subCategories.filter((sub) => sub.category_id === activeCategory.id);
  }, [subCategories, activeCategory]);

  // Map sub-category ID -> product count for quick display
  const productCountBySub = useMemo(() => {
    const counts = {};
    for (const prod of products) {
      if (prod.sub_category_id != null) {
        counts[prod.sub_category_id] = (counts[prod.sub_category_id] || 0) + 1;
      }
    }
    return counts;
  }, [products]);

  // Products featured in the right-hand editorial showcase
  const showcaseProducts = useMemo(() => {
    if (!products || products.length === 0) return [];
    if (hoveredSubId) {
      const subMatches = products.filter((p) => p.sub_category_id === hoveredSubId);
      if (subMatches.length > 0) return subMatches.slice(0, 2);
    }
    const subIds = new Set(activeSubCategories.map((s) => s.id));
    const catMatches = products.filter((p) => subIds.has(p.sub_category_id));
    return (catMatches.length > 0 ? catMatches : products).slice(0, 2);
  }, [products, activeSubCategories, hoveredSubId]);

  const activeSub = useMemo(
    () => activeSubCategories.find((s) => s.id === hoveredSubId) || null,
    [activeSubCategories, hoveredSubId]
  );

  const heroPreviewImage =
    (activeSub && showcaseProducts[0]?.thumbnail) ||
    activeCategory?.image ||
    showcaseProducts[0]?.thumbnail ||
    null;

  return (
    <>
      {/* Subtle backdrop scrim below navbar for depth & clean click-outside dismissal */}
      <div
        onClick={onClose}
        aria-hidden="true"
        className="absolute inset-x-0 top-full h-screen bg-black/20 backdrop-blur-[2px] z-40 transition-opacity duration-300"
      />

      {/* Flyout Wrapper with invisible top hover bridge */}
      <div
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        className="absolute top-full left-0 w-full z-50 pt-3 px-6 pointer-events-auto"
      >
        <div className="max-w-7xl mx-auto bg-[var(--sf-surface)]/95 backdrop-blur-2xl border border-[var(--sf-border)] rounded-3xl shadow-[var(--sf-card-shadow)] overflow-hidden animate-flyout-enter">
          {loading && categories.length === 0 ? (
            <div className="grid grid-cols-12 divide-x divide-[var(--sf-border)] min-h-[360px]">
              <div className="col-span-3 p-6 space-y-3">
                {[...Array(5)].map((_, i) => (
                  <div
                    key={i}
                    className="h-12 rounded-xl bg-[var(--sf-surface-muted)] animate-pulse"
                  />
                ))}
              </div>
              <div className="col-span-5 p-7 space-y-4">
                <div className="h-7 w-48 rounded-lg bg-[var(--sf-surface-muted)] animate-pulse" />
                <div className="grid grid-cols-2 gap-3 pt-2">
                  {[...Array(6)].map((_, i) => (
                    <div
                      key={i}
                      className="h-12 rounded-xl bg-[var(--sf-surface-muted)] animate-pulse"
                    />
                  ))}
                </div>
              </div>
              <div className="col-span-4 p-6">
                <div className="h-52 rounded-2xl bg-[var(--sf-surface-muted)] animate-pulse" />
              </div>
            </div>
          ) : categories.length === 0 ? (
            <div className="p-10 flex items-center justify-between">
              <div>
                <p className="text-[10px] uppercase tracking-[0.28em] text-[var(--sf-text-subtle)] font-semibold">
                  Studio Archive
                </p>
                <h3 className="font-editorial font-bold text-2xl text-[var(--sf-text)] mt-1">
                  Explore Complete Collection
                </h3>
              </div>
              <Link
                href="/products"
                onClick={onClose}
                className="px-6 py-3 rounded-full bg-[var(--sf-btn-bg)] text-[var(--sf-btn-text)] text-[10px] uppercase tracking-[0.22em] font-bold flex items-center gap-2 hover:bg-[var(--sf-btn-hover)] transition-all"
              >
                Browse All Products
                <ArrowRight size={14} />
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-12 divide-x divide-[var(--sf-border)]">
              {/* COLUMN 1: COLLECTIONS / CATEGORIES */}
              <div className="col-span-4 lg:col-span-3 p-5 flex flex-col justify-between bg-[var(--sf-bg-soft)]/70">
                <div>
                  <div className="flex items-center justify-between px-2.5 mb-3">
                    <span className="text-[9px] uppercase tracking-[0.3em] text-[var(--sf-text-subtle)] font-bold">
                      01 / Collections
                    </span>
                    <span className="text-[9px] uppercase tracking-[0.2em] text-[var(--sf-text-subtle)] font-semibold">
                      {categories.length} Lines
                    </span>
                  </div>

                  <div className="space-y-1 max-h-[310px] overflow-y-auto pr-1">
                    {categories.map((cat) => {
                      const isActive = activeCategory?.id === cat.id;
                      const subCount = subCategories.filter(
                        (s) => s.category_id === cat.id
                      ).length;

                      return (
                        <Link
                          key={cat.id}
                          href={`/categories/${cat.id}`}
                          onClick={onClose}
                          onMouseEnter={() => {
                            setHoveredCatId(cat.id);
                            setHoveredSubId(null);
                          }}
                          onFocus={() => {
                            setHoveredCatId(cat.id);
                            setHoveredSubId(null);
                          }}
                          className={`group flex items-center justify-between gap-3 p-2.5 rounded-2xl border transition-all duration-200 ${
                            isActive
                              ? "bg-[var(--sf-surface)] border-[var(--sf-border-hover)] shadow-xs"
                              : "border-transparent hover:bg-[var(--sf-surface)]/70 hover:border-[var(--sf-border)]"
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="relative w-10 h-10 rounded-xl overflow-hidden shrink-0 border border-[var(--sf-border)] bg-[var(--sf-surface-muted)]">
                              <MediaThumb
                                src={cat.image}
                                alt={cat.name}
                                className="object-cover transition-transform duration-500 group-hover:scale-110"
                              />
                            </div>
                            <div className="min-w-0">
                              <p
                                className={`font-editorial font-bold text-base leading-tight truncate transition-all ${
                                  isActive
                                    ? "text-[var(--sf-text)] italic"
                                    : "text-[var(--sf-text-muted)] group-hover:text-[var(--sf-text)]"
                                }`}
                              >
                                {cat.name}
                              </p>
                              <p className="text-[9px] uppercase tracking-[0.18em] text-[var(--sf-text-subtle)] mt-0.5 font-medium">
                                {subCount > 0 ? `${subCount} Specialties` : "Full Line"}
                              </p>
                            </div>
                          </div>

                          <ArrowRight
                            size={14}
                            className={`shrink-0 transition-all duration-200 ${
                              isActive
                                ? "text-[var(--sf-text)] translate-x-0 opacity-100"
                                : "text-[var(--sf-text-subtle)] -translate-x-1 opacity-0 group-hover:opacity-100 group-hover:translate-x-0"
                            }`}
                          />
                        </Link>
                      );
                    })}
                  </div>
                </div>

                {/* Left Column Footer: All Products CTA */}
                <div className="pt-4 mt-4 border-t border-[var(--sf-border)]">
                  <Link
                    href="/products"
                    onClick={onClose}
                    className="group flex items-center justify-between w-full px-4 py-2.5 rounded-full bg-[var(--sf-btn-bg)] text-[var(--sf-btn-text)] hover:bg-[var(--sf-btn-hover)] transition-all duration-300 shadow-xs"
                  >
                    <span className="text-[10px] uppercase tracking-[0.22em] font-bold">
                      All Products ({products.length})
                    </span>
                    <ArrowUpRight
                      size={14}
                      className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </Link>
                </div>
              </div>

              {/* COLUMN 2: SUB-CATEGORIES / SPECIALTIES */}
              <div className="col-span-4 lg:col-span-5 p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-end justify-between pb-4 mb-5 border-b border-[var(--sf-border)]">
                    <div>
                      <span className="text-[9px] uppercase tracking-[0.3em] text-[var(--sf-text-subtle)] font-bold block mb-1">
                        02 / Specialties &amp; Cuts
                      </span>
                      <h3 className="font-editorial font-bold text-3xl text-[var(--sf-text)] leading-none tracking-tight">
                        {activeCategory?.name}
                      </h3>
                    </div>

                    {activeCategory && (
                      <Link
                        href={`/categories/${activeCategory.id}`}
                        onClick={onClose}
                        className="group inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] font-bold text-[var(--sf-text-muted)] hover:text-[var(--sf-text)] transition-colors pb-0.5"
                      >
                        Explore Line
                        <ArrowRight
                          size={12}
                          className="transition-transform duration-200 group-hover:translate-x-1"
                        />
                      </Link>
                    )}
                  </div>

                  {activeSubCategories.length > 0 ? (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-2.5 max-h-[250px] overflow-y-auto pr-1">
                      {activeSubCategories.map((sub) => {
                        const count = productCountBySub[sub.id] || 0;
                        const isSubHovered = hoveredSubId === sub.id;

                        return (
                          <Link
                            key={sub.id}
                            href={`/categories/${activeCategory.id}?sub=${sub.id}`}
                            onClick={onClose}
                            onMouseEnter={() => setHoveredSubId(sub.id)}
                            onFocus={() => setHoveredSubId(sub.id)}
                            className={`group flex items-center justify-between px-3.5 py-3 rounded-xl border transition-all duration-200 ${
                              isSubHovered
                                ? "bg-[var(--sf-surface-muted)] border-[var(--sf-border-hover)]"
                                : "bg-[var(--sf-bg-soft)]/50 border-[var(--sf-border)]/70 hover:bg-[var(--sf-surface-muted)] hover:border-[var(--sf-border-hover)]"
                            }`}
                          >
                            <div className="min-w-0 pr-2">
                              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--sf-text)] truncate group-hover:translate-x-0.5 transition-transform">
                                {sub.name}
                              </p>
                              <p className="text-[9px] uppercase tracking-[0.18em] text-[var(--sf-text-subtle)] mt-0.5">
                                {count > 0 ? `${count} Bespoke Pieces` : "Custom Made"}
                              </p>
                            </div>
                            <ArrowUpRight
                              size={14}
                              className="shrink-0 text-[var(--sf-text-subtle)] group-hover:text-[var(--sf-text)] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            />
                          </Link>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="rounded-2xl border border-dashed border-[var(--sf-border)] bg-[var(--sf-bg-soft)] p-6 text-center">
                      <p className="font-editorial italic text-xl text-[var(--sf-text-muted)]">
                        Bespoke {activeCategory?.name} Manufacturing
                      </p>
                      <p className="text-[11px] text-[var(--sf-text-subtle)] mt-1.5 tracking-wide">
                        Cut &amp; sew production with custom GSM fabrics, embroidery, and private labels.
                      </p>
                      {activeCategory && (
                        <Link
                          href={`/categories/${activeCategory.id}`}
                          onClick={onClose}
                          className="inline-flex items-center gap-2 mt-4 text-[10px] uppercase tracking-[0.22em] font-bold text-[var(--sf-text)] border-b border-[var(--sf-text)] pb-0.5 hover:opacity-75 transition-opacity"
                        >
                          View Collection
                          <ArrowRight size={12} />
                        </Link>
                      )}
                    </div>
                  )}
                </div>

                {/* Manufacturing Trust Footer */}
                <div className="pt-4 mt-5 border-t border-[var(--sf-border)] flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    {["MOQ 50 PCS", "Private Label", "Global Air Freight"].map((tag) => (
                      <span
                        key={tag}
                        className="text-[9px] uppercase tracking-[0.18em] font-bold px-2.5 py-1 rounded-full bg-[var(--sf-surface-muted)] border border-[var(--sf-border)] text-[var(--sf-text-muted)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <Link
                    href="/contact"
                    onClick={onClose}
                    className="text-[9px] uppercase tracking-[0.22em] font-bold text-[var(--sf-text)] hover:underline"
                  >
                    Custom Tech Pack &rarr;
                  </Link>
                </div>
              </div>

              {/* COLUMN 3: VISUAL EDITORIAL SHOWCASE */}
              <div className="col-span-4 p-5 flex flex-col justify-between bg-[var(--sf-bg-soft)]/40">
                <div>
                  <div className="flex items-center justify-between mb-3 px-1">
                    <span className="text-[9px] uppercase tracking-[0.3em] text-[var(--sf-text-subtle)] font-bold flex items-center gap-1.5">
                      <Sparkles size={11} />
                      03 / {activeSub ? activeSub.name : "Curated Preview"}
                    </span>
                  </div>

                  {/* Hero Visual Card */}
                  {activeCategory && (
                    <Link
                      href={
                        activeSub
                          ? `/categories/${activeCategory.id}?sub=${activeSub.id}`
                          : `/categories/${activeCategory.id}`
                      }
                      onClick={onClose}
                      className="group relative block aspect-[16/10] w-full rounded-2xl overflow-hidden border border-[var(--sf-border)] bg-[var(--sf-surface-muted)] shadow-sm"
                    >
                      <MediaThumb
                        src={heroPreviewImage}
                        alt={activeSub?.name || activeCategory.name}
                        sizes="420px"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                      <div className="absolute top-3 left-3">
                        <span className="px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-md text-zinc-950 text-[8px] uppercase tracking-[0.24em] font-bold">
                          Featured Line
                        </span>
                      </div>

                      <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between gap-3">
                        <div>
                          <p className="font-editorial italic text-xl font-bold text-white leading-tight">
                            {activeSub ? activeSub.name : activeCategory.name}
                          </p>
                          <p className="text-[9px] uppercase tracking-[0.2em] text-zinc-300 mt-0.5">
                            Factory Direct Production
                          </p>
                        </div>
                        <span className="w-8 h-8 rounded-full bg-white text-zinc-950 flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110">
                          <ArrowUpRight size={14} />
                        </span>
                      </div>
                    </Link>
                  )}
                </div>

                {/* Mini Featured Pieces */}
                {showcaseProducts.length > 0 && (
                  <div className="mt-4 space-y-2">
                    <p className="text-[9px] uppercase tracking-[0.26em] text-[var(--sf-text-subtle)] font-bold px-1">
                      Spotlight Pieces
                    </p>
                    <div className="grid grid-cols-1 gap-2">
                      {showcaseProducts.map((prod) => (
                        <Link
                          key={prod.id}
                          href={`/productView/${prod.id}`}
                          onClick={onClose}
                          className="group flex items-center gap-3 p-2 rounded-xl bg-[var(--sf-surface)] border border-[var(--sf-border)] hover:border-[var(--sf-border-hover)] transition-all duration-200"
                        >
                          <div className="relative w-11 h-12 rounded-lg overflow-hidden shrink-0 bg-[var(--sf-surface-muted)] border border-[var(--sf-border)]">
                            <MediaThumb
                              src={prod.thumbnail}
                              alt={prod.name}
                              className="object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="font-editorial font-bold text-sm text-[var(--sf-text)] truncate group-hover:italic">
                              {prod.name}
                            </p>
                            <p className="text-[9px] uppercase tracking-[0.16em] text-[var(--sf-text-subtle)] truncate mt-0.5">
                              {prod.material || "Custom Craft"} • MOQ 50
                            </p>
                          </div>
                          <ArrowRight
                            size={13}
                            className="shrink-0 mr-1 text-[var(--sf-text-subtle)] group-hover:text-[var(--sf-text)] group-hover:translate-x-0.5 transition-all"
                          />
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
