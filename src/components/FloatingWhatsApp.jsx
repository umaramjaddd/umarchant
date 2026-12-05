"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "@iconify/react";
import { X } from "lucide-react";
import { appName, appPhone } from "@/constants/appName.";

export default function FloatingWhatsApp() {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin");
  const [labelDismissed, setLabelDismissed] = useState(false);

  if (isAdmin) return null;

  const waHref = `https://wa.me/${appPhone.replace(/\D/g, "")}?text=${encodeURIComponent(
    `Hi ${appName}, I would like to discuss custom apparel manufacturing.`
  )}`;

  return (
    <div className="fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-40 flex items-center gap-3">
      {/* Animated Floating "Click here to chat" Callout Pill */}
      {!labelDismissed && (
        <div className="animate-wa-nudge relative flex items-center gap-2 bg-[var(--sf-surface)] border border-[var(--sf-border)] hover:border-[var(--sf-border-hover)] rounded-full pl-3.5 pr-2 py-2 shadow-[var(--sf-card-shadow)] transition-colors">
          <Link
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 group"
          >
            <span className="relative flex h-2.5 w-2.5 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#25D366] opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#25D366]" />
            </span>
            <div className="flex flex-col leading-none">
              <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--sf-text)] group-hover:opacity-80 whitespace-nowrap">
                Click here to chat
              </span>
              <span className="text-[8px] sm:text-[9px] uppercase tracking-[0.18em] text-[var(--sf-text-subtle)] mt-0.5 whitespace-nowrap">
                Factory Direct • Online
              </span>
            </div>
          </Link>

          <button
            type="button"
            onClick={() => setLabelDismissed(true)}
            aria-label="Hide chat prompt"
            className="p-1 rounded-full text-[var(--sf-text-subtle)] hover:text-[var(--sf-text)] hover:bg-[var(--sf-surface-muted)] transition-colors cursor-pointer"
          >
            <X size={11} />
          </button>
        </div>
      )}

      {/* Pulsing Sonar WhatsApp Button */}
      <Link
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with factory on WhatsApp"
        title="Click here to chat on WhatsApp"
        className="group relative flex items-center justify-center w-14 h-14 rounded-full focus:outline-none"
      >
        {/* Dual Expanding Sonar Rings */}
        <span
          aria-hidden="true"
          className="animate-wa-sonar absolute inset-0 rounded-full bg-[#25D366]/45 pointer-events-none"
        />
        <span
          aria-hidden="true"
          className="animate-wa-sonar-delayed absolute inset-0 rounded-full bg-[#25D366]/30 pointer-events-none"
        />

        {/* Core Circular Button */}
        <span className="relative flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-[0_12px_30px_-6px_rgba(37,211,102,0.65)] ring-2 ring-[var(--sf-surface)] transition-transform duration-300 group-hover:scale-110 group-active:scale-95">
          <Icon icon="ri:whatsapp-fill" width="28" />
        </span>
      </Link>
    </div>
  );
}
