"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@iconify/react";

const PRODUCTION_STEPS = [
  {
    step: "01",
    phase: "Foundation & Material",
    title: "Planning & Fabric Prep",
    icon: "ri:ruler-2-line",
    tag: "Stage 01 • Prep",
    summary:
      "Every garment begins with precision knit selection, engineered pattern grading, and pre-shrinkage conditioning.",
    bullets: [
      {
        label: "Choose fabric and ribbing",
        detail:
          "Pick a knit fabric with structure and stretch, such as fleece, French terry, or cotton-poly blends, along with matching rib-knit for cuffs and waistbands.",
      },
      {
        label: "Measure and pattern",
        detail:
          "Take body measurements or select a size chart, add seam allowances, and prepare pattern pieces (front, back, sleeves, hood, pocket, cuffs, and hem band).",
      },
      {
        label: "Pre-treat fabric",
        detail:
          "Wash and press the fabric before cutting to remove sizing and prevent shrinkage later.",
      },
    ],
  },
  {
    step: "02",
    phase: "Precision Layout",
    title: "Cutting the Pieces",
    icon: "ri:scissors-cut-line",
    tag: "Stage 02 • Cutting",
    summary:
      "Fabric panels are grain-aligned and cleanly cut with calibrated notches so every batch fits symmetrically.",
    bullets: [
      {
        label: "Align the grain",
        detail:
          "Lay the fabric flat with the grain line oriented properly so natural stretch runs horizontally across the body.",
      },
      {
        label: "Cut panels",
        detail:
          "Cut out the body, sleeves, hood, pocket, and ribbing pieces using sharp fabric shears or precision rotary cutters.",
      },
      {
        label: "Mark alignment points",
        detail:
          "Make small notches or chalk marks to indicate centers, folds, and exact seam allowances.",
      },
    ],
  },
  {
    step: "03",
    phase: "Structural Construction",
    title: "Sewing & Assembly",
    icon: "ri:t-shirt-air-line",
    tag: "Stage 03 • Assembly",
    summary:
      "Heavyweight seams, lined hoods, pockets, and ribbed trims are united with stretch-calibrated industrial stitching.",
    bullets: [
      {
        label: "Use knit-friendly settings",
        detail:
          "Stitch with a ballpoint or stretch needle and a stretch or serger stitch so seams flex without snapping.",
      },
      {
        label: "Build sub-parts",
        detail:
          "Sew the hood panels together, prepare the front kangaroo pocket (or zipper bands), and add eyelets or cord channels for drawstrings.",
      },
      {
        label: "Join the main body",
        detail:
          "Attach the pocket to the front panel, join front and back at the shoulders, attach sleeves, and sew down side seams in one continuous pass.",
      },
      {
        label: "Attach hood and trims",
        detail:
          "Sew the hood onto the neckline, attach cuffs to the sleeves and hem band to the bottom edge, and thread the drawstring.",
      },
    ],
  },
  {
    step: "04",
    phase: "Atelier Inspection",
    title: "Finishing & Quality Check",
    icon: "ri:shield-check-line",
    tag: "Stage 04 • QA",
    summary:
      "Steam pressing, loose-thread trimming, tensile seam verification, and custom branding before global dispatch.",
    bullets: [
      {
        label: "Press seams",
        detail:
          "Steam and iron seams flat along curved edges carefully without flattening the plush French terry knit texture.",
      },
      {
        label: "Trim and inspect",
        detail:
          "Clip loose threads, test seam strength and left-right symmetry, and apply final custom printing, embroidery, or woven labels.",
      },
    ],
  },
];

