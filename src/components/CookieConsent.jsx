"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Cookie, SlidersHorizontal, X, Check } from "lucide-react";

const CONSENT_STORAGE_KEY = "umarchant_cookie_consent";
const CONSENT_EVENT = "umarchant-cookie-consent-change";
const OPEN_SETTINGS_EVENT = "open-cookie-settings";

function getConsentSnapshot() {
  if (typeof window === "undefined") return "pending-ssr";
  try {
    return localStorage.getItem(CONSENT_STORAGE_KEY) || "unset";
  } catch {
    return "unset";
  }
}

function subscribeConsent(callback) {
  if (typeof window === "undefined") return () => {};
  window.addEventListener(CONSENT_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(CONSENT_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

let forceSettingsOpen = false;
function subscribeForceOpen(callback) {
  if (typeof window === "undefined") return () => {};
  const handler = () => {
    forceSettingsOpen = true;
    callback();
  };
  window.addEventListener(OPEN_SETTINGS_EVENT, handler);
  window.addEventListener(CONSENT_EVENT, callback);
  return () => {
    window.removeEventListener(OPEN_SETTINGS_EVENT, handler);
    window.removeEventListener(CONSENT_EVENT, callback);
  };
}

function getForceOpenSnapshot() {
  return forceSettingsOpen;
}

export function openCookieSettings() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT));
  }
}

