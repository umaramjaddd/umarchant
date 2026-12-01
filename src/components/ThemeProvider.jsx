"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const StorefrontThemeContext = createContext({
  theme: "light",
  isDark: false,
  toggleTheme: () => {},
});

export function useStorefrontTheme() {
  return useContext(StorefrontThemeContext);
}

export default function ThemeProvider({ children }) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin");
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("gs-storefront-theme");
      if (saved === "light" || saved === "dark") {
        setTheme(saved);
      }
    } catch {
      // ignore storage access issues
    }
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === "light" ? "dark" : "light";
      try {
        localStorage.setItem("gs-storefront-theme", next);
      } catch {
        // ignore storage access issues
      }
      return next;
    });
  };

  const activeTheme = isAdmin ? "light" : theme;

  return (
    <StorefrontThemeContext.Provider
      value={{
        theme: activeTheme,
        isDark: activeTheme === "dark",
        toggleTheme,
      }}
    >
      <div
        data-storefront-theme={isAdmin ? undefined : activeTheme}
        className={
          isAdmin
            ? "min-h-screen bg-white text-slate-900"
            : "min-h-screen bg-[var(--sf-bg)] text-[var(--sf-text)] transition-colors duration-500"
        }
      >
        {children}
      </div>
    </StorefrontThemeContext.Provider>
  );
}
