"use client";

import { useState, useEffect, useMemo, Fragment } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Icon } from "@iconify/react";
import { addProduct, deleteProduct } from "@/api/adminAPI";
import { fetchProducts } from "../../Redux/Slices/productsSlice";
import InlineProductEditor from "./InlineProductEditor";

export default function ProductTab() {
  const dispatch = useDispatch();

  const { subCategories } = useSelector((state) => state.admin);
  const { products, loading } = useSelector((state) => state.products);

  const [hasMounted, setHasMounted] = useState(false);
  const [status, setStatus] = useState(null);
  
  // Track which product is currently being edited inline
  const [editingId, setEditingId] = useState(null);

  // Sorting state for manifest table (default: Oldest/ID ascending so items never jump around when edited)
  const [sortBy, setSortBy] = useState("id-asc");

  // Predictable, fixed sorted products
  const sortedProducts = useMemo(() => {
    if (!products) return [];
    const list = [...products];
    if (sortBy === "id-asc") {
      return list.sort((a, b) => Number(a.id) - Number(b.id));
    } else if (sortBy === "id-desc") {
      return list.sort((a, b) => Number(b.id) - Number(a.id));
    } else if (sortBy === "name-asc") {
      return list.sort((a, b) => (a.name || "").localeCompare(b.name || ""));
    }
    return list;
  }, [products, sortBy]);

  // Collapsible toggle for top Product Forge
  const [isForgeOpen, setIsForgeOpen] = useState(true);

  // Form Management State (for adding new products in Product Forge)
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    material: "",
    sub_category_id: "",
    thumbnail: "", // Direct link URL
    images: [],    // Array of direct link URLs
  });

  // Staged File Hooks for Storage Engine Upload loops
  const [thumbnailFile, setThumbnailFile] = useState(null);
  const [otherImageFiles, setOtherImageFiles] = useState([]);

  // Input Mode Switches ('url' is default as requested, or 'file')
  const [thumbnailMode, setThumbnailMode] = useState("url");
  const [otherImagesMode, setOtherImagesMode] = useState("url");

  // Auxiliary input state for typing/pasting direct links
  const [newImageUrl, setNewImageUrl] = useState("");

  // Alibaba Auto-Fetch state
  const [alibabaUrl, setAlibabaUrl] = useState("");
  const [isFetchingAlibaba, setIsFetchingAlibaba] = useState(false);
  const [alibabaStatus, setAlibabaStatus] = useState(null);

  useEffect(() => {
    setHasMounted(true);
    if (!products || products.length === 0) {
      dispatch(fetchProducts());
    }
  }, [dispatch, products?.length]);

  // Quick search on Alibaba using product name in a new tab
  const handleSearchAlibaba = () => {
    const query = (formData.name || "").trim();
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
      // ignore clipboard permission error
    }

    const query = (formData.name || "").trim();
    if (!query) {
      return alert("Please enter a Piece Title first so we can search Alibaba.");
    }

    // 2. Open search tab in browser (where user is human verified)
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

  // Remove fresh local file from staging queue before submission
  const removeQueuedFile = (indexToRemove) => {
    setOtherImageFiles((prev) => prev.filter((_, idx) => idx !== indexToRemove));
  };

  // Append one or multiple direct URLs (supports comma or newline separation)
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

  // Remove an image link from the product gallery deck by index
  const removeImage = (indexToRemove) => {
    setFormData((prev) => ({
      ...prev,
      images: (prev.images || []).filter((_, idx) => idx !== indexToRemove)
    }));
  };

  // Reset form status configurations to baseline
  const resetWorkbench = () => {
    setFormData({
      name: "",
      description: "",
      price: "",
      material: "",
      sub_category_id: "",
      thumbnail: "",
      images: []
    });
    setThumbnailFile(null);
    setOtherImageFiles([]);
    setThumbnailMode("url");
    setOtherImagesMode("url");
    setNewImageUrl("");
    setAlibabaUrl("");
    setAlibabaStatus(null);
    setStatus(null);
  };

  const getSubCategoryLabel = (subId) => {
    if (!subCategories || subCategories.length === 0) return "---";
    const sub = subCategories.find((s) => s.id === Number(subId));
    return sub ? sub.name : "Unassigned Specialty";
  };

  // Submit new product creation from Product Forge
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.price || !formData.sub_category_id) {
      return alert("Please map all mandatory field metadata specs.");
    }

    const hasThumbnail =
      (thumbnailMode === "url" && formData.thumbnail && formData.thumbnail.trim()) ||
      (thumbnailMode === "file" && thumbnailFile);

    if (!hasThumbnail) {
      return alert(
        thumbnailMode === "url"
          ? "A primary layout showcase image thumbnail direct link is required."
          : "A primary layout showcase image thumbnail file is required."
      );
    }

    setStatus("loading");
    try {
      const activeThumbFile = thumbnailMode === "file" ? thumbnailFile : null;
      await addProduct(formData, activeThumbFile, otherImageFiles);
      setStatus("success");
      resetWorkbench();
      dispatch(fetchProducts());
    } catch (error) {
      console.error("Workbench Form Action Runtime Defect:", error);
      setStatus("error");
      alert("Relational mutation run error occurred.");
    }
  };

  const handleDeleteClick = async (id, name) => {
    if (!window.confirm(`Are you sure you want to completely erase "${name}"?`)) return;
    try {
      await deleteProduct(id);
      if (editingId === id) setEditingId(null);
      dispatch(fetchProducts());
    } catch (error) {
      console.error("Purge Core Failure:", error);
    }
  };

  if (!hasMounted) return null;

  return (
    <div className="w-full text-text-secondary bg-background p-4 space-y-12 animate-in fade-in duration-500">
      
      {/* --- ROW 1: TOP PANEL WORKBENCH (NEW PRODUCT FORGE) --- */}
      <div className="w-full bg-bg-cool-light p-6 sm:p-8 border border-muted-border shadow-diffused rounded-2xl space-y-6">
        <div className="flex items-center justify-between border-b border-muted-border/60 pb-4">
          <div className="flex items-center gap-3 text-primary-accent">
            <Icon icon="ri:hammer-line" className="text-2xl" />
            <h2 className="font-heading font-black text-xl uppercase tracking-widest text-foreground">
              Product Forge 
              <span className="text-text-secondary font-sans text-sm tracking-normal font-light ml-2 uppercase">
                | New Item Matrix
              </span>
            </h2>
          </div>
          <button 
            type="button" 
            onClick={() => setIsForgeOpen(!isForgeOpen)} 
            className="text-xs uppercase tracking-widest text-text-secondary hover:text-foreground border border-muted-border px-4 py-2 bg-white rounded-xl transition-all duration-200 cursor-pointer flex items-center gap-1.5 font-bold"
          >
            <Icon icon={isForgeOpen ? "ri:arrow-up-s-line" : "ri:add-line"} className="text-sm" />
            {isForgeOpen ? "Collapse Form" : "Open Product Forge"}
          </button>
        </div>

        {isForgeOpen && (
          <form onSubmit={handleSubmit} className="space-y-6">
          {/* --- ALIBABA AUTO-IMPORT SECTION --- */}
          <div className="bg-white p-5 rounded-2xl border border-amber-500/20 shadow-sm space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center text-white shadow-sm flex-shrink-0">
                  <Icon icon="ri:magic-line" className="text-base" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-foreground">
                    Auto-Import From Alibaba Link
                  </h4>
                  <p className="text-[10px] text-text-secondary mt-0.5">
                    Paste an Alibaba product URL to automatically fetch its high-res images and populate the thumbnail & 2 gallery images.
                  </p>
                </div>
              </div>

              {alibabaStatus?.message && (
                <span
                  className={`text-[10px] px-3 py-1.5 rounded-xl font-bold flex items-center gap-1.5 ${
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
                    className="text-sm"
                  />
                  {alibabaStatus.message}
                </span>
              )}
            </div>

            <div className="flex flex-col lg:flex-row gap-2.5 pt-1">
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
                  className="w-full bg-bg-cool-light border border-muted-border pl-10 pr-4 py-3 rounded-xl text-foreground text-xs focus:border-amber-500 focus:ring-2 focus:ring-amber-500/30 outline-none transition-all duration-200 disabled:opacity-50"
                />
                <Icon
                  icon="ri:global-line"
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-secondary text-sm pointer-events-none"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {/* Step 1: Find in Alibaba */}
                <button
                  type="button"
                  onClick={handleSearchAlibaba}
                  className="px-3.5 py-3 bg-white hover:bg-bg-cool-light text-foreground border border-muted-border hover:border-amber-500 text-xs font-bold uppercase tracking-wider rounded-xl transition-all duration-200 flex items-center justify-center gap-1.5 cursor-pointer shadow-sm flex-shrink-0"
                  title="Search Alibaba for this product name in a new tab"
                >
                  <Icon icon="ri:search-line" className="text-amber-500 text-sm" />
                  <span>1. Find in Alibaba</span>
                  <Icon icon="ri:external-link-line" className="text-text-secondary text-xs" />
                </button>

                {/* Step 2: Paste & Fetch */}
                <button
                  type="button"
                  onClick={handlePasteAndFetch}
                  disabled={isFetchingAlibaba}
                  className="px-4 py-3 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white text-xs font-black uppercase tracking-wider rounded-xl transition-all duration-200 flex items-center justify-center gap-1.5 disabled:opacity-50 shadow-md border-0 cursor-pointer flex-shrink-0"
                  title="Paste link directly from your clipboard and fetch images in 1 click"
                >
                  {isFetchingAlibaba ? (
                    <Icon icon="ri:loader-4-line" className="animate-spin text-sm" />
                  ) : (
                    <Icon icon="ri:clipboard-line" className="text-sm" />
                  )}
                  <span>2. Paste & Fetch</span>
                </button>

                {/* Manual Fetch */}
                <button
                  type="button"
                  onClick={() => executeFetch(alibabaUrl)}
                  disabled={isFetchingAlibaba || !alibabaUrl.trim()}
                  className="px-3.5 py-3 bg-bg-cool-light hover:bg-muted-border/60 text-text-secondary hover:text-foreground border border-muted-border text-xs font-bold uppercase tracking-wider rounded-xl transition-all duration-200 flex items-center justify-center gap-1.5 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer flex-shrink-0"
                  title="Fetch images from the link in the input box"
                >
                  <Icon icon="ri:download-cloud-2-line" className="text-sm" />
                  <span>Fetch</span>
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-[0.3em] text-text-secondary font-bold">Piece Title</label>
              <input
                type="text"
                required
                className="w-full bg-white border border-muted-border px-4 py-3 rounded-xl text-foreground text-sm focus:border-primary-accent focus:ring-2 focus:ring-primary-accent/50 outline-none transition-all duration-200"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-[0.3em] text-text-secondary font-bold">Price Value (PKR)</label>
              <input
                type="number"
                required
                className="w-full bg-white border border-muted-border px-4 py-3 rounded-xl text-foreground text-sm focus:border-primary-accent focus:ring-2 focus:ring-primary-accent/50 outline-none transition-all duration-200"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-[0.3em] text-text-secondary font-bold">Material Composition</label>
              <input
                type="text"
                className="w-full bg-white border border-muted-border px-4 py-3 rounded-xl text-foreground text-sm focus:border-primary-accent focus:ring-2 focus:ring-primary-accent/50 outline-none transition-all duration-200"
                value={formData.material}
                onChange={(e) => setFormData({ ...formData, material: e.target.value })}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-[0.3em] text-text-secondary font-bold">Specialized Sub-Category Scope</label>
              <div className="relative">
                <select
                  required
                  className="w-full bg-white border border-muted-border px-4 py-3 rounded-xl text-foreground text-sm focus:border-primary-accent focus:ring-2 focus:ring-primary-accent/50 outline-none appearance-none cursor-pointer"
                  value={formData.sub_category_id}
                  onChange={(e) => setFormData({ ...formData, sub_category_id: e.target.value })}
                >
                  <option value="">Select Sub-Category Line...</option>
                  {subCategories?.map((sub) => (
                    <option key={sub.id} value={sub.id}>{sub.name.toUpperCase()}</option>
                  ))}
                </select>
                <Icon icon="ri:arrow-down-s-line" className="absolute right-4 top-1/2 -translate-y-1/2 text-text-secondary pointer-events-none" />
              </div>
            </div>

            <div className="space-y-2 md:col-span-2">
              <label className="text-[10px] uppercase tracking-[0.3em] text-text-secondary font-bold">Description Context Narrative</label>
              <input
                type="text"
                className="w-full bg-white border border-muted-border px-4 py-3 rounded-xl text-foreground text-sm focus:border-primary-accent focus:ring-2 focus:ring-primary-accent/50 outline-none transition-all duration-200"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />
            </div>
          </div>

          {/* ASSET UPLOAD STACK ROW MAPS */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Primary Thumbnail Block */}
            <div className="p-5 border border-dashed border-muted-border bg-white rounded-2xl flex flex-col justify-between space-y-4">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <label className="text-[10px] uppercase tracking-[0.3em] text-primary-accent font-bold">
                    {editingId ? "Primary Thumbnail Asset" : "Showcase Primary Thumbnail Asset"}
                  </label>

                  {/* Switch between Direct Link (Default) and Choose File */}
                  <div className="flex items-center gap-1 bg-bg-cool-light p-1 rounded-xl border border-muted-border">
                    <button
                      type="button"
                      onClick={() => setThumbnailMode("url")}
                      className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer border-0 ${
                        thumbnailMode === "url"
                          ? "bg-white text-primary-accent shadow-sm border border-muted-border/80 font-black"
                          : "text-text-secondary hover:text-foreground bg-transparent"
                      }`}
                    >
                      <Icon icon="ri:link-m" className="text-xs" />
                      Direct Link
                    </button>
                    <button
                      type="button"
                      onClick={() => setThumbnailMode("file")}
                      className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer border-0 ${
                        thumbnailMode === "file"
                          ? "bg-white text-primary-accent shadow-sm border border-muted-border/80 font-black"
                          : "text-text-secondary hover:text-foreground bg-transparent"
                      }`}
                    >
                      <Icon icon="ri:upload-cloud-2-line" className="text-xs" />
                      Choose File
                    </button>
                  </div>
                </div>

                {/* Direct Link Input Mode */}
                {thumbnailMode === "url" ? (
                  <div className="space-y-3">
                    <div className="relative">
                      <input
                        type="url"
                        placeholder="Enter direct image URL (https://...)"
                        value={formData.thumbnail || ""}
                        onChange={(e) => setFormData({ ...formData, thumbnail: e.target.value })}
                        className="w-full bg-white border border-muted-border pl-9 pr-4 py-2.5 rounded-xl text-foreground text-xs focus:border-primary-accent focus:ring-2 focus:ring-primary-accent/50 outline-none transition-all duration-200"
                      />
                      <Icon icon="ri:link-m" className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary text-sm pointer-events-none" />
                    </div>

                    {formData.thumbnail && (
                      <div className="flex items-center justify-between gap-3 bg-bg-cool-light p-2.5 border border-muted-border rounded-xl">
                        <div className="flex items-center gap-3 overflow-hidden">
                          <img
                            src={formData.thumbnail}
                            alt="Thumbnail Preview"
                            onError={(e) => { e.currentTarget.style.display = "none"; }}
                            className="w-10 h-12 object-cover rounded border border-muted-border flex-shrink-0 bg-white"
                          />
                          <div className="min-w-0">
                            <span className="block text-[10px] font-bold text-foreground truncate max-w-xs">{formData.thumbnail}</span>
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
                          <Icon icon="ri:close-line" width="16" />
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  /* File Upload Input Mode */
                  <div className="space-y-3">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => setThumbnailFile(e.target.files?.[0] || null)}
                      className="w-full text-xs text-text-secondary file:mr-4 file:py-2 file:px-4 file:border-0 file:bg-bg-cool-light file:text-text-secondary hover:file:bg-muted-border cursor-pointer file:rounded-lg"
                    />

                    {editingId && formData.thumbnail && !thumbnailFile && (
                      <div className="flex items-center gap-3 bg-bg-cool-light p-2 border border-muted-border rounded-xl">
                        <img src={formData.thumbnail} alt="" className="w-10 h-12 object-cover rounded border border-muted-border" />
                        <span className="text-[10px] text-text-secondary italic truncate">Active Profile asset linked online</span>
                      </div>
                    )}

                    {thumbnailFile && (
                      <p className="text-[11px] text-emerald-600 flex items-center gap-1 font-bold">
                        <Icon icon="ri:checkbox-circle-line" /> Staged Target Override: {thumbnailFile.name}
                      </p>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Gallery Arrays Input Block */}
            <div className="p-5 border border-dashed border-muted-border bg-white rounded-2xl flex flex-col justify-between space-y-4">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.3em] text-primary-accent font-bold">
                      {editingId ? "Append Gallery Sub-Images" : "Auxiliary Image Arrays"}
                    </label>
                    <span className="block text-[10px] text-text-secondary mt-0.5">Attach multiple supplemental profile structural views.</span>
                  </div>

                  {/* Switch between Direct Link (Default) and Choose File */}
                  <div className="flex items-center gap-1 bg-bg-cool-light p-1 rounded-xl border border-muted-border">
                    <button
                      type="button"
                      onClick={() => setOtherImagesMode("url")}
                      className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer border-0 ${
                        otherImagesMode === "url"
                          ? "bg-white text-primary-accent shadow-sm border border-muted-border/80 font-black"
                          : "text-text-secondary hover:text-foreground bg-transparent"
                      }`}
                    >
                      <Icon icon="ri:link-m" className="text-xs" />
                      Direct Link
                    </button>
                    <button
                      type="button"
                      onClick={() => setOtherImagesMode("file")}
                      className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer border-0 ${
                        otherImagesMode === "file"
                          ? "bg-white text-primary-accent shadow-sm border border-muted-border/80 font-black"
                          : "text-text-secondary hover:text-foreground bg-transparent"
                      }`}
                    >
                      <Icon icon="ri:upload-cloud-2-line" className="text-xs" />
                      Choose File
                    </button>
                  </div>
                </div>

                {/* Direct Link Input Mode for Gallery */}
                {otherImagesMode === "url" ? (
                  <div className="space-y-3">
                    <div className="flex gap-2">
                      <div className="relative flex-1">
                        <input
                          type="url"
                          placeholder="Paste image URL & press Enter (or comma-separated)"
                          value={newImageUrl}
                          onChange={(e) => setNewImageUrl(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") {
                              e.preventDefault();
                              handleAddImageUrl();
                            }
                          }}
                          className="w-full bg-white border border-muted-border pl-9 pr-4 py-2.5 rounded-xl text-foreground text-xs focus:border-primary-accent focus:ring-2 focus:ring-primary-accent/50 outline-none transition-all duration-200"
                        />
                        <Icon icon="ri:link-m" className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary text-sm pointer-events-none" />
                      </div>
                      <button
                        type="button"
                        onClick={handleAddImageUrl}
                        className="px-4 py-2 bg-primary-accent hover:bg-primary-accent-hover text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all flex items-center gap-1 cursor-pointer border-0 shadow-sm"
                      >
                        <Icon icon="ri:add-line" className="text-sm" />
                        Add
                      </button>
                    </div>
                  </div>
                ) : (
                  /* File Upload Input Mode for Gallery */
                  <div className="space-y-3">
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handleOtherImagesChange}
                      className="w-full text-xs text-text-secondary file:mr-4 file:py-2 file:px-4 file:border-0 file:bg-bg-cool-light file:text-text-secondary hover:file:bg-muted-border cursor-pointer file:rounded-lg"
                    />
                  </div>
                )}

                {/* Render Existing & Added Direct Link Image Array Objects */}
                {formData.images && formData.images.length > 0 && (
                  <div className="mt-4 border-t border-muted-border pt-3">
                    <span className="block text-[9px] uppercase tracking-[0.2em] text-text-secondary mb-2 font-mono">
                      Image Links In Gallery ({formData.images.length}):
                    </span>
                    <div className="flex flex-wrap gap-2 max-h-28 overflow-y-auto p-1">
                      {formData.images.map((url, idx) => (
                        <div key={idx} className="relative group/img w-12 h-14 bg-bg-cool-light border border-muted-border rounded-lg overflow-hidden shadow-sm">
                          <img
                            src={url}
                            alt=""
                            onError={(e) => { e.currentTarget.style.opacity = "0.3"; }}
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
                            <Icon icon="ri:delete-bin-line" width="14" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Staged New Queue entries indicators */}
                {otherImageFiles.length > 0 && (
                  <div className="mt-4 border-t border-muted-border pt-3">
                    <span className="block text-[9px] uppercase tracking-[0.2em] text-text-secondary mb-2 font-mono">
                      Staged Files ({otherImageFiles.length}):
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-24 overflow-y-auto pr-1">
                      {otherImageFiles.map((file, idx) => (
                        <div key={idx} className="flex justify-between items-center text-[11px] bg-bg-cool-light p-2 border border-muted-border rounded-xl">
                          <span className="truncate pr-2 text-text-secondary">{file.name}</span>
                          <button type="button" onClick={() => removeQueuedFile(idx)} className="text-rose-500 hover:text-rose-600 border-0 bg-transparent cursor-pointer">
                            <Icon icon="ri:close-circle-line" width="16" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              disabled={status === "loading"}
              className="w-full md:w-64 bg-brand-gradient hover:scale-[1.02] hover:shadow-soft-glow py-4 text-[10px] uppercase font-black tracking-[0.3em] text-white transition-all duration-300 flex items-center justify-center gap-2 disabled:bg-muted-border disabled:text-text-secondary shadow-lg rounded-xl border-0 cursor-pointer"
            >
              {status === "loading" ? <Icon icon="ri:loader-4-line" className="animate-spin" /> : <Icon icon="ri:shield-flash-line" />}
              Commit item to Armoury
            </button>
          </div>
        </form>
        )}
      </div>

      {/* --- ROW 2: BOTTOM PANEL ACTIVE CATALOG LIST --- */}
      <div className="w-full border border-muted-border bg-card shadow-diffused rounded-2xl overflow-hidden">
        <div className="p-6 bg-bg-cool-light border-b border-muted-border flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Icon icon="ri:archive-line" className="text-primary-accent text-lg" />
            <h3 className="font-heading font-black text-md text-foreground uppercase tracking-widest">Active Manifest Inventory</h3>
          </div>
          <div className="flex items-center gap-3">
            {/* Stable Sorting Selector so items never jump around when edited */}
            <div className="flex items-center gap-2 bg-white px-3 py-1.5 border border-muted-border rounded-xl shadow-sm">
              <Icon icon="ri:sort-desc" className="text-primary-accent text-sm" />
              <span className="text-[10px] font-bold uppercase tracking-wider text-text-secondary">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent border-0 text-xs font-bold text-foreground outline-none cursor-pointer pr-1"
              >
                <option value="id-asc">Fixed Position (ID ↑)</option>
                <option value="id-desc">Newest First (ID ↓)</option>
                <option value="name-asc">Alphabetical (A - Z)</option>
              </select>
            </div>
            <span className="text-[10px] tracking-widest bg-white text-text-secondary px-3 py-1.5 border border-muted-border rounded-full font-mono font-bold shadow-sm">
              {sortedProducts ? sortedProducts.length : 0} Total Units Entered
            </span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-bg-cool-light/50 border-b border-muted-border">
                <th className="p-4 text-[10px] uppercase tracking-[0.4em] text-text-secondary font-bold w-12 text-center">No.</th>
                <th className="p-4 text-[10px] uppercase tracking-[0.4em] text-text-secondary font-bold">Product Asset</th>
                <th className="p-4 text-[10px] uppercase tracking-[0.4em] text-text-secondary font-bold">Sub-Category Line</th>
                <th className="p-4 text-[10px] uppercase tracking-[0.4em] text-text-secondary font-bold">Material Blueprint</th>
                <th className="p-4 text-[10px] uppercase tracking-[0.4em] text-text-secondary font-bold">Value Metric</th>
                <th className="p-4 text-[10px] uppercase tracking-[0.4em] text-text-secondary font-bold text-center">Gallery Stack</th>
                <th className="p-4 text-[10px] uppercase tracking-[0.4em] text-text-secondary font-bold text-right">Registry Override</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-muted-border">
              {sortedProducts?.map((prod, idx) => (
                <Fragment key={prod.id}>
                  <tr className={`hover:bg-bg-cool-light/50 transition-colors group ${editingId === prod.id ? "bg-primary-accent-tint/15 border-l-4 border-l-primary-accent" : ""}`}>
                    
                    {/* Item row number 1), 2) etc */}
                    <td className="p-4 text-center font-mono font-black text-xs text-primary-accent w-12">
                      {idx + 1})
                    </td>

                    <td className="p-4 flex items-center gap-3">
                      <div className="relative w-12 h-14 bg-bg-cool-light border border-muted-border overflow-hidden flex-shrink-0 rounded-lg shadow-sm">
                        {prod.thumbnail ? (
                          <img src={prod.thumbnail} alt="" className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-[9px] text-text-secondary">N/A</div>
                        )}
                        {/* Number badge on the image itself */}
                        <span className="absolute bottom-0 left-0 right-0 bg-slate-900/80 text-white text-[8px] font-mono text-center font-bold py-0.5 leading-none">
                          {idx + 1})
                        </span>
                      </div>
                      <div>
                        <div className="text-sm font-bold text-foreground">{prod.name}</div>
                        <div className="text-[9px] text-text-secondary font-mono tracking-tight mt-0.5">DB_ID: #{prod.id}</div>
                      </div>
                    </td>

                    <td className="p-4">
                      <span className="inline-block text-[10px] uppercase tracking-wider px-2.5 py-1 bg-primary-accent-tint border border-primary-accent/20 text-primary-accent rounded font-bold">
                        {getSubCategoryLabel(prod.sub_category_id)}
                      </span>
                    </td>

                    <td className="p-4 text-sm text-text-secondary font-light max-w-xs truncate">
                      {prod.material || <span className="text-text-secondary italic">No Specs Set</span>}
                    </td>
                    
                    <td className="p-4 text-sm font-mono text-foreground font-semibold">PKR {prod.price}</td>

                    <td className="p-4 text-center">
                      <span className="inline-flex items-center gap-1 text-[10px] tracking-wide px-2.5 py-1 bg-bg-cool-light border border-muted-border text-text-secondary rounded-lg font-semibold">
                        <Icon icon="ri:stack-line" className="text-primary-accent" />
                        {prod.images ? prod.images.length : 0} Images
                      </span>
                    </td>

                    {/* Actions column */}
                    <td className="p-4 text-right">
                      <div className="flex justify-end gap-4 md:opacity-60 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => setEditingId(editingId === prod.id ? null : prod.id)}
                          className={`${editingId === prod.id ? "text-primary-accent font-bold" : "text-text-secondary hover:text-primary-accent"} transition-colors border-0 bg-transparent cursor-pointer`}
                          title={editingId === prod.id ? "Close Inline Editor" : "Edit Masterwork Entry"}
                        >
                          <Icon icon={editingId === prod.id ? "ri:close-circle-line" : "ri:edit-2-line"} width="18" />
                        </button>
                        <button
                          onClick={() => handleDeleteClick(prod.id, prod.name)}
                          className="text-text-secondary hover:text-rose-500 transition-colors border-0 bg-transparent cursor-pointer"
                          title="Purge Entry Row"
                        >
                          <Icon icon="ri:delete-bin-7-line" width="18" />
                        </button>
                      </div>
                    </td>
                  </tr>

                  {/* INLINE PRODUCT EDITOR: Opens immediately below this product */}
                  {editingId === prod.id && (
                    <tr className="bg-bg-cool-light/50">
                      <td colSpan={7} className="p-3 sm:p-5">
                        <InlineProductEditor
                          product={prod}
                          subCategories={subCategories}
                          onCancel={() => setEditingId(null)}
                          onSaveSuccess={() => {
                            setEditingId(null);
                            dispatch(fetchProducts());
                          }}
                        />
                      </td>
                    </tr>
                  )}
                </Fragment>
              ))}
            </tbody>
          </table>
        </div>

        {sortedProducts?.length === 0 && (
          <div className="p-12 text-center text-xs tracking-widest text-text-secondary uppercase border-t border-muted-border">
            No items registered inside this collection registry manifest.
          </div>
        )}
      </div>
    </div>
  );
}