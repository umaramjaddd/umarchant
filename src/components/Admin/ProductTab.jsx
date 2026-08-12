"use client";

import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Icon } from "@iconify/react";
import { addProduct, updateProduct, deleteProduct } from "@/api/adminAPI";
import { fetchProducts } from "../../Redux/Slices/productsSlice";

export default function ProductTab() {
  const dispatch = useDispatch();

  const { subCategories } = useSelector((state) => state.admin);
  const { products, loading } = useSelector((state) => state.products);

  const [hasMounted, setHasMounted] = useState(false);
  const [status, setStatus] = useState(null);
  
  // Edit Tracker Identity Hook
  const [editingId, setEditingId] = useState(null);

  // Form Management State
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    material: "",
    sub_category_id: "",
    thumbnail: null, // Track existing string URLs during edits
    images: [],      // Track existing gallery strings during edits
  });

  // Staged File Hooks for Storage Engine Upload loops
  const [thumbnailFile, setThumbnailFile] = useState(null);
  const [otherImageFiles, setOtherImageFiles] = useState([]);

  useEffect(() => {
    setHasMounted(true);
    if (!products || products.length === 0) {
      dispatch(fetchProducts());
    }
  }, [dispatch, products?.length]);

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

  // Remove an ALREADY SAVED cloud asset string from product data locally during editing
  const removeExistingImage = (urlToRemove) => {
    setFormData((prev) => ({
      ...prev,
      images: prev.images.filter((url) => url !== urlToRemove)
    }));
  };

  // Populate form workbench inputs and smoothly snap view upwards
  const handleEditInit = (prod) => {
    setEditingId(prod.id);
    setFormData({
      name: prod.name,
      description: prod.description || "",
      price: prod.price,
      material: prod.material || "",
      sub_category_id: prod.sub_category_id || "",
      thumbnail: prod.thumbnail,
      images: prod.images || [],
    });
    // Clear any loose unsubmitted files from a previous run
    setThumbnailFile(null);
    setOtherImageFiles([]);
    
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Reset form status configurations to baseline
  const resetWorkbench = () => {
    setEditingId(null);
    setFormData({ name: "", description: "", price: "", material: "", sub_category_id: "", thumbnail: null, images: [] });
    setThumbnailFile(null);
    setOtherImageFiles([]);
    setStatus(null);
  };

  const getSubCategoryLabel = (subId) => {
    if (!subCategories || subCategories.length === 0) return "---";
    const sub = subCategories.find((s) => s.id === Number(subId));
    return sub ? sub.name : "Unassigned Specialty";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.price || !formData.sub_category_id) {
      return alert("Please map all mandatory field metadata specs.");
    }

    setStatus("loading");
    try {
      if (editingId) {
        // --- EXECUTE UPDATE FLOW ---
        await updateProduct(editingId, formData, thumbnailFile, otherImageFiles);
        setStatus("success");
      } else {
        // --- EXECUTE CREATION FLOW ---
        if (!thumbnailFile) {
          setStatus(null);
          return alert("A primary layout showcase image thumbnail is required to seed items.");
        }
        await addProduct(formData, thumbnailFile, otherImageFiles);
        setStatus("success");
      }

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
      if (editingId === id) resetWorkbench();
      dispatch(fetchProducts());
    } catch (error) {
      console.error("Purge Core Failure:", error);
    }
  };

  if (!hasMounted) return null;

  return (
    <div className="w-full text-text-secondary bg-background p-4 space-y-12 animate-in fade-in duration-500">
      
      {/* --- ROW 1: TOP PANEL WORKBENCH (FORM) --- */}
      <div className="w-full bg-bg-cool-light p-8 border border-muted-border shadow-diffused rounded-2xl space-y-6">
        <div className="flex items-center justify-between border-b border-muted-border/60 pb-4">
          <div className="flex items-center gap-3 text-primary-accent">
            <Icon icon={editingId ? "ri:edit-circle-line" : "ri:hammer-line"} className="text-2xl" />
            <h2 className="font-heading font-black text-xl uppercase tracking-widest text-foreground">
              {editingId ? "Modify Piece Profile" : "Product Forge"} 
              <span className="text-text-secondary font-sans text-sm tracking-normal font-light ml-2 uppercase">
                {editingId ? `| Modifying System Log Row ID #${editingId}` : "| New Item Matrix"}
              </span>
            </h2>
          </div>
          {editingId && (
            <button 
              type="button" 
              onClick={resetWorkbench} 
              className="text-xs uppercase tracking-widest text-text-secondary hover:text-foreground border border-muted-border px-4 py-2 bg-white rounded-xl transition-all duration-200 cursor-pointer"
            >
              Cancel Edit Mode
            </button>
          )}
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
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
            
            {/* Primary Thumbnail File Block */}
            <div className="p-5 border border-dashed border-muted-border bg-white rounded-2xl flex flex-col justify-between">
              <div>
                <label className="block text-[10px] uppercase tracking-[0.3em] text-primary-accent font-bold mb-2">
                  {editingId ? "Replace Primary Thumbnail" : "Showcase Primary Thumbnail Asset"}
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setThumbnailFile(e.target.files?.[0] || null)}
                  className="text-xs text-text-secondary file:mr-4 file:py-2 file:px-4 file:border-0 file:bg-bg-cool-light file:text-text-secondary hover:file:bg-muted-border cursor-pointer file:rounded-lg"
                />
              </div>

              {/* Show current production asset string if editing */}
              {editingId && formData.thumbnail && !thumbnailFile && (
                <div className="mt-4 flex items-center gap-3 bg-bg-cool-light p-2 border border-muted-border rounded-xl">
                  <img src={formData.thumbnail} alt="" className="w-10 h-12 object-cover rounded border border-muted-border" />
                  <span className="text-[10px] text-text-secondary italic truncate">Active Profile asset linked online</span>
                </div>
              )}
              {thumbnailFile && (
                <p className="text-[11px] text-emerald-600 mt-3 flex items-center gap-1 font-bold">
                  <Icon icon="ri:checkbox-circle-line" /> Staged New Target Override: {thumbnailFile.name}
                </p>
              )}
            </div>

            {/* Gallery Arrays Input Block */}
            <div className="p-5 border border-dashed border-muted-border bg-white rounded-2xl">
              <label className="block text-[10px] uppercase tracking-[0.3em] text-primary-accent font-bold mb-1">
                {editingId ? "Append Gallery Sub-Images" : "Auxiliary Image Arrays"}
              </label>
              <span className="block text-[11px] text-text-secondary mb-3">Attach multiple supplemental profile structural views.</span>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleOtherImagesChange}
                className="text-xs text-text-secondary file:mr-4 file:py-2 file:px-4 file:border-0 file:bg-bg-cool-light file:text-text-secondary hover:file:bg-muted-border cursor-pointer file:rounded-lg"
              />

              {/* Render Existing Image array objects with inline purge buttons */}
              {editingId && formData.images.length > 0 && (
                <div className="mt-3 border-t border-muted-border pt-3">
                  <span className="block text-[9px] uppercase tracking-[0.2em] text-text-secondary mb-2 font-mono">Live Vault Images:</span>
                  <div className="flex flex-wrap gap-2 max-h-24 overflow-y-auto">
                    {formData.images.map((url, idx) => (
                      <div key={idx} className="relative group/img w-12 h-14 bg-bg-cool-light border border-muted-border rounded overflow-hidden">
                        <img src={url} alt="" className="w-full h-full object-cover" />
                        <button 
                          type="button" 
                          onClick={() => removeExistingImage(url)}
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
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-24 overflow-y-auto pr-1">
                  {otherImageFiles.map((file, idx) => (
                    <div key={idx} className="flex justify-between items-center text-[11px] bg-bg-cool-light p-2 border border-muted-border rounded-xl">
                      <span className="truncate pr-2 text-text-secondary">{file.name}</span>
                      <button type="button" onClick={() => removeQueuedFile(idx)} className="text-rose-500 hover:text-rose-600 border-0 bg-transparent cursor-pointer">
                        <Icon icon="ri:close-circle-line" width="16" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              disabled={status === "loading"}
              className="w-full md:w-64 bg-brand-gradient hover:scale-[1.02] hover:shadow-soft-glow py-4 text-[10px] uppercase font-black tracking-[0.3em] text-white transition-all duration-300 flex items-center justify-center gap-2 disabled:bg-muted-border disabled:text-text-secondary shadow-lg rounded-xl border-0 cursor-pointer"
            >
              {status === "loading" ? <Icon icon="ri:loader-4-line" className="animate-spin" /> : <Icon icon="ri:shield-flash-line" />}
              {editingId ? "Update Masterwork Profile" : "Commit item to Armoury"}
            </button>
          </div>
        </form>
      </div>

      {/* --- ROW 2: BOTTOM PANEL ACTIVE CATALOG LIST --- */}
      <div className="w-full border border-muted-border bg-card shadow-diffused rounded-2xl overflow-hidden">
        <div className="p-6 bg-bg-cool-light border-b border-muted-border flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Icon icon="ri:archive-line" className="text-primary-accent text-lg" />
            <h3 className="font-heading font-black text-md text-foreground uppercase tracking-widest">Active Manifest Inventory</h3>
          </div>
          <span className="text-[10px] tracking-widest bg-white text-text-secondary px-3 py-1.5 border border-muted-border rounded-full font-mono font-bold shadow-sm">
            {products ? products.length : 0} Total Units Entered
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-bg-cool-light/50 border-b border-muted-border">
                <th className="p-4 text-[10px] uppercase tracking-[0.4em] text-text-secondary font-bold">Product Asset</th>
                <th className="p-4 text-[10px] uppercase tracking-[0.4em] text-text-secondary font-bold">Sub-Category Line</th>
                <th className="p-4 text-[10px] uppercase tracking-[0.4em] text-text-secondary font-bold">Material Blueprint</th>
                <th className="p-4 text-[10px] uppercase tracking-[0.4em] text-text-secondary font-bold">Value Metric</th>
                <th className="p-4 text-[10px] uppercase tracking-[0.4em] text-text-secondary font-bold text-center">Gallery Stack</th>
                <th className="p-4 text-[10px] uppercase tracking-[0.4em] text-text-secondary font-bold text-right">Registry Override</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-muted-border">
              {products?.map((prod) => (
                <tr key={prod.id} className={`hover:bg-bg-cool-light/50 transition-colors group ${editingId === prod.id ? "bg-primary-accent-tint/10" : ""}`}>
                  
                  <td className="p-4 flex items-center gap-3">
                    <div className="w-12 h-14 bg-bg-cool-light border border-muted-border overflow-hidden flex-shrink-0 rounded-lg shadow-sm">
                      {prod.thumbnail ? (
                        <img src={prod.thumbnail} alt="" className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-[9px] text-text-secondary">N/A</div>
                      )}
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
                        onClick={() => handleEditInit(prod)}
                        className="text-text-secondary hover:text-primary-accent transition-colors border-0 bg-transparent cursor-pointer"
                        title="Edit Masterwork Entry"
                      >
                        <Icon icon="ri:edit-2-line" width="18" />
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
              ))}
            </tbody>
          </table>
        </div>

        {products?.length === 0 && (
          <div className="p-12 text-center text-xs tracking-widest text-text-secondary uppercase border-t border-muted-border">
            No items registered inside this collection registry manifest.
          </div>
        )}
      </div>
    </div>
  );
}