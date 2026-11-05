"use client";

import { useState } from "react";
import { Icon } from "@iconify/react";
import { updateProduct } from "@/api/adminAPI";

export default function InlineProductEditor({
  product,
  subCategories,
  onCancel,
  onSaveSuccess,
}) {
  const [formData, setFormData] = useState({
    name: product.name || "",
    description: product.description || "",
    price: product.price || "",
    material: product.material || "",
    sub_category_id: product.sub_category_id || "",
    thumbnail: product.thumbnail || "",
    images: Array.isArray(product.images) ? [...product.images] : [],
  });

  // Staged File Hooks for Storage Upload
  const [thumbnailFile, setThumbnailFile] = useState(null);
  const [otherImageFiles, setOtherImageFiles] = useState([]);

  // Input Mode Switches ('url' default or 'file')
  const [thumbnailMode, setThumbnailMode] = useState("url");
  const [otherImagesMode, setOtherImagesMode] = useState("url");

  // Auxiliary input state for typing/pasting direct links
  const [newImageUrl, setNewImageUrl] = useState("");

  // Alibaba Auto-Fetch state
  const [alibabaUrl, setAlibabaUrl] = useState("");
  const [isFetchingAlibaba, setIsFetchingAlibaba] = useState(false);
  const [alibabaStatus, setAlibabaStatus] = useState(null);

  // Submission status
  const [status, setStatus] = useState(null);

  // Quick search on Alibaba using product name in a new tab
  const handleSearchAlibaba = () => {
    const query = (formData.name || product.name || "").trim();
    if (!query) {
      return alert("Please enter a Piece Title first so we can search for it on Alibaba.");
    }
    const searchUrl = `https://www.alibaba.com/trade/search?SearchText=${encodeURIComponent(query)}`;
    window.open(searchUrl, "_blank", "noopener,noreferrer");
  };

  // Execute extraction with a specific URL
  const executeFetch = async (targetUrl) => {
    if (!targetUrl || !targetUrl.trim()) {
      return alert("Please enter an Alibaba product URL.");
    }

    setIsFetchingAlibaba(true);
    setAlibabaStatus(null);

    try {
      const res = await fetch("/api/fetch-alibaba", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: targetUrl.trim() }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || "Failed to extract Alibaba images.");
      }

      // Replace thumbnail and replace old other images with freshly fetched images
      setFormData((prev) => ({
        ...prev,
        name: prev.name || data.title || "",
        thumbnail: data.thumbnail || prev.thumbnail,
        images: data.otherImages || [],
      }));

      // Clear any staged local files to prevent old files from lingering
      setOtherImageFiles([]);
      setThumbnailFile(null);

      setThumbnailMode("url");
      setOtherImagesMode("url");

      setAlibabaStatus({
        type: "success",
        message: `Imported thumbnail + ${data.otherImages?.length || 0} gallery images!`,
      });
    } catch (err) {
      console.error("Alibaba fetch error:", err);
      setAlibabaStatus({
        type: "error",
        message: err.message || "Failed to fetch images from Alibaba.",
      });
    } finally {
      setIsFetchingAlibaba(false);
    }
  };

  // All-in-one: Auto-Find 1st match and import images directly
  const handleAutoFetch1st = async () => {
    // 1. Check if clipboard already holds an Alibaba product link
    try {
      const clipboardText = (await navigator.clipboard.readText() || "").trim();
      if (clipboardText.includes("alibaba.com")) {
        setAlibabaUrl(clipboardText);
        await executeFetch(clipboardText);
        return;
      }
    } catch {
      // ignore clipboard access rejection
    }

    const query = (formData.name || product.name || "").trim();
    if (!query) {
      return alert("Please enter a Piece Title first so we can search Alibaba.");
    }

    // 2. Open search tab in browser (where user is verified)
    handleSearchAlibaba();
    setAlibabaStatus({
      type: "info",
      message: "Search tab opened! Right-click 1st product → 'Copy link address' → Click 'Paste & Fetch'.",
    });
  };

  // 1-Click Clipboard Paste & Fetch
  const handlePasteAndFetch = async () => {
    try {
      const text = await navigator.clipboard.readText();
      const clean = (text || "").trim();
      if (!clean) {
        return alert("Clipboard is empty! Right-click an Alibaba product in your search tab, click 'Copy link address', then click Paste & Fetch.");
      }
      setAlibabaUrl(clean);
      await executeFetch(clean);
    } catch (err) {
      console.warn("Clipboard access denied:", err);
      if (alibabaUrl.trim()) {
        await executeFetch(alibabaUrl);
      } else {
        alert("Please paste your copied Alibaba link into the box using Ctrl+V and click Fetch.");
      }
    }
  };

  // Handle Multi-file attachment queue selections
  const handleOtherImagesChange = (e) => {
    if (e.target.files) {
      const filesArray = Array.from(e.target.files);
      setOtherImageFiles((prev) => [...prev, ...filesArray]);
    }
  };

  // Remove local file from staging queue
  const removeQueuedFile = (indexToRemove) => {
    setOtherImageFiles((prev) => prev.filter((_, idx) => idx !== indexToRemove));
  };

  // Append one or multiple direct URLs
  const handleAddImageUrl = () => {
    if (!newImageUrl || !newImageUrl.trim()) return;

    const urls = newImageUrl
      .split(/[\n,]+/)
      .map((u) => u.trim())
      .filter((u) => u.length > 0);

    if (urls.length === 0) return;

    setFormData((prev) => ({
      ...prev,
      images: [...(prev.images || []), ...urls],
    }));
    setNewImageUrl("");
  };

  // Remove an image link from the product gallery by index
  const removeImage = (indexToRemove) => {
    setFormData((prev) => ({
      ...prev,
      images: (prev.images || []).filter((_, idx) => idx !== indexToRemove),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.price || !formData.sub_category_id) {
      return alert("Please map all mandatory field metadata specs.");
    }

    const hasThumbnail =
      (thumbnailMode === "url" && formData.thumbnail && formData.thumbnail.trim()) ||
      (thumbnailMode === "file" && thumbnailFile) ||
      formData.thumbnail;

    if (!hasThumbnail) {
      return alert("A primary layout showcase image thumbnail is required.");
    }

    setStatus("loading");
    try {
      const activeThumbFile = thumbnailMode === "file" ? thumbnailFile : null;
      await updateProduct(product.id, formData, activeThumbFile, otherImageFiles);
      setStatus("success");
      onSaveSuccess();
    } catch (error) {
      console.error("Inline Editor Update Defect:", error);
      setStatus("error");
      alert("Relational mutation run error occurred.");
    }
  };

  return (
    <div className="w-full bg-white border-2 border-primary-accent/40 shadow-soft-glow rounded-2xl p-6 space-y-6 text-text-secondary animate-in fade-in duration-200">
      {/* Header bar */}
      <div className="flex flex-wrap items-center justify-between border-b border-muted-border/80 pb-3 gap-2">
        <div className="flex items-center gap-2.5 text-primary-accent">
          <div className="w-7 h-7 rounded-lg bg-primary-accent/10 flex items-center justify-center">
            <Icon icon="ri:edit-2-line" className="text-base text-primary-accent" />
          </div>
          <h3 className="font-heading font-black text-sm uppercase tracking-widest text-foreground">
            Inline Editor: <span className="text-primary-accent">{product.name}</span>
            <span className="text-text-secondary font-mono text-xs font-normal ml-2">
              [ID #{product.id}]
            </span>
          </h3>
        </div>

        <button
          type="button"
          onClick={onCancel}
          className="text-xs uppercase tracking-wider text-text-secondary hover:text-foreground border border-muted-border px-3.5 py-1.5 bg-bg-cool-light hover:bg-muted-border/40 rounded-xl transition-all cursor-pointer flex items-center gap-1 font-bold"
        >
          <Icon icon="ri:close-line" className="text-sm" />
          Cancel
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* --- ALIBABA AUTO-IMPORT SECTION --- */}
        <div className="bg-bg-cool-light p-4 rounded-xl border border-amber-500/20 shadow-sm space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-md bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center text-white text-xs shadow-sm flex-shrink-0">
                <Icon icon="ri:magic-line" />
              </div>
              <div>
                <h4 className="text-[11px] font-bold uppercase tracking-wider text-foreground">
                  Auto-Import From Alibaba Link
                </h4>
                <p className="text-[10px] text-text-secondary">
                  Paste Alibaba product URL to fetch & populate thumbnail & 2 gallery images.
                </p>
              </div>
            </div>

            {alibabaStatus?.message && (
              <span
                className={`text-[10px] px-2.5 py-1 rounded-lg font-bold flex items-center gap-1 ${
                  alibabaStatus.type === "success"
                    ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                    : alibabaStatus.type === "info"
                    ? "bg-amber-50 text-amber-800 border border-amber-300"
                    : "bg-rose-50 text-rose-700 border border-rose-200"
                }`}
              >
                <Icon
                  icon={
                    alibabaStatus.type === "success"
                      ? "ri:checkbox-circle-line"
                      : alibabaStatus.type === "info"
                      ? "ri:information-line"
                      : "ri:error-warning-line"
                  }
                />
                {alibabaStatus.message}
              </span>
            )}
          </div>

          <div className="flex flex-col md:flex-row gap-2">
            <div className="relative flex-1">
              <input
                type="url"
                placeholder="Paste Alibaba link (e.g. alibaba.com/product-detail/...) or use quick buttons..."
                value={alibabaUrl}
                onChange={(e) => setAlibabaUrl(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    executeFetch(alibabaUrl);
                  }
                }}
                disabled={isFetchingAlibaba}
                className="w-full bg-white border border-muted-border pl-9 pr-4 py-2 rounded-xl text-foreground text-xs focus:border-amber-500 focus:ring-2 focus:ring-amber-500/30 outline-none transition-all duration-200 disabled:opacity-50"
              />
              <Icon
                icon="ri:global-line"
                className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary text-xs pointer-events-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {/* Step 1: Find in Alibaba */}
              <button
                type="button"
                onClick={handleSearchAlibaba}
                className="px-3.5 py-2 bg-white hover:bg-bg-cool-light text-foreground border border-muted-border hover:border-amber-500 text-[10px] font-bold uppercase tracking-wider rounded-xl transition-all duration-200 flex items-center justify-center gap-1.5 cursor-pointer shadow-sm flex-shrink-0"
                title="Search Alibaba for this product name in a new tab"
              >
                <Icon icon="ri:search-line" className="text-amber-500 text-xs" />
                <span>1. Find in Alibaba</span>
                <Icon icon="ri:external-link-line" className="text-text-secondary text-[10px]" />
              </button>

              {/* Step 2: 1-Click Clipboard Paste & Fetch */}
              <button
                type="button"
                onClick={handlePasteAndFetch}
                disabled={isFetchingAlibaba}
                className="px-3.5 py-2 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white text-[10px] font-black uppercase tracking-wider rounded-xl transition-all duration-200 flex items-center justify-center gap-1.5 disabled:opacity-50 shadow-md border-0 cursor-pointer flex-shrink-0"
                title="Paste link directly from your clipboard and fetch images in 1 click"
              >
                {isFetchingAlibaba ? (
                  <Icon icon="ri:loader-4-line" className="animate-spin text-xs" />
                ) : (
                  <Icon icon="ri:clipboard-line" className="text-xs" />
                )}
                <span>2. Paste & Fetch</span>
              </button>

              {/* Manual Fetch from entered URL */}
              <button
                type="button"
                onClick={() => executeFetch(alibabaUrl)}
                disabled={isFetchingAlibaba || !alibabaUrl.trim()}
                className="px-3 py-2 bg-bg-cool-light hover:bg-muted-border/60 text-text-secondary hover:text-foreground border border-muted-border text-[10px] font-bold uppercase tracking-wider rounded-xl transition-all duration-200 flex items-center justify-center gap-1 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer flex-shrink-0"
                title="Fetch images from the link in the input box"
              >
                <Icon icon="ri:download-cloud-2-line" className="text-xs" />
                <span>Fetch</span>
              </button>
            </div>
          </div>
        </div>

        {/* --- PRODUCT DATA FIELDS ROW 1 --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-1.5">
            <label className="text-[10px] uppercase tracking-[0.25em] text-text-secondary font-bold">
              Piece Title
            </label>
            <input
              type="text"
              required
              className="w-full bg-bg-cool-light border border-muted-border px-3.5 py-2.5 rounded-xl text-foreground text-xs focus:border-primary-accent focus:ring-2 focus:ring-primary-accent/50 outline-none transition-all duration-200"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] uppercase tracking-[0.25em] text-text-secondary font-bold">
              Price Value (PKR)
            </label>
            <input
              type="number"
              required
              className="w-full bg-bg-cool-light border border-muted-border px-3.5 py-2.5 rounded-xl text-foreground text-xs focus:border-primary-accent focus:ring-2 focus:ring-primary-accent/50 outline-none transition-all duration-200"
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: e.target.value })}
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] uppercase tracking-[0.25em] text-text-secondary font-bold">
              Material Composition
            </label>
            <input
              type="text"
              className="w-full bg-bg-cool-light border border-muted-border px-3.5 py-2.5 rounded-xl text-foreground text-xs focus:border-primary-accent focus:ring-2 focus:ring-primary-accent/50 outline-none transition-all duration-200"
              value={formData.material}
              onChange={(e) => setFormData({ ...formData, material: e.target.value })}
            />
          </div>
        </div>

        {/* --- PRODUCT DATA FIELDS ROW 2 --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-1.5">
            <label className="text-[10px] uppercase tracking-[0.25em] text-text-secondary font-bold">
              Sub-Category Scope
            </label>
            <div className="relative">
              <select
                required
                className="w-full bg-bg-cool-light border border-muted-border px-3.5 py-2.5 rounded-xl text-foreground text-xs focus:border-primary-accent focus:ring-2 focus:ring-primary-accent/50 outline-none appearance-none cursor-pointer"
                value={formData.sub_category_id}
                onChange={(e) =>
                  setFormData({ ...formData, sub_category_id: e.target.value })
                }
              >
                <option value="">Select Sub-Category Line...</option>
                {subCategories?.map((sub) => (
                  <option key={sub.id} value={sub.id}>
                    {sub.name.toUpperCase()}
                  </option>
                ))}
              </select>
              <Icon
                icon="ri:arrow-down-s-line"
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-text-secondary pointer-events-none text-xs"
              />
            </div>
          </div>

          <div className="space-y-1.5 md:col-span-2">
            <label className="text-[10px] uppercase tracking-[0.25em] text-text-secondary font-bold">
              Description Context Narrative
            </label>
            <input
              type="text"
              className="w-full bg-bg-cool-light border border-muted-border px-3.5 py-2.5 rounded-xl text-foreground text-xs focus:border-primary-accent focus:ring-2 focus:ring-primary-accent/50 outline-none transition-all duration-200"
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
            />
          </div>
        </div>

        {/* --- ASSET MANAGEMENT ROW --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Primary Thumbnail Block */}
          <div className="p-4 border border-dashed border-muted-border bg-bg-cool-light/50 rounded-xl flex flex-col justify-between space-y-3">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                <label className="text-[10px] uppercase tracking-[0.25em] text-primary-accent font-bold">
                  Primary Thumbnail
                </label>

                {/* Switch between Direct Link & Choose File */}
                <div className="flex items-center gap-1 bg-white p-1 rounded-xl border border-muted-border">
                  <button
                    type="button"
                    onClick={() => setThumbnailMode("url")}
                    className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[9px] font-bold uppercase tracking-wider transition-all cursor-pointer border-0 ${
                      thumbnailMode === "url"
                        ? "bg-bg-cool-light text-primary-accent shadow-sm border border-muted-border/80 font-black"
                        : "text-text-secondary hover:text-foreground bg-transparent"
                    }`}
                  >
                    <Icon icon="ri:link-m" className="text-xs" />
                    Direct Link
                  </button>
                  <button
                    type="button"
                    onClick={() => setThumbnailMode("file")}
                    className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[9px] font-bold uppercase tracking-wider transition-all cursor-pointer border-0 ${
                      thumbnailMode === "file"
                        ? "bg-bg-cool-light text-primary-accent shadow-sm border border-muted-border/80 font-black"
                        : "text-text-secondary hover:text-foreground bg-transparent"
                    }`}
                  >
                    <Icon icon="ri:upload-cloud-2-line" className="text-xs" />
                    Choose File
                  </button>
                </div>
              </div>

              {thumbnailMode === "url" ? (
                <div className="space-y-2.5">
                  <div className="relative">
                    <input
                      type="url"
                      placeholder="Enter direct image URL (https://...)"
                      value={formData.thumbnail || ""}
                      onChange={(e) =>
                        setFormData({ ...formData, thumbnail: e.target.value })
                      }
                      className="w-full bg-white border border-muted-border pl-8 pr-4 py-2 rounded-xl text-foreground text-xs focus:border-primary-accent focus:ring-2 focus:ring-primary-accent/50 outline-none transition-all duration-200"
                    />
                    <Icon
                      icon="ri:link-m"
                      className="absolute left-2.5 top-1/2 -translate-y-1/2 text-text-secondary text-xs pointer-events-none"
                    />
                  </div>

                  {formData.thumbnail && (
                    <div className="flex items-center justify-between gap-3 bg-white p-2 border border-muted-border rounded-xl">
                      <div className="flex items-center gap-2.5 overflow-hidden">
                        <img
                          src={formData.thumbnail}
                          alt="Thumbnail Preview"
                          onError={(e) => {
                            e.currentTarget.style.display = "none";
                          }}
                          className="w-9 h-11 object-cover rounded border border-muted-border flex-shrink-0 bg-bg-cool-light"
                        />
                        <div className="min-w-0">
                          <span className="block text-[10px] font-bold text-foreground truncate max-w-xs">
                            {formData.thumbnail}
                          </span>
                          <span className="text-[9px] text-emerald-600 flex items-center gap-1">
                            <Icon icon="ri:checkbox-circle-line" /> Direct Link Active
                          </span>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, thumbnail: "" })}
                        className="text-text-secondary hover:text-rose-500 p-1 border-0 bg-transparent cursor-pointer transition-colors"
                        title="Clear URL"
                      >
                        <Icon icon="ri:close-line" width="14" />
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="space-y-2.5">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setThumbnailFile(e.target.files?.[0] || null)}
                    className="w-full text-xs text-text-secondary file:mr-3 file:py-1.5 file:px-3 file:border-0 file:bg-white file:text-text-secondary hover:file:bg-muted-border cursor-pointer file:rounded-lg"
                  />

                  {formData.thumbnail && !thumbnailFile && (
                    <div className="flex items-center gap-2.5 bg-white p-2 border border-muted-border rounded-xl">
                      <img
                        src={formData.thumbnail}
                        alt=""
                        className="w-9 h-11 object-cover rounded border border-muted-border"
                      />
                      <span className="text-[10px] text-text-secondary italic truncate">
                        Active Profile asset linked online
                      </span>
                    </div>
                  )}

                  {thumbnailFile && (
                    <p className="text-[10px] text-emerald-600 flex items-center gap-1 font-bold">
                      <Icon icon="ri:checkbox-circle-line" /> Staged Target Override:{" "}
                      {thumbnailFile.name}
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Auxiliary Gallery Block */}
          <div className="p-4 border border-dashed border-muted-border bg-bg-cool-light/50 rounded-xl flex flex-col justify-between space-y-3">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.25em] text-primary-accent font-bold">
                    Gallery Sub-Images
                  </label>
                  <span className="block text-[9px] text-text-secondary mt-0.5">
                    Supplemental structural views.
                  </span>
                </div>

                {/* Switch between Direct Link & Choose File */}
                <div className="flex items-center gap-1 bg-white p-1 rounded-xl border border-muted-border">
                  <button
                    type="button"
                    onClick={() => setOtherImagesMode("url")}
                    className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[9px] font-bold uppercase tracking-wider transition-all cursor-pointer border-0 ${
                      otherImagesMode === "url"
                        ? "bg-bg-cool-light text-primary-accent shadow-sm border border-muted-border/80 font-black"
                        : "text-text-secondary hover:text-foreground bg-transparent"
                    }`}
                  >
                    <Icon icon="ri:link-m" className="text-xs" />
                    Direct Link
                  </button>
                  <button
                    type="button"
                    onClick={() => setOtherImagesMode("file")}
                    className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[9px] font-bold uppercase tracking-wider transition-all cursor-pointer border-0 ${
                      otherImagesMode === "file"
                        ? "bg-bg-cool-light text-primary-accent shadow-sm border border-muted-border/80 font-black"
                        : "text-text-secondary hover:text-foreground bg-transparent"
                    }`}
                  >
                    <Icon icon="ri:upload-cloud-2-line" className="text-xs" />
                    Choose File
                  </button>
                </div>
              </div>

              {otherImagesMode === "url" ? (
                <div className="space-y-2.5">
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <input
                        type="url"
                        placeholder="Paste image URL & press Enter"
                        value={newImageUrl}
                        onChange={(e) => setNewImageUrl(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            e.preventDefault();
                            handleAddImageUrl();
                          }
                        }}
                        className="w-full bg-white border border-muted-border pl-8 pr-4 py-2 rounded-xl text-foreground text-xs focus:border-primary-accent focus:ring-2 focus:ring-primary-accent/50 outline-none transition-all duration-200"
                      />
                      <Icon
                        icon="ri:link-m"
                        className="absolute left-2.5 top-1/2 -translate-y-1/2 text-text-secondary text-xs pointer-events-none"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={handleAddImageUrl}
                      className="px-3.5 py-2 bg-primary-accent hover:bg-primary-accent-hover text-white text-[10px] font-bold uppercase tracking-wider rounded-xl transition-all flex items-center gap-1 cursor-pointer border-0 shadow-sm"
                    >
                      <Icon icon="ri:add-line" />
                      Add
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-2.5">
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleOtherImagesChange}
                    className="w-full text-xs text-text-secondary file:mr-3 file:py-1.5 file:px-3 file:border-0 file:bg-white file:text-text-secondary hover:file:bg-muted-border cursor-pointer file:rounded-lg"
                  />
                </div>
              )}

              {/* Live Image deck in editor */}
              {formData.images && formData.images.length > 0 && (
                <div className="mt-3 border-t border-muted-border pt-2.5">
                  <span className="block text-[9px] uppercase tracking-[0.2em] text-text-secondary mb-1.5 font-mono">
                    Gallery Deck ({formData.images.length}):
                  </span>
                  <div className="flex flex-wrap gap-2 max-h-24 overflow-y-auto p-1">
                    {formData.images.map((url, idx) => (
                      <div
                        key={idx}
                        className="relative group/img w-11 h-13 bg-white border border-muted-border rounded-lg overflow-hidden shadow-sm"
                      >
                        <img
                          src={url}
                          alt=""
                          onError={(e) => {
                            e.currentTarget.style.opacity = "0.3";
                          }}
                          className="w-full h-full object-cover"
                        />
                        {/* Number badge like 1), 2) */}
                        <span className="absolute top-0.5 left-0.5 bg-slate-900/85 text-white text-[8px] font-mono font-bold px-1 rounded shadow pointer-events-none">
                          {idx + 1})
                        </span>
                        <button
                          type="button"
                          onClick={() => removeImage(idx)}
                          title="Remove image"
                          className="absolute inset-0 bg-rose-600/95 text-white flex items-center justify-center opacity-0 group-hover/img:opacity-100 transition-opacity border-0 cursor-pointer"
                        >
                          <Icon icon="ri:delete-bin-line" width="12" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Staged file indicators */}
              {otherImageFiles.length > 0 && (
                <div className="mt-3 border-t border-muted-border pt-2.5">
                  <span className="block text-[9px] uppercase tracking-[0.2em] text-text-secondary mb-1.5 font-mono">
                    Staged Files ({otherImageFiles.length}):
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 max-h-20 overflow-y-auto pr-1">
                    {otherImageFiles.map((file, idx) => (
                      <div
                        key={idx}
                        className="flex justify-between items-center text-[10px] bg-white p-1.5 border border-muted-border rounded-lg"
                      >
                        <span className="truncate pr-1 text-text-secondary">{file.name}</span>
                        <button
                          type="button"
                          onClick={() => removeQueuedFile(idx)}
                          className="text-rose-500 hover:text-rose-600 border-0 bg-transparent cursor-pointer"
                        >
                          <Icon icon="ri:close-circle-line" width="14" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* --- FORM ACTION BUTTONS --- */}
        <div className="flex items-center justify-end gap-3 pt-2 border-t border-muted-border/80">
          <button
            type="button"
            onClick={onCancel}
            className="px-5 py-2.5 text-xs uppercase font-bold tracking-wider text-text-secondary hover:text-foreground bg-bg-cool-light hover:bg-muted-border/50 border border-muted-border rounded-xl transition-all cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={status === "loading"}
            className="px-6 py-2.5 bg-brand-gradient hover:scale-[1.02] hover:shadow-soft-glow text-[10px] uppercase font-black tracking-[0.25em] text-white transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 shadow-md rounded-xl border-0 cursor-pointer"
          >
            {status === "loading" ? (
              <Icon icon="ri:loader-4-line" className="animate-spin text-sm" />
            ) : (
              <Icon icon="ri:checkbox-circle-line" className="text-sm" />
            )}
            Update Product Profile
          </button>
        </div>
      </form>
    </div>
  );
}

