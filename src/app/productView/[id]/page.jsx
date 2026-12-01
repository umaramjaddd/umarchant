"use client";

import { useParams } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState, useRef } from "react";
import { fetchProducts } from "@/Redux/Slices/productsSlice";
import Link from "next/link";
import { Icon } from "@iconify/react";
import { appName, appPhone } from "@/constants/appName.";

export default function ProductViewPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { products, loading } = useSelector((state) => state.products);

  const [activeImage, setActiveImage] = useState(null);
  const [isZooming, setIsZooming] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 50, y: 50 });
  const [lensPx, setLensPx] = useState({ x: 0, y: 0 });
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const containerRef = useRef(null);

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

  // Close lightbox on Escape key
  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setLightboxOpen(false);
      if (e.key === "ArrowRight" && imageList.length > 1) {
        const idx = imageList.indexOf(activeImage);
        setActiveImage(imageList[(idx + 1) % imageList.length]);
      }
      if (e.key === "ArrowLeft" && imageList.length > 1) {
        const idx = imageList.indexOf(activeImage);
        setActiveImage(imageList[(idx - 1 + imageList.length) % imageList.length]);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxOpen, activeImage, imageList]);

  const handleMouseMove = (e) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const rawX = e.clientX - rect.left;
    const rawY = e.clientY - rect.top;

    const pctX = Math.max(0, Math.min(100, (rawX / rect.width) * 100));
    const pctY = Math.max(0, Math.min(100, (rawY / rect.height) * 100));

    setZoomPos({ x: pctX, y: pctY });
    setLensPx({ x: rawX, y: rawY });
  };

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
          <p className="font-editorial italic text-2xl text-[color:var(--sf-text-subtle)]">
            Product not found in archive
          </p>
        </div>
      </div>
    );

  const currentSrc = activeImage || product.thumbnail;
  const waMessage = encodeURIComponent(
    `Greetings ${appName}, I am inquiring regarding bulk production specifications for ${product.name}. Could you provide a quotation sheet?`
  );

  return (
    <main className="min-h-screen bg-[var(--sf-bg)] text-[color:var(--sf-text)] pt-10 pb-20 px-6 border-t border-[var(--sf-border)] transition-colors duration-500">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 items-stretch">
        {/* Left: Product Showcase & Image Gallery */}
        <div className="w-full lg:w-3/5 flex flex-col gap-4 relative">
          <div className="relative w-full">
            {/* Main Interactive Image Stage */}
            <div
              ref={containerRef}
              onMouseEnter={() => setIsZooming(true)}
              onMouseLeave={() => setIsZooming(false)}
              onMouseMove={handleMouseMove}
              onClick={() => setLightboxOpen(true)}
              className="relative w-full h-[58vh] lg:h-[76vh] overflow-hidden bg-[var(--sf-surface)] border border-[var(--sf-border)] rounded-2xl shadow-[var(--sf-card-shadow)] cursor-crosshair select-none"
            >
              <img
                src={currentSrc}
                alt={product.name}
                className={`w-full h-full object-contain transition-transform duration-200 ease-out ${
                  isZooming ? "lg:scale-100 scale-[1.8]" : "scale-100"
                }`}
                style={{
                  transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`,
                }}
              />

              {/* Amazon/Alibaba Cursor Reticle Lens (Desktop) */}
              {isZooming && (
                <div
                  aria-hidden="true"
                  className="hidden lg:block absolute w-32 h-32 -translate-x-1/2 -translate-y-1/2 pointer-events-none border-2 border-[var(--sf-text)]/50 bg-white/25 backdrop-blur-[1px] rounded-xl shadow-lg"
                  style={{
                    left: `${lensPx.x}px`,
                    top: `${lensPx.y}px`,
                  }}
                />
              )}

              {/* Subtle Top-Right Hint Pill */}
              <div className="absolute top-3.5 right-3.5 bg-[var(--sf-surface)]/90 backdrop-blur-md border border-[var(--sf-border)] px-3 py-1.5 rounded-full shadow-xs pointer-events-none flex items-center gap-1.5">
                <Icon icon="ri:zoom-in-line" className="text-xs text-[color:var(--sf-text)]" />
                <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-[color:var(--sf-text)]">
                  Hover to Zoom
                </span>
              </div>
            </div>

            <div className="absolute top-0 left-0 w-10 h-10 border-t-2 border-l-2 border-[var(--sf-text)] rounded-tl-2xl pointer-events-none" />

            {/* Desktop Side-by-Side Flyout 2.5x Magnifier Window (Amazon / Alibaba Style) */}
            {isZooming && (
              <div
                aria-hidden="true"
                className="hidden lg:block absolute left-[calc(100%+2rem)] top-0 w-[80%] xl:w-[88%] h-[76vh] z-40 rounded-2xl overflow-hidden bg-[var(--sf-surface)] border border-[var(--sf-border-hover)] shadow-[0_30px_70px_-15px_rgba(0,0,0,0.3)] pointer-events-none"
              >
                <img
                  src={currentSrc}
                  alt={`${product.name} magnified detail`}
                  className="w-full h-full object-contain"
                  style={{
                    transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`,
                    transform: "scale(2.5)",
                  }}
                />
                <div className="absolute bottom-4 left-4 bg-[var(--sf-btn-bg)] text-[color:var(--sf-btn-text)] px-3.5 py-1 rounded-full text-[9px] font-bold uppercase tracking-[0.22em] shadow-md">
                  2.5× Inspection View
                </div>
              </div>
            )}
          </div>

          {/* Thumbnail Strip — Instant Switch on Hover OR Click */}
          {imageList.length > 1 && (
            <div className="grid grid-cols-4 md:grid-cols-5 gap-3 pt-2">
              {imageList.map((imgUrl, index) => {
                const isActive = currentSrc === imgUrl;
                return (
                  <button
                    key={index}
                    type="button"
                    onMouseEnter={() => setActiveImage(imgUrl)}
                    onFocus={() => setActiveImage(imgUrl)}
                    onClick={() => setActiveImage(imgUrl)}
                    className={`relative aspect-square overflow-hidden bg-[var(--sf-surface)] border-2 transition-all duration-200 cursor-pointer rounded-xl ${
                      isActive
                        ? "border-[var(--sf-border-hover)] opacity-100 scale-[0.98] shadow-md"
                        : "border-[var(--sf-border)] opacity-65 hover:opacity-100 hover:border-[var(--sf-text-subtle)]"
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
        <div className="w-full lg:w-2/5 lg:min-h-[76vh] flex flex-col justify-between lg:sticky lg:top-24">
          <div className="mb-8">
            <div className="flex items-center gap-3">
              <span className="w-5 h-[1px] bg-[var(--sf-text)]" />
              <span className="text-[color:var(--sf-text-subtle)] text-[10px] uppercase tracking-[0.28em] font-bold">
                {product.material || "OEM / Private Label Edition"}
              </span>
            </div>

            <h1 className="font-editorial font-bold text-4xl md:text-5xl mt-4 mb-6 tracking-tight text-[color:var(--sf-text)] leading-[1.05]">
              {product.name}
            </h1>

            <div className="w-full h-[1px] bg-[var(--sf-border)] mb-8" />

            <p className="text-[color:var(--sf-text-muted)] text-sm md:text-base leading-relaxed font-sans font-normal">
              {product.description}
            </p>
          </div>

          <div className="flex flex-col gap-3.5">
            <Link
              href={`https://wa.me/${appPhone.replace(/\D/g, "")}?text=${waMessage}`}
              target="_blank"
              className="flex items-center justify-center gap-3 bg-[var(--sf-btn-bg)] hover:bg-[var(--sf-btn-hover)] text-[color:var(--sf-btn-text)] py-4 px-8 transition-all duration-300 shadow-[var(--sf-card-shadow)] rounded-full"
            >
              <Icon icon="ri:whatsapp-line" width="18" />
              <span className="text-[11px] uppercase font-bold tracking-[0.24em]">
                Request Bulk Quotation
              </span>
            </Link>

              <button
              type="button"
              onClick={() => window.history.back()}
              className="flex items-center justify-center gap-2 text-[color:var(--sf-text-muted)] hover:text-[color:var(--sf-text)] transition-colors text-[10px] uppercase tracking-[0.25em] font-bold py-3 cursor-pointer"
            >
              <Icon icon="ri:arrow-left-s-line" width="16" />
              Back to Products
            </button>
          </div>

          <div className="mt-8 p-6 border border-[var(--sf-border)] bg-[var(--sf-surface)] rounded-2xl shadow-sm">
            <h4 className="text-[10px] uppercase tracking-[0.26em] text-[color:var(--sf-text)] font-bold mb-4">
              Factory Guarantees
            </h4>
            <ul className="space-y-3 text-[11px] text-[color:var(--sf-text-muted)] font-semibold tracking-wider uppercase">
              <li className="flex items-center gap-3">
                <Icon icon="ri:shield-check-line" className="text-[color:var(--sf-text)] text-base" />
                100% Verified Quality Assurance
              </li>
              <li className="flex items-center gap-3">
                <Icon icon="ri:global-line" className="text-[color:var(--sf-text)] text-base" />
                Worldwide Shipping &amp; Logistics
              </li>
              <li className="flex items-center gap-3">
                <Icon icon="ri:equalizer-line" className="text-[color:var(--sf-text)] text-base" />
                Custom Sublimation &amp; OEM Tooling
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox Modal on Click */}
      {lightboxOpen && (
        <div
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-6"
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close Preview"
            className="absolute top-6 right-6 w-11 h-11 rounded-full bg-white text-black flex items-center justify-center shadow-lg hover:scale-105 transition cursor-pointer"
          >
            <Icon icon="ri:close-line" width="22" />
          </button>

          <img
            src={currentSrc}
            alt={product.name}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[85vh] max-w-[90vw] object-contain rounded-xl shadow-2xl bg-white p-2"
          />

          {imageList.length > 1 && (
            <div
              onClick={(e) => e.stopPropagation()}
              className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2.5 bg-white/95 px-4 py-2 rounded-full shadow-xl"
            >
              {imageList.map((imgUrl, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveImage(imgUrl)}
                  className={`w-10 h-10 rounded-lg overflow-hidden border-2 transition cursor-pointer ${
                    currentSrc === imgUrl ? "border-black scale-105" : "border-zinc-300 opacity-60 hover:opacity-100"
                  }`}
                >
                  <img src={imgUrl} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </main>
  );
}
