import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { ProductCategory } from "@/types";

interface ProductsState {
  view: "grid" | "list";
  query: string;
  category: ProductCategory | "all";
  dialog: { open: boolean; editingId: string | null };
}

const initialState: ProductsState = {
  view: "grid",
  query: "",
  category: "all",
  dialog: { open: false, editingId: null },
};

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    setView(state, action: PayloadAction<ProductsState["view"]>) {
      state.view = action.payload;
    },
    setQuery(state, action: PayloadAction<string>) {
      state.query = action.payload;
    },
    setCategory(state, action: PayloadAction<ProductsState["category"]>) {
      state.category = action.payload;
    },
    openCreate(state) {
      state.dialog = { open: true, editingId: null };
    },
    openEdit(state, action: PayloadAction<string>) {
      state.dialog = { open: true, editingId: action.payload };
    },
    closeDialog(state) {
      state.dialog.open = false;
    },
    resetFilters(state) {
      state.query = "";
      state.category = "all";
    },
  },
});

export const productsActions = productsSlice.actions;
export default productsSlice.reducer;
