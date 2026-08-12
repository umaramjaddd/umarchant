"use client"
import { useState, useEffect } from "react"
import AdminPanel from "@/components/Admin/AdminPanel"
import Image from "next/image"
import { Lock, ShieldAlert } from "lucide-react"

export default function ContactPage() {
  const [hasMounted, setHasMounted] = useState(false)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [credentials, setCredentials] = useState({ username: "", password: "" })
  const [error, setError] = useState(false)

  const ADMIN_USER = process.env.NEXT_PUBLIC_ADMIN_USERNAME
  const ADMIN_PASS = process.env.NEXT_PUBLIC_ADMIN_PASSWORD

  // Ensure hydration is complete before rendering UI
  useEffect(() => {
    setHasMounted(true)
  }, [])

  const handleLogin = (e) => {
    e.preventDefault()
    if (credentials.username === ADMIN_USER && credentials.password === ADMIN_PASS) {
      setIsAuthenticated(true)
      setError(false)
    } else {
      setError(true)
      setTimeout(() => setError(false), 2000)
    }
  }

  // Avoid hydration mismatch by returning null until mounted
  if (!hasMounted) return <div className="min-h-screen bg-background" />

  if (isAuthenticated) {
    return <AdminPanel />
  }

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-6 bg-background">
      <div className="absolute w-[400px] h-[400px] bg-primary-accent-tint/30 blur-[120px] rounded-full"></div>

      <div 
        className={`relative z-10 w-full max-w-md p-10 bg-card border border-muted-border shadow-diffused rounded-2xl transition-all duration-300 ${error ? 'border-rose-500/40 translate-x-1' : ''}`}
      >
        <div className="text-center mb-10">
          <div className="relative w-20 h-20 mx-auto mb-4 opacity-90">
            <Image src="/logo.jpeg" alt="Logo" fill className="object-contain" />
          </div>
          <h2 className="font-heading font-black text-2xl tracking-[0.3em] text-foreground uppercase">Vault Access</h2>
          <div className="w-10 h-[2px] bg-primary-accent mx-auto mt-3 rounded-full"></div>
        </div>

        <form onSubmit={handleLogin} className="space-y-8">
          <div className="space-y-3">
            <label className="text-[10px] uppercase tracking-[0.4em] text-text-secondary font-bold ml-1">Username</label>
            <input 
              type="text" 
              required
              autoComplete="off"
              suppressHydrationWarning
              className="w-full bg-white border border-muted-border px-4 py-3 rounded-xl text-foreground text-base focus:border-primary-accent focus:ring-2 focus:ring-primary-accent/50 outline-none transition-all duration-200"
              onChange={(e) => setCredentials({...credentials, username: e.target.value})}
            />
          </div>

          <div className="space-y-3">
            <label className="text-[10px] uppercase tracking-[0.4em] text-text-secondary font-bold ml-1">Password</label>
            <input 
              type="password" 
              required
              suppressHydrationWarning
              className="w-full bg-white border border-muted-border px-4 py-3 rounded-xl text-foreground text-base focus:border-primary-accent focus:ring-2 focus:ring-primary-accent/50 outline-none transition-all duration-200"
              onChange={(e) => setCredentials({...credentials, password: e.target.value})}
            />
          </div>

          {error && (
            <div className="flex items-center gap-2 text-rose-500 text-[10px] uppercase tracking-widest justify-center animate-pulse">
              <ShieldAlert size={14} />
              <span>Identity Rejected</span>
            </div>
          )}

          <button 
            type="submit"
            className="w-full py-4 bg-brand-gradient hover:scale-[1.02] hover:shadow-soft-glow text-white text-[10px] font-bold uppercase tracking-[0.4em] transition-all duration-300 flex items-center justify-center gap-3 shadow-md rounded-xl border-0"
          >
            <Lock size={14} className="text-white/70" />
            Authorize Entry
          </button>
        </form>
      </div>
    </div>
  )
}