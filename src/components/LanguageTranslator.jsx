"use client";

import { useState, useEffect, useRef, useMemo, useSyncExternalStore } from "react";
import { Globe, Check, ChevronDown, Search, X } from "lucide-react";

const STORAGE_KEY = "umarchant_lang";
const EVENT_NAME = "umarchant-lang-change";

export const LANGUAGES = [
  { code: "en", short: "EN", label: "English", native: "English" },
  { code: "af", short: "AF", label: "Afrikaans", native: "Afrikaans" },
  { code: "sq", short: "SQ", label: "Albanian", native: "Shqip" },
  { code: "am", short: "AM", label: "Amharic", native: "አማርኛ" },
  { code: "ar", short: "AR", label: "Arabic", native: "العربية" },
  { code: "hy", short: "HY", label: "Armenian", native: "Հայերեն" },
  { code: "as", short: "AS", label: "Assamese", native: "অসমীয়া" },
  { code: "ay", short: "AY", label: "Aymara", native: "Aymar aru" },
  { code: "az", short: "AZ", label: "Azerbaijani", native: "Azərbaycan" },
  { code: "bm", short: "BM", label: "Bambara", native: "Bamanankan" },
  { code: "eu", short: "EU", label: "Basque", native: "Euskara" },
  { code: "be", short: "BE", label: "Belarusian", native: "Беларуская" },
  { code: "bn", short: "BN", label: "Bengali", native: "বাংলা" },
  { code: "bho", short: "BH", label: "Bhojpuri", native: "भोजपुरी" },
  { code: "bs", short: "BS", label: "Bosnian", native: "Bosanski" },
  { code: "bg", short: "BG", label: "Bulgarian", native: "Български" },
  { code: "ca", short: "CA", label: "Catalan", native: "Català" },
  { code: "ceb", short: "CE", label: "Cebuano", native: "Cebuano" },
  { code: "ny", short: "NY", label: "Chichewa", native: "Chichewa" },
  { code: "zh-CN", short: "ZH", label: "Chinese (Simplified)", native: "简体中文" },
  { code: "zh-TW", short: "TW", label: "Chinese (Traditional)", native: "繁體中文" },
  { code: "co", short: "CO", label: "Corsican", native: "Corsu" },
  { code: "hr", short: "HR", label: "Croatian", native: "Hrvatski" },
  { code: "cs", short: "CS", label: "Czech", native: "Čeština" },
  { code: "da", short: "DA", label: "Danish", native: "Dansk" },
  { code: "dv", short: "DV", label: "Dhivehi", native: "ދިވެހި" },
  { code: "doi", short: "DO", label: "Dogri", native: "डोगरी" },
  { code: "nl", short: "NL", label: "Dutch", native: "Nederlands" },
  { code: "eo", short: "EO", label: "Esperanto", native: "Esperanto" },
  { code: "et", short: "ET", label: "Estonian", native: "Eesti" },
  { code: "ee", short: "EE", label: "Ewe", native: "Eʋegbe" },
  { code: "tl", short: "TL", label: "Filipino", native: "Filipino" },
  { code: "fi", short: "FI", label: "Finnish", native: "Suomi" },
  { code: "fr", short: "FR", label: "French", native: "Français" },
  { code: "fy", short: "FY", label: "Frisian", native: "Frysk" },
  { code: "gl", short: "GL", label: "Galician", native: "Galego" },
  { code: "ka", short: "KA", label: "Georgian", native: "ქართული" },
  { code: "de", short: "DE", label: "German", native: "Deutsch" },
  { code: "el", short: "EL", label: "Greek", native: "Ελληνικά" },
  { code: "gn", short: "GN", label: "Guarani", native: "Avañe'ẽ" },
  { code: "gu", short: "GU", label: "Gujarati", native: "ગુજરાતી" },
  { code: "ht", short: "HT", label: "Haitian Creole", native: "Kreyòl Ayisyen" },
  { code: "ha", short: "HA", label: "Hausa", native: "Hausa" },
  { code: "haw", short: "HW", label: "Hawaiian", native: "ʻŌlelo Hawaiʻi" },
  { code: "iw", short: "HE", label: "Hebrew", native: "עברית" },
  { code: "hi", short: "HI", label: "Hindi", native: "हिन्दी" },
  { code: "hmn", short: "HM", label: "Hmong", native: "Hmoob" },
  { code: "hu", short: "HU", label: "Hungarian", native: "Magyar" },
  { code: "is", short: "IS", label: "Icelandic", native: "Íslenska" },
  { code: "ig", short: "IG", label: "Igbo", native: "Igbo" },
  { code: "ilo", short: "IL", label: "Ilocano", native: "Ilokano" },
  { code: "id", short: "ID", label: "Indonesian", native: "Bahasa Indonesia" },
  { code: "ga", short: "GA", label: "Irish", native: "Gaeilge" },
  { code: "it", short: "IT", label: "Italian", native: "Italiano" },
  { code: "ja", short: "JA", label: "Japanese", native: "日本語" },
  { code: "jw", short: "JV", label: "Javanese", native: "Basa Jawa" },
  { code: "kn", short: "KN", label: "Kannada", native: "ಕನ್ನಡ" },
  { code: "kk", short: "KK", label: "Kazakh", native: "Қазақ тілі" },
  { code: "km", short: "KM", label: "Khmer", native: "ខ្មែរ" },
  { code: "rw", short: "RW", label: "Kinyarwanda", native: "Ikinyarwanda" },
  { code: "gom", short: "KO", label: "Konkani", native: "कोंकणी" },
  { code: "ko", short: "KO", label: "Korean", native: "한국어" },
  { code: "kri", short: "KR", label: "Krio", native: "Krio" },
  { code: "ku", short: "KU", label: "Kurdish (Kurmanji)", native: "Kurdî" },
  { code: "ckb", short: "CK", label: "Kurdish (Sorani)", native: "کوردی" },
  { code: "ky", short: "KY", label: "Kyrgyz", native: "Кыргызча" },
  { code: "lo", short: "LO", label: "Lao", native: "ລາວ" },
  { code: "la", short: "LA", label: "Latin", native: "Latina" },
  { code: "lv", short: "LV", label: "Latvian", native: "Latviešu" },
  { code: "ln", short: "LN", label: "Lingala", native: "Lingála" },
  { code: "lt", short: "LT", label: "Lithuanian", native: "Lietuvių" },
  { code: "lg", short: "LG", label: "Luganda", native: "Luganda" },
  { code: "lb", short: "LB", label: "Luxembourgish", native: "Lëtzebuergesch" },
  { code: "mk", short: "MK", label: "Macedonian", native: "Македонски" },
  { code: "mai", short: "MA", label: "Maithili", native: "मैथिली" },
  { code: "mg", short: "MG", label: "Malagasy", native: "Malagasy" },
  { code: "ms", short: "MS", label: "Malay", native: "Bahasa Melayu" },
  { code: "ml", short: "ML", label: "Malayalam", native: "മലയാളം" },
  { code: "mt", short: "MT", label: "Maltese", native: "Malti" },
  { code: "mi", short: "MI", label: "Maori", native: "Māori" },
  { code: "mr", short: "MR", label: "Marathi", native: "मराठी" },
  { code: "mni-Mtei", short: "MN", label: "Meiteilon (Manipuri)", native: "ꯃꯩꯇꯩꯂꯣꯟ" },
  { code: "lus", short: "MZ", label: "Mizo", native: "Mizo ṭawng" },
  { code: "mn", short: "MN", label: "Mongolian", native: "Монгол" },
  { code: "my", short: "MY", label: "Myanmar (Burmese)", native: "မြန်မာ" },
  { code: "ne", short: "NE", label: "Nepali", native: "नेपाली" },
  { code: "no", short: "NO", label: "Norwegian", native: "Norsk" },
  { code: "or", short: "OR", label: "Odia (Oriya)", native: "ଓଡ଼ିଆ" },
  { code: "om", short: "OM", label: "Oromo", native: "Afaan Oromoo" },
  { code: "ps", short: "PS", label: "Pashto", native: "پښتو" },
  { code: "fa", short: "FA", label: "Persian", native: "فارسی" },
  { code: "pl", short: "PL", label: "Polish", native: "Polski" },
  { code: "pt", short: "PT", label: "Portuguese", native: "Português" },
  { code: "pa", short: "PA", label: "Punjabi", native: "ਪੰਜਾਬੀ" },
  { code: "qu", short: "QU", label: "Quechua", native: "Runasimi" },
  { code: "ro", short: "RO", label: "Romanian", native: "Română" },
  { code: "ru", short: "RU", label: "Russian", native: "Русский" },
  { code: "sm", short: "SM", label: "Samoan", native: "Gagana Sāmoa" },
  { code: "sa", short: "SA", label: "Sanskrit", native: "संस्कृतम्" },
  { code: "gd", short: "GD", label: "Scots Gaelic", native: "Gàidhlig" },
  { code: "nso", short: "NS", label: "Sepedi", native: "Sepedi" },
  { code: "sr", short: "SR", label: "Serbian", native: "Српски" },
  { code: "st", short: "ST", label: "Sesotho", native: "Sesotho" },
  { code: "sn", short: "SN", label: "Shona", native: "chiShona" },
  { code: "sd", short: "SD", label: "Sindhi", native: "سنڌي" },
  { code: "si", short: "SI", label: "Sinhala", native: "සිංහල" },
  { code: "sk", short: "SK", label: "Slovak", native: "Slovenčina" },
  { code: "sl", short: "SL", label: "Slovenian", native: "Slovenščina" },
  { code: "so", short: "SO", label: "Somali", native: "Soomaali" },
  { code: "es", short: "ES", label: "Spanish", native: "Español" },
  { code: "su", short: "SU", label: "Sundanese", native: "Basa Sunda" },
  { code: "sw", short: "SW", label: "Swahili", native: "Kiswahili" },
  { code: "sv", short: "SV", label: "Swedish", native: "Svenska" },
  { code: "tg", short: "TG", label: "Tajik", native: "Тоҷикӣ" },
  { code: "ta", short: "TA", label: "Tamil", native: "தமிழ்" },
  { code: "tt", short: "TT", label: "Tatar", native: "Татар" },
  { code: "te", short: "TE", label: "Telugu", native: "తెలుగు" },
  { code: "th", short: "TH", label: "Thai", native: "ไทย" },
  { code: "ti", short: "TI", label: "Tigrinya", native: "ትግርኛ" },
  { code: "ts", short: "TS", label: "Tsonga", native: "Xitsonga" },
  { code: "tr", short: "TR", label: "Turkish", native: "Türkçe" },
  { code: "tk", short: "TK", label: "Turkmen", native: "Türkmençe" },
  { code: "ak", short: "AK", label: "Twi", native: "Twi" },
  { code: "uk", short: "UK", label: "Ukrainian", native: "Українська" },
  { code: "ur", short: "UR", label: "Urdu", native: "اردو" },
  { code: "ug", short: "UG", label: "Uyghur", native: "ئۇيغۇرچە" },
  { code: "uz", short: "UZ", label: "Uzbek", native: "Oʻzbek" },
  { code: "vi", short: "VI", label: "Vietnamese", native: "Tiếng Việt" },
  { code: "cy", short: "CY", label: "Welsh", native: "Cymraeg" },
  { code: "xh", short: "XH", label: "Xhosa", native: "isiXhosa" },
  { code: "yi", short: "YI", label: "Yiddish", native: "ייִדיש" },
  { code: "yo", short: "YO", label: "Yoruba", native: "Yorùbá" },
  { code: "zu", short: "ZU", label: "Zulu", native: "isiZulu" },
];

