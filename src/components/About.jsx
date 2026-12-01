// src/components/About.jsx
import Image from "next/image";
import { appName } from "@/constants/appName.";

export default function AboutSection() {
  return (
    <section className="py-20 bg-[var(--sf-bg)] border-t border-[var(--sf-border)] transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center gap-14">
        {/* Left: Luminous Gallery Box */}
        <div className="w-full md:w-1/2 relative">
          <div className="absolute -top-3 -left-3 w-14 h-14 border-t-2 border-l-2 border-[var(--sf-text)] z-20" />

          <div className="relative z-10 w-full h-[380px] overflow-hidden border border-[var(--sf-border)] shadow-[var(--sf-card-shadow)] bg-white rounded-2xl">
            <Image
              src="/logo.jpg"
              alt="High Performance Manufacturing Facility"
              fill
              className="object-contain p-10 grayscale contrast-125 transition-transform duration-700 hover:scale-105"
            />
          </div>

          <div className="absolute -bottom-3 -right-3 w-20 h-20 border-b-2 border-r-2 border-[var(--sf-border)] z-20" />
        </div>

        {/* Right: Editorial Brand Copy */}
        <div className="w-full md:w-1/2 text-left">
          <div className="mb-4 flex items-center gap-3">
            <span className="w-6 h-[1px] bg-[var(--sf-text)]" />
            <span className="text-[var(--sf-text-subtle)] text-[10px] uppercase tracking-[0.3em] font-semibold">
              03 / Atelier Heritage
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl font-editorial font-semibold text-[var(--sf-text)] tracking-tight mb-6 leading-[1.02]">
            Engineered Apparel &amp;{" "}
            <span className="block italic font-normal text-[var(--sf-text-muted)]">
              Bulk Production
            </span>
          </h2>

          <div className="space-y-4 text-[color:var(--sf-text-muted)] leading-relaxed font-sans text-sm md:text-base">
            <p className="font-semibold text-[color:var(--sf-text)]">
              {appName} is a premier custom apparel manufacturer specializing in
              high-performance sportswear, competition-grade MMA gear, protective
              workwear, and private-label production lines.
            </p>
            <p className="font-normal text-[color:var(--sf-text-muted)]">
              Every production batch undergoes multi-stage quality verification to ensure
              flawless stitch durability, architectural fit consistency, and reliable
              door-to-door global logistics.
            </p>
          </div>

          {/* Monochrome Metrics */}
          <div className="mt-8 pt-6 border-t border-[var(--sf-border)] grid grid-cols-2 gap-6">
            <div>
              <p className="font-editorial italic font-semibold text-3xl text-[var(--sf-text)]">
                10+ Years
              </p>
              <p className="text-[var(--sf-text-subtle)] font-sans font-medium text-[10px] tracking-[0.2em] uppercase mt-1">
                Manufacturing Heritage
              </p>
            </div>
            <div>
              <p className="font-editorial italic font-semibold text-3xl text-[var(--sf-text)]">
                Low MOQ
              </p>
              <p className="text-[var(--sf-text-subtle)] font-sans font-medium text-[10px] tracking-[0.2em] uppercase mt-1">
                Built For Scaling Labels
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