export default function ProductionSteps() {
  const sectionRef = useRef(null);
  const cardRefs = useRef([]);
  const activeIndexRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    let rafId = null;

    const updateStackProgress = () => {
      rafId = null;
      const sectionEl = sectionRef.current;
      if (sectionEl) {
        const sRect = sectionEl.getBoundingClientRect();
        // Skip work when ProductionSteps is completely outside the viewport
        if (sRect.bottom < -100 || sRect.top > window.innerHeight + 100) {
          return;
        }
      }

      let currentActive = 0;

      cardRefs.current.forEach((el, idx) => {
        if (!el) return;

        const stickyTop = 96 + idx * 18;
        const rect = el.getBoundingClientRect();

        if (rect.top <= stickyTop + 40) {
          currentActive = idx;
        }

        // Mutate DOM styles directly to avoid React re-renders on every scroll tick
        const nextEl = cardRefs.current[idx + 1];
        if (nextEl) {
          const nextRect = nextEl.getBoundingClientRect();
          const overlapDistance = Math.max(0, 420 - nextRect.top);
          const progress = Math.min(1, overlapDistance / 280);
          el.style.transform = `scale(${1 - progress * 0.055})`;
          el.style.opacity = `${1 - progress * 0.18}`;
        } else {
          el.style.transform = "scale(1)";
          el.style.opacity = "1";
        }
      });

      if (activeIndexRef.current !== currentActive) {
        activeIndexRef.current = currentActive;
        setActiveIndex(currentActive);
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateStackProgress);
      }
    };

    updateStackProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-20 bg-[var(--sf-bg)] border-t border-[var(--sf-border)] transition-colors duration-500"
    >
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b border-[var(--sf-border)] gap-4">
        <div>
          <span className="text-[10px] uppercase tracking-[0.32em] text-[color:var(--sf-text-subtle)] font-bold block mb-2">
            02 / Manufacturing Process
          </span>
          <h2 className="font-editorial font-bold text-3xl md:text-5xl text-[color:var(--sf-text)] tracking-tight leading-none">
            How We Make{" "}
            <span className="italic font-semibold text-[color:var(--sf-text-subtle)]">
              Your Order
            </span>
          </h2>
        </div>

        {/* Live Step Progress Indicator */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            {PRODUCTION_STEPS.map((s, i) => (
              <span
                key={s.step}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  activeIndex === i
                    ? "w-8 bg-[var(--sf-text)]"
                    : "w-2 bg-[var(--sf-border)]"
                }`}
              />
            ))}
          </div>
          <span className="text-[11px] uppercase tracking-[0.22em] text-[color:var(--sf-text)] font-bold">
            Step {PRODUCTION_STEPS[activeIndex]?.step} / 04
          </span>
        </div>
      </div>

      {/* Sticky Overlapping Card Stack */}
      <div className="relative flex flex-col gap-10 pb-10">
        {PRODUCTION_STEPS.map((item, index) => {
          const topOffset = 92 + index * 18;

          return (
            <div
              key={item.step}
              ref={(el) => {
                cardRefs.current[index] = el;
              }}
              style={{
                top: `${topOffset}px`,
                zIndex: index + 1,
                willChange: "transform, opacity",
              }}
              className="sticky origin-top"
            >
              <div className="relative overflow-hidden bg-[var(--sf-surface)] border border-[var(--sf-border)] rounded-3xl p-7 sm:p-10 md:p-12 shadow-[var(--sf-card-shadow)]">
                {/* Subtle Architectural Grid Accent */}
                <div className="absolute inset-0 bg-grid-storefront opacity-60 pointer-events-none" />

                {/* Oversized Watermark Step Index */}
                <span
                  aria-hidden="true"
                  className="hidden sm:block absolute -top-4 right-8 font-editorial italic font-bold text-[7.5rem] leading-none text-[color:var(--sf-text)] opacity-[0.04] select-none pointer-events-none"
                >
                  {item.step}
                </span>

                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  {/* Left: Step Badge, Icon & Title */}
                  <div className="lg:col-span-5 flex flex-col justify-between space-y-5">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-2xl bg-[var(--sf-btn-bg)] text-[color:var(--sf-btn-text)] flex items-center justify-center shadow-sm shrink-0">
                        <Icon icon={item.icon} width="20" />
                      </div>
                      <div>
                        <span className="text-[10px] uppercase tracking-[0.26em] text-[color:var(--sf-text-subtle)] font-bold block">
                          {item.phase}
                        </span>
                        <span className="text-[11px] uppercase tracking-[0.22em] text-[color:var(--sf-text)] font-bold">
                          {item.tag}
                        </span>
                      </div>
                    </div>

                    <div>
                      <h3 className="font-editorial font-bold text-3xl sm:text-4xl text-[color:var(--sf-text)] tracking-tight leading-tight">
                        {index + 1}. {item.title}
                      </h3>
                      <p className="text-sm text-[color:var(--sf-text-muted)] font-normal leading-relaxed mt-3 max-w-md">
                        {item.summary}
                      </p>
                    </div>

                    <div className="hidden lg:flex items-center gap-2 pt-2">
                      <span className="px-3.5 py-1 rounded-full border border-[var(--sf-border)] bg-[var(--sf-bg-soft)] text-[10px] font-bold uppercase tracking-[0.2em] text-[color:var(--sf-text)]">
                        {item.bullets.length} Precision Checkpoints
                      </span>
                    </div>
                  </div>

                  {/* Right: Step-by-Step Craft Breakdown */}
                  <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {item.bullets.map((bullet, bIdx) => (
                      <div
                        key={bIdx}
                        className="bg-[var(--sf-bg-soft)] border border-[var(--sf-border)] rounded-2xl p-5 hover:border-[var(--sf-border-hover)] transition-colors duration-200"
                      >
                        <div className="flex items-center gap-2.5 mb-2">
                          <span className="w-6 h-6 rounded-full bg-[var(--sf-btn-bg)] text-[color:var(--sf-btn-text)] text-[10px] font-bold flex items-center justify-center shrink-0">
                            {bIdx + 1}
                          </span>
                          <h4 className="font-sans font-bold text-xs uppercase tracking-[0.14em] text-[color:var(--sf-text)]">
                            {bullet.label}
                          </h4>
                        </div>
                        <p className="text-xs sm:text-[13px] text-[color:var(--sf-text-muted)] font-normal leading-relaxed">
                          {bullet.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
