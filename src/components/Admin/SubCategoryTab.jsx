"use client";

import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Icon } from "@iconify/react";
import { addSubCategory, updateSubCategory, deleteSubCategory } from "@/api/adminAPI";
import { fetchSubCategories } from "../../Redux/Slices/adminSlice"; 

export default function SubCategoryTab({ subCategories = [] }) {
  const dispatch = useDispatch();
  
  const { categories } = useSelector((state) => state.admin);

  const [hasMounted, setHasMounted] = useState(false);
  const [isEditing, setIsEditing] = useState(null);
  const [formData, setFormData] = useState({ name: "", category_id: "" });
  const [status, setStatus] = useState(null);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  const getCategoryName = (id) => {
    if (!categories || categories.length === 0) return "---";
    const category = categories.find((cat) => cat.id === Number(id));
    return category ? category.name : "Unassigned";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    try {
      if (isEditing) {
        await updateSubCategory(isEditing, formData);
      } else {
        await addSubCategory(formData);
      }
      setStatus("success");
      setFormData({ name: "", category_id: "" });
      setIsEditing(null);
      dispatch(fetchSubCategories());
    } catch (error) {
      console.error("Forge Error:", error);
      setStatus("error");
    } finally {
      setStatus(null);
    }
  };

  const handleEdit = (sub) => {
    setIsEditing(sub.id);
    setFormData({ name: sub.name, category_id: sub.category_id });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!hasMounted) return null;

  return (
    <div className="flex flex-col lg:flex-row gap-8 animate-in fade-in duration-700">
      
      {/* --- SIDEBAR FORM --- */}
      <div className="w-full lg:w-1/3 bg-bg-cool-light p-6 border border-muted-border sticky top-24 h-fit shadow-diffused rounded-2xl">
        <div className="flex items-center gap-3 mb-6 text-primary-accent">
          <Icon icon={isEditing ? "ri:edit-circle-line" : "ri:hammer-line"} className="text-2xl" />
          <h2 className="font-heading font-black text-xl text-foreground uppercase tracking-widest">
            {isEditing ? "Modify Record" : "New Entry"}
          </h2>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-[0.4em] text-text-secondary font-bold">Speciality Title</label>
            <input
              type="text"
              required
              className="w-full bg-white border border-muted-border px-4 py-3 rounded-xl text-foreground text-sm focus:border-primary-accent focus:ring-2 focus:ring-primary-accent/50 outline-none transition-all duration-200"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-[0.4em] text-text-secondary font-bold">Parent Collection</label>
            <div className="relative">
              <select
                required
                className="w-full bg-white border border-muted-border px-4 py-3 rounded-xl text-foreground text-sm focus:border-primary-accent focus:ring-2 focus:ring-primary-accent/50 outline-none appearance-none cursor-pointer"
                value={formData.category_id}
                onChange={(e) => setFormData({ ...formData, category_id: e.target.value })}
              >
                <option value="">Select Collection...</option>
                {categories?.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name.toUpperCase()}
                  </option>
                ))}
              </select>
              <Icon icon="ri:arrow-down-s-line" className="absolute right-4 top-1/2 -translate-y-1/2 text-text-secondary pointer-events-none" />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-brand-gradient py-4 text-[10px] uppercase font-black tracking-[0.3em] text-white hover:scale-[1.02] hover:shadow-soft-glow transition-all duration-300 rounded-xl border-0 cursor-pointer"
          >
            {status === "loading" ? <Icon icon="ri:loader-4-line" className="animate-spin" /> : <Icon icon="ri:shield-flash-line" />}
            {isEditing ? "Update Masterwork" : "Commit to Forge"}
          </button>
        </form>
      </div>

      {/* --- DATA TABLE --- */}
      <div className="flex-1 border border-muted-border bg-card shadow-diffused rounded-2xl overflow-hidden">
        {!subCategories || subCategories.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 gap-3 text-text-secondary">
            <Icon icon="ri:inbox-archive-line" className="text-4xl" />
            <p className="text-xs uppercase tracking-widest font-mono">The forge is empty. Create your first record.</p>
          </div>
        ) : (
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-muted-border bg-bg-cool-light">
                <th className="p-5 text-[10px] uppercase tracking-[0.4em] text-text-secondary font-bold">SubCategory</th>
                <th className="p-5 text-[10px] uppercase tracking-[0.4em] text-text-secondary font-bold">Parent Collection</th>
                <th className="p-5 text-[10px] uppercase tracking-[0.4em] text-text-secondary font-bold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-muted-border">
              {subCategories.map((sub) => (
                <tr key={sub.id} className="hover:bg-bg-cool-light transition-colors group">
                  <td className="p-5 text-sm text-foreground font-medium">{sub.name}</td>
                  <td className="p-5">
                    <span className="inline-block text-[9px] uppercase tracking-[0.2em] px-3 py-1 bg-primary-accent-tint text-primary-accent border border-primary-accent/20 rounded-full font-bold">
                      {getCategoryName(sub.category_id)}
                    </span>
                  </td>
                  <td className="p-5 text-right">
                    <div className="flex justify-end gap-5 opacity-60 group-hover:opacity-100 transition-all">
                      <button onClick={() => handleEdit(sub)} className="text-text-secondary hover:text-primary-accent transition-colors border-0 bg-transparent cursor-pointer">
                        <Icon icon="ri:edit-2-line" width="20" />
                      </button>
                      <button 
                        onClick={() => {
                          if (window.confirm(`Are you sure you want to delete "${sub.name}"?`)) {
                            deleteSubCategory(sub.id).then(() => dispatch(fetchSubCategories()));
                          }
                        }} 
                        className="text-text-secondary hover:text-rose-500 transition-colors border-0 bg-transparent cursor-pointer"
                      >
                        <Icon icon="ri:delete-bin-line" width="20" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}