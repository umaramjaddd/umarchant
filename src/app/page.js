"use client";

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import HeroSection from "@/components/HeroSection";
import CategoryGrid from "@/components/CategoryGrid";
import FAQs from "@/components/FAQs";
import AllProducts from "@/components/AllProducts";
import ContactSection from "@/components/Contact";
import AboutSection from "@/components/About";
import CTASection from "@/components/CTA";
import ShowPieces from "@/components/Showpieces";

import {
  fetchCategories,
  fetchSubCategories,
  fetchProducts,
} from "../Redux/Slices/productsSlice";

export default function HomePage() {
  const dispatch = useDispatch();
  const { categories, products } = useSelector((state) => state.products);

  console.log("[HomePage Render] Selector state - categories count:", categories.length, "products count:", products.length);

  useEffect(() => {
    console.log("[HomePage useEffect] Triggered.");
    if (categories.length === 0) {
      console.log("[HomePage useEffect] Dispatching fetchCategories and fetchSubCategories");
      dispatch(fetchCategories());
      dispatch(fetchSubCategories());
    }
    if (products.length === 0) {
      console.log("[HomePage useEffect] Dispatching fetchProducts");
      dispatch(fetchProducts());
    }
  }, [dispatch, categories.length, products.length]);

  return (
    <main className="flex flex-col bg-background">
      <HeroSection />
      <div className="flex flex-col px-4 gap-12 max-w-7xl w-full self-center">
        <CategoryGrid />
        <AllProducts title="Featured Collection" showAll="no" />
        <AboutSection />
        <FAQs />
      </div>
      <ContactSection />
      {/* <ShowPieces /> */}
    </main>
  );
}