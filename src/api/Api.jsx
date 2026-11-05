import { supabase } from "@/Helpers/Supabase";

export const fetchCategoriesAPI = async () => {
  console.log("[Supabase API] fetchCategoriesAPI triggered");
  try {
    const { data, error } = await supabase.from('categories').select('*');
    if (error) {
      console.error("[Supabase API] fetchCategoriesAPI Error returned from Supabase:", error);
      throw new Error(error.message);
    }
    console.log("[Supabase API] fetchCategoriesAPI Success. Data count:", data?.length, "Data:", data);
    return data;
  } catch (err) {
    console.error("[Supabase API] fetchCategoriesAPI Catch block error:", err);
    throw err;
  }
};

export const fetchSubCategoriesAPI = async () => {
  console.log("[Supabase API] fetchSubCategoriesAPI triggered");
  try {
    const { data, error } = await supabase.from('sub_categories').select('*');
    if (error) {
      console.error("[Supabase API] fetchSubCategoriesAPI Error returned from Supabase:", error);
      throw new Error(error.message);
    }
    console.log("[Supabase API] fetchSubCategoriesAPI Success. Data count:", data?.length, "Data:", data);
    return data;
  } catch (err) {
    console.error("[Supabase API] fetchSubCategoriesAPI Catch block error:", err);
    throw err;
  }
};

export const fetchProductsAPI = async () => {
  console.log("[Supabase API] fetchProductsAPI triggered");
  try {
    const { data, error } = await supabase.from('products').select('*').order('id', { ascending: true });
    if (error) {
      console.error("[Supabase API] fetchProductsAPI Error returned from Supabase:", error);
      throw new Error(error.message);
    }
    console.log("[Supabase API] fetchProductsAPI Success. Data count:", data?.length, "Data:", data);
    return data;
  } catch (err) {
    console.error("[Supabase API] fetchProductsAPI Catch block error:", err);
    throw err;
  }
};
