"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { Icon } from "@iconify/react";
import { Menu, X, Sun, Moon, ChevronDown, ArrowRight } from "lucide-react";
import { appName, tagLine } from "@/constants/appName.";
import { useStorefrontTheme } from "./ThemeProvider";
import ProductsFlyout from "./ProductsFlyout";
import LanguageTranslator from "./LanguageTranslator";
import {
  fetchCategories,
  fetchSubCategories,
  fetchProducts,
} from "@/Redux/Slices/productsSlice";

export default function Navbar() {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin");
  const dispatch = useDispatch();
  const { categories, subCategories, products } = useSelector(
    (state) => state.products
  );
  const { isDark, toggleTheme } = useStorefrontTheme();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpenPath, setMenuOpenPath] = useState(null);
  const [productsOpenPath, setProductsOpenPath] = useState(null);
  const [mobileProductsOpenPath, setMobileProductsOpenPath] = useState(null);
  const closeTimerRef = useRef(null);

  // Derive open states against current pathname so route navigation closes menus without effects
  const menuOpen = menuOpenPath === pathname;
  const productsOpen = productsOpenPath === pathname;
  const mobileProductsOpen = mobileProductsOpenPath === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Ensure storefront flyout has categories, sub-categories & products on every route
  useEffect(() => {
    if (isAdmin) return;
    if (categories.length === 0) dispatch(fetchCategories());
    if (subCategories.length === 0) dispatch(fetchSubCategories());
    if (products.length === 0) dispatch(fetchProducts());
  }, [isAdmin, dispatch, categories.length, subCategories.length, products.length]);

  // Close flyout on Escape key
  useEffect(() => {
    if (!productsOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setProductsOpenPath(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [productsOpen]);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  const openProductsFlyout = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setProductsOpenPath(pathname);
  };

  const scheduleCloseProductsFlyout = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => {
      setProductsOpenPath(null);
    }, 160);
  };

  const closeProductsFlyout = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setProductsOpenPath(null);
  };

  const toggleMobileMenu = () => {
    setMenuOpenPath((prev) => (prev === pathname ? null : pathname));
  };

  const closeMobileMenu = () => {
    setMenuOpenPath(null);
    setMobileProductsOpenPath(null);
  };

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
                <Image src="/logo.jpg" alt="Logo" fill sizes="40px" className="object-contain" />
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
                <Image src="/logo.jpg" alt="Logo" fill sizes="32px" className="object-contain" />
              </div>
              <span className="font-sans font-black tracking-wider text-base ml-2 uppercase text-foreground">
                {appName}
              </span>
            </Link>
            <button onClick={toggleMobileMenu} className="p-2 cursor-pointer text-foreground">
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
              <Image src="/logo.jpg" alt="Logo" fill sizes="36px" className="object-contain grayscale contrast-125 p-0.5" />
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
              const isProducts = link.href === "/products";
              const isActive = isProducts
                ? pathname === "/products" ||
                  pathname?.startsWith("/categories") ||
                  pathname?.startsWith("/productView")
                : pathname === link.href;

              if (isProducts) {
                return (
                  <div
                    key={link.name}
                    onMouseEnter={openProductsFlyout}
                    onMouseLeave={scheduleCloseProductsFlyout}
                    className="relative flex items-center py-6 -my-6"
                  >
                    <Link
                      href={link.href}
                      onFocus={openProductsFlyout}
                      aria-expanded={productsOpen}
                      aria-haspopup="true"
                      className={`inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.22em] font-medium transition-all duration-200 pb-1 relative
                        ${isActive || productsOpen
                          ? "text-[var(--sf-text)] font-semibold after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[1.5px] after:bg-[var(--sf-text)]"
                          : "text-[var(--sf-text-muted)] hover:text-[var(--sf-text)]"
                        }`}
                    >
                      <span>{link.name}</span>
                      <ChevronDown
                        size={12}
                        className={`transition-transform duration-300 ${
                          productsOpen ? "rotate-180" : "rotate-0"
                        }`}
                      />
                    </Link>
                  </div>
                );
              }

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onMouseEnter={closeProductsFlyout}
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

          {/* Actions: Language Translator + Theme Toggle + Send Inquiry */}
          <div className="flex items-center gap-2.5">
            <LanguageTranslator variant="desktop" />

            {/* Sleek Blanc / Noir Theme Switcher */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle Light/Dark Monochrome Theme"
              title={isDark ? "Switch to White (Blanc) Theme" : "Switch to Black (Noir) Theme"}
              className="flex items-center gap-2 px-3.5 py-2 rounded-full border border-[var(--sf-border)] bg-[var(--sf-surface-muted)] text-[var(--sf-text)] hover:border-[var(--sf-border-hover)] transition-all duration-300 cursor-pointer shadow-xs"
            >
              {isDark ? <Sun size={13} /> : <Moon size={13} />}
              <span className="text-[9px] uppercase tracking-[0.22em] font-semibold hidden lg:inline">
                {isDark ? "White" : "Black"}
              </span>
            </button>

            <Link href="/contact">
              <button className="bg-[var(--sf-btn-bg)] hover:bg-[var(--sf-btn-hover)] text-[var(--sf-btn-text)] text-[10px] uppercase tracking-[0.22em] font-bold px-5 lg:px-6 py-3 rounded-full transition-all duration-300 flex items-center gap-2 cursor-pointer border-0 shadow-sm hover:scale-[1.02]">
                <Icon icon="ri:mail-send-line" width="14" />
                Get a Quote
              </button>
            </Link>
          </div>
        </div>

        {/* Desktop Products Hover Flyout Mega-Menu */}
        {productsOpen && (
          <ProductsFlyout
            onClose={closeProductsFlyout}
            onMouseEnter={openProductsFlyout}
            onMouseLeave={scheduleCloseProductsFlyout}
          />
        )}
      </header>

      {/* --- MOBILE MONOCHROME NAVBAR --- */}
      <header className="fixed top-0 left-0 w-full z-50 flex md:hidden items-center glassmorphism-storefront h-[64px] text-[var(--sf-text)] px-4">
        <div className="flex w-full items-center justify-between">
          <Link href="/" className="flex items-center" onClick={closeMobileMenu}>
            <div className="relative w-8 h-8 rounded-lg bg-white border border-[var(--sf-border)] p-0.5">
              <Image src="/logo.jpg" alt="Logo" fill sizes="32px" className="object-contain grayscale contrast-125 p-0.5" />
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
              onClick={toggleMobileMenu}
              className="p-2 cursor-pointer text-[var(--sf-text)]"
              aria-label="Toggle Menu"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Panel */}
        {menuOpen && (
          <div className="fixed inset-0 top-[64px] bg-[var(--sf-bg)] flex flex-col p-6 space-y-5 z-50 border-t border-[var(--sf-border)] overflow-y-auto animate-fade-in-slide-up">
            {navLinks.map((link) => {
              if (link.href === "/products") {
                const isProductsActive =
                  pathname === "/products" ||
                  pathname?.startsWith("/categories") ||
                  pathname?.startsWith("/productView");

                return (
                  <div
                    key={link.name}
                    className="border-b border-[var(--sf-border)] pb-4"
                  >
                    <div className="flex items-center justify-between">
                      <Link
                        href={link.href}
                        onClick={closeMobileMenu}
                        className={`font-editorial text-2xl tracking-[0.12em] uppercase transition-all duration-200
                          ${isProductsActive
                            ? "text-[var(--sf-text)] italic font-semibold"
                            : "text-[var(--sf-text-muted)] hover:text-[var(--sf-text)]"
                          }`}
                      >
                        {link.name}
                      </Link>
                      {categories.length > 0 && (
                        <button
                          type="button"
                          onClick={() =>
                            setMobileProductsOpenPath((prev) =>
                              prev === pathname ? null : pathname
                            )
                          }
                          aria-label="Toggle Product Collections"
                          className="p-2 rounded-full border border-[var(--sf-border)] bg-[var(--sf-surface-muted)] text-[var(--sf-text)] cursor-pointer"
                        >
                          <ChevronDown
                            size={16}
                            className={`transition-transform duration-300 ${
                              mobileProductsOpen ? "rotate-180" : "rotate-0"
                            }`}
                          />
                        </button>
                      )}
                    </div>

                    {mobileProductsOpen && categories.length > 0 && (
                      <div className="mt-4 pl-2 grid grid-cols-1 gap-2">
                        {categories.map((cat) => (
                          <Link
                            key={cat.id}
                            href={`/categories/${cat.id}`}
                            onClick={closeMobileMenu}
                            className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[var(--sf-surface-muted)] border border-[var(--sf-border)] text-xs uppercase tracking-[0.18em] font-semibold text-[var(--sf-text)]"
                          >
                            <span>{cat.name}</span>
                            <ArrowRight size={13} />
                          </Link>
                        ))}
                        <Link
                          href="/products"
                          onClick={closeMobileMenu}
                          className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[var(--sf-btn-bg)] text-[var(--sf-btn-text)] text-xs uppercase tracking-[0.18em] font-bold"
                        >
                          <span>View Complete Archive</span>
                          <ArrowRight size={13} />
                        </Link>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={closeMobileMenu}
                  className={`font-editorial text-2xl tracking-[0.12em] border-b border-[var(--sf-border)] pb-4 uppercase transition-all duration-200
                    ${pathname === link.href
                      ? "text-[var(--sf-text)] italic font-semibold"
                      : "text-[var(--sf-text-muted)] hover:text-[var(--sf-text)]"
                    }`}
                >
                  {link.name}
                </Link>
              );
            })}
            <LanguageTranslator variant="mobile" />

            <Link
              href="/contact"
              onClick={closeMobileMenu}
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
