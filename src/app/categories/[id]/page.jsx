"use client"

import { useState } from "react"
import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts, fetchSubCategories } from "@/Redux/Slices/productsSlice";
import { useParams, useSearchParams } from "next/navigation"
import ProductCard from "@/components/ProductCard"

export default function CategoryPage() {
  const dispatch = useDispatch();
  
  // Access data from Redux
  const { products, subCategories, loading } = useSelector((state) => state.products);
  
  useEffect(() => {
    dispatch(fetchProducts());
    dispatch(fetchSubCategories());
  }, [dispatch]);

  const params = useParams()
  const searchParams = useSearchParams()
  const categoryId = Number(params.id)
  const querySub = Number(searchParams.get("sub"))

  const filteredSubCategories = subCategories.filter(
    (sub) => sub.category_id === categoryId
  )

  const [selectedSub, setSelectedSub] = useState(
    querySub || filteredSubCategories[0]?.id || null
  )

  // Sync selectedSub when data finished loading
  useEffect(() => {
    if (!selectedSub && filteredSubCategories.length > 0) {
      setSelectedSub(filteredSubCategories[0].id)
    }
  }, [filteredSubCategories, selectedSub])

  const filteredProducts = products.filter(
    (p) => p.sub_category_id === selectedSub
  )

  if (!filteredSubCategories.length) return (
    <div className="h-[60vh] flex items-center justify-center bg-background">
      <p className="text-text-secondary font-heading font-black tracking-widest uppercase">Archive Empty</p>
    </div>
  )

  return (
    <main className="px-6 py-20 max-w-7xl mx-auto min-h-screen bg-background">
      <div className="mb-16 border-b border-muted-border pb-8">
        <span className="text-primary-accent text-xs uppercase tracking-[0.4em] font-bold mb-2 block">
          Curated Collection
        </span>
        <h1 className="font-heading font-black text-4xl md:text-5xl text-foreground tracking-tight">
          Masterpieces
        </h1>
      </div>
      <div className="flex flex-col lg:flex-row gap-12">
        <aside className="w-full lg:w-64 shrink-0">
          <h3 className="text-[10px] uppercase tracking-[0.3em] text-text-secondary font-bold mb-6">
            Filter by Specialty
          </h3>
          <div className="flex lg:flex-col flex-wrap gap-2 lg:gap-4">
            {filteredSubCategories.map((sub) => (
              <button
                key={sub.id}
                onClick={() => setSelectedSub(sub.id)}
                className={`text-left text-sm uppercase tracking-widest transition-all duration-300 relative py-1 ${
                  selectedSub === sub.id 
                    ? "text-primary-accent font-bold pl-4" 
                    : "text-text-secondary hover:text-foreground pl-0"
                }`}
              >
                {selectedSub === sub.id && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-2 h-[1px] bg-primary-accent"></span>
                )}
                {sub.name}
              </button>
            ))}
          </div>
        </aside>
        <div className="flex-1">
          {filteredProducts.length === 0 ? (
            <div className="bg-bg-cool-light border border-dashed border-muted-border py-20 text-center rounded-2xl">
              <p className="text-text-secondary font-sans italic text-lg">No pieces currently in this selection.</p>
              <button 
                onClick={() => setSelectedSub(filteredSubCategories[0]?.id)}
                className="mt-4 text-xs uppercase tracking-widest text-primary-accent font-bold border-b border-primary-accent pb-1 hover:text-primary-accent-hover hover:border-primary-accent-hover transition-all"
              >
                View All Categories
              </button>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-x-8 gap-y-12">
              {filteredProducts.map((prod) => (
                <ProductCard key={prod.id} product={prod} />
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  )
}