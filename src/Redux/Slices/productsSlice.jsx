import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

import { fetchCategoriesAPI } from "../../api/Api";
import { fetchSubCategoriesAPI } from "../../api/Api";
import { fetchProductsAPI } from "../../api/Api";

// Async thunks

export const fetchCategories = createAsyncThunk('products/fetchCategories', async (_, { rejectWithValue }) => {
  console.log("[Redux Thunk] fetchCategories start");
  try {
    const data = await fetchCategoriesAPI();
    return data;
  } catch (error) {
    console.error("[Redux Thunk] fetchCategories failed:", error);
    return rejectWithValue(error.message);
  }
});

export const fetchSubCategories = createAsyncThunk('products/fetchSubCategories', async (_, { rejectWithValue }) => {
  console.log("[Redux Thunk] fetchSubCategories start");
  try {
    const data = await fetchSubCategoriesAPI();
    return data;
  } catch (error) {
    console.error("[Redux Thunk] fetchSubCategories failed:", error);
    return rejectWithValue(error.message);
  }
});

export const fetchProducts = createAsyncThunk('products/fetchProducts', async (_, { rejectWithValue }) => {
  console.log("[Redux Thunk] fetchProducts start");
  try {
    const data = await fetchProductsAPI();
    return data;
  } catch (error) {
    console.error("[Redux Thunk] fetchProducts failed:", error);
    return rejectWithValue(error.message);
  }
});

const initialState = {
  categories: [],
  subCategories: [],
  products: [],
  loading: false,
  error: null,
};

const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Categories
      .addCase(fetchCategories.pending, (state) => { 
        state.loading = true; 
        console.log("[Redux Slices] fetchCategories.pending");
      })
      .addCase(fetchCategories.fulfilled, (state, action) => { 
        state.loading = false; 
        state.categories = action.payload; 
        console.log("[Redux Slices] fetchCategories.fulfilled. Payload length:", action.payload?.length, action.payload);
      })
      .addCase(fetchCategories.rejected, (state, action) => { 
        state.loading = false; 
        state.error = action.payload || action.error.message; 
        console.error("[Redux Slices] fetchCategories.rejected. Error:", state.error);
      })

      // SubCategories
      .addCase(fetchSubCategories.pending, (state) => { 
        state.loading = true; 
        console.log("[Redux Slices] fetchSubCategories.pending");
      })
      .addCase(fetchSubCategories.fulfilled, (state, action) => { 
        state.loading = false; 
        state.subCategories = action.payload; 
        console.log("[Redux Slices] fetchSubCategories.fulfilled. Payload length:", action.payload?.length, action.payload);
      })
      .addCase(fetchSubCategories.rejected, (state, action) => { 
        state.loading = false; 
        state.error = action.payload || action.error.message; 
        console.error("[Redux Slices] fetchSubCategories.rejected. Error:", state.error);
      })

      // Products
      .addCase(fetchProducts.pending, (state) => { 
        state.loading = true; 
        console.log("[Redux Slices] fetchProducts.pending");
      })
      .addCase(fetchProducts.fulfilled, (state, action) => { 
        state.loading = false; 
        state.products = action.payload; 
        console.log("[Redux Slices] fetchProducts.fulfilled. Payload length:", action.payload?.length, action.payload);
      })
      .addCase(fetchProducts.rejected, (state, action) => { 
        state.loading = false; 
        state.error = action.payload || action.error.message; 
        console.error("[Redux Slices] fetchProducts.rejected. Error:", state.error);
      });
  },
});

export default productSlice.reducer;
