// src/components/ProductCard.jsx
import Link from "next/link"

export default function ProductCard({ product }) {
  return (
    <Link 
      href={`/productView/${product.id}`} 
      className="group block bg-card border border-muted-border p-3 transition-all duration-300 hover:border-primary-accent shadow-diffused rounded-2xl hover:scale-[1.02] hover:shadow-soft-glow"
    >
      <div className="relative overflow-hidden bg-bg-cool-light aspect-[4/5] rounded-xl">
        {/* Product Image */}
        <img
          src={product.thumbnail}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
        />

        {/* Action Overlay: Brand Sky Blue transparent view pane */}
        <div className="absolute inset-0 bg-primary-accent/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
           <span className="bg-white text-primary-accent px-5 py-2.5 text-xs uppercase tracking-widest font-black rounded-xl shadow-md transition-transform duration-300 transform translate-y-2 group-hover:translate-y-0">
             View Details
           </span>
        </div>

        {/* Currency Tag Badge */}
        <div className="absolute top-2 right-2 bg-white/95 backdrop-blur-md px-2.5 py-1 border border-muted-border rounded-lg shadow-sm">
          <p className="text-primary-accent text-xs font-black tracking-wide">Rs. {product.price}</p>
        </div>
      </div>

      {/* Product Information */}
      <div className="pt-3 pb-1 px-1 text-left">
        <h3 className="font-heading font-black text-sm text-foreground uppercase tracking-wide truncate group-hover:text-primary-accent transition-colors duration-200">
          {product.name}
        </h3>
        
        <div className="mt-2 flex items-center justify-between border-t border-muted-border pt-2">
          <p className="text-[10px] uppercase tracking-wider text-text-secondary font-bold">
            {product.material || "Custom Logo"}
          </p>
          
          {/* Dynamic Highlight badge box */}
          <span className="bg-primary-accent-tint text-primary-accent text-[9px] font-black uppercase px-2 py-0.5 rounded-lg tracking-tight border border-primary-accent/10">
            MOQ 50 PCS
          </span>
        </div>
      </div>
    </Link>
  )
}