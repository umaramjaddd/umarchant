// src/components/Showpieces.jsx
import VisualBreaker from "@/components/VisualBreaker";
import CTASection from "./CTA";

export default function ShowPieces() {
  return (
    <main className="flex flex-col bg-background">
      {/* Modern Industrial Apparel Header */}
      <div className="py-20 text-left px-6 max-w-7xl w-full mx-auto flex flex-col justify-center">
        <div className="mb-3 flex items-center gap-2">
          <span className="text-text-secondary text-xs uppercase tracking-[0.25em] font-black">
            PRODUCTION TIMELINE
          </span>
        </div>
        <h1 className="text-foreground font-heading font-black text-4xl md:text-6xl uppercase tracking-tight">
          TECHNICAL <span className="text-primary-accent">SHOWCASE</span>
        </h1>
        <p className="text-text-secondary font-sans uppercase text-xs tracking-widest font-bold mt-2">
          A visual breakdown of our custom manufacturing engineering capabilities.
        </p>
      </div>

      {/* Seamless Cinematic Apparel Categories */}
      <div className="flex flex-col gap-0">
        <VisualBreaker
          imageSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzq0l4AUwzalDJP-GoIkz1LXwnm501VCshIJrM3bNDfg&s=10"
          title="CUSTOM HOODIE"
          subtitle="Engineered Fabrics. High-Performance Sublimation. Low MOQ."
        />
        <VisualBreaker
          imageSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjBol7QyhQSpcoHQnZCpWJNbBwRb7uG8o7InV5wxSku0qO34bBol-eB4A&s=10"
          title="MMA & BOXING REQUISITES"
          subtitle="Reinforced Stitching. Competition Grade Protection."
        />
      </div>

      <CTASection />
    </main>
  );
}