const CODE_ALIASES = {
  iw: ["iw", "he"],
  tl: ["tl", "fil"],
  jw: ["jw", "jv"],
};

function getCookieLang() {
  if (typeof document === "undefined") return null;
  const match = document.cookie.match(/(?:^|;\s*)googtrans=\/en\/([^;]+)/);
  return match?.[1] || null;
}

function getLangSnapshot() {
  if (typeof window === "undefined") return "en";
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored && LANGUAGES.some((l) => l.code === stored)) return stored;
    const fromCookie = getCookieLang();
    if (fromCookie && LANGUAGES.some((l) => l.code === fromCookie)) return fromCookie;
  } catch {
    // ignore storage access issues
  }
  return "en";
}

function subscribeLang(callback) {
  if (typeof window === "undefined") return () => {};
  window.addEventListener(EVENT_NAME, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(EVENT_NAME, callback);
    window.removeEventListener("storage", callback);
  };
}

function setGoogTransCookie(code) {
  if (typeof document === "undefined") return;
  const host = window.location.hostname;
  if (!code || code === "en") {
    document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";
    document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=.${host}`;
  } else {
    const val = `/en/${code}`;
    document.cookie = `googtrans=${val}; path=/; SameSite=Lax`;
    if (host.includes(".")) {
      document.cookie = `googtrans=${val}; path=/; domain=.${host}; SameSite=Lax`;
    }
  }
}

function triggerGoogleCombo(code, attempts = 0) {
  if (typeof document === "undefined") return;
  const combo = document.querySelector(".goog-te-combo");
  if (combo) {
    const candidates = CODE_ALIASES[code] || [code];
    const matchedOpt = Array.from(combo.options).find((opt) =>
      candidates.includes(opt.value)
    );
    if (matchedOpt) {
      combo.value = matchedOpt.value;
      combo.dispatchEvent(new Event("change"));
      return;
    }
    if (code === "en") {
      setGoogTransCookie("en");
      window.location.reload();
      return;
    }
  }
  if (attempts < 35) {
    setTimeout(() => triggerGoogleCombo(code, attempts + 1), 120);
  }
}

function ensureGoogleTranslateScript(targetCode) {
  if (typeof window === "undefined") return;

  if (window.google?.translate?.TranslateElement) {
    triggerGoogleCombo(targetCode);
    return;
  }

  window.__umarchantGoogleTranslateInit = () => {
    const container = document.getElementById("google_translate_element");
    if (!container || container.childElementCount > 0) return;
    if (!window.google?.translate?.TranslateElement) return;

    // Omit includedLanguages so Google Translate enables its full global catalog
    new window.google.translate.TranslateElement(
      {
        pageLanguage: "en",
        autoDisplay: false,
      },
      "google_translate_element"
    );

    if (targetCode && targetCode !== "en") {
      triggerGoogleCombo(targetCode);
    }
  };

  if (!document.getElementById("umarchant-gt-script")) {
    const script = document.createElement("script");
    script.id = "umarchant-gt-script";
    script.src =
      "https://translate.google.com/translate_a/element.js?cb=__umarchantGoogleTranslateInit";
    script.async = true;
    document.body.appendChild(script);
  }
}

/**
 * Single hidden host container for Google Translate DOM widget. Mounted once in layout.
 */
export function GoogleTranslateHost() {
  const activeLang = useSyncExternalStore(subscribeLang, getLangSnapshot, () => "en");

  useEffect(() => {
    if (activeLang !== "en") {
      setGoogTransCookie(activeLang);
      ensureGoogleTranslateScript(activeLang);
    }
  }, [activeLang]);

  return <div id="google_translate_element" className="hidden" aria-hidden="true" />;
}

export default function LanguageTranslator({ variant = "desktop" }) {
  const activeLang = useSyncExternalStore(subscribeLang, getLangSnapshot, () => "en");
  const [open, setOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const dropdownRef = useRef(null);
  const searchInputRef = useRef(null);

  const current = LANGUAGES.find((l) => l.code === activeLang) || LANGUAGES[0];

  const filteredLanguages = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return LANGUAGES;
    return LANGUAGES.filter(
      (lang) =>
        lang.label.toLowerCase().includes(q) ||
        lang.native.toLowerCase().includes(q) ||
        lang.short.toLowerCase().includes(q) ||
        lang.code.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  // Close dropdown on outside click or Escape, and focus search when opening
  useEffect(() => {
    if (!open) return;
    const focusTimer = setTimeout(() => {
      searchInputRef.current?.focus();
    }, 30);
    const onPointerDown = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      clearTimeout(focusTimer);
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const handleSelect = (code) => {
    setOpen(false);
    setSearchQuery("");
    if (code === activeLang) return;

    try {
      localStorage.setItem(STORAGE_KEY, code);
    } catch {
      // ignore storage access issues
    }
    setGoogTransCookie(code);
    window.dispatchEvent(new Event(EVENT_NAME));

    if (code === "en") {
      const combo = document.querySelector(".goog-te-combo");
      const hasEn =
        combo && Array.from(combo.options).some((opt) => opt.value === "en");
      if (hasEn) {
        combo.value = "en";
        combo.dispatchEvent(new Event("change"));
      } else {
        window.location.reload();
      }
      return;
    }

    ensureGoogleTranslateScript(code);
  };

  if (variant === "mobile") {
    return (
      <div className="notranslate border-b border-[var(--sf-border)] pb-4" translate="no">
        <div className="flex items-center justify-between mb-2.5">
          <span className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.24em] font-bold text-[var(--sf-text-subtle)]">
            <Globe size={13} />
            Language ({LANGUAGES.length})
          </span>
          <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[var(--sf-text)]">
            {current.label}
          </span>
        </div>

        {/* Mobile Language Search */}
        <div className="relative mb-2.5">
          <Search
            size={13}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--sf-text-subtle)] pointer-events-none"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search language..."
            aria-label="Search languages"
            className="w-full pl-8 pr-8 py-2 rounded-xl border border-[var(--sf-border)] bg-[var(--sf-surface-muted)] text-xs text-[var(--sf-text)] placeholder:text-[var(--sf-text-subtle)] focus:outline-none focus:border-[var(--sf-border-hover)]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear language search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--sf-text-subtle)] hover:text-[var(--sf-text)] cursor-pointer"
            >
              <X size={13} />
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 gap-1.5 max-h-44 overflow-y-auto pr-1">
          {filteredLanguages.length > 0 ? (
            filteredLanguages.map((lang) => {
              const isSelected = lang.code === activeLang;
              return (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => handleSelect(lang.code)}
                  className={`px-2.5 py-2 rounded-xl border text-left transition-all cursor-pointer truncate ${
                    isSelected
                      ? "bg-[var(--sf-btn-bg)] text-[var(--sf-btn-text)] border-[var(--sf-btn-bg)] font-bold"
                      : "bg-[var(--sf-surface-muted)] text-[var(--sf-text-muted)] border-[var(--sf-border)] hover:border-[var(--sf-border-hover)]"
                  }`}
                >
                  <span className="text-[10px] uppercase tracking-[0.1em] font-bold block truncate">
                    {lang.label}
                  </span>
                  <span className="text-[9px] opacity-75 block truncate">
                    {lang.native}
                  </span>
                </button>
              );
            })
          ) : (
            <p className="col-span-2 text-center text-xs text-[var(--sf-text-subtle)] py-3">
              No language found for &ldquo;{searchQuery}&rdquo;
            </p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div ref={dropdownRef} className="relative notranslate" translate="no">
      <button
        type="button"
        onClick={() => {
          setOpen((prev) => {
            if (prev) setSearchQuery("");
            return !prev;
          });
        }}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label="Select Language"
        title={`Language: ${current.label}`}
        className="flex items-center gap-1.5 px-3 py-2 rounded-full border border-[var(--sf-border)] bg-[var(--sf-surface-muted)] text-[var(--sf-text)] hover:border-[var(--sf-border-hover)] transition-all duration-200 cursor-pointer shadow-xs"
      >
        <Globe size={13} />
        <span className="text-[9px] uppercase tracking-[0.2em] font-bold">
          {current.short}
        </span>
        <ChevronDown
          size={11}
          className={`transition-transform duration-200 ${open ? "rotate-180" : "rotate-0"}`}
        />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label="Site Languages"
          className="absolute right-0 mt-2.5 w-68 bg-[var(--sf-surface)] border border-[var(--sf-border)] rounded-2xl shadow-[var(--sf-card-shadow)] p-2 z-50 animate-flyout-enter"
        >
          <div className="flex items-center justify-between px-2.5 pt-1 pb-2">
            <span className="text-[9px] uppercase tracking-[0.26em] text-[var(--sf-text-subtle)] font-bold">
              Translate Storefront
            </span>
            <span className="text-[9px] uppercase tracking-[0.16em] text-[var(--sf-text-subtle)] font-semibold">
              {filteredLanguages.length} / {LANGUAGES.length}
            </span>
          </div>

          {/* Search Box */}
          <div className="relative mb-2 px-1">
            <Search
              size={13}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--sf-text-subtle)] pointer-events-none"
            />
            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search language..."
              aria-label="Search languages"
              className="w-full pl-8 pr-7 py-1.5 rounded-xl border border-[var(--sf-border)] bg-[var(--sf-bg-soft)] text-xs text-[var(--sf-text)] placeholder:text-[var(--sf-text-subtle)] focus:outline-none focus:border-[var(--sf-border-hover)] transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  searchInputRef.current?.focus();
                }}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--sf-text-subtle)] hover:text-[var(--sf-text)] cursor-pointer"
              >
                <X size={12} />
              </button>
            )}
          </div>

          {/* Language List */}
          <div className="max-h-64 overflow-y-auto space-y-0.5 pr-0.5">
            {filteredLanguages.length > 0 ? (
              filteredLanguages.map((lang) => {
                const isSelected = lang.code === activeLang;
                return (
                  <button
                    key={lang.code}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => handleSelect(lang.code)}
                    className={`w-full flex items-center justify-between px-2.5 py-2 rounded-xl text-left transition-colors cursor-pointer ${
                      isSelected
                        ? "bg-[var(--sf-surface-muted)] text-[var(--sf-text)] font-bold"
                        : "text-[var(--sf-text-muted)] hover:bg-[var(--sf-surface-muted)]/60 hover:text-[var(--sf-text)]"
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0 pr-2">
                      <span className="text-[9px] uppercase tracking-wider font-bold text-[var(--sf-text-subtle)] w-5 shrink-0">
                        {lang.short}
                      </span>
                      <div className="min-w-0">
                        <span className="text-xs block truncate">{lang.label}</span>
                        {lang.native !== lang.label && (
                          <span className="text-[10px] text-[var(--sf-text-subtle)] block truncate leading-tight">
                            {lang.native}
                          </span>
                        )}
                      </div>
                    </div>
                    {isSelected && <Check size={13} className="shrink-0" />}
                  </button>
                );
              })
            ) : (
              <div className="py-6 px-3 text-center">
                <p className="text-xs text-[var(--sf-text-subtle)]">
                  No matching language
                </p>
              </div>
            )}
          </div>

          {activeLang !== "en" && (
            <div className="pt-1.5 mt-1.5 border-t border-[var(--sf-border)] px-1">
              <button
                type="button"
                onClick={() => handleSelect("en")}
                className="w-full py-1.5 rounded-xl text-[9px] uppercase tracking-[0.2em] font-bold text-[var(--sf-text)] bg-[var(--sf-bg-soft)] hover:bg-[var(--sf-surface-muted)] border border-[var(--sf-border)] transition-colors cursor-pointer"
              >
                Reset to English
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
