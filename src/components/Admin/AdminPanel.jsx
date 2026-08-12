"use client";

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchCategories, fetchSubCategories, fetchProducts } from "../../Redux/Slices/adminSlice";
import CategoryTab from "./CategoryTab";
import SubCategoryTab from "./SubCategoryTab";
import ProductTab from "./ProductTab";

export default function AdminPanel() {
  const [activeTab, setActiveTab] = useState("categories");
  const dispatch = useDispatch();
  const { categories, subCategories, products, loading } = useSelector(state => state.admin);

  useEffect(() => {
    if (categories.length === 0) dispatch(fetchCategories());
    if (subCategories.length === 0) dispatch(fetchSubCategories());
    if (products.length === 0) dispatch(fetchProducts());
  }, []);

  return (
    <div className="p-8 max-w-7xl mx-auto bg-background min-h-screen text-text-secondary">
      <header className="mb-10 border-b border-muted-border pb-6">
        <h1 className="font-heading font-black text-4xl text-foreground tracking-widest uppercase">
          Armoury Control
        </h1>
        <p className="text-text-secondary text-xs mt-2 tracking-widest uppercase italic">
          Manage Inventory & Collections
        </p>
      </header>

      {/* Aesthetic Tabs */}
      <div className="flex border-b border-muted-border mb-8 overflow-x-auto">
        {["categories", "subCategories", "products"].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-8 py-4 text-xs font-bold uppercase tracking-widest transition-all relative
              ${activeTab === tab 
                ? "text-primary-accent" 
                : "text-text-secondary hover:text-foreground"}`}
          >
            {tab}
            {activeTab === tab && (
              <div className="absolute bottom-0 left-0 w-full h-[2px] bg-primary-accent animate-in fade-in"></div>
            )}
          </button>
        ))}
      </div>

      {/* Content Area */}
      <div className="bg-card border border-muted-border p-6 shadow-diffused rounded-2xl">
        {loading ? (
          <div className="flex justify-center py-20">
             <div className="w-10 h-10 border-2 border-primary-accent border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : (
          <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
            {activeTab === "categories" && <CategoryTab categories={categories} />}
            {activeTab === "subCategories" && <SubCategoryTab subCategories={subCategories} />}
            {activeTab === "products" && <ProductTab products={products} />}
          </div>
        )}
      </div>
    </div>
  );
}