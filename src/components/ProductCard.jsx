// src/components/ProductCard.jsx
import Link from "next/link";

export default function ProductCard({ product }) {
  return (
    <Link
      href={`/productView/${product.id}`}
      className="group block bg-[var(--sf-surface)] border border-[var(--sf-border)] p-3 transition-all duration-400 hover:border-[var(--sf-border-hover)] rounded-2xl hover:-translate-y-1.5 shadow-sm hover:shadow-[var(--sf-card-shadow)]"
    >
      <div className="relative overflow-hidden bg-[var(--sf-surface-muted)] aspect-[4/5] rounded-xl">
        {/* Product Image */}
        <img
          src={product.thumbnail}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {/* Subtle Monochrome Inspect Pill on Hover */}
        <div className="absolute inset-0 bg-black/25 backdrop-blur-[1px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <span className="bg-white text-zinc-950 px-6 py-2.5 text-[10px] uppercase tracking-[0.24em] font-bold rounded-full shadow-lg transition-transform duration-300 transform translate-y-2 group-hover:translate-y-0">
            View Details
          </span>
        </div>

        {/* Crisp Gallery Price Tag */}
        {/* <div className="absolute top-2.5 right-2.5 bg-[var(--sf-surface)]/95 backdrop-blur-md px-3 py-1 border border-[var(--sf-border)] rounded-full shadow-xs">
          <p className="text-[var(--sf-text)] text-[11px] font-bold tracking-wider">
            Rs. {product.price}
          </p>
        </div> */}
      </div>

      {/* Product Information */}
      <div className="pt-3.5 pb-1 px-1 text-left">
        <h3 className="font-editorial font-bold text-lg text-[color:var(--sf-text)] tracking-wide truncate group-hover:italic transition-all duration-200">
          {product.name}
        </h3>

        <div className="mt-2.5 flex items-center justify-between border-t border-[var(--sf-border)] pt-2.5">
          <p className="text-[10px] uppercase tracking-[0.14em] text-[color:var(--sf-text-subtle)] font-semibold truncate max-w-[140px]">
            {product.material || "Custom Craft"}
          </p>

          <span className="bg-[var(--sf-surface-muted)] text-[color:var(--sf-text)] border border-[var(--sf-border)] text-[9px] font-bold uppercase px-2.5 py-0.5 rounded-full tracking-wider">
            MOQ 50 PCS
          </span>
        </div>
      </div>
    </Link>
  );
}
