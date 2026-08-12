// src/components/CategoryCard.jsx
import Link from "next/link"
import Image from "next/image"

export default function CategoryCard({ category }) {
  const isLocal = category.image?.startsWith("/")

  return (
    <Link
      href={`/categories/${category.id}`}
      className="group relative block aspect-[4/5] overflow-hidden bg-card border border-muted-border shadow-diffused rounded-2xl transition-all duration-300 hover:scale-[1.02] hover:shadow-soft-glow"
    >
      {/* Image Frame */}
      <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105 opacity-80 group-hover:opacity-100">
        {isLocal ? (
          <Image
            src={category.image}
            alt={category.name}
            fill
            className="object-cover"
          />
        ) : (
          <img
            src={category.image}
            alt={category.name}
            className="w-full h-full object-cover"
          />
        )}
      </div>

      {/* Aesthetic Overlay: Slate Charcoal gradient that shifts to a subtle Sky Blue highlight on hover */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/30 to-transparent transition-all duration-300 group-hover:from-sky-950/90 group-hover:via-sky-950/40"></div>

      {/* Title Box */}
      <div className="absolute bottom-0 left-0 w-full p-6 text-left z-10">
        <h3 className="font-heading font-black text-base text-white uppercase tracking-wider leading-tight group-hover:text-primary-accent-hover transition-colors duration-300">
          {category.name}
        </h3>
        
        <p className="text-slate-300 text-[10px] uppercase tracking-widest mt-2 font-bold flex items-center gap-1 group-hover:text-white transition-colors duration-300">
          Explore Item <span className="text-primary-accent group-hover:translate-x-1 transition-transform">&rsaquo;</span>
        </p>
      </div>

      {/* Reusable Hover Border Accent */}
      <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-primary-accent group-hover:w-full transition-all duration-300 pointer-events-none"></div>
    </Link>
  )
}