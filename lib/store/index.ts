import { configureStore } from "@reduxjs/toolkit";
import { setupListeners } from "@reduxjs/toolkit/query";
import { api } from "./api";
import customersReducer from "@/features/customers/customers-slice";
import ordersReducer from "@/features/orders/orders-slice";
import productsReducer from "@/features/products/products-slice";
import themeReducer from "./slices/theme-slice";
import uiReducer from "./slices/ui-slice";

/** One store per request/browser tab (Next.js App Router pattern). */
export function makeStore() {
  const store = configureStore({
    reducer: {
      [api.reducerPath]: api.reducer,
      ui: uiReducer,
      theme: themeReducer,
      orders: ordersReducer,
      products: productsReducer,
      customers: customersReducer,
    },
    middleware: (getDefault) => getDefault().concat(api.middleware),
  });
  setupListeners(store.dispatch);
  return store;
}

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
