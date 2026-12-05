"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Icon } from "@iconify/react";
import { appName, appPhone } from "@/constants/appName.";

const GARMENT_OPTIONS = [
  {
    id: "hoodies",
    label: "Hoodies & Fleece",
    defaultFabric: "500 GSM French Terry",
    baseSampleDays: 6,
  },
  {
    id: "tees",
    label: "Heavyweight Tees",
    defaultFabric: "280 GSM Combed Cotton",
    baseSampleDays: 5,
  },
  {
    id: "kits",
    label: "Sports Team Kits",
    defaultFabric: "180 GSM Birdseye Mesh",
    baseSampleDays: 5,
  },
  {
    id: "tracksuits",
    label: "Tracksuits & Joggers",
    defaultFabric: "420 GSM Brushed Fleece",
    baseSampleDays: 7,
  },
  {
    id: "uniforms",
    label: "Baseball & Football",
    defaultFabric: "260 GSM Stretch Poly-Knit",
    baseSampleDays: 6,
  },
];

const FABRIC_OPTIONS = [
  "500 GSM French Terry",
  "420 GSM Brushed Fleece",
  "280 GSM Combed Cotton",
  "180 GSM Birdseye Mesh",
  "260 GSM Stretch Poly-Knit",
];

const TECHNIQUE_OPTIONS = [
  { id: "puff", label: "3D Puff Print", extraDays: 1 },
  { id: "sublimation", label: "Full Sublimation", extraDays: 1 },
  { id: "embroidery", label: "Chenille / 3D Embroidery", extraDays: 2 },
  { id: "labels", label: "Woven Neck Labels & Tags", extraDays: 1 },
  { id: "blank", label: "Clean Blank Cut & Sew", extraDays: 0 },
];

const QUANTITY_PRESETS = [30, 150, 300, 500, 1000];

