import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { OrderSortKey, OrderStatus, SortDirection } from "@/types";

interface OrdersState {
  query: string;
  status: OrderStatus | "all";
  sort: { key: OrderSortKey; dir: SortDirection };
  page: number;
  /** ISO dates (inclusive) or null for "all time" */
  dateRange: [string, string] | null;
  selectedId: string | null;
}

const initialState: OrdersState = {
  query: "",
  status: "all",
  sort: { key: "date", dir: "desc" },
  page: 1,
  dateRange: null,
  selectedId: null,
};

const ordersSlice = createSlice({
  name: "orders",
  initialState,
  reducers: {
    setQuery(state, action: PayloadAction<string>) {
      state.query = action.payload;
      state.page = 1;
    },
    setStatus(state, action: PayloadAction<OrdersState["status"]>) {
      state.status = action.payload;
      state.page = 1;
    },
    toggleSort(state, action: PayloadAction<OrderSortKey>) {
      const key = action.payload;
      state.sort =
        state.sort.key === key
          ? { key, dir: state.sort.dir === "asc" ? "desc" : "asc" }
          : { key, dir: key === "customerName" ? "asc" : "desc" };
      state.page = 1;
    },
    setSort(state, action: PayloadAction<OrdersState["sort"]>) {
      state.sort = action.payload;
      state.page = 1;
    },
    setDateRange(state, action: PayloadAction<OrdersState["dateRange"]>) {
      state.dateRange = action.payload;
      state.page = 1;
    },
    setPage(state, action: PayloadAction<number>) {
      state.page = action.payload;
    },
    select(state, action: PayloadAction<string | null>) {
      state.selectedId = action.payload;
    },
    resetFilters(state) {
      state.query = "";
      state.status = "all";
      state.dateRange = null;
      state.page = 1;
    },
  },
});

export const ordersActions = ordersSlice.actions;
export default ordersSlice.reducer;
