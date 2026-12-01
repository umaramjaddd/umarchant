// src/components/FAQs.jsx
"use client";

import { useState } from "react";

const faqs = [
  {
    question: "What types of custom apparel do you manufacture?",
    answer:
      "We specialize in high-performance sportswear, competitive MMA & boxing gear, industrial safety workwear, sublimation printing, and private label fashion manufacturing.",
  },
  {
    question: "What is your Minimum Order Quantity (MOQ)?",
    answer:
      "Our standard starting baseline is a low MOQ of 50 PCS per design/style, making it highly accessible for emerging sports brands and fitness startups.",
  },
  {
    question: "Do you offer international shipping?",
    answer:
      "Yes, we offer worldwide shipping options with fast delivery networks, providing secure door-to-door global logistics.",
  },
  {
    question: "Can I request custom branding and OEM sample mockups?",
    answer:
      "Absolutely. We follow an efficient process: send your design idea, receive a digital mockup, construct sample production within 5-7 days, and approve before bulk manufacturing.",
  },
  {
    question: "What certifications do your manufacturing lines hold?",
    answer:
      "Our factories adhere to the highest international quality standards, carrying certifications including ISO 9001:2015, BSCI compliance, Sedex, and OEKO-TEX textiles verification.",
  },
  {
    question: "What secure payment methods do you support?",
    answer:
      "We accommodate professional corporate transactions via standard Wire Transfers (T/T), PayPal processing, Western Union, and MoneyGram accounts.",
  },
];

export default function FAQs() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="max-w-5xl mx-auto px-4 py-16 bg-[var(--sf-bg)] border-t border-[var(--sf-border)] transition-colors duration-500">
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
              key={index}
              className={`border transition-all duration-300 rounded-2xl px-6 py-5 bg-[var(--sf-surface)] ${
                isOpen
                  ? "border-[var(--sf-border-hover)] shadow-[var(--sf-card-shadow)]"
                  : "border-[var(--sf-border)] hover:border-[var(--sf-text-subtle)]"
              }`}
            >
              <button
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
                    ? "max-h-48 opacity-100 mt-4 border-t border-[var(--sf-border)] pt-4"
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
    </section>
  );
}
