"use client";

import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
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
    dispatch(fetchProducts());
    dispatch(fetchSubCategories());
  }, [dispatch, categories.length]);

  const params = useParams();
  const searchParams = useSearchParams();
  const categoryId = Number(params.id);
  const querySub = Number(searchParams.get("sub"));

  const currentCategory = categories.find((c) => c.id === categoryId);

  const filteredSubCategories = subCategories.filter(
    (sub) => sub.category_id === categoryId
  );

  const [selectedSub, setSelectedSub] = useState(
    querySub || filteredSubCategories[0]?.id || null
  );

  useEffect(() => {
    if (querySub) {
      setSelectedSub(querySub);
    } else if (!selectedSub && filteredSubCategories.length > 0) {
      setSelectedSub(filteredSubCategories[0].id);
    }
  }, [filteredSubCategories, selectedSub, querySub]);

  const filteredProducts = products.filter(
    (p) => p.sub_category_id === selectedSub
  );

  if (loading && filteredSubCategories.length === 0) {
    return (
      <div className="h-[60vh] flex items-center justify-center bg-[var(--sf-bg)]">
        <div className="w-9 h-9 border-2 border-[var(--sf-text)] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!filteredSubCategories.length)
    return (
      <div className="h-[60vh] flex items-center justify-center bg-[var(--sf-bg)]">
        <p className="text-[var(--sf-text-subtle)] font-editorial italic text-2xl tracking-wide">
          Archive Empty
        </p>
      </div>
    );

  return (
    <main className="px-6 py-20 max-w-7xl mx-auto min-h-screen bg-[var(--sf-bg)] text-[var(--sf-text)] transition-colors duration-500">
      <div className="mb-14 border-b border-[var(--sf-border)] pb-8">
        <span className="text-[var(--sf-text-subtle)] text-[10px] uppercase tracking-[0.35em] font-semibold mb-2 block">
          Curated Collection
        </span>
        <h1 className="font-editorial font-semibold text-4xl md:text-6xl text-[var(--sf-text)] tracking-tight">
          {currentCategory?.name || "Masterpieces"}
        </h1>
      </div>

      <div className="flex flex-col lg:flex-row gap-12">
        <aside className="w-full lg:w-64 shrink-0">
          <h3 className="text-[10px] uppercase tracking-[0.28em] text-[var(--sf-text-subtle)] font-semibold mb-6">
            Filter by Specialty
          </h3>
          <div className="flex lg:flex-col flex-wrap gap-2 lg:gap-4">
            {filteredSubCategories.map((sub) => (
              <button
                key={sub.id}
                onClick={() => setSelectedSub(sub.id)}
                className={`text-left text-xs uppercase tracking-[0.2em] transition-all duration-300 relative py-1.5 cursor-pointer ${
                  selectedSub === sub.id
                    ? "text-[var(--sf-text)] font-bold pl-5"
                    : "text-[var(--sf-text-muted)] hover:text-[var(--sf-text)] pl-0"
                }`}
              >
                {selectedSub === sub.id && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-3 h-[1px] bg-[var(--sf-text)]" />
                )}
                {sub.name}
              </button>
            ))}
          </div>
        </aside>

        <div className="flex-1">
          {filteredProducts.length === 0 ? (
            <div className="bg-[var(--sf-bg-soft)] border border-dashed border-[var(--sf-border)] py-20 text-center rounded-2xl">
              <p className="text-[var(--sf-text-muted)] font-editorial italic text-xl">
                No pieces currently in this selection.
              </p>
              <button
                onClick={() => setSelectedSub(filteredSubCategories[0]?.id)}
                className="mt-4 text-[11px] uppercase tracking-[0.24em] text-[var(--sf-text)] font-bold border-b border-[var(--sf-text)] pb-1 hover:opacity-70 transition-all cursor-pointer"
              >
                View First Line
              </button>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-x-6 gap-y-10">
              {filteredProducts.map((prod) => (
                <ProductCard key={prod.id} product={prod} />
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
