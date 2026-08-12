// src/components/Footer.jsx
"use client"
import Link from "next/link"
import { appName, appPhone, appPhone2, appEmail } from "@/constants/appName."
import Image from "next/image"
import { FaPhone, FaEnvelope, FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa"
import { useSelector } from "react-redux"

export default function Footer() {
  const { categories, subCategories } = useSelector((state) => state.products)
  
  return (
    <footer className="bg-bg-cool-light text-text-secondary px-6 py-16 border-t border-muted-border">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">

        {/* Branding - Spans 4 columns */}
        <div className="md:col-span-4">
          <Link href="/" className="group flex items-center gap-3">
            <div className="relative w-10 h-10 transition-transform duration-300 group-hover:scale-105">
              <Image
                src="/logo.png"
                alt="Logo"
                fill
                className="object-contain"
              />
            </div>
            <h1 className="font-sans font-black text-xl tracking-wider text-foreground uppercase">
              {appName}
            </h1>
          </Link>
          <p className="text-xs uppercase tracking-wide leading-relaxed text-text-secondary mt-6 max-w-sm font-semibold">
            Premium custom apparel manufacturer specializing in high-performance sportswear, competition-grade MMA gear, protective safety workwear, and private label apparel outsourcing solutions.
          </p>
          <div className="flex gap-4 mt-6">
             <Link href="#" className="text-text-secondary hover:text-primary-accent transition-colors"><FaFacebook size={18}/></Link>
             <Link href="#" className="text-text-secondary hover:text-primary-accent transition-colors"><FaInstagram size={18}/></Link>
             <Link href="#" className="text-text-secondary hover:text-primary-accent transition-colors"><FaTwitter size={18}/></Link>
          </div>
        </div>

        {/* Quick Links - Spans 2 columns */}
        <div className="md:col-span-2">
          <h3 className="text-[10px] uppercase tracking-[0.25em] text-primary-accent font-black mb-6">Explore</h3>
          <ul className="space-y-4 text-xs font-bold uppercase tracking-wider">
            <li><Link href="/" className="hover:text-foreground transition-colors">Home</Link></li>
            <li><Link href="/about" className="hover:text-foreground transition-colors">Profile</Link></li>
            <li><Link href="/contact" className="hover:text-foreground transition-colors">Contacts</Link></li>
            <li><Link href="/faq" className="hover:text-foreground transition-colors">Feed</Link></li>
          </ul>
        </div>

        {/* Products - Spans 3 columns */}
        <div className="md:col-span-3">
          <h3 className="text-[10px] uppercase tracking-[0.25em] text-primary-accent font-black mb-6">Collections</h3>
          <div className="grid grid-cols-1 gap-6">
            {categories?.slice(0, 3).map((cat) => (
              <div key={cat.id}>
                <Link
                  href={`/categories/${cat.id}`}
                  className="text-foreground hover:text-primary-accent transition-colors font-bold text-xs uppercase tracking-wide"
                >
                  {cat.name}
                </Link>
                <div className="flex flex-wrap gap-x-3 gap-y-1 mt-2">
                   {subCategories
                    ?.filter((sub) => Number(sub.category_id) === Number(cat.id))
                    .slice(0, 3) 
                    .map((sub) => (
                      <Link
                        key={sub.id}
                        href={`/categories/${cat.id}?sub=${sub.id}`}
                        className="text-[10px] uppercase font-bold text-text-secondary hover:text-foreground transition-colors"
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
          <h3 className="text-[10px] uppercase tracking-[0.25em] text-primary-accent font-black mb-6">Head Office</h3>
          <ul className="space-y-4 text-xs font-bold uppercase tracking-wider">
            <li className="flex items-start gap-3">
              <FaPhone className="mt-1 text-primary-accent shrink-0" />
              <div>
                <p className="text-text-secondary text-[9px] uppercase tracking-tighter">WhatsApp Support</p>
                <span className="text-foreground block">{appPhone}</span>
                {appPhone2 && <span className="text-foreground block">{appPhone2}</span>}
              </div>
            </li>
            <li className="flex items-start gap-3">
              <FaEnvelope className="mt-1 text-primary-accent shrink-0" />
              <div>
                <p className="text-text-secondary text-[9px] uppercase tracking-tighter">B2B Inquiries</p>
                <span className="text-foreground">{appEmail}</span>
              </div>
            </li>
          </ul>
        </div>

      </div>

      {/* Bottom Copyright */}
      <div className="mt-20 pt-8 border-t border-muted-border flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-[10px] uppercase tracking-[0.2em] text-text-secondary">
          © {new Date().getFullYear()} {appName.toUpperCase()} — Premium Custom Apparel. All Rights Reserved.
        </p>
        <div className="flex gap-6 text-[10px] uppercase tracking-widest text-text-secondary">
          <Link href="/privacypolicy" className="hover:text-foreground transition">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-foreground transition">Terms of Service</Link>
        </div>
      </div>
    </footer>
  )
}