export default function QuoteEstimator() {
  const [selectedGarment, setSelectedGarment] = useState(GARMENT_OPTIONS[0]);
  const [fabric, setFabric] = useState(GARMENT_OPTIONS[0].defaultFabric);
  const [techniques, setTechniques] = useState(["puff", "labels"]);
  const [quantity, setQuantity] = useState(150);

  const handleGarmentChange = (opt) => {
    setSelectedGarment(opt);
    setFabric(opt.defaultFabric);
  };

  const toggleTechnique = (id) => {
    setTechniques((prev) => {
      if (id === "blank") return ["blank"];
      const filtered = prev.filter((t) => t !== "blank");
      if (filtered.includes(id)) {
        const next = filtered.filter((t) => t !== id);
        return next.length === 0 ? ["blank"] : next;
      }
      return [...filtered, id];
    });
  };

  const estimate = useMemo(() => {
    const extraSampleDays = techniques.reduce((acc, tid) => {
      const found = TECHNIQUE_OPTIONS.find((t) => t.id === tid);
      return Math.max(acc, found?.extraDays || 0);
    }, 0);

    const sampleMin = selectedGarment.baseSampleDays + extraSampleDays;
    const sampleMax = sampleMin + 2;

    let bulkDays = "12–16 Business Days";
    let tierName = "Startup MOQ Tier";
    let volumeNote = "Standard batch factory rate";

    if (quantity >= 1000) {
      bulkDays = "24–30 Business Days";
      tierName = "Enterprise Factory Tier";
      volumeNote = "Maximum bulk volume discount (up to 30% off unit rate)";
    } else if (quantity >= 500) {
      bulkDays = "20–25 Business Days";
      tierName = "Scale Brand Tier";
      volumeNote = "High-volume tiered pricing (up to 22% off unit rate)";
    } else if (quantity >= 250) {
      bulkDays = "16–21 Business Days";
      tierName = "Growth Collection Tier";
      volumeNote = "Mid-volume production savings (up to 14% off unit rate)";
    } else if (quantity >= 100) {
      bulkDays = "14–18 Business Days";
      tierName = "Emerging Label Tier";
      volumeNote = "Preferred startup batch pricing (up to 8% off unit rate)";
    }

    const selectedTechLabels = techniques
      .map((id) => TECHNIQUE_OPTIONS.find((t) => t.id === id)?.label)
      .filter(Boolean);

    return {
      sampleWindow: `${sampleMin}–${sampleMax} Business Days`,
      bulkDays,
      tierName,
      volumeNote,
      selectedTechLabels,
    };
  }, [selectedGarment, techniques, quantity]);

  const waMessage = encodeURIComponent(
    `Hello ${appName}, I would like a bulk quote:\n• Garment: ${selectedGarment.label}\n• Fabric Spec: ${fabric}\n• Customization: ${estimate.selectedTechLabels.join(", ")}\n• Estimated Quantity: ${quantity} PCS\n• Tier: ${estimate.tierName}\n\nPlease share unit pricing and sample details.`
  );

  return (
    <section className="py-20 bg-[var(--sf-bg)] border-t border-[var(--sf-border)] transition-colors duration-500">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b border-[var(--sf-border)] gap-4">
        <div>
          <span className="text-[10px] uppercase tracking-[0.32em] text-[color:var(--sf-text-subtle)] font-bold block mb-2">
            03 / Order Planner
          </span>
          <h2 className="font-editorial font-bold text-3xl md:text-5xl text-[color:var(--sf-text)] tracking-tight leading-none">
            Order Time &amp;{" "}
            <span className="italic font-semibold text-[color:var(--sf-text-subtle)]">
              Bulk Quote
            </span>
          </h2>
        </div>

        <p className="text-[11px] uppercase tracking-[0.22em] text-[color:var(--sf-text-muted)] font-semibold">
          Minimum Order 30 Pieces • Instant Quote
        </p>
      </div>

      {/* Main Estimator Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left: Interactive Options */}
        <div className="lg:col-span-7 bg-[var(--sf-surface)] border border-[var(--sf-border)] rounded-3xl p-7 sm:p-10 shadow-[var(--sf-card-shadow)] space-y-8">
          {/* 1. Garment Line */}
          <div>
            <label className="text-[10px] uppercase tracking-[0.26em] text-[color:var(--sf-text-subtle)] font-bold block mb-3">
              01. Select Garment Category
            </label>
            <div className="flex flex-wrap gap-2.5">
              {GARMENT_OPTIONS.map((opt) => {
                const active = selectedGarment.id === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleGarmentChange(opt)}
                    className={`px-4 py-2.5 rounded-full text-xs font-semibold tracking-wider transition-all duration-200 cursor-pointer border ${
                      active
                        ? "bg-[var(--sf-btn-bg)] text-[color:var(--sf-btn-text)] border-[var(--sf-btn-bg)] shadow-sm"
                        : "bg-[var(--sf-bg-soft)] text-[color:var(--sf-text-muted)] border-[var(--sf-border)] hover:border-[var(--sf-border-hover)] hover:text-[color:var(--sf-text)]"
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Fabric Grade */}
          <div>
            <label className="text-[10px] uppercase tracking-[0.26em] text-[color:var(--sf-text-subtle)] font-bold block mb-3">
              02. Select Fabric Grade / GSM
            </label>
            <div className="flex flex-wrap gap-2.5">
              {FABRIC_OPTIONS.map((f) => {
                const active = fabric === f;
                return (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setFabric(f)}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-200 cursor-pointer border ${
                      active
                        ? "bg-[var(--sf-btn-bg)] text-[color:var(--sf-btn-text)] border-[var(--sf-btn-bg)]"
                        : "bg-[var(--sf-bg-soft)] text-[color:var(--sf-text-muted)] border-[var(--sf-border)] hover:border-[var(--sf-border-hover)] hover:text-[color:var(--sf-text)]"
                    }`}
                  >
                    {f}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Customization Techniques */}
          <div>
            <label className="text-[10px] uppercase tracking-[0.26em] text-[color:var(--sf-text-subtle)] font-bold block mb-3">
              03. Branding &amp; Finishing (Multi-Select)
            </label>
            <div className="flex flex-wrap gap-2.5">
              {TECHNIQUE_OPTIONS.map((tech) => {
                const active = techniques.includes(tech.id);
                return (
                  <button
                    key={tech.id}
                    type="button"
                    onClick={() => toggleTechnique(tech.id)}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-200 cursor-pointer border flex items-center gap-2 ${
                      active
                        ? "bg-[var(--sf-btn-bg)] text-[color:var(--sf-btn-text)] border-[var(--sf-btn-bg)]"
                        : "bg-[var(--sf-bg-soft)] text-[color:var(--sf-text-muted)] border-[var(--sf-border)] hover:border-[var(--sf-border-hover)] hover:text-[color:var(--sf-text)]"
                    }`}
                  >
                    <Icon
                      icon={active ? "ri:checkbox-circle-fill" : "ri:add-circle-line"}
                      className="text-sm"
                    />
                    {tech.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4. Order Quantity */}
          <div className="pt-2 border-t border-[var(--sf-border)]">
            <div className="flex items-center justify-between mb-3">
              <label className="text-[10px] uppercase tracking-[0.26em] text-[color:var(--sf-text-subtle)] font-bold">
                04. Production Volume
              </label>
              <span className="font-editorial italic font-bold text-2xl text-[color:var(--sf-text)]">
                {quantity.toLocaleString()} PCS
              </span>
            </div>

            <input
              type="range"
              min={30}
              max={1500}
              step={10}
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
              className="w-full accent-zinc-950 cursor-pointer mb-4"
            />

            <div className="flex flex-wrap gap-2">
              {QUANTITY_PRESETS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => setQuantity(q)}
                  className={`px-3.5 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider cursor-pointer border transition ${
                    quantity === q
                      ? "bg-[var(--sf-btn-bg)] text-[color:var(--sf-btn-text)] border-[var(--sf-btn-bg)]"
                      : "bg-[var(--sf-bg-soft)] text-[color:var(--sf-text-muted)] border-[var(--sf-border)] hover:border-[var(--sf-border-hover)]"
                  }`}
                >
                  {q} PCS
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Live Atelier Production Summary */}
        <div className="lg:col-span-5 bg-[var(--sf-surface)] border-2 border-[var(--sf-border-hover)] rounded-3xl p-7 sm:p-10 shadow-[var(--sf-card-shadow)] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-[var(--sf-border)] pb-5 mb-6">
              <div>
                <span className="text-[10px] uppercase tracking-[0.26em] text-[color:var(--sf-text-subtle)] font-bold block">
                  Live Production Brief
                </span>
                <h3 className="font-editorial font-bold text-3xl text-[color:var(--sf-text)] mt-1">
                  {estimate.tierName}
                </h3>
              </div>
              <div className="w-11 h-11 rounded-2xl bg-[var(--sf-btn-bg)] text-[color:var(--sf-btn-text)] flex items-center justify-center">
                <Icon icon="ri:time-line" width="20" />
              </div>
            </div>

            {/* Key Timeline Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <div className="bg-[var(--sf-bg-soft)] border border-[var(--sf-border)] rounded-2xl p-4">
                <p className="text-[9px] uppercase tracking-[0.24em] text-[color:var(--sf-text-subtle)] font-bold">
                  Sample Mockup &amp; Cut
                </p>
                <p className="font-editorial italic font-bold text-xl text-[color:var(--sf-text)] mt-1">
                  {estimate.sampleWindow}
                </p>
              </div>

              <div className="bg-[var(--sf-bg-soft)] border border-[var(--sf-border)] rounded-2xl p-4">
                <p className="text-[9px] uppercase tracking-[0.24em] text-[color:var(--sf-text-subtle)] font-bold">
                  Bulk Manufacturing
                </p>
                <p className="font-editorial italic font-bold text-xl text-[color:var(--sf-text)] mt-1">
                  {estimate.bulkDays}
                </p>
              </div>
            </div>

            {/* Selected Specifications Summary */}
            <div className="space-y-3 text-xs border-t border-[var(--sf-border)] pt-5 mb-6">
              <div className="flex justify-between gap-4">
                <span className="text-[color:var(--sf-text-subtle)] font-semibold uppercase tracking-wider text-[10px]">
                  Garment
                </span>
                <span className="text-[color:var(--sf-text)] font-bold text-right">
                  {selectedGarment.label}
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[color:var(--sf-text-subtle)] font-semibold uppercase tracking-wider text-[10px]">
                  Fabric Spec
                </span>
                <span className="text-[color:var(--sf-text)] font-bold text-right">
                  {fabric}
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[color:var(--sf-text-subtle)] font-semibold uppercase tracking-wider text-[10px]">
                  Branding
                </span>
                <span className="text-[color:var(--sf-text)] font-bold text-right">
                  {estimate.selectedTechLabels.join(" + ")}
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[color:var(--sf-text-subtle)] font-semibold uppercase tracking-wider text-[10px]">
                  Pricing Bracket
                </span>
                <span className="text-[color:var(--sf-text)] font-bold text-right">
                  {estimate.volumeNote}
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-3 pt-4 border-t border-[var(--sf-border)]">
            <Link
              href={`https://wa.me/${appPhone.replace(/\D/g, "")}?text=${waMessage}`}
              target="_blank"
              className="w-full py-4 px-6 bg-[var(--sf-btn-bg)] hover:bg-[var(--sf-btn-hover)] text-[color:var(--sf-btn-text)] text-[11px] font-bold uppercase tracking-[0.24em] rounded-full transition-all duration-300 flex items-center justify-center gap-2.5 shadow-md hover:scale-[1.01]"
            >
              <Icon icon="ri:whatsapp-line" width="18" />
              Get Exact Quote on WhatsApp
            </Link>

            <p className="text-[10px] text-center text-[color:var(--sf-text-subtle)] font-medium tracking-wider uppercase">
              Includes Digital Mockup • QC Report • Door-to-Door Freight Options
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
