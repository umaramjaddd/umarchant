"use client";

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import AllProducts from "@/components/AllProducts";

import {
  fetchCategories,
  fetchSubCategories,
  fetchProducts,
} from "@/Redux/Slices/productsSlice";

export default function Products() {
  const dispatch = useDispatch();

  const { categories, products } = useSelector((state) => state.products);

  useEffect(() => {
    if (categories.length === 0) {
      dispatch(fetchCategories());
      dispatch(fetchSubCategories());
    }

    if (products.length === 0) {
      dispatch(fetchProducts());
    }
  }, [dispatch, categories.length, products.length]);

  return (
    <div className="flex flex-col px-4 md:px-6 max-w-7xl mx-auto gap-8 w-full bg-[var(--sf-bg)] text-[var(--sf-text)]">
      <AllProducts title="Complete Archive" showAll="yes" />
    </div>
  );
}
