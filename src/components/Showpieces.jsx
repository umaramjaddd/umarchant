// src/components/Showpieces.jsx
import VisualBreaker from "@/components/VisualBreaker";
import CTASection from "./CTA";

export default function ShowPieces() {
  return (
    <main className="flex flex-col bg-[var(--sf-bg)] text-[var(--sf-text)]">
      <div className="py-20 text-left px-6 max-w-7xl w-full mx-auto flex flex-col justify-center">
        <div className="mb-3 flex items-center gap-3">
          <span className="w-6 h-[1px] bg-[var(--sf-text)]" />
          <span className="text-[var(--sf-text-subtle)] text-[10px] uppercase tracking-[0.32em] font-semibold">
            Production Timeline
          </span>
        </div>
        <h1 className="text-[var(--sf-text)] font-editorial font-semibold text-4xl md:text-6xl tracking-tight">
          Technical{" "}
          <span className="italic font-normal text-[var(--sf-text-muted)]">
            Showcase
          </span>
        </h1>
        <p className="text-[var(--sf-text-muted)] font-sans uppercase text-[11px] tracking-[0.24em] font-medium mt-3">
          A visual breakdown of our custom manufacturing engineering capabilities.
        </p>
      </div>

      <div className="flex flex-col gap-0">
        <VisualBreaker
          imageSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzq0l4AUwzalDJP-GoIkz1LXwnm501VCshIJrM3bNDfg&s=10"
          title="Custom Hoodie Atelier"
          subtitle="Engineered Fabrics. High-Performance Sublimation. Low MOQ."
        />
        <VisualBreaker
          imageSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjBol7QyhQSpcoHQnZCpWJNbBwRb7uG8o7InV5wxSku0qO34bBol-eB4A&s=10"
          title="MMA & Boxing Requisites"
          subtitle="Reinforced Stitching. Competition Grade Protection."
        />
      </div>

      <CTASection />
    </main>
  );
}
