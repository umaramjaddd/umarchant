"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { Icon } from "@iconify/react";
import { appName, appPhone } from "@/constants/appName.";

const BrandingStudio3D = dynamic(() => import("./BrandingStudio3D"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full min-h-[420px] flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-[var(--sf-text)] border-t-transparent rounded-full animate-spin" />
    </div>
  ),
});

// Clean crisp SVG sample marks encoded cleanly as data URIs for instant preview
const SAMPLE_LOGOS = [
  {
    id: "crest",
    label: "Atelier Crest",
    src:
      "data:image/svg+xml;utf8," +
      encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180"><rect width="180" height="180" rx="28" fill="none"/><path d="M90 18 L152 46 V94 C152 132 124 156 90 168 C56 156 28 132 28 94 V46 Z" fill="#ffffff" fill-opacity="0.95"/><path d="M90 34 L136 55 V92 C136 121 115 140 90 150 C65 140 44 121 44 92 V55 Z" fill="#09090b"/><path d="M68 82 L90 62 L112 82 L90 118 Z" fill="#ffffff"/></svg>`
      ),
  },
  {
    id: "monogram",
    label: "Apex Wordmark",
    src:
      "data:image/svg+xml;utf8," +
      encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 120"><rect x="8" y="8" width="224" height="104" rx="14" fill="#ffffff" fill-opacity="0.96"/><text x="120" y="64" font-family="Georgia, serif" font-size="36" font-weight="700" text-anchor="middle" fill="#09090b" letter-spacing="4">ATELIER</text><text x="120" y="90" font-family="Arial, sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#52525b" letter-spacing="6">PERFORMANCE</text></svg>`
      ),
  },
];

const GARMENT_COLORS = [
  { id: "obsidian", label: "Obsidian Black", fill: "#141518", trim: "#090a0c", hex: "#141518" },
  { id: "charcoal", label: "Washed Charcoal", fill: "#2e3038", trim: "#1c1e24", hex: "#2e3038" },
  { id: "white", label: "Alabaster Bone", fill: "#e4e4e7", trim: "#d4d4d8", hex: "#e4e4e7" },
];

const PLACEMENTS = [
  { id: "center-chest", label: "Center Chest", x: 50, y: 36, side: "front" },
  { id: "left-chest", label: "Left Chest", x: 61, y: 34, side: "front" },
  { id: "back", label: "Back Statement", x: 50, y: 39, side: "back" },
];

const FINISHES = [
  { id: "puff", label: "3D Puff Print" },
  { id: "embroidery", label: "3D Embroidery" },
  { id: "screen", label: "Matte Screenprint" },
  { id: "foil", label: "Silver Metallic" },
];

