// src/components/CategoryGrid.jsx
"use client";

import { useSelector } from "react-redux";
import CategoryCard from "@/components/CategoryCard";

export default function CategoryGrid() {
  const { categories, loading } = useSelector((state) => state.products);

  if (loading && categories.length === 0)
    return (
      <div className="py-20 flex flex-col items-center bg-background">
        {/* Spinner changed to primary sky blue */}
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary-accent"></div>
        <p className="mt-4 text-text-secondary font-sans uppercase text-xs tracking-widest font-bold">Loading Collections...</p>
      </div>
    );

  return (
    <section className="py-12 bg-background">
      {/* Modern, bold left-aligned header style */}
      <div className="text-left mb-8 flex items-center gap-2">
        <h2 className="font-heading font-black text-2xl md:text-3xl text-foreground uppercase tracking-wider">
          Our Categories
        </h2>
      </div>

      {/* Grid layout */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {categories.map((cat) => (
          <CategoryCard key={cat.id} category={cat} />
        ))}
      </div>
    </section>
  );
}