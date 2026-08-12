// src/components/FAQs.jsx
"use client"
import { useState } from "react"

const faqs = [
  {
    question: "What types of custom apparel do you manufacture?",
    answer: "We specialize in high-performance sportswear, competitive MMA & boxing gear, industrial safety workwear, sublimation printing, and private label fashion manufacturing."
  },
  {
    question: "What is your Minimum Order Quantity (MOQ)?",
    answer: "Our standard starting baseline is a low MOQ of 50 PCS per design/style, making it highly accessible for emerging sports brands and fitness startups."
  },
  {
    question: "Do you offer international shipping?",
    answer: "Yes, we offer worldwide shipping options with fast delivery networks, providing secure door-to-door global logistics."
  },
  {
    question: "Can I request custom branding and OEM sample mockups?",
    answer: "Absolutely. We follow an efficient 'How We Work' process: Send your design idea, receive a digital mockup, construct sample production within 5-7 days, and approve before bulk manufacturing."
  },
  {
    question: "What certifications do your manufacturing lines hold?",
    answer: "Our factories adhere to the highest international quality standards, carrying certifications including ISO 9001:2015, BSCI compliance, Sedex, and OEKO-TEX textiles verification."
  },
  {
    question: "What secure payment methods do you support?",
    answer: "We accommodate professional corporate transactions via standard Wire Transfers (T/T), PayPal processing, Western Union, and MoneyGram accounts."
  }
]

export default function FAQs() {
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <section className="max-w-5xl mx-auto px-4 py-16 bg-background">
      {/* Left-aligned layout header */}
      <div className="text-left mb-10 flex items-center gap-2">
        <h2 className="font-heading font-black text-2xl md:text-3xl text-foreground uppercase tracking-wider">
          Common Inquiries
        </h2>
      </div>

      {/* Accordion List styling */}
      <div className="space-y-3">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <div 
              key={index} 
              className={`border transition-all duration-300 rounded-2xl px-6 py-4 bg-card
                ${isOpen ? 'border-primary-accent shadow-soft-glow' : 'border-muted-border shadow-diffused'}`}
            >
              <button
                className="w-full flex justify-between items-center text-left group cursor-pointer"
                onClick={() => setOpenIndex(isOpen ? null : index)}
              >
                <span className={`font-heading font-bold text-sm md:text-base uppercase tracking-wide transition-colors duration-200
                  ${isOpen ? 'text-primary-accent' : 'text-foreground group-hover:text-primary-accent'}`}>
                  {faq.question}
                </span>
                
                {/* Rotating marker */}
                <span className={`transform transition-transform duration-300 text-xs
                  ${isOpen ? 'rotate-45 text-primary-accent' : 'text-text-secondary'}`}>
                  <svg width="16" height="16" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                     <path d="M10 4V16M4 10H16" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square"/>
                  </svg>
                </span>
              </button>
              
              <div className={`overflow-hidden transition-all duration-300 ease-in-out 
                ${isOpen ? 'max-h-40 opacity-100 mt-3 border-t border-muted-border pt-3' : 'max-h-0 opacity-0'}`}>
                <p className="text-text-secondary font-sans text-xs md:text-sm tracking-wide uppercase leading-relaxed max-w-3xl">
                  {faq.answer}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  )
}