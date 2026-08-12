import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ReduxProvider from "../Redux/ReduxProvider";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-heading",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
});

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${plusJakartaSans.variable} ${inter.variable}`}>
      <body className="bg-background text-foreground min-h-screen selection:bg-primary-accent/20 selection:text-foreground">
        <ReduxProvider>
          <Navbar />
          <main className="pt-[60px] md:pt-[100px]">{children}</main>
          <Footer />
        </ReduxProvider>
      </body>
    </html>
  );
}