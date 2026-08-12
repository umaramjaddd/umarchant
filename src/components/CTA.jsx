// src/components/CTASection.jsx
import Link from "next/link";

export default function CTASection() {
  return (
    <section className="relative bg-background text-foreground py-24 px-6 overflow-hidden border-t border-muted-border">
      {/* High-Performance Sky Blue Glow Element */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-primary-accent-tint/30 blur-[130px] rounded-full pointer-events-none"></div>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Style tags centered for the CTA space */}
        <div className="inline-flex items-center gap-2 mb-4 justify-center">
          <span className="text-text-secondary text-xs uppercase tracking-[0.25em] font-black">
            B2B MANUFACTURING CONTRACTS
          </span>
        </div>
        
        <h2 className="text-4xl md:text-6xl font-heading font-black uppercase tracking-tight mb-6 leading-none">
          LET'S BUILD YOUR <br/>
          <span className="bg-clip-text text-transparent bg-brand-gradient">BRAND TOGETHER</span>
        </h2>
        
        <p className="text-text-secondary text-sm md:text-base mb-10 max-w-2xl mx-auto font-sans font-bold tracking-wide uppercase">
          Premium Quality • Competitive Pricing • On-Time Global Delivery. Contact our facility layout coordinators for private label custom specifications.
        </p>
        
        <Link
          href="/contact"
          className="inline-block group relative"
        >
          {/* Sky Blue Drop Shadow Accent on Hover */}
          <div className="absolute inset-0 bg-primary-accent blur-md opacity-20 group-hover:opacity-50 transition-opacity rounded-xl"></div>
          
          <button className="relative bg-brand-gradient text-white px-12 py-4 font-black tracking-widest uppercase text-xs hover:scale-[1.02] hover:shadow-soft-glow transition-all duration-300 cursor-pointer border-0 rounded-xl shadow-lg">
            Send Inquiry Now
          </button>
        </Link>
      </div>
    </section>
  );
}