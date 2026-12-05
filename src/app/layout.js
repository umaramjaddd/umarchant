import { Cormorant_Garamond, Outfit, Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ThemeProvider from "@/components/ThemeProvider";
import ReduxProvider from "../Redux/ReduxProvider";
import { GoogleTranslateHost } from "@/components/LanguageTranslator";
import CookieConsent from "@/components/CookieConsent";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { appName, tagLine } from "@/constants/appName.";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-editorial",
});

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-outfit",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-heading",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
});

export const metadata = {
  title: `${appName} — ${tagLine} | Custom Hoodies, Sportswear & Streetwear Manufacturer`,
  description: `${appName} (${tagLine}) is a custom apparel manufacturer specializing in heavyweight hoodies, sports uniforms, teamwear, and private-label streetwear. Low MOQ 30 pieces with worldwide shipping.`,
  keywords: [
    appName,
    tagLine,
    "custom hoodie manufacturer",
    "custom sportswear manufacturer",
    "streetwear manufacturer",
    "private label clothing supplier",
    "bulk hoodies supplier",
    "custom team uniforms",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${outfit.variable} ${plusJakartaSans.variable} ${inter.variable}`}
    >
      <body className="min-h-screen antialiased selection:bg-zinc-900 selection:text-white">
        <ReduxProvider>
          <ThemeProvider>
            <GoogleTranslateHost />
            <Navbar />
            <main className="pt-[64px] md:pt-[82px]">{children}</main>
            <Footer />
            <CookieConsent />
            <FloatingWhatsApp />
          </ThemeProvider>
        </ReduxProvider>
      </body>
    </html>
  );
}
