"use client";

import { useState } from "react";
import Link from "next/link";
import { appName, appPhone, tagLine } from "@/constants/appName.";
import { Icon } from "@iconify/react";
import Hero3DScene from "./Hero3DScene";

const COLORWAYS = [
  { id: "obsidian", label: "Obsidian Black" },
  { id: "charcoal", label: "Washed Charcoal" },
  { id: "bone", label: "Alabaster Bone" },
];

export default function HeroSection() {
  const [viewPreset, setViewPreset] = useState("front");
  const [colorwayIndex, setColorwayIndex] = useState(0);
  const [hasInteracted, setHasInteracted] = useState(false);

  const toggleViewPreset = () => {
    setViewPreset((prev) => (prev === "front" ? "back" : "front"));
  };

  const cycleColorway = () => {
    setColorwayIndex((prev) => (prev + 1) % COLORWAYS.length);
  };

  const activeColorway = COLORWAYS[colorwayIndex];

  return (
    <section className="relative min-h-[calc(100vh-64px)] md:min-h-[calc(100vh-82px)] flex items-center justify-center overflow-hidden bg-[var(--sf-bg)] text-[color:var(--sf-text)] py-10 sm:py-14 lg:py-16 border-b border-[var(--sf-border)] transition-colors duration-500 select-none">
      {/* 1. Crisp Architectural Grid Backdrop */}
      <div className="absolute inset-0 bg-grid-storefront opacity-100 pointer-events-none" />

      {/* 2. Soft Studio Ambient Glow (radial-gradient avoids expensive animated blur filters over WebGL) */}
      <div
        className="absolute -top-28 right-[8%] w-[540px] h-[540px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, var(--sf-glow) 0%, transparent 70%)",
        }}
      />

      {/* 3. Full-Stage Interactive 360° 3D Black Hoodie & Orbital Sculpture */}
      <Hero3DScene
        viewPreset={viewPreset}
        colorway={activeColorway.id}
        onInteract={() => setHasInteracted(true)}
      />

      {/* 4. Hero Content Overlay */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center pointer-events-none">
        {/* Left Column: Classy Editorial Typography & Actions */}
        <div className="lg:col-span-6 flex flex-col text-left space-y-6 sm:space-y-7 min-w-0 animate-fade-in-slide-up">
          <div className="inline-flex items-center gap-2 sm:gap-2.5 bg-[var(--sf-surface)]/95 border border-[var(--sf-border)] px-3.5 sm:px-4 py-1.5 rounded-full w-fit max-w-full shadow-sm pointer-events-auto">
            <span className="flex h-2 w-2 relative shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--sf-text)] opacity-60" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--sf-text)]" />
            </span>
            <span className="text-[color:var(--sf-text)] text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.14em] sm:tracking-[0.22em] leading-snug break-words">
              {tagLine} • Custom Apparel Factory
            </span>
          </div>

          <h1 className="font-editorial font-bold text-[2.55rem] sm:text-6xl lg:text-[4.75rem] xl:text-[5rem] leading-[0.96] text-[color:var(--sf-text)] tracking-[-0.02em]">
            <span className="block">Custom Hoodies &amp;</span>
            <span className="block italic font-semibold text-[color:var(--sf-text-subtle)] mt-1">
              Sportswear Manufacturer
            </span>
          </h1>

          <p className="text-[color:var(--sf-text-muted)] text-sm md:text-base max-w-lg font-normal leading-relaxed tracking-wide">
            {appName} manufactures custom hoodies, sports uniforms, and heavyweight
            streetwear with your own logo, labels, and packaging. Start from just 30
            pieces per design with fast worldwide shipping.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-1 pointer-events-auto">
            <Link
              href="/products"
              className="px-9 py-4 bg-[var(--sf-btn-bg)] text-[color:var(--sf-btn-text)] font-bold tracking-[0.22em] uppercase text-[11px] text-center rounded-full shadow-[var(--sf-card-shadow)] hover:bg-[var(--sf-btn-hover)] hover:scale-[1.02] transition-all duration-300 flex items-center justify-center gap-2.5"
            >
              Browse Products
              <Icon icon="ri:arrow-right-line" width="15" />
            </Link>

            <Link
              href={`https://wa.me/${appPhone.replace(/\D/g, "")}`}
              target="_blank"
              className="px-9 py-4 border-2 border-[var(--sf-border-hover)] text-[color:var(--sf-text)] font-bold tracking-[0.22em] uppercase text-[11px] text-center rounded-full bg-[var(--sf-surface)]/95 hover:bg-[var(--sf-btn-bg)] hover:text-[color:var(--sf-btn-text)] transition-all duration-300 flex items-center justify-center gap-2.5 shadow-sm"
            >
              <Icon icon="ri:whatsapp-line" width="16" />
              Chat on WhatsApp
            </Link>
          </div>

          <div className="pt-6 border-t border-[var(--sf-border)] grid grid-cols-3 gap-4 max-w-md">
            <div>
              <p className="font-editorial italic font-bold text-2xl text-[color:var(--sf-text)]">
                ISO 9001
              </p>
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[color:var(--sf-text-subtle)] mt-0.5">
                Certified Factory
              </p>
            </div>
            <div>
              <p className="font-editorial italic font-bold text-2xl text-[color:var(--sf-text)]">
                30 PCS
              </p>
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[color:var(--sf-text-subtle)] mt-0.5">
                Low Minimum Order
              </p>
            </div>
            <div>
              <p className="font-editorial italic font-bold text-2xl text-[color:var(--sf-text)]">
                99+ Styles
              </p>
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[color:var(--sf-text-subtle)] mt-0.5">
                Ready Designs
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Floating Glass HUD Pills Framing the Live 3D Black Hoodie */}
        <div className="lg:col-span-6 relative min-h-[360px] sm:min-h-[430px] lg:min-h-[500px]">
          {/* Top-Left HUD Pill: Toggle 3D Backside / Front Studio View */}
          <button
            type="button"
            onClick={toggleViewPreset}
            className="pointer-events-auto absolute top-6 left-2 sm:left-6 bg-[var(--sf-surface)]/95 border border-[var(--sf-border)] hover:border-[var(--sf-border-hover)] px-4 py-2 rounded-full shadow-[var(--sf-card-shadow)] flex items-center gap-2 transition-all duration-300 cursor-pointer hover:scale-[1.03]"
            title="Click to flip between Front and Backside 3D hoodie views"
          >
            <Icon icon="ri:refresh-line" className="text-xs text-[color:var(--sf-text)]" />
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[color:var(--sf-text)]">
              {viewPreset === "front" ? "3D Front View" : "3D Backside View"}
            </span>
          </button>

          {/* Top-Right HUD Pill: Interactive Preview / Finish Switcher */}
          <button
            type="button"
            onClick={cycleColorway}
            className="pointer-events-auto absolute top-16 right-0 sm:right-2 bg-[var(--sf-surface)]/95 border border-[var(--sf-border)] hover:border-[var(--sf-border-hover)] px-4 py-2 rounded-full shadow-[var(--sf-card-shadow)] flex items-center gap-2 transition-all duration-300 cursor-pointer hover:scale-[1.03]"
            title="Click to cycle hoodie colorway"
          >
            <span className="w-2 h-2 rounded-full bg-[var(--sf-text)]" />
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[color:var(--sf-text)]">
              {activeColorway.label}
            </span>
          </button>

          {/* Bottom-Left 360° Drag Indicator */}
          <div
            className={`absolute bottom-10 left-2 sm:left-6 flex flex-col items-center gap-2 transition-opacity duration-500 ${hasInteracted ? "opacity-75" : "opacity-100"
              }`}
          >
            <div className="w-12 h-12 rounded-full bg-[var(--sf-btn-bg)] text-[color:var(--sf-btn-text)] flex items-center justify-center shadow-[var(--sf-card-shadow)] border border-[var(--sf-border)]">
              <div className="flex flex-col items-center leading-none">
                <span className="text-[11px] font-bold tracking-tight">360°</span>
                <Icon icon="ri:drag-move-2-line" className="text-xs mt-0.5 opacity-80" />
              </div>
            </div>
            <span className="text-[9px] font-bold uppercase tracking-[0.24em] text-[color:var(--sf-text)] bg-[var(--sf-surface)]/95 px-2.5 py-0.5 rounded-full border border-[var(--sf-border)]">
              Drag To Rotate
            </span>
          </div>

          {/* Bottom-Right Spec Badge */}
          <div className="hidden sm:flex pointer-events-auto absolute bottom-12 right-2 bg-[var(--sf-surface)]/95 border border-[var(--sf-border)] px-4 py-2 rounded-full shadow-[var(--sf-card-shadow)] items-center gap-2">
            <Icon icon="ri:t-shirt-2-line" className="text-xs text-[color:var(--sf-text)]" />
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[color:var(--sf-text)]">
              500 GSM French Terry
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
