"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { useSelector } from "react-redux";
import { appName, appPhone } from "@/constants/appName.";
import { Icon } from "@iconify/react";
import Hero3DScene from "./Hero3DScene";

const FALLBACK_CARDS = [
  {
    id: "f1",
    tag: "Sportswear Line",
    title: "Architectural Teamwear",
    sub: "Sublimation • 180–240 GSM",
    img: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1000&auto=format&fit=crop",
  },
  {
    id: "f2",
    tag: "Streetwear Line",
    title: "Heavyweight Luxury Blanks",
    sub: "500 GSM French Terry • Custom Fit",
    img: "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1000&auto=format&fit=crop",
  },
  {
    id: "f3",
    tag: "Competition Gear",
    title: "Pro-Grade Match Kits",
    sub: "Reinforced Stitching • ISO 9001",
    img: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=1000&auto=format&fit=crop",
  },
];

export default function HeroSection() {
  const { products } = useSelector((state) => state.products);
  const [tilt, setTilt] = useState({ rotateX: 4, rotateY: -6, glareX: 50, glareY: 50 });
  const [activeCardIndex, setActiveCardIndex] = useState(0);

  const showcaseCards = useMemo(() => {
    if (products && products.length >= 3) {
      return products.slice(0, 3).map((p, idx) => ({
        id: p.id,
        tag: `Edition 0${idx + 1}`,
        title: p.name,
        sub: p.material || "Bespoke Atelier Spec",
        img: p.thumbnail,
        href: `/productView/${p.id}`,
      }));
    }
    return FALLBACK_CARDS.map((c) => ({ ...c, href: "/products" }));
  }, [products]);

  const handleStageMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    setTilt({
      rotateX: -(ny - 0.5) * 18,
      rotateY: (nx - 0.5) * 20,
      glareX: nx * 100,
      glareY: ny * 100,
    });
  };

  const resetStage = () =>
    setTilt({ rotateX: 4, rotateY: -6, glareX: 50, glareY: 50 });

  const activeCard = showcaseCards[activeCardIndex] || showcaseCards[0];

  return (
    <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden bg-[var(--sf-bg)] text-[color:var(--sf-text)] py-16 lg:py-24 border-b border-[var(--sf-border)] transition-colors duration-500">
      {/* 1. Crisp Architectural Grid Backdrop */}
      <div className="absolute inset-0 bg-grid-storefront opacity-100 pointer-events-none" />

      {/* 2. Soft Studio Ambient Glows */}
      <div className="absolute -top-28 right-[8%] w-[560px] h-[560px] bg-[var(--sf-glow)] blur-[140px] rounded-full animate-pulse-slow pointer-events-none" />

      {/* 3. Kinetic Satin Wave + Obsidian 3D Rings */}
      <Hero3DScene />

      {/* 4. Hero Foreground Grid */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left Column: Dark High-Contrast Typography & Actions */}
        <div className="lg:col-span-6 flex flex-col text-left space-y-7 animate-fade-in-slide-up">
          <div className="inline-flex items-center gap-2.5 bg-[var(--sf-surface)]/95 backdrop-blur-md border border-[var(--sf-border)] px-4 py-1.5 rounded-full w-max shadow-sm">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--sf-text)] opacity-60" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--sf-text)]" />
            </span>
            <span className="text-[color:var(--sf-text)] text-[10px] font-bold uppercase tracking-[0.26em]">
              Precision Atelier • Bulk Manufacturing
            </span>
          </div>

          <h1 className="font-editorial font-bold text-5xl sm:text-6xl lg:text-[5.25rem] leading-[0.94] text-[color:var(--sf-text)] tracking-[-0.02em]">
            <span className="block">Sculpted For</span>
            <span className="block italic font-semibold text-[color:var(--sf-text-subtle)] mt-1">
              Pure Performance
            </span>
          </h1>

          <p className="text-[color:var(--sf-text-muted)] text-sm md:text-base max-w-lg font-normal leading-relaxed tracking-wide">
            {appName} is a modern custom apparel house crafting technical sportswear,
            luxury heavyweight streetwear, and competition-grade team kits engineered to
            international export standards.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-1">
            <Link
              href="/products"
              className="px-9 py-4 bg-[var(--sf-btn-bg)] text-[color:var(--sf-btn-text)] font-bold tracking-[0.24em] uppercase text-[11px] text-center rounded-full shadow-[var(--sf-card-shadow)] hover:bg-[var(--sf-btn-hover)] hover:scale-[1.02] transition-all duration-300 flex items-center justify-center gap-2.5"
            >
              Explore Archive
              <Icon icon="ri:arrow-right-line" width="15" />
            </Link>

            <Link
              href={`https://wa.me/${appPhone.replace(/\D/g, "")}`}
              target="_blank"
              className="px-9 py-4 border-2 border-[var(--sf-border-hover)] text-[color:var(--sf-text)] font-bold tracking-[0.24em] uppercase text-[11px] text-center rounded-full bg-[var(--sf-surface)]/95 backdrop-blur-md hover:bg-[var(--sf-btn-bg)] hover:text-[color:var(--sf-btn-text)] transition-all duration-300 flex items-center justify-center gap-2.5 shadow-sm"
            >
              <Icon icon="ri:whatsapp-line" width="16" />
              Initiate Inquiry
            </Link>
          </div>

          <div className="pt-6 border-t border-[var(--sf-border)] grid grid-cols-3 gap-4 max-w-md">
            <div>
              <p className="font-editorial italic font-bold text-2xl text-[color:var(--sf-text)]">
                ISO 9001
              </p>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[color:var(--sf-text-subtle)] mt-0.5">
                Certified Plant
              </p>
            </div>
            <div>
              <p className="font-editorial italic font-bold text-2xl text-[color:var(--sf-text)]">
                50 PCS
              </p>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[color:var(--sf-text-subtle)] mt-0.5">
                Low MOQ Line
              </p>
            </div>
            <div>
              <p className="font-editorial italic font-bold text-2xl text-[color:var(--sf-text)]">
                99+ Styles
              </p>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[color:var(--sf-text-subtle)] mt-0.5">
                Ready Tooling
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive 3D Multi-Card Stacked Showcase */}
        <div className="lg:col-span-6 relative flex flex-col items-center justify-center lg:items-end min-h-[430px] lg:min-h-[500px]">
          <div
            onMouseMove={handleStageMove}
            onMouseLeave={resetStage}
            style={{
              transform: `perspective(1350px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
              transformStyle: "preserve-3d",
            }}
            className="relative w-full max-w-[360px] transition-transform duration-200 ease-out"
          >
            {/* Background Stacked 3D Depth Card Layers */}
            <div
              style={{ transform: "translateZ(-42px) translateX(26px) translateY(-18px) rotate(4deg)" }}
              className="hidden sm:block absolute inset-0 bg-[var(--sf-surface-muted)] border border-[var(--sf-border)] rounded-3xl opacity-85 shadow-lg pointer-events-none"
            />
            <div
              style={{ transform: "translateZ(-22px) translateX(-18px) translateY(16px) rotate(-3deg)" }}
              className="hidden sm:block absolute inset-0 bg-[var(--sf-surface)] border border-[var(--sf-border)] rounded-3xl opacity-95 shadow-xl pointer-events-none"
            />

            {/* Main Foreground 3D Luminous Gallery Card */}
            <div className="relative aspect-[4/5] bg-[var(--sf-surface)] border border-[var(--sf-border)] p-4 rounded-3xl shadow-[var(--sf-card-shadow)] overflow-hidden">
              <div
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none z-20 transition-opacity duration-300"
                style={{
                  background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(255,255,255,0.22), transparent 55%)`,
                }}
              />

              <div className="relative w-full h-[66%] overflow-hidden rounded-2xl bg-[var(--sf-surface-muted)] border border-[var(--sf-border)]">
                <img
                  src={activeCard.img}
                  alt={activeCard.title}
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />

                <div className="absolute top-3 left-3 bg-[var(--sf-surface)]/95 backdrop-blur-md text-[color:var(--sf-text)] border border-[var(--sf-border)] px-3 py-1 rounded-full shadow-sm">
                  <span className="text-[9px] font-bold uppercase tracking-[0.22em]">
                    {activeCard.tag}
                  </span>
                </div>
              </div>

              <div className="pt-4 px-1 flex flex-col justify-between h-[34%]">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[9px] uppercase font-bold text-[color:var(--sf-text-subtle)] tracking-[0.24em]">
                      Rukan Atelier
                    </span>
                    <span className="bg-[var(--sf-btn-bg)] text-[color:var(--sf-btn-text)] text-[8px] font-bold uppercase px-2.5 py-0.5 rounded-full tracking-wider">
                      3D Showcase
                    </span>
                  </div>

                  <Link href={activeCard.href}>
                    <h3 className="font-editorial font-bold text-2xl text-[color:var(--sf-text)] tracking-tight leading-tight mt-1 truncate hover:italic transition-all">
                      {activeCard.title}
                    </h3>
                  </Link>
                </div>

                <div className="flex items-center justify-between border-t border-[var(--sf-border)] pt-2.5">
                  <p className="text-[10px] text-[color:var(--sf-text-muted)] tracking-wider font-semibold truncate max-w-[190px]">
                    {activeCard.sub}
                  </p>

                  <div className="flex items-center gap-1.5">
                    {showcaseCards.map((c, idx) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => setActiveCardIndex(idx)}
                        aria-label={`Show lookbook slide ${idx + 1}`}
                        className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                          activeCardIndex === idx
                            ? "w-6 bg-[var(--sf-text)]"
                            : "w-2 bg-[var(--sf-border)] hover:bg-[var(--sf-text-subtle)]"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* 3D Depth Floating Satellite Card - Bottom Left */}
            <div
              style={{ transform: "translateZ(48px)" }}
              className="hidden sm:flex absolute -left-10 bottom-14 bg-[var(--sf-surface)] border border-[var(--sf-border)] px-4 py-3 rounded-2xl shadow-[var(--sf-card-shadow)] items-center gap-3 animate-float"
            >
              <div className="w-8 h-8 rounded-xl bg-[var(--sf-btn-bg)] text-[color:var(--sf-btn-text)] flex items-center justify-center">
                <Icon icon="ri:shield-check-line" width="16" />
              </div>
              <div>
                <p className="text-[8px] uppercase font-bold text-[color:var(--sf-text-subtle)] tracking-[0.2em]">
                  Quality Guarantee
                </p>
                <p className="text-[11px] uppercase font-bold text-[color:var(--sf-text)] tracking-wider">
                  100% Inspected
                </p>
              </div>
            </div>

            {/* 3D Depth Floating Satellite Card - Top Right */}
            <div
              style={{ transform: "translateZ(60px)", animationDelay: "1.8s" }}
              className="hidden sm:flex absolute -right-8 top-10 bg-[var(--sf-surface)] border border-[var(--sf-border)] px-4 py-3 rounded-2xl shadow-[var(--sf-card-shadow)] items-center gap-3 animate-float-slow"
            >
              <div className="w-8 h-8 rounded-xl bg-[var(--sf-surface-muted)] text-[color:var(--sf-text)] border border-[var(--sf-border)] flex items-center justify-center">
                <Icon icon="ri:3d-cube-sphere-line" width="16" />
              </div>
              <div>
                <p className="text-[8px] uppercase font-bold text-[color:var(--sf-text-subtle)] tracking-[0.2em]">
                  Sample Turnaround
                </p>
                <p className="text-[11px] uppercase font-bold text-[color:var(--sf-text)] tracking-wider">
                  5–7 Days OEM
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
