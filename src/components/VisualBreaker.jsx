// src/components/VisualBreaker.jsx
import Image from "next/image";

export default function VisualBreaker({ imageSrc, title, subtitle }) {
  return (
    <section className="relative w-full h-[50vh] md:h-[60vh] overflow-hidden group bg-background border-b border-muted-border">
      {/* Background Image */}
      <div className="absolute inset-0 transition-transform duration-[2s] ease-out group-hover:scale-105">
        <Image
          src={imageSrc}
          alt={title}
          fill
          className="object-cover brightness-[0.65] contrast-110 transition-all duration-1000"
        />
      </div>

      {/* Decorative Borders */}
      <div className="absolute inset-0 border-y-[1px] border-muted-border/30 z-10 pointer-events-none"></div>

      {/* Content Layer */}
      <div className="absolute inset-0 flex flex-col justify-center items-center text-center text-white px-4 z-20">
        
        <h2 className="text-3xl md:text-5xl font-heading font-black tracking-wider uppercase mb-3 text-white group-hover:text-primary-accent transition-colors duration-300 drop-shadow-md">
          {title}
        </h2>
        
        {subtitle && (
          <p className="text-xs md:text-sm font-sans font-bold tracking-[0.25em] uppercase text-slate-100 max-w-2xl bg-slate-900/70 backdrop-blur-xs px-4 py-1.5 border border-white/10 rounded-lg">
            {subtitle}
          </p>
        )}
      </div>

      {/* Vignette overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-black/30 pointer-events-none"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/30 pointer-events-none"></div>
    </section>
  );
}