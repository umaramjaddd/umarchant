// src/components/CategoryCard.jsx
import Link from "next/link";
import Image from "next/image";

export default function CategoryCard({ category }) {
  const isLocal = category.image?.startsWith("/");

  return (
    <Link
      href={`/categories/${category.id}`}
      className="group block bg-[var(--sf-surface)] border border-[var(--sf-border)] p-3 rounded-2xl transition-all duration-400 hover:-translate-y-1.5 hover:border-[var(--sf-border-hover)] shadow-sm hover:shadow-[var(--sf-card-shadow)]"
    >
      {/* Bright Framed Visual Window */}
      <div className="relative overflow-hidden bg-[var(--sf-surface-muted)] aspect-[4/5] rounded-xl">
        {isLocal ? (
          <Image
            src={category.image}
            alt={category.name}
            fill
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        ) : (
          <img
            src={category.image}
            alt={category.name}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        )}

        {/* Subtle Top Corner Arrow Pill */}
        <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[var(--sf-surface)]/95 border border-[var(--sf-border)] backdrop-blur-md flex items-center justify-center text-[var(--sf-text)] shadow-sm group-hover:bg-[var(--sf-btn-bg)] group-hover:text-[var(--sf-btn-text)] transition-all duration-300">
          <span className="text-xs leading-none">&nearr;</span>
        </div>
      </div>

      {/* Clean Luminous Card Metadata */}
      <div className="pt-3.5 pb-1 px-1 text-left">
        <h3 className="font-editorial font-bold text-2xl text-[color:var(--sf-text)] tracking-wide leading-tight group-hover:italic transition-all duration-300">
          {category.name}
        </h3>

        <div className="mt-2 pt-2 border-t border-[var(--sf-border)] flex items-center justify-between">
          <p className="text-[color:var(--sf-text-muted)] text-[10px] uppercase tracking-[0.22em] font-semibold flex items-center gap-1.5 group-hover:text-[color:var(--sf-text)] transition-colors duration-300">
            Explore Collection
          </p>
          <span className="text-xs text-[color:var(--sf-text)] inline-block transition-transform duration-300 group-hover:translate-x-1">
            &rarr;
          </span>
        </div>
      </div>
    </Link>
  );
}
