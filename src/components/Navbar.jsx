"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Icon } from "@iconify/react";
import { Menu, X, Sun, Moon } from "lucide-react";
import { appName, tagLine } from "@/constants/appName.";
import { useStorefrontTheme } from "./ThemeProvider";

export default function Navbar() {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin");
  const { isDark, toggleTheme } = useStorefrontTheme();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Products", href: "/products" },
    { name: "About Us", href: "/about" },
    { name: "Contact", href: "/contact" },
    { name: "FAQs", href: "/faq" },
  ];

  // Keep Admin navigation light and neutral
  if (isAdmin) {
    return (
      <>
        <header
          className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 hidden md:flex items-center text-foreground border-b border-muted-border glassmorphism
          ${scrolled ? "h-[72px] shadow-diffused" : "h-[82px]"}`}
        >
          <div className="max-w-7xl w-full mx-auto flex items-center justify-between px-6">
            <Link href="/" className="flex items-center group">
              <div className="relative w-10 h-10">
                <Image src="/logo.jpg" alt="Logo" fill className="object-contain" />
              </div>
              <h1 className="font-sans font-black tracking-wider text-xl ml-3 uppercase text-foreground">
                {appName}
              </h1>
            </Link>
            <nav className="flex items-center space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-xs uppercase tracking-widest font-bold text-text-secondary hover:text-foreground transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </nav>
            <Link href="/contact">
              <button className="bg-brand-gradient text-white text-xs uppercase tracking-widest font-black px-6 py-3 rounded-xl transition-all flex items-center gap-2 cursor-pointer border-0">
                <Icon icon="ri:mail-send-line" width="14" />
                Send Inquiry
              </button>
            </Link>
          </div>
        </header>
        <header className="fixed top-0 left-0 w-full z-50 flex md:hidden items-center bg-white h-[64px] text-foreground px-4 border-b border-muted-border">
          <div className="flex w-full items-center justify-between">
            <Link href="/" className="flex items-center">
              <div className="relative w-8 h-8">
                <Image src="/logo.jpg" alt="Logo" fill className="object-contain" />
              </div>
              <span className="font-sans font-black tracking-wider text-base ml-2 uppercase text-foreground">
                {appName}
              </span>
            </Link>
            <button onClick={() => setMenuOpen(!menuOpen)} className="p-2 cursor-pointer text-foreground">
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </header>
      </>
    );
  }

  return (
    <>
      {/* --- DESKTOP MONOCHROME NAVBAR --- */}
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 hidden md:flex items-center text-[var(--sf-text)] glassmorphism-storefront
        ${scrolled ? "h-[70px] shadow-[var(--sf-card-shadow)]" : "h-[82px]"}`}
      >
        <div className="max-w-7xl w-full mx-auto flex items-center justify-between px-6">
          {/* Logo & Brand Identity */}
          <Link href="/" className="flex items-center group">
            <div className="relative w-9 h-9 overflow-hidden rounded-lg bg-white border border-[var(--sf-border)] p-1 transition-transform duration-300 group-hover:scale-105 shadow-xs">
              <Image src="/logo.jpg" alt="Logo" fill className="object-contain grayscale contrast-125 p-0.5" />
            </div>
            <div className="ml-3 flex flex-col">
              <span className="font-editorial font-semibold tracking-[0.14em] text-xl uppercase text-[var(--sf-text)] leading-none">
                {appName}
              </span>
              <span className="text-[8px] uppercase tracking-[0.26em] text-[var(--sf-text-subtle)] mt-0.5 font-semibold">
                {tagLine}
              </span>
            </div>
          </Link>

          {/* Navigation Links */}
          <nav className="flex items-center space-x-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-[11px] uppercase tracking-[0.22em] font-medium transition-all duration-200 pb-1 relative
                    ${isActive
                      ? "text-[var(--sf-text)] font-semibold after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[1.5px] after:bg-[var(--sf-text)]"
                      : "text-[var(--sf-text-muted)] hover:text-[var(--sf-text)]"
                    }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Actions: Theme Toggle + Send Inquiry */}
          <div className="flex items-center gap-3">
            {/* Sleek Blanc / Noir Theme Switcher */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle Light/Dark Monochrome Theme"
              title={isDark ? "Switch to White (Blanc) Theme" : "Switch to Black (Noir) Theme"}
              className="flex items-center gap-2 px-3.5 py-2 rounded-full border border-[var(--sf-border)] bg-[var(--sf-surface-muted)] text-[var(--sf-text)] hover:border-[var(--sf-border-hover)] transition-all duration-300 cursor-pointer shadow-xs"
            >
              {isDark ? <Sun size={13} /> : <Moon size={13} />}
              <span className="text-[9px] uppercase tracking-[0.22em] font-semibold">
                {isDark ? "White" : "Black"}
              </span>
            </button>

            <Link href="/contact">
              <button className="bg-[var(--sf-btn-bg)] hover:bg-[var(--sf-btn-hover)] text-[var(--sf-btn-text)] text-[10px] uppercase tracking-[0.22em] font-bold px-6 py-3 rounded-full transition-all duration-300 flex items-center gap-2 cursor-pointer border-0 shadow-sm hover:scale-[1.02]">
                <Icon icon="ri:mail-send-line" width="14" />
                Get a Quote
              </button>
            </Link>
          </div>
        </div>
      </header>

      {/* --- MOBILE MONOCHROME NAVBAR --- */}
      <header className="fixed top-0 left-0 w-full z-50 flex md:hidden items-center glassmorphism-storefront h-[64px] text-[var(--sf-text)] px-4">
        <div className="flex w-full items-center justify-between">
          <Link href="/" className="flex items-center" onClick={() => setMenuOpen(false)}>
            <div className="relative w-8 h-8 rounded-lg bg-white border border-[var(--sf-border)] p-0.5">
              <Image src="/logo.jpg" alt="Logo" fill className="object-contain grayscale contrast-125 p-0.5" />
            </div>
            <span className="font-editorial font-semibold tracking-[0.14em] text-lg ml-2.5 uppercase text-[var(--sf-text)]">
              {appName}
            </span>
          </Link>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle Theme"
              className="p-2 rounded-full border border-[var(--sf-border)] bg-[var(--sf-surface-muted)] text-[var(--sf-text)] cursor-pointer"
            >
              {isDark ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="p-2 cursor-pointer text-[var(--sf-text)]"
              aria-label="Toggle Menu"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Panel */}
        {menuOpen && (
          <div className="fixed inset-0 top-[64px] bg-[var(--sf-bg)] flex flex-col p-6 space-y-6 z-50 border-t border-[var(--sf-border)] animate-fade-in-slide-up">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`font-editorial text-2xl tracking-[0.12em] border-b border-[var(--sf-border)] pb-4 uppercase transition-all duration-200
                  ${pathname === link.href
                    ? "text-[var(--sf-text)] italic font-semibold"
                    : "text-[var(--sf-text-muted)] hover:text-[var(--sf-text)]"
                  }`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setMenuOpen(false)}
              className="bg-[var(--sf-btn-bg)] text-center text-[var(--sf-btn-text)] py-3.5 rounded-full text-xs uppercase tracking-[0.22em] font-bold block transition-all"
            >
              Send Inquiry
            </Link>

            <div className="flex gap-6 pt-6 justify-center">
              <Icon icon="ri:facebook-fill" width="22" className="text-[var(--sf-text-muted)] hover:text-[var(--sf-text)] transition-colors" />
              <Icon icon="ri:instagram-line" width="22" className="text-[var(--sf-text-muted)] hover:text-[var(--sf-text)] transition-colors" />
            </div>
          </div>
        )}
      </header>
    </>
  );
}
