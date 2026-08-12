"use client";

import { useState } from "react";
import Image from "next/image";
import { appEmail, appPhone, appPhone2 } from "@/constants/appName.";

export default function ContactSection() {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: "", message: "" });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(formData),
      });

      // Safely grab text first to prevent crashing on unhandled errors
      const textData = await res.text();
      let data = {};
      
      try {
        data = JSON.parse(textData);
      } catch (pErr) {
        throw new Error("Server returned an invalid response. Please try restarting your dev server.");
      }

      if (!res.ok) {
        throw new Error(data.error || "Something went wrong while sending the inquiry.");
      }

      setStatus({ 
        type: "success", 
        message: "Inquiry processed successfully! Our sales team will respond within 24 hours." 
      });
      setFormData({ name: "", email: "", phone: "", message: "" }); 
    } catch (err) {
      setStatus({ 
        type: "error", 
        message: err.message || "Failed to deliver inquiry specifications." 
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="bg-background text-foreground overflow-hidden border-t border-muted-border">
      <div className="flex flex-col md:flex-row min-h-[650px]">
        
        {/* --- LEFT SIDE: THE DYNAMIC THEME IMAGE ELEMENT --- */}
        <div 
          className="w-full md:w-5/12 relative min-h-[350px] md:min-h-auto bg-cover bg-center flex flex-col justify-between p-8 md:p-12 group overflow-hidden"
          style={{ 
            backgroundImage: "url('https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1000&auto=format&fit=crop')" 
          }}
        >
          {/* Heavy High-Contrast Overlay Palette (Slate Charcoal to Sky Blue Gradient Layer) */}
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/90 via-slate-900/30 to-primary-accent/80 transition-all duration-700 group-hover:to-primary-accent-hover/90 z-0"></div>
          
          {/* Subtle Fabric/Mesh Textured lines layer */}
          <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:14px_24px] z-0"></div>

          {/* Top Identifier Badge */}
          <div className="relative z-10">
            <span className="text-[10px] bg-white text-slate-950 font-black tracking-[0.3em] uppercase px-3 py-1.5 border border-muted-border rounded-lg shadow-sm">
              PERFORMANCE GEAR
            </span>
          </div>

          {/* Bottom Identity Block */}
          <div className="relative z-10 mt-auto transform transition-transform duration-500 group-hover:-translate-y-1">
            <div className="flex items-center gap-3 mb-2">
              <div className="text-white text-4xl font-black italic tracking-tighter select-none leading-none animate-pulse">
                🗲
              </div>
              <h3 className="font-heading font-black tracking-tighter text-4xl md:text-5xl text-white uppercase leading-none italic select-none">
                RUKAN
              </h3>
            </div>
            <p className="font-heading font-black tracking-[0.38em] text-sm md:text-base text-slate-100 uppercase ml-1 border-t border-white/20 pt-2 select-none">
              INDUSTRIES
            </p>
          </div>

          {/* Brand Corner Accent Frame Line */}
          <div className="absolute top-0 right-0 h-full w-[4px] bg-primary-accent"></div>
        </div>

        {/* --- RIGHT SIDE: FORM CONTAINER --- */}
        <div className="w-full md:w-7/12 p-8 md:p-16 flex flex-col justify-center bg-bg-cool-light">
          <div className="mb-4 flex items-center gap-2">
            <span className="text-text-secondary text-xs uppercase tracking-[0.25em] font-black">
              CONTACT SECTOR
            </span>
          </div>

          <h2 className="text-3xl md:text-4xl font-heading font-black uppercase tracking-tight mb-8 text-foreground">
            LET'S BUILD YOUR <span className="bg-clip-text text-transparent bg-brand-gradient">BRAND TOGETHER</span>
          </h2>
          
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-text-secondary">Full Name / Company</label>
              <input 
                type="text" 
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="bg-white border border-muted-border px-4 py-2.5 rounded-xl text-sm focus:border-primary-accent focus:ring-2 focus:ring-primary-accent/50 outline-none transition-all duration-200 text-foreground" 
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-text-secondary">Email Address</label>
              <input 
                type="email" 
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="bg-white border border-muted-border px-4 py-2.5 rounded-xl text-sm focus:border-primary-accent focus:ring-2 focus:ring-primary-accent/50 outline-none transition-all duration-200 text-foreground" 
              />
            </div>
            
            <div className="md:col-span-2 flex flex-col gap-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-text-secondary">Phone / WhatsApp Number</label>
              <input 
                type="tel" 
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                className="bg-white border border-muted-border px-4 py-2.5 rounded-xl text-sm focus:border-primary-accent focus:ring-2 focus:ring-primary-accent/50 outline-none transition-all duration-200 text-foreground" 
              />
            </div>

            <div className="md:col-span-2 flex flex-col gap-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-text-secondary">Order Requirements & Product Specifications</label>
              <textarea 
                rows={3} 
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                className="bg-white border border-muted-border px-4 py-2.5 rounded-xl text-sm focus:border-primary-accent focus:ring-2 focus:ring-primary-accent/50 outline-none transition-all duration-200 text-foreground resize-none" 
              />
            </div>
            
            <div className="md:col-span-2 flex flex-col sm:flex-row sm:items-center gap-4 mt-4">
              <button 
                type="submit"
                disabled={loading}
                className="md:w-max px-10 py-4 bg-brand-gradient hover:scale-[1.02] hover:shadow-soft-glow disabled:bg-muted-border disabled:text-text-secondary text-white text-xs uppercase tracking-widest font-black transition-all duration-300 cursor-pointer shadow-lg border-0 rounded-xl"
              >
                {loading ? "Processing..." : "Send Inquiry Now"}
              </button>

              {status.message && (
                <p className={`text-xs uppercase tracking-wider font-bold ${status.type === 'success' ? 'text-emerald-500' : 'text-rose-500'}`}>
                  {status.message}
                </p>
              )}
            </div>
          </form>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-muted-border">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-text-secondary mb-1">WhatsApp Lines</p>
              <div className="flex flex-col gap-1">
                <a href={`https://wa.me/${appPhone.replace(/\D/g, "")}`} target="_blank" rel="noreferrer" className="text-xs uppercase tracking-wide font-bold hover:text-primary-accent transition">
                  {appPhone}
                </a>
                <a href={`https://wa.me/${appPhone2.replace(/\D/g, "")}`} target="_blank" rel="noreferrer" className="text-xs uppercase tracking-wide font-bold hover:text-primary-accent transition">
                  {appPhone2}
                </a>
              </div>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-text-secondary mb-1">Corporate Email</p>
              <a href={`mailto:${appEmail}`} className="text-xs uppercase tracking-wide font-bold hover:text-primary-accent transition">
                {appEmail}
              </a>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-text-secondary mb-1">Global HQ Network</p>
              <p className="text-xs uppercase tracking-wide font-bold text-foreground">Sialkot, Punjab, Pakistan</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}