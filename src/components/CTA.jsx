// src/components/CTA.jsx
import Link from "next/link";

export default function CTASection() {
  return (
    <section className="relative bg-[var(--sf-bg-soft)] text-[var(--sf-text)] py-24 px-6 overflow-hidden border-t border-[var(--sf-border)] transition-colors duration-500">
      <div className="absolute inset-0 bg-grid-storefront opacity-100 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[260px] bg-[var(--sf-glow)] blur-[120px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 mb-4 justify-center">
          <span className="text-[var(--sf-text-subtle)] text-[10px] uppercase tracking-[0.34em] font-semibold">
            B2B Manufacturing Contracts
          </span>
        </div>

        <h2 className="text-4xl md:text-6xl font-editorial font-semibold tracking-tight mb-6 leading-[1.02] text-[var(--sf-text)]">
          Let&apos;s Build Your{" "}
          <span className="block italic font-normal text-[var(--sf-text-muted)]">
            Brand Together
          </span>
        </h2>

        <p className="text-[color:var(--sf-text-muted)] text-xs md:text-sm mb-10 max-w-2xl mx-auto font-sans font-medium tracking-[0.14em] uppercase leading-relaxed">
          Precision Craftsmanship • Competitive Pricing • Global Logistics. Contact our
          facility coordinators for bespoke private-label specifications.
        </p>

        <Link href="/contact" className="inline-block group relative">
          <button className="relative bg-[var(--sf-btn-bg)] text-[var(--sf-btn-text)] px-12 py-4 font-bold tracking-[0.26em] uppercase text-[11px] hover:bg-[var(--sf-btn-hover)] hover:scale-[1.02] transition-all duration-300 cursor-pointer border-0 rounded-full shadow-[var(--sf-card-shadow)]">
            Initiate Inquiry
          </button>
        </Link>
      </div>
    </section>
  );
}
