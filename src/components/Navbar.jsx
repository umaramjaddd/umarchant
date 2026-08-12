"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Icon } from "@iconify/react";
import { Menu, X } from "lucide-react";
import { appName } from "@/constants/appName.";

export default function Navbar() {
  const pathname = usePathname();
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
    { name: "Profile", href: "/about" },
    { name: "Contacts", href: "/contact" },
    { name: "Feed", href: "/faq" },
  ];

  return (
    <>
      {/* --- DESKTOP NAVBAR --- */}
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 hidden md:flex items-center text-foreground border-b border-muted-border glassmorphism
        ${scrolled ? "h-[75px] shadow-diffused" : "h-[90px]"}`}
      >
        <div className="max-w-7xl w-full mx-auto flex items-center justify-between px-6">
          {/* Logo & Brand Identity */}
          <Link href="/" className="flex items-center group">
            <div className="relative w-10 h-10">
              <Image src="/logo.png" alt="Logo" fill className="object-contain" />
            </div>
            <h1 className="font-sans font-black tracking-wider text-xl ml-3 uppercase text-foreground">
              {appName}
            </h1>
          </Link>

          {/* Navigation Links */}
          <nav className="flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`text-xs uppercase tracking-widest font-bold transition-all duration-200 pb-1
                  ${pathname === link.href 
                    ? "text-primary-accent border-b-2 border-primary-accent" 
                    : "text-text-secondary hover:text-primary-accent"}`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* "Send Inquiry" Button */}
          <div>
            <Link href="/contact">
              <button className="bg-brand-gradient hover:scale-[1.02] hover:shadow-soft-glow text-white text-xs uppercase tracking-widest font-black px-6 py-3 rounded-xl transition-all duration-300 flex items-center gap-2 cursor-pointer border-0">
                <Icon icon="ri:mail-send-line" width="14" />
                Send Inquiry
              </button>
            </Link>
          </div>
        </div>
      </header>

      {/* --- MOBILE NAVBAR --- */}
      <header className="fixed top-0 left-0 w-full z-50 flex md:hidden items-center bg-background h-[70px] text-foreground px-4 border-b border-muted-border">
        <div className="flex w-full items-center justify-between">
          <Link href="/" className="flex items-center" onClick={() => setMenuOpen(false)}>
            <div className="relative w-9 h-9">
              <Image src="/logo.jpeg" alt="Logo" fill className="object-contain" />
            </div>
            <h1 className="font-sans font-black tracking-wider text-base ml-2 uppercase text-foreground">{appName}</h1>
          </Link>

          <button onClick={() => setMenuOpen(!menuOpen)} className="p-2 cursor-pointer text-foreground">
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Dropdown Panel */}
        {menuOpen && (
          <div className="fixed inset-0 top-[70px] bg-background flex flex-col p-6 space-y-6 z-50 border-t border-muted-border animate-fade-in-slide-up">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`text-base font-semibold tracking-widest border-b border-muted-border pb-4 uppercase transition-all duration-200
                  ${pathname === link.href ? "text-primary-accent font-bold" : "text-text-secondary"}`}
              >
                {link.name}
              </Link>
            ))}
            <Link 
              href="/contact" 
              onClick={() => setMenuOpen(false)}
              className="bg-brand-gradient hover:shadow-soft-glow text-center text-white py-3.5 rounded-xl text-sm uppercase tracking-widest font-black block transition-all"
            >
              Send Inquiry
            </Link>
            
            <div className="flex gap-6 pt-6 justify-center">
               <Icon icon="ri:facebook-fill" width="24" className="text-text-secondary hover:text-primary-accent transition-colors" />
               <Icon icon="ri:instagram-line" width="24" className="text-text-secondary hover:text-primary-accent transition-colors" />
            </div>
          </div>
        )}
      </header>
    </>
  );
}