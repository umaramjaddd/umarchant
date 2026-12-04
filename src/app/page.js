"use client";

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import HeroSection from "@/components/HeroSection";
import CategoryGrid from "@/components/CategoryGrid";
import ProductionSteps from "@/components/ProductionSteps";
import QuoteEstimator from "@/components/QuoteEstimator";
import CustomBrandingStudio from "@/components/CustomBrandingStudio";
import FAQs from "@/components/FAQs";
import AllProducts from "@/components/AllProducts";
import ContactSection from "@/components/Contact";
import AboutSection from "@/components/About";

import {
  fetchCategories,
  fetchSubCategories,
  fetchProducts,
} from "../Redux/Slices/productsSlice";

export default function HomePage() {
  const dispatch = useDispatch();
  const { categories, products } = useSelector((state) => state.products);

  useEffect(() => {
    if (categories.length === 0) {
      dispatch(fetchCategories());
      dispatch(fetchSubCategories());
    }
    if (products.length === 0) {
      dispatch(fetchProducts());
    }
  }, [dispatch, categories.length, products.length]);

  return (
    <main className="flex flex-col bg-[var(--sf-bg)] text-[var(--sf-text)] transition-colors duration-500">
      <HeroSection />
      <div className="flex flex-col px-4 md:px-6 gap-8 max-w-7xl w-full self-center">
        <CategoryGrid />
        <ProductionSteps />
        <QuoteEstimator />
        {/* <CustomBrandingStudio /> */}
        {/* <AllProducts title="Featured Collection" showAll="no" /> */}
        {/* <AboutSection /> */}
        <FAQs />
      </div>
      <ContactSection />
    </main>
  );
}