export default function CustomBrandingStudio() {
  const fileInputRef = useRef(null);
  const stageRef = useRef(null);

  const [viewMode, setViewMode] = useState("2d"); // "2d" | "3d"
  const [garmentType, setGarmentType] = useState("hoodie"); // "hoodie" | "tee" | "jersey"
  const [garmentColor, setGarmentColor] = useState("obsidian");
  const [placement, setPlacement] = useState("center-chest");
  const [sideView, setSideView] = useState("front");
  const [finish, setFinish] = useState("puff");
  const [showBranded, setShowBranded] = useState(true);
  const [brandName, setBrandName] = useState("YOUR LABEL");
  const [logoSrc, setLogoSrc] = useState(SAMPLE_LOGOS[0].src);
  const [logoName, setLogoName] = useState(SAMPLE_LOGOS[0].label);
  const [logoScale, setLogoScale] = useState(1);
  const [customPos, setCustomPos] = useState({ x: 50, y: 36 });
  const [isDraggingLogo, setIsDraggingLogo] = useState(false);

  const activeColorObj =
    GARMENT_COLORS.find((c) => c.id === garmentColor) || GARMENT_COLORS[0];

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setLogoSrc(reader.result);
        setLogoName(file.name);
        setShowBranded(true);
      }
    };
    reader.readAsDataURL(file);
  };

  const handlePlacementSelect = (p) => {
    setPlacement(p.id);
    setSideView(p.side);
    setCustomPos({ x: p.x, y: p.y });
    setShowBranded(true);
  };

  const handleStageDrag = (e) => {
    if (!isDraggingLogo || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const x = Math.max(24, Math.min(76, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(22, Math.min(68, ((e.clientY - rect.top) / rect.height) * 100));
    setCustomPos({ x, y });
  };

  const waMessage = encodeURIComponent(
    `Hello ${appName}, I tested my custom private-label mockup:\n• Garment: ${garmentType.toUpperCase()}\n• Color: ${activeColorObj.label}\n• Neck Label Text: ${brandName}\n• Placement: ${placement} (${sideView})\n• Finish: ${finish}\n• Logo Asset: ${logoName}\n\nPlease share private-label sample availability.`
  );

  return (
    <section className="py-20 bg-[var(--sf-bg)] border-t border-[var(--sf-border)] transition-colors duration-500">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b border-[var(--sf-border)] gap-4">
        <div>
          <span className="text-[10px] uppercase tracking-[0.32em] text-[color:var(--sf-text-subtle)] font-bold block mb-2">
            04 / Custom Branding
          </span>
          <h2 className="font-editorial font-bold text-3xl md:text-5xl text-[color:var(--sf-text)] tracking-tight leading-none">
            Try Your Logo{" "}
            <span className="italic font-semibold text-[color:var(--sf-text-subtle)]">
              On Our Garments
            </span>
          </h2>
        </div>

        {/* Blank vs Retail-Ready Quick Comparison Toggle */}
        <div className="flex items-center gap-2 bg-[var(--sf-surface-muted)] p-1.5 rounded-full border border-[var(--sf-border)] w-max">
          <button
            type="button"
            onClick={() => setShowBranded(false)}
            className={`px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] transition cursor-pointer ${
              !showBranded
                ? "bg-[var(--sf-btn-bg)] text-[color:var(--sf-btn-text)] shadow-sm"
                : "text-[color:var(--sf-text-muted)] hover:text-[color:var(--sf-text)]"
            }`}
          >
            Plain Blank
          </button>
          <button
            type="button"
            onClick={() => setShowBranded(true)}
            className={`px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] transition cursor-pointer ${
              showBranded
                ? "bg-[var(--sf-btn-bg)] text-[color:var(--sf-btn-text)] shadow-sm"
                : "text-[color:var(--sf-text-muted)] hover:text-[color:var(--sf-text)]"
            }`}
          >
            With Your Brand
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* LEFT COLUMN: LIVE GARMENT PREVIEW STAGE (2D STUDIO OR 3D PROJECTION) */}
        <div className="lg:col-span-7 bg-[var(--sf-bg-soft)] border border-[var(--sf-border)] rounded-3xl p-5 sm:p-8 shadow-[var(--sf-card-shadow)] flex flex-col justify-between relative overflow-hidden">
          <div className="absolute inset-0 bg-grid-storefront opacity-60 pointer-events-none" />

          {/* Top Bar: Mode Switcher + Front/Back Flip */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-1.5 bg-[var(--sf-surface)] p-1 rounded-full border border-[var(--sf-border)] shadow-xs">
              <button
                type="button"
                onClick={() => setViewMode("2d")}
                className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-[0.18em] transition cursor-pointer flex items-center gap-1.5 ${
                  viewMode === "2d"
                    ? "bg-[var(--sf-btn-bg)] text-[color:var(--sf-btn-text)]"
                    : "text-[color:var(--sf-text-muted)] hover:text-[color:var(--sf-text)]"
                }`}
              >
                <Icon icon="ri:t-shirt-line" />
                Studio Canvas
              </button>
              <button
                type="button"
                onClick={() => {
                  setViewMode("3d");
                  setGarmentType("hoodie");
                }}
                className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-[0.18em] transition cursor-pointer flex items-center gap-1.5 ${
                  viewMode === "3d"
                    ? "bg-[var(--sf-btn-bg)] text-[color:var(--sf-btn-text)]"
                    : "text-[color:var(--sf-text-muted)] hover:text-[color:var(--sf-text)]"
                }`}
              >
                <Icon icon="ri:3d-cube-sphere-line" />
                3D Hoodie
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setSideView((s) => (s === "front" ? "back" : "front"))}
                className="px-4 py-2 rounded-full bg-[var(--sf-surface)] border border-[var(--sf-border)] hover:border-[var(--sf-border-hover)] text-[10px] font-bold uppercase tracking-[0.2em] text-[color:var(--sf-text)] cursor-pointer transition flex items-center gap-1.5 shadow-xs"
              >
                <Icon icon="ri:refresh-line" />
                {sideView === "front" ? "Front View" : "Back View"}
              </button>
            </div>
          </div>

          {/* Center Canvas Stage */}
          {viewMode === "3d" ? (
            <div className="relative z-10 w-full h-[460px] rounded-2xl overflow-hidden bg-[var(--sf-surface)] border border-[var(--sf-border)]">
              <BrandingStudio3D
                logoSrc={showBranded ? logoSrc : null}
                garmentColor={garmentColor}
                placement={placement}
                logoScale={logoScale}
                sideView={sideView}
              />
              <span className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-[var(--sf-surface)]/90 border border-[var(--sf-border)] px-3.5 py-1 rounded-full text-[9px] font-bold uppercase tracking-[0.2em] text-[color:var(--sf-text)] pointer-events-none">
                Drag 3D Hoodie 360° • Logo Projected Live
              </span>
            </div>
          ) : (
            <div
              ref={stageRef}
              onPointerMove={handleStageDrag}
              onPointerUp={() => setIsDraggingLogo(false)}
              onPointerLeave={() => setIsDraggingLogo(false)}
              className="relative z-10 w-full h-[460px] rounded-2xl bg-[var(--sf-surface)] border border-[var(--sf-border)] flex items-center justify-center overflow-hidden select-none"
            >
              {/* Tailored Garment Silhouette SVG */}
              <svg
                viewBox="0 0 400 440"
                className="w-full max-w-[360px] h-[390px] drop-shadow-[0_24px_30px_rgba(0,0,0,0.18)] transition-all duration-300"
              >
                <defs>
                  <linearGradient id="fabricShade" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor={activeColorObj.fill} stopOpacity="1" />
                    <stop offset="55%" stopColor={activeColorObj.fill} stopOpacity="0.96" />
                    <stop offset="100%" stopColor={activeColorObj.trim} stopOpacity="1" />
                  </linearGradient>
                </defs>

                {garmentType === "hoodie" && (
                  <g>
                    {/* Hood Crown */}
                    <path
                      d={
                        sideView === "front"
                          ? "M145 55 C145 20, 255 20, 255 55 L245 84 C225 96, 175 96, 155 84 Z"
                          : "M138 58 C138 14, 262 14, 262 58 L254 112 C220 124, 180 124, 146 112 Z"
                      }
                      fill={activeColorObj.trim}
                      stroke="rgba(255,255,255,0.12)"
                      strokeWidth="1.5"
                    />
                    {/* Shoulders + Sleeves + Torso */}
                    <path
                      d="M150 76 L92 98 L40 245 L75 262 L112 162 L112 372 C112 384, 288 384, 288 372 L288 162 L325 262 L360 245 L308 98 L250 76 C225 96, 175 96, 150 76 Z"
                      fill="url(#fabricShade)"
                      stroke="rgba(0,0,0,0.18)"
                      strokeWidth="1.5"
                    />
                    {/* Ribbed Waistband & Wrist Cuffs */}
                    <rect x="114" y="358" width="172" height="22" rx="4" fill={activeColorObj.trim} />
                    <polygon points="38,244 74,261 68,278 33,260" fill={activeColorObj.trim} />
                    <polygon points="362,244 326,261 332,278 367,260" fill={activeColorObj.trim} />
                    {sideView === "front" && (
                      <>
                        {/* Drawstrings */}
                        <line x1="184" y1="88" x2="180" y2="152" stroke="#a1a1aa" strokeWidth="3.5" strokeLinecap="round" />
                        <line x1="216" y1="88" x2="220" y2="152" stroke="#a1a1aa" strokeWidth="3.5" strokeLinecap="round" />
                        {/* Kangaroo Pocket */}
                        <path
                          d="M138 278 L262 278 L274 345 L126 345 Z"
                          fill={activeColorObj.trim}
                          fillOpacity="0.55"
                          stroke="rgba(255,255,255,0.12)"
                          strokeWidth="1.2"
                        />
                      </>
                    )}
                  </g>
                )}

                {garmentType === "tee" && (
                  <g>
                    <path
                      d="M150 65 L82 90 L38 175 L82 200 L114 148 L114 382 L286 382 L286 148 L318 200 L362 175 L318 90 L250 65 C225 88, 175 88, 150 65 Z"
                      fill="url(#fabricShade)"
                      stroke="rgba(0,0,0,0.18)"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M150 65 C175 94, 225 94, 250 65"
                      fill="none"
                      stroke={activeColorObj.trim}
                      strokeWidth="9"
                    />
                  </g>
                )}

                {garmentType === "jersey" && (
                  <g>
                    <path
                      d="M152 62 L114 74 L106 168 L116 384 L284 384 L294 168 L286 74 L248 62 C226 95, 174 95, 152 62 Z"
                      fill="url(#fabricShade)"
                      stroke="rgba(0,0,0,0.18)"
                      strokeWidth="1.5"
                    />
                    {/* Athletic Ribbed Armholes & Collar */}
                    <path d="M152 62 L200 106 L248 62" fill="none" stroke="#a1a1aa" strokeWidth="6" />
                    <path d="M114 74 Q124 125 106 168" fill="none" stroke="#a1a1aa" strokeWidth="5" />
                    <path d="M286 74 Q276 125 294 168" fill="none" stroke="#a1a1aa" strokeWidth="5" />
                  </g>
                )}
              </svg>

              {/* Draggable Custom Logo Overlay */}
              {showBranded && logoSrc && (
                <div
                  onPointerDown={() => setIsDraggingLogo(true)}
                  title="Drag to reposition your logo"
                  style={{
                    left: `${customPos.x}%`,
                    top: `${customPos.y}%`,
                    transform: `translate(-50%, -50%) scale(${logoScale})`,
                  }}
                  className={`absolute cursor-move p-1.5 rounded-lg transition-shadow ${
                    isDraggingLogo
                      ? "ring-2 ring-white/80 bg-black/15"
                      : "hover:ring-1 hover:ring-white/50"
                  }`}
                >
                  <img
                    src={logoSrc}
                    alt="Uploaded Brand Mark"
                    draggable={false}
                    className={`w-24 h-24 object-contain pointer-events-none ${
                      finish === "puff"
                        ? "drop-shadow-[0_4px_4px_rgba(0,0,0,0.6)]"
                        : finish === "foil"
                        ? "brightness-125 contrast-125 drop-shadow-[0_2px_6px_rgba(255,255,255,0.45)]"
                        : finish === "embroidery"
                        ? "contrast-115 drop-shadow-[0_2px_1px_rgba(0,0,0,0.5)]"
                        : ""
                    }`}
                  />
                </div>
              )}

              {/* Live Private-Label Woven Collar Label & Hang Tag Preview Card (Bottom Corners) */}
              {showBranded && (
                <>
                  {/* Woven Neck Label Swatch */}
                  <div className="hidden sm:flex absolute bottom-4 left-4 bg-[#111114] text-white px-4 py-2.5 rounded-xl border border-white/20 shadow-lg flex-col items-center">
                    <span className="text-[7px] uppercase tracking-[0.28em] text-zinc-400">
                      Woven Collar Tag
                    </span>
                    <span className="font-editorial font-bold text-sm tracking-[0.18em] uppercase mt-0.5">
                      {brandName || "YOUR LABEL"}
                    </span>
                    <span className="text-[7px] uppercase tracking-[0.2em] text-zinc-400 mt-0.5">
                      SIZE L • 100% COTTON
                    </span>
                  </div>

                  {/* Hang Tag Swatch */}
                  <div className="hidden sm:flex absolute bottom-4 right-4 bg-white text-zinc-950 px-3.5 py-2.5 rounded-xl border border-zinc-300 shadow-lg flex-col items-center">
                    <span className="w-2 h-2 rounded-full border border-zinc-400 mb-1" />
                    <span className="font-editorial italic font-bold text-xs tracking-wider">
                      {brandName || "YOUR LABEL"}
                    </span>
                    <span className="text-[7px] uppercase tracking-[0.22em] text-zinc-600 font-bold mt-0.5">
                      Custom Hang Tag
                    </span>
                  </div>
                </>
              )}

              <span className="absolute top-3 left-3 bg-[var(--sf-bg-soft)] border border-[var(--sf-border)] px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-[0.2em] text-[color:var(--sf-text)]">
                {showBranded ? "Drag Logo on Garment" : "Plain Factory Blank"}
              </span>
            </div>
          )}

          {/* Bottom Helper Bar */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 pt-4 text-[10px] uppercase tracking-[0.2em] font-semibold text-[color:var(--sf-text-subtle)]">
            <span>Supports PNG, JPG, SVG (Transparent Recommended)</span>
            <span>Finish: {FINISHES.find((f) => f.id === finish)?.label}</span>
          </div>
        </div>

        {/* RIGHT COLUMN: UPLOAD & CUSTOMIZATION CONTROLS */}
        <div className="lg:col-span-5 bg-[var(--sf-surface)] border border-[var(--sf-border)] rounded-3xl p-7 sm:p-9 shadow-[var(--sf-card-shadow)] flex flex-col justify-between space-y-6">
          <div className="space-y-6">
            {/* 1. Upload Buyer Logo */}
            <div>
              <label className="text-[10px] uppercase tracking-[0.26em] text-[color:var(--sf-text-subtle)] font-bold block mb-3">
                01. Upload Your Brand Artwork
              </label>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/png,image/jpeg,image/webp,image/svg+xml"
                onChange={handleFileChange}
                className="hidden"
              />

              <div className="flex flex-col sm:flex-row gap-2.5">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="flex-1 py-3.5 px-5 bg-[var(--sf-btn-bg)] hover:bg-[var(--sf-btn-hover)] text-[color:var(--sf-btn-text)] rounded-xl text-[11px] font-bold uppercase tracking-[0.2em] flex items-center justify-center gap-2 cursor-pointer transition shadow-sm"
                >
                  <Icon icon="ri:upload-cloud-2-line" width="17" />
                  Upload Logo Image
                </button>

                {SAMPLE_LOGOS.map((sample) => (
                  <button
                    key={sample.id}
                    type="button"
                    onClick={() => {
                      setLogoSrc(sample.src);
                      setLogoName(sample.label);
                      setShowBranded(true);
                    }}
                    className={`px-3.5 py-2.5 rounded-xl border text-[10px] font-bold uppercase tracking-wider cursor-pointer transition ${
                      logoSrc === sample.src
                        ? "border-[var(--sf-border-hover)] bg-[var(--sf-bg-soft)] text-[color:var(--sf-text)]"
                        : "border-[var(--sf-border)] text-[color:var(--sf-text-muted)] hover:border-[var(--sf-border-hover)]"
                    }`}
                  >
                    {sample.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Garment & Colorway */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] uppercase tracking-[0.24em] text-[color:var(--sf-text-subtle)] font-bold block mb-2">
                  02. Garment Style
                </label>
                <div className="flex gap-1.5">
                  {[
                    { id: "hoodie", label: "Hoodie" },
                    { id: "tee", label: "Tee" },
                    { id: "jersey", label: "Jersey" },
                  ].map((g) => (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => {
                        setGarmentType(g.id);
                        if (g.id !== "hoodie") setViewMode("2d");
                      }}
                      className={`flex-1 py-2 rounded-lg text-[10px] font-bold uppercase tracking-wider border cursor-pointer transition ${
                        garmentType === g.id
                          ? "bg-[var(--sf-btn-bg)] text-[color:var(--sf-btn-text)] border-[var(--sf-btn-bg)]"
                          : "bg-[var(--sf-bg-soft)] text-[color:var(--sf-text-muted)] border-[var(--sf-border)]"
                      }`}
                    >
                      {g.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-[10px] uppercase tracking-[0.24em] text-[color:var(--sf-text-subtle)] font-bold block mb-2">
                  03. Fabric Shade
                </label>
                <div className="flex items-center gap-2.5 pt-1">
                  {GARMENT_COLORS.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setGarmentColor(c.id)}
                      title={c.label}
                      style={{ backgroundColor: c.hex }}
                      className={`w-8 h-8 rounded-full border-2 cursor-pointer transition-transform ${
                        garmentColor === c.id
                          ? "border-[var(--sf-text)] scale-110 ring-2 ring-[var(--sf-border)]"
                          : "border-[var(--sf-border)]"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* 3. Placement & Scale */}
            <div className="space-y-3">
              <label className="text-[10px] uppercase tracking-[0.24em] text-[color:var(--sf-text-subtle)] font-bold block">
                04. Placement &amp; Logo Scale
              </label>

              <div className="grid grid-cols-3 gap-2">
                {PLACEMENTS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => handlePlacementSelect(p)}
                    className={`py-2 px-2 rounded-xl text-[10px] font-bold uppercase tracking-wider border cursor-pointer transition ${
                      placement === p.id
                        ? "bg-[var(--sf-btn-bg)] text-[color:var(--sf-btn-text)] border-[var(--sf-btn-bg)]"
                        : "bg-[var(--sf-bg-soft)] text-[color:var(--sf-text-muted)] border-[var(--sf-border)] hover:border-[var(--sf-border-hover)]"
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-4 pt-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[color:var(--sf-text-subtle)] shrink-0">
                  Scale ({Math.round(logoScale * 100)}%)
                </span>
                <input
                  type="range"
                  min={0.5}
                  max={1.65}
                  step={0.05}
                  value={logoScale}
                  onChange={(e) => setLogoScale(Number(e.target.value))}
                  className="w-full accent-zinc-950 cursor-pointer"
                />
              </div>
            </div>

            {/* 4. Print Finish & Neck Label Text */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] uppercase tracking-[0.24em] text-[color:var(--sf-text-subtle)] font-bold block mb-2">
                  05. Print / Stitch Effect
                </label>
                <select
                  value={finish}
                  onChange={(e) => setFinish(e.target.value)}
                  className="w-full bg-[var(--sf-bg-soft)] border border-[var(--sf-border)] px-3 py-2.5 rounded-xl text-xs font-semibold text-[color:var(--sf-text)] focus:outline-none focus:border-[var(--sf-border-hover)]"
                >
                  {FINISHES.map((f) => (
                    <option key={f.id} value={f.id}>
                      {f.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-[10px] uppercase tracking-[0.24em] text-[color:var(--sf-text-subtle)] font-bold block mb-2">
                  06. Neck Label Text
                </label>
                <input
                  type="text"
                  maxLength={18}
                  value={brandName}
                  onChange={(e) => {
                    setBrandName(e.target.value.toUpperCase());
                    setShowBranded(true);
                  }}
                  placeholder="YOUR BRAND"
                  className="w-full bg-[var(--sf-bg-soft)] border border-[var(--sf-border)] px-3 py-2.5 rounded-xl text-xs font-bold tracking-widest uppercase text-[color:var(--sf-text)] focus:outline-none focus:border-[var(--sf-border-hover)]"
                />
              </div>
            </div>
          </div>

          {/* Action Footer */}
          <div className="pt-4 border-t border-[var(--sf-border)] space-y-2.5">
            <Link
              href={`https://wa.me/${appPhone.replace(/\D/g, "")}?text=${waMessage}`}
              target="_blank"
              className="w-full py-4 px-6 bg-[var(--sf-btn-bg)] hover:bg-[var(--sf-btn-hover)] text-[color:var(--sf-btn-text)] text-[11px] font-bold uppercase tracking-[0.24em] rounded-full transition-all duration-300 flex items-center justify-center gap-2.5 shadow-md hover:scale-[1.01]"
            >
              <Icon icon="ri:whatsapp-line" width="18" />
              Commission Custom Sample
            </Link>
            <p className="text-[10px] text-center text-[color:var(--sf-text-subtle)] font-medium uppercase tracking-wider">
              Preview runs 100% locally in your browser
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
