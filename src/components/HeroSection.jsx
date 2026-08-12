// src/components/HeroSection.jsx
import Link from "next/link";
import { appName, appPhone } from "@/constants/appName.";
import { Icon } from "@iconify/react";

export default function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-bg-cool-light py-20">
      
      {/* 1. Geometric Grid Pattern Background */}
      <div className="absolute inset-0 bg-grid-pattern opacity-100 pointer-events-none"></div>

      {/* 2. Pulsing Blue Glow Spheres */}
      <div className="absolute top-1/4 left-10 w-[300px] h-[300px] bg-primary-accent/15 blur-[120px] rounded-full animate-pulse-slow pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-10 w-[400px] h-[400px] bg-primary-accent-hover/10 blur-[130px] rounded-full animate-pulse-slow pointer-events-none" style={{ animationDelay: '2s' }}></div>

      {/* 3. Hero Content Layout */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Side: Typography and Call to Action */}
        <div className="lg:col-span-7 flex flex-col text-left space-y-6 animate-fade-in-slide-up">
          
          {/* Tagline Badge */}
          <div className="inline-flex items-center gap-2 bg-primary-accent-tint/50 border border-primary-accent/20 px-3.5 py-1.5 rounded-full w-max">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-accent"></span>
            </span>
            <span className="text-primary-accent text-xs font-black uppercase tracking-widest">
              Engineered Apparel & Bulk Production
            </span>
          </div>

          <h1 className="font-heading font-black text-5xl md:text-7xl leading-none text-foreground uppercase tracking-tight">
            PRECISELY FORGED <br/>
            <span className="bg-clip-text text-transparent bg-brand-gradient">SPORTSWEAR</span>
          </h1>

          <p className="text-text-secondary text-base md:text-lg max-w-xl font-medium leading-relaxed uppercase tracking-wider">
            {appName} is a premier custom manufacturer specializing in high-performance sportswear, competitive MMA gear, protective workwear, and reliable private label outsourcing.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            {/* Primary Button */}
            <Link 
              href={`https://wa.me/${appPhone.replace(/\D/g, "")}`} 
              target="_blank"
              className="px-10 py-4 bg-brand-gradient text-white font-black tracking-widest uppercase text-xs text-center rounded-xl shadow-lg
                         hover:scale-[1.02] hover:shadow-soft-glow transition-all duration-300 transform flex items-center justify-center gap-2"
            >
              <Icon icon="ri:whatsapp-line" width="16" />
              Contact Us
            </Link>
            
            {/* Secondary Button */}
            <Link 
              href="/products"
              className="px-10 py-4 border-2 border-primary-accent text-primary-accent font-black tracking-widest uppercase text-xs text-center rounded-xl bg-white/80
                         hover:bg-primary-accent-tint hover:scale-[1.02] hover:shadow-soft-glow transition-all duration-300 flex items-center justify-center gap-2"
            >
              View Collection
              <Icon icon="ri:arrow-right-line" width="16" />
            </Link>
          </div>
        </div>

        {/* Right Side: Animated/Floating Feature Cards */}
        <div className="lg:col-span-5 relative flex items-center justify-center lg:justify-end min-h-[350px] lg:min-h-auto mt-8 lg:mt-0">
          
          {/* Main Visual Card */}
          <div className="relative w-full max-w-[360px] aspect-[4/5] bg-white border border-muted-border p-4 shadow-diffused rounded-3xl animate-float">
            
            {/* Gradient accent corner */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-primary-accent/20 to-transparent rounded-tr-3xl pointer-events-none"></div>

            <div className="relative w-full h-[60%] overflow-hidden rounded-2xl bg-bg-cool-light border border-muted-border">
              <img
                src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1000&auto=format&fit=crop"
                alt="Sportswear Manufacturing"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="pt-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase font-bold text-text-secondary tracking-widest">HQ Production</span>
                <span className="bg-primary-accent-tint text-primary-accent text-[9px] font-black uppercase px-2 py-0.5 rounded-lg border border-primary-accent/10">ISO 9001</span>
              </div>
              <h3 className="font-heading font-black text-lg text-foreground uppercase tracking-wide">
                Rukan Industries
              </h3>
              <p className="text-[10px] text-text-secondary uppercase tracking-wider font-bold border-t border-muted-border pt-2 leading-relaxed">
                Comprehensive quality inspections, private label outsourcing, and worldwide door-to-door shipping.
              </p>
            </div>
          </div>

          {/* Micro Card 1: Float left-bottom */}
          <div className="absolute -left-4 bottom-10 bg-white border border-muted-border px-4 py-3 rounded-2xl shadow-diffused flex items-center gap-3 animate-float" style={{ animationDelay: '1.5s' }}>
            <div className="w-8 h-8 rounded-xl bg-primary-accent-tint flex items-center justify-center text-primary-accent">
              <Icon icon="ri:shield-check-line" width="18" />
            </div>
            <div>
              <p className="text-[9px] uppercase font-bold text-text-secondary tracking-wider">Quality Guarantee</p>
              <p className="text-xs uppercase font-black text-foreground">100% Inspected</p>
            </div>
          </div>

          {/* Micro Card 2: Float right-top */}
          <div className="absolute -right-4 top-10 bg-white border border-muted-border px-4 py-3 rounded-2xl shadow-diffused flex items-center gap-3 animate-float" style={{ animationDelay: '3s' }}>
            <div className="w-8 h-8 rounded-xl bg-primary-accent-tint flex items-center justify-center text-primary-accent">
              <Icon icon="ri:flashlight-line" width="18" />
            </div>
            <div>
              <p className="text-[9px] uppercase font-bold text-text-secondary tracking-wider">Fast Turnaround</p>
              <p className="text-xs uppercase font-black text-foreground">Short Lead Time</p>
            </div>
          </div>
        </div>

      </div>

      {/* Bottom Vignette fading to page background */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-background to-transparent pointer-events-none"></div>
    </section>
  );
}