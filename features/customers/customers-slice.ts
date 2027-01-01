import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { CustomerTier } from "@/types";

interface CustomersState {
  query: string;
  tier: CustomerTier | "all";
  page: number;
  selectedId: string | null;
  drawerOpen: boolean;
}

const initialState: CustomersState = { query: "", tier: "all", page: 1, selectedId: null, drawerOpen: false };

const customersSlice = createSlice({
  name: "customers",
  initialState,
  reducers: {
    setQuery(state, action: PayloadAction<string>) {
      state.query = action.payload;
      state.page = 1;
    },
    setTier(state, action: PayloadAction<CustomersState["tier"]>) {
      state.tier = action.payload;
      state.page = 1;
    },
    setPage(state, action: PayloadAction<number>) {
      state.page = action.payload;
    },
    select(state, action: PayloadAction<{ id: string; openDrawer: boolean }>) {
      state.selectedId = action.payload.id;
      state.drawerOpen = action.payload.openDrawer;
    },
    closeDrawer(state) {
      state.drawerOpen = false;
    },
    resetFilters(state) {
      state.query = "";
      state.tier = "all";
      state.page = 1;
    },
  },
});

export const customersActions = customersSlice.actions;
export default customersSlice.reducer;
