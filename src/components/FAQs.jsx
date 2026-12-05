// src/components/FAQs.jsx
"use client";

import { useState } from "react";
import Link from "next/link";
import { Icon } from "@iconify/react";
import { appName, appPhone } from "@/constants/appName.";

const faqs = [
  {
    question: `What custom apparel and sportswear does ${appName} manufacture?`,
    answer: `${appName} specializes in custom clothing and sportswear manufacturing, including custom team uniforms, athletic jerseys, gym and fitness activewear, compression sets, heavyweight streetwear hoodies, varsity jackets, and complete private label apparel lines.`,
  },
  {
    question:
      "What is the minimum order quantity (MOQ) for custom clothing and sportswear?",
    answer:
      "Our minimum order quantity starts from 30 pieces per style/colorway. This allows growing apparel brands, sports clubs, and established fashion labels to produce custom designs with low risk and flexible sizing breakdowns.",
  },
  {
    question: "Do you manufacture and export custom apparel to the USA and UK?",
    answer:
      "Yes. The USA and UK are our primary export corridors, alongside the EU, Canada, and Australia. Prices are ex-factory Sialkot. Orders ship by DHL or FedEx in 4–7 working days, and we can quote door-to-door DDP (Delivered Duty Paid) delivery with customs clearance and duties handled.",
  },
  {
    question: "How long does custom clothing sampling take?",
    answer:
      "Pre-production master samples are typically completed in 5–7 working days once tech packs or design mockups are finalized. Master samples are shipped via express courier directly to you for fit, fabric hand-feel, and construction approval before full production.",
  },
  {
    question:
      "What private label branding options are available for custom clothing?",
    answer:
      "We provide full turnkey private label manufacturing: custom woven neck labels, satin wash care labels, high-density embroidery, screen printing, silicone heat transfers, custom hang tags, barcoded polybags, and retail-ready packaging.",
  },
];

export default function FAQs() {
  const [openIndex, setOpenIndex] = useState(0);

  const waHref = `https://wa.me/${appPhone.replace(/\D/g, "")}?text=${encodeURIComponent(
    `Hi ${appName}, I have a question about custom manufacturing.`
  )}`;

  return (
    <section className="max-w-5xl mx-auto w-full px-4 py-16 bg-[var(--sf-bg)] border-t border-[var(--sf-border)] transition-colors duration-500">
      <div className="mb-10 pb-5 border-b border-[var(--sf-border)]">
        <span className="text-[10px] uppercase tracking-[0.32em] text-[var(--sf-text-subtle)] font-bold block mb-2">
          05 / Helpful Answers
        </span>
        <h2 className="font-editorial font-bold text-3xl md:text-5xl text-[var(--sf-text)] tracking-tight leading-none">
          Frequently Asked{" "}
          <span className="italic font-semibold text-[var(--sf-text-subtle)]">
            Questions
          </span>
        </h2>
      </div>

      <div className="space-y-3">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <div
              key={faq.question}
              className={`border transition-all duration-300 rounded-2xl px-5 sm:px-6 py-5 bg-[var(--sf-surface)] ${
                isOpen
                  ? "border-[var(--sf-border-hover)] shadow-[var(--sf-card-shadow)]"
                  : "border-[var(--sf-border)] hover:border-[var(--sf-text-subtle)]"
              }`}
            >
              <button
                type="button"
                className="w-full flex justify-between items-center text-left group cursor-pointer gap-4"
                onClick={() => setOpenIndex(isOpen ? null : index)}
              >
                <span
                  className={`font-editorial font-semibold text-lg md:text-xl tracking-wide transition-colors duration-200 ${
                    isOpen
                      ? "text-[var(--sf-text)] italic"
                      : "text-[var(--sf-text)] group-hover:opacity-75"
                  }`}
                >
                  {faq.question}
                </span>

                <span
                  className={`w-7 h-7 rounded-full border flex items-center justify-center shrink-0 transform transition-all duration-300 ${
                    isOpen
                      ? "rotate-45 bg-[var(--sf-btn-bg)] border-[var(--sf-btn-bg)] text-[var(--sf-btn-text)]"
                      : "border-[var(--sf-border)] text-[var(--sf-text-muted)] group-hover:border-[var(--sf-border-hover)] group-hover:text-[var(--sf-text)]"
                  }`}
                >
                  <svg width="12" height="12" viewBox="0 0 20 20" fill="none">
                    <path
                      d="M10 4V16M4 10H16"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="square"
                    />
                  </svg>
                </span>
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  isOpen
                    ? "max-h-96 opacity-100 mt-4 border-t border-[var(--sf-border)] pt-4"
                    : "max-h-0 opacity-0"
                }`}
              >
                <p className="text-[color:var(--sf-text-muted)] font-sans text-sm leading-relaxed max-w-3xl font-normal">
                  {faq.answer}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Factory Team WhatsApp CTA */}
      <div className="mt-10 rounded-3xl border border-[var(--sf-border)] bg-[var(--sf-surface)] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5 shadow-xs">
        <div>
          <span className="text-[9px] uppercase tracking-[0.28em] text-[var(--sf-text-subtle)] font-bold block mb-1.5">
            Direct Factory Support
          </span>
          <p className="font-editorial font-semibold text-xl sm:text-2xl text-[var(--sf-text)] leading-snug">
            Have a custom tech pack or specific question not covered here?
          </p>
        </div>

        <Link
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[var(--sf-btn-bg)] hover:bg-[var(--sf-btn-hover)] text-[var(--sf-btn-text)] text-[10px] uppercase tracking-[0.22em] font-bold transition-all duration-300 shadow-sm hover:scale-[1.02]"
        >
          <Icon icon="ri:whatsapp-line" width="16" />
          <span>Chat With Factory Team</span>
        </Link>
      </div>
    </section>
  );
}
