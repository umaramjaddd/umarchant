// src/components/AllProducts.jsx
"use client";

import { useSelector } from "react-redux";
import ProductCard from "./ProductCard";
import Link from "next/link";

export default function AllProducts({ title = "BEST SELLERS", showAll = "no" }) {
  const { products, loading } = useSelector((state) => state.products);

  // Logic to display products
  const displayProducts = showAll === "yes" ? products : products.slice(0, 12);

  return (
    <section className="py-16 bg-background border-t border-muted-border">
      {/* Left-Aligned Header Style */}
      <div className="text-left mb-8 flex items-center gap-2">
        <h2 className="font-heading font-black text-2xl md:text-3xl text-foreground uppercase tracking-wider">
          {title === "Our Masterpieces" ? "BEST SELLERS" : title.toUpperCase()}
        </h2>
      </div>

      {loading && products.length === 0 ? (
        <div className="flex justify-center py-20 bg-background">
          <div className="w-8 h-8 border-2 border-primary-accent border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : (
        /* Grid layout */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {displayProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
      
      {/* Explore All Button */}
      {showAll === "no" && products.length > 12 && (
        <div className="mt-16 text-center">
          <Link href="/products">
            <button className="px-10 py-4 bg-transparent border-2 border-primary-accent text-primary-accent font-black tracking-widest uppercase text-xs text-center rounded-xl
                               hover:bg-primary-accent-tint hover:scale-[1.02] hover:shadow-soft-glow transition-all duration-300 cursor-pointer inline-block">
              Explore All Items
            </button>
          </Link>
        </div>
      )}
    </section>
  );
}