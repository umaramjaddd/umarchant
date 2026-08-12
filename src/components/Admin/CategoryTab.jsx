"use client";

import { useState } from "react";
import { useDispatch } from "react-redux";
import { fetchCategories } from "../../Redux/Slices/adminSlice";
import { addCategory, updateCategory, deleteCategory } from "../../api/adminAPI";

export default function CategoryTab({ categories }) {
  const [newCat, setNewCat] = useState({ name: "", description: "" });
  const [imageFile, setImageFile] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const dispatch = useDispatch();

  // Add or Update category
  const handleSave = async () => {
    if (!newCat.name) return alert("Name is required");

    try {
      if (editingId) {
        // Update
        await updateCategory(editingId, newCat, imageFile);
        setEditingId(null);
      } else {
        // Add
        await addCategory(newCat, imageFile);
      }
      setNewCat({ name: "", description: "" });
      setImageFile(null);
      dispatch(fetchCategories());
    } catch (err) {
      console.error("Error saving category:", err);
      alert(err.message);
    }
  };

  // Start editing
  const handleEdit = (cat) => {
    setEditingId(cat.id);
    setNewCat({ name: cat.name, description: cat.description || "" });
    setImageFile(cat.image);
  };

  // Delete with confirmation
  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this category?")) return;

    try {
      await deleteCategory(id);
      dispatch(fetchCategories());
    } catch (err) {
      console.error("Error deleting category:", err);
      alert("Failed to delete category.");
    }
  };

  return (
    <div>
      {/* Add / Edit Form */}
      <div className="flex flex-col md:flex-row gap-4 mb-8 bg-bg-cool-light p-6 border border-muted-border rounded-2xl shadow-sm">
        <input
          type="text"
          placeholder="Category Name"
          value={newCat.name}
          onChange={(e) => setNewCat({ ...newCat, name: e.target.value })}
          className="bg-white border border-muted-border px-4 py-2.5 rounded-xl text-foreground text-sm focus:border-primary-accent focus:ring-2 focus:ring-primary-accent/50 outline-none transition-all duration-200 flex-1"
        />
        <input
          type="text"
          placeholder="Description"
          value={newCat.description}
          onChange={(e) => setNewCat({ ...newCat, description: e.target.value })}
          className="bg-white border border-muted-border px-4 py-2.5 rounded-xl text-foreground text-sm focus:border-primary-accent focus:ring-2 focus:ring-primary-accent/50 outline-none transition-all duration-200 flex-1"
        />
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImageFile(e.target.files[0])}
          className="bg-white border border-muted-border px-4 py-2 rounded-xl text-text-secondary text-sm focus:border-primary-accent outline-none transition-all duration-200 cursor-pointer"
        />
        <button
          onClick={handleSave}
          className="px-6 py-2.5 bg-brand-gradient hover:scale-[1.02] hover:shadow-soft-glow text-white text-sm font-black uppercase tracking-widest rounded-xl transition-all duration-300 border-0 cursor-pointer"
        >
          {editingId ? "Update" : "Add"}
        </button>
      </div>

      {/* Category List */}
      <ul className="mt-4 grid grid-cols-2 md:grid-cols-3 gap-6">
        {categories.map((cat) => (
          <li
            key={cat.id}
            className="flex flex-col items-center border border-muted-border p-4 bg-white rounded-2xl gap-2 shadow-diffused hover:shadow-soft-glow transition-all"
          >
            {cat.image ? (
              <img
                src={cat.image}
                alt={cat.name}
                className="w-full h-32 object-cover rounded-xl"
              />
            ) : (
              <div className="w-full h-32 bg-bg-cool-light flex items-center justify-center text-text-secondary rounded-xl font-bold">
                No Image
              </div>
            )}

            <span className="font-heading font-bold text-foreground mt-2">{cat.name}</span>
            <span className="text-text-secondary text-xs text-center line-clamp-2">{cat.description}</span>

            <div className="flex gap-3 mt-4 w-full">
              <button
                onClick={() => handleEdit(cat)}
                className="flex-1 px-3 py-2 bg-primary-accent hover:bg-primary-accent-hover text-white text-xs font-black uppercase tracking-wider rounded-xl transition-all border-0 cursor-pointer"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(cat.id)}
                className="flex-1 px-3 py-2 bg-rose-500 hover:bg-rose-600 text-white text-xs font-black uppercase tracking-wider rounded-xl transition-all border-0 cursor-pointer"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