export default function CookieConsent() {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin");

  const storedStatus = useSyncExternalStore(
    subscribeConsent,
    getConsentSnapshot,
    () => "pending-ssr"
  );
  const manualOpen = useSyncExternalStore(
    subscribeForceOpen,
    getForceOpenSnapshot,
    () => false
  );

  const [showCustomize, setShowCustomize] = useState(false);
  const [preferences, setPreferences] = useState(true);
  const [analytics, setAnalytics] = useState(true);

  if (isAdmin) return null;
  if (storedStatus === "pending-ssr") return null;

  const isVisible = storedStatus === "unset" || manualOpen;
  if (!isVisible) return null;

  const saveConsent = (payload) => {
    const record = {
      essential: true,
      preferences: Boolean(payload.preferences),
      analytics: Boolean(payload.analytics),
      updatedAt: new Date().toISOString(),
    };
    try {
      localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(record));
      document.cookie = `umarchant_consent=${encodeURIComponent(
        payload.analytics ? "all" : "essential"
      )}; path=/; max-age=31536000; SameSite=Lax`;
    } catch {
      // ignore storage issues
    }
    forceSettingsOpen = false;
    setShowCustomize(false);
    window.dispatchEvent(new Event(CONSENT_EVENT));
  };

  return (
    <aside
      role="dialog"
      aria-label="Cookie Preferences"
      className="fixed bottom-24 sm:bottom-6 left-4 right-4 sm:right-auto sm:max-w-[420px] z-40 animate-fade-in-slide-up"
    >
      <div className="bg-[var(--sf-surface)] border border-[var(--sf-border)] rounded-3xl shadow-[var(--sf-card-shadow)] p-5 sm:p-6">
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-2xl bg-[var(--sf-btn-bg)] text-[var(--sf-btn-text)] flex items-center justify-center shrink-0">
              <Cookie size={16} />
            </div>
            <div>
              <span className="text-[9px] uppercase tracking-[0.28em] text-[var(--sf-text-subtle)] font-bold block">
                Privacy &amp; Cookies
              </span>
              <h3 className="font-editorial font-bold text-xl text-[var(--sf-text)] leading-tight">
                Cookie Preferences
              </h3>
            </div>
          </div>

          {manualOpen && (
            <button
              type="button"
              onClick={() => {
                forceSettingsOpen = false;
                setShowCustomize(false);
                window.dispatchEvent(new Event(CONSENT_EVENT));
              }}
              aria-label="Close Cookie Preferences"
              className="p-1.5 rounded-full border border-[var(--sf-border)] text-[var(--sf-text-muted)] hover:text-[var(--sf-text)] hover:border-[var(--sf-border-hover)] transition-colors cursor-pointer"
            >
              <X size={14} />
            </button>
          )}
        </div>

        <p className="text-xs text-[var(--sf-text-muted)] leading-relaxed mt-3">
          We use essential cookies to keep the storefront running smoothly and optional
          cookies to remember your language, theme, and improve your experience. Read our{" "}
          <Link
            href="/privacypolicy"
            className="text-[var(--sf-text)] font-semibold underline underline-offset-2 hover:opacity-75"
          >
            Privacy Policy
          </Link>
          .
        </p>

        {/* Expandable Preferences Drawer */}
        {showCustomize && (
          <div className="mt-4 pt-4 border-t border-[var(--sf-border)] space-y-2.5">
            <div className="flex items-center justify-between px-3 py-2.5 rounded-xl bg-[var(--sf-bg-soft)] border border-[var(--sf-border)]">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--sf-text)]">
                  Essential Cookies
                </p>
                <p className="text-[10px] text-[var(--sf-text-subtle)]">
                  Required for navigation &amp; security
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-[9px] uppercase tracking-[0.18em] font-bold text-[var(--sf-text)] bg-[var(--sf-surface)] border border-[var(--sf-border)] px-2.5 py-1 rounded-full">
                <Check size={10} />
                Always On
              </span>
            </div>

            <label className="flex items-center justify-between px-3 py-2.5 rounded-xl bg-[var(--sf-bg-soft)] border border-[var(--sf-border)] cursor-pointer">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--sf-text)]">
                  Theme &amp; Language
                </p>
                <p className="text-[10px] text-[var(--sf-text-subtle)]">
                  Remembers Blanc/Noir &amp; language choice
                </p>
              </div>
              <input
                type="checkbox"
                checked={preferences}
                onChange={(e) => setPreferences(e.target.checked)}
                className="w-4 h-4 accent-[var(--sf-text)] cursor-pointer"
              />
            </label>

            <label className="flex items-center justify-between px-3 py-2.5 rounded-xl bg-[var(--sf-bg-soft)] border border-[var(--sf-border)] cursor-pointer">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--sf-text)]">
                  Analytics
                </p>
                <p className="text-[10px] text-[var(--sf-text-subtle)]">
                  Helps us improve catalog performance
                </p>
              </div>
              <input
                type="checkbox"
                checked={analytics}
                onChange={(e) => setAnalytics(e.target.checked)}
                className="w-4 h-4 accent-[var(--sf-text)] cursor-pointer"
              />
            </label>
          </div>
        )}

        {/* Action Buttons */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => saveConsent({ preferences: true, analytics: true })}
            className="flex-1 min-w-[115px] py-2.5 px-4 rounded-full bg-[var(--sf-btn-bg)] hover:bg-[var(--sf-btn-hover)] text-[var(--sf-btn-text)] text-[10px] uppercase tracking-[0.2em] font-bold transition-all cursor-pointer"
          >
            Accept All
          </button>

          <button
            type="button"
            onClick={() => saveConsent({ preferences: false, analytics: false })}
            className="py-2.5 px-4 rounded-full border border-[var(--sf-border)] hover:border-[var(--sf-border-hover)] bg-[var(--sf-surface)] text-[var(--sf-text)] text-[10px] uppercase tracking-[0.18em] font-bold transition-all cursor-pointer"
          >
            Essential Only
          </button>

          {showCustomize ? (
            <button
              type="button"
              onClick={() => saveConsent({ preferences, analytics })}
              className="w-full py-2.5 px-4 rounded-full border border-[var(--sf-border-hover)] bg-[var(--sf-surface-muted)] text-[var(--sf-text)] text-[10px] uppercase tracking-[0.2em] font-bold transition-all cursor-pointer"
            >
              Save Custom Preferences
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setShowCustomize(true)}
              aria-label="Customize Cookies"
              title="Customize Cookie Settings"
              className="p-2.5 rounded-full border border-[var(--sf-border)] hover:border-[var(--sf-border-hover)] bg-[var(--sf-surface-muted)] text-[var(--sf-text)] transition-all cursor-pointer"
            >
              <SlidersHorizontal size={13} />
            </button>
          )}
        </div>
      </div>
    </aside>
  );
}
