"use client";

import Link from "next/link";
import { appName, appPhone, appPhone2, appEmail, tagLine } from "@/constants/appName.";
import Image from "next/image";
import { FaPhone, FaEnvelope, FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";
import { useSelector } from "react-redux";
import { usePathname } from "next/navigation";
import { openCookieSettings } from "./CookieConsent";

export default function Footer() {
  const { categories, subCategories } = useSelector((state) => state.products);
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin");

  if (isAdmin) {
    return (
      <footer className="bg-bg-cool-light text-text-secondary px-6 py-8 border-t border-muted-border">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-[0.2em]">
          <span>© {new Date().getFullYear()} {appName.toUpperCase()} — Admin Control</span>
          <Link href="/" className="hover:text-foreground transition">Return to Storefront</Link>
        </div>
      </footer>
    );
  }

  return (
    <footer className="bg-[var(--sf-bg-soft)] text-[color:var(--sf-text-muted)] px-6 pt-20 pb-12 border-t border-[var(--sf-border)] transition-colors duration-500">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
        {/* Branding - Spans 4 columns */}
        <div className="md:col-span-4">
          <Link href="/" className="group flex items-center gap-3 w-max">
            <div className="relative w-10 h-10 rounded-lg bg-white border border-[var(--sf-border)] p-1 transition-transform duration-300 group-hover:scale-105 shadow-xs">
              <Image
                src="/logo.jpg"
                alt="Logo"
                fill
                sizes="40px"
                className="object-contain grayscale contrast-125 p-0.5"
              />
            </div>
            <div>
              <h2 className="font-editorial font-bold text-2xl tracking-[0.12em] text-[color:var(--sf-text)] uppercase leading-none">
                {appName}
              </h2>
              <span className="text-[9px] uppercase tracking-[0.26em] text-[color:var(--sf-text-subtle)] font-semibold mt-1 block">
                {tagLine}
              </span>
            </div>
          </Link>

          <p className="text-xs leading-relaxed text-[color:var(--sf-text-muted)] mt-6 max-w-sm font-normal tracking-wide">
            Custom clothing manufacturer for heavyweight hoodies, team sportswear,
            MMA &amp; boxing gear, and private-label streetwear with custom logos,
            labels, and worldwide shipping.
          </p>

          <div className="flex gap-4 mt-7">
            <Link
              href="#"
              aria-label="Facebook"
              className="w-9 h-9 rounded-full border border-[var(--sf-border)] bg-[var(--sf-surface)] flex items-center justify-center text-[color:var(--sf-text)] hover:text-[color:var(--sf-btn-text)] hover:bg-[var(--sf-btn-bg)] hover:border-[var(--sf-btn-bg)] transition-all duration-300"
            >
              <FaFacebook size={14} />
            </Link>
            <Link
              href="#"
              aria-label="Instagram"
              className="w-9 h-9 rounded-full border border-[var(--sf-border)] bg-[var(--sf-surface)] flex items-center justify-center text-[color:var(--sf-text)] hover:text-[color:var(--sf-btn-text)] hover:bg-[var(--sf-btn-bg)] hover:border-[var(--sf-btn-bg)] transition-all duration-300"
            >
              <FaInstagram size={14} />
            </Link>
            <Link
              href="#"
              aria-label="Twitter"
              className="w-9 h-9 rounded-full border border-[var(--sf-border)] bg-[var(--sf-surface)] flex items-center justify-center text-[color:var(--sf-text)] hover:text-[color:var(--sf-btn-text)] hover:bg-[var(--sf-btn-bg)] hover:border-[var(--sf-btn-bg)] transition-all duration-300"
            >
              <FaTwitter size={14} />
            </Link>
          </div>
        </div>

        {/* Quick Links - Spans 2 columns */}
        <div className="md:col-span-2">
          <h3 className="text-[11px] uppercase tracking-[0.26em] text-[color:var(--sf-text)] font-bold mb-6">
            Quick Links
          </h3>
          <ul className="space-y-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[color:var(--sf-text-muted)]">
            <li>
              <Link href="/" className="hover:text-[color:var(--sf-text)] transition-colors">
                Home
              </Link>
            </li>
            <li>
              <Link href="/products" className="hover:text-[color:var(--sf-text)] transition-colors">
                Products
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-[color:var(--sf-text)] transition-colors">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-[color:var(--sf-text)] transition-colors">
                Contact
              </Link>
            </li>
            <li>
              <Link href="/faq" className="hover:text-[color:var(--sf-text)] transition-colors">
                FAQs
              </Link>
            </li>
          </ul>
        </div>

        {/* Collections - Spans 3 columns */}
        <div className="md:col-span-3">
          <h3 className="text-[11px] uppercase tracking-[0.26em] text-[color:var(--sf-text)] font-bold mb-6">
            Collections
          </h3>
          <div className="grid grid-cols-1 gap-5">
            {categories?.slice(0, 3).map((cat) => (
              <div key={cat.id}>
                <Link
                  href={`/categories/${cat.id}`}
                  className="text-[color:var(--sf-text)] hover:opacity-70 transition-opacity font-bold text-xs uppercase tracking-[0.16em]"
                >
                  {cat.name}
                </Link>
                <div className="flex flex-wrap gap-x-3 gap-y-1.5 mt-1.5">
                  {subCategories
                    ?.filter((sub) => Number(sub.category_id) === Number(cat.id))
                    .slice(0, 3)
                    .map((sub) => (
                      <Link
                        key={sub.id}
                        href={`/categories/${cat.id}?sub=${sub.id}`}
                        className="text-[10px] font-medium uppercase tracking-wider text-[color:var(--sf-text-subtle)] hover:text-[color:var(--sf-text)] transition-colors"
                      >
                        {sub.name}
                      </Link>
                    ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Info - Spans 3 columns */}
        <div className="md:col-span-3">
          <h3 className="text-[11px] uppercase tracking-[0.26em] text-[color:var(--sf-text)] font-bold mb-6">
            Head Office
          </h3>
          <ul className="space-y-4 text-xs tracking-wider">
            <li className="flex items-start gap-3">
              <FaPhone className="mt-1 text-[color:var(--sf-text)] shrink-0" size={12} />
              <div>
                <p className="text-[color:var(--sf-text-subtle)] text-[9px] font-bold uppercase tracking-[0.2em]">
                  WhatsApp Concierge
                </p>
                <span className="text-[color:var(--sf-text)] block font-semibold mt-0.5">{appPhone}</span>
                {appPhone2 && (
                  <span className="text-[color:var(--sf-text)] block font-semibold">{appPhone2}</span>
                )}
              </div>
            </li>
            <li className="flex items-start gap-3">
              <FaEnvelope className="mt-1 text-[color:var(--sf-text)] shrink-0" size={12} />
              <div>
                <p className="text-[color:var(--sf-text-subtle)] text-[9px] font-bold uppercase tracking-[0.2em]">
                  B2B Inquiries
                </p>
                <span className="text-[color:var(--sf-text)] font-semibold block mt-0.5">{appEmail}</span>
              </div>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-[var(--sf-border)] flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-[color:var(--sf-text-subtle)]">
          © {new Date().getFullYear()} {appName.toUpperCase()} — Bespoke Custom Apparel. All Rights Reserved.
        </p>
        <div className="flex flex-wrap justify-center gap-6 text-[10px] font-semibold uppercase tracking-[0.2em] text-[color:var(--sf-text-subtle)]">
          <Link href="/privacypolicy" className="hover:text-[color:var(--sf-text)] transition-colors">
            Privacy Policy
          </Link>
          <Link href="/terms" className="hover:text-[color:var(--sf-text)] transition-colors">
            Terms of Service
          </Link>
          <button
            type="button"
            onClick={openCookieSettings}
            className="hover:text-[color:var(--sf-text)] transition-colors uppercase cursor-pointer"
          >
            Cookie Settings
          </button>
        </div>
      </div>
    </footer>
  );
}
