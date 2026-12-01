"use client";

import { useParams } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { fetchProducts } from "@/Redux/Slices/productsSlice";
import Link from "next/link";
import { Icon } from "@iconify/react";
import { appName, appPhone } from "@/constants/appName.";

export default function ProductViewPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { products, loading } = useSelector((state) => state.products);

  const [activeImage, setActiveImage] = useState(null);

  const product = products.find((p) => p.id === Number(id));

  const imageList = product
    ? [product.thumbnail, ...(product.images || [])].filter(Boolean)
    : [];

  useEffect(() => {
    if (imageList.length > 0) {
      setActiveImage(imageList[0]);
    }
  }, [product]);

  useEffect(() => {
    if (products.length === 0) {
      dispatch(fetchProducts());
    }
  }, [dispatch, products.length]);

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--sf-bg)]">
        <div className="w-10 h-10 border-2 border-[var(--sf-text)] border-t-transparent rounded-full animate-spin" />
      </div>
    );

  if (!product)
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--sf-bg)] border-t border-[var(--sf-border)]">
        <div className="text-center">
          <p className="font-editorial italic text-2xl text-[var(--sf-text-subtle)]">
            Product not found in archive
          </p>
        </div>
      </div>
    );

  const waMessage = encodeURIComponent(
    `Greetings ${appName}, I am inquiring regarding bulk production specifications for ${product.name}. Could you provide a quotation sheet?`
  );

  return (
    <main className="min-h-screen bg-[var(--sf-bg)] text-[var(--sf-text)] pt-10 pb-20 px-6 border-t border-[var(--sf-border)] transition-colors duration-500">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 items-stretch">
        {/* Left: Product Showcase & Image Gallery */}
        <div className="w-full lg:w-3/5 flex flex-col gap-4">
          <div className="relative group w-full">
            <div className="relative w-full h-[60vh] lg:h-[78vh] overflow-hidden bg-[var(--sf-surface)] border border-[var(--sf-border)] rounded-2xl shadow-[var(--sf-card-shadow)]">
              <img
                src={activeImage || product.thumbnail}
                alt={product.name}
                className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-[1.02]"
              />
            </div>
            <div className="absolute top-0 left-0 w-10 h-10 border-t-2 border-l-2 border-[var(--sf-text)] rounded-tl-2xl pointer-events-none" />
          </div>

          {imageList.length > 1 && (
            <div className="grid grid-cols-4 md:grid-cols-5 gap-3 pt-2">
              {imageList.map((imgUrl, index) => {
                const isActive = activeImage === imgUrl;
                return (
                  <button
                    key={index}
                    onClick={() => setActiveImage(imgUrl)}
                    className={`relative aspect-square overflow-hidden bg-[var(--sf-surface)] border transition-all duration-300 cursor-pointer rounded-xl ${
                      isActive
                        ? "border-[var(--sf-border-hover)] opacity-100 scale-[0.98] shadow-sm"
                        : "border-[var(--sf-border)] opacity-60 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={imgUrl}
                      alt={`${product.name} view ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Right: Technical Product Specifications */}
        <div className="w-full lg:w-2/5 lg:min-h-[78vh] flex flex-col justify-between lg:sticky lg:top-24">
          <div className="mb-8">
            <div className="flex items-center gap-3">
              <span className="w-5 h-[1px] bg-[var(--sf-text)]" />
              <span className="text-[var(--sf-text-subtle)] text-[10px] uppercase tracking-[0.28em] font-semibold">
                {product.material || "OEM / Private Label Edition"}
              </span>
            </div>

            <h1 className="font-editorial font-semibold text-4xl md:text-5xl mt-4 mb-6 tracking-tight text-[var(--sf-text)] leading-[1.05]">
              {product.name}
            </h1>

            <div className="flex items-center gap-4 mb-8">
              <span className="font-editorial italic text-3xl font-semibold text-[var(--sf-text)]">
                PKR {product.price}
              </span>
              <span className="text-[10px] uppercase tracking-[0.22em] text-[var(--sf-btn-text)] font-semibold px-3.5 py-1 bg-[var(--sf-btn-bg)] rounded-full">
                MOQ 50 PCS
              </span>
            </div>

            <div className="w-full h-[1px] bg-[var(--sf-border)] mb-8" />

            <p className="text-[color:var(--sf-text-muted)] text-sm md:text-base leading-relaxed font-sans font-normal">
              {product.description}
            </p>
          </div>

          <div className="flex flex-col gap-3.5">
            <Link
              href={`https://wa.me/${appPhone.replace(/\D/g, "")}?text=${waMessage}`}
              target="_blank"
              className="flex items-center justify-center gap-3 bg-[var(--sf-btn-bg)] hover:bg-[var(--sf-btn-hover)] text-[var(--sf-btn-text)] py-4 px-8 transition-all duration-300 shadow-[var(--sf-card-shadow)] rounded-full"
            >
              <Icon icon="ri:whatsapp-line" width="18" />
              <span className="text-[11px] uppercase font-bold tracking-[0.24em]">
                Request Bulk Quotation
              </span>
            </Link>

            <button
              onClick={() => window.history.back()}
              className="flex items-center justify-center gap-2 text-[var(--sf-text-muted)] hover:text-[var(--sf-text)] transition-colors text-[10px] uppercase tracking-[0.25em] font-semibold py-3 cursor-pointer"
            >
              <Icon icon="ri:arrow-left-s-line" width="16" />
              Back to Archive
            </button>
          </div>

          <div className="mt-8 p-6 border border-[var(--sf-border)] bg-[var(--sf-surface)] rounded-2xl shadow-sm">
            <h4 className="text-[10px] uppercase tracking-[0.26em] text-[var(--sf-text)] font-bold mb-4">
              Atelier Guarantees
            </h4>
            <ul className="space-y-3 text-[11px] text-[var(--sf-text-muted)] font-medium tracking-wider uppercase">
              <li className="flex items-center gap-3">
                <Icon icon="ri:shield-check-line" className="text-[var(--sf-text)] text-base" />
                100% Verified Quality Assurance
              </li>
              <li className="flex items-center gap-3">
                <Icon icon="ri:global-line" className="text-[var(--sf-text)] text-base" />
                Worldwide Shipping &amp; Logistics
              </li>
              <li className="flex items-center gap-3">
                <Icon icon="ri:equalizer-line" className="text-[var(--sf-text)] text-base" />
                Custom Sublimation &amp; OEM Tooling
              </li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}
