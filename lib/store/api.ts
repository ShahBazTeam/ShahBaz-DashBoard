import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { ProductPayload } from "@/lib/validations";
import type { Customer, CustomerDetailResponse, DashboardStats, OrdersQuery, OrdersResponse, Product } from "@/types";

/**
 * RTK Query client for the REST-style mock API in `app/api/*`.
 * Product mutations update the cached list from the server response (no refetch needed),
 * because the demo API is stateless.
 */
export const api = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({ baseUrl: "/api" }),
  tagTypes: ["Stats", "Orders", "Products", "Customers"],
  endpoints: (build) => ({
    getStats: build.query<DashboardStats, void>({
      query: () => "stats",
      providesTags: ["Stats"],
    }),
    getOrders: build.query<OrdersResponse, OrdersQuery>({
      query: (params) => ({ url: "orders", params }),
      providesTags: ["Orders"],
    }),
    getProducts: build.query<Product[], void>({
      query: () => "products",
      providesTags: ["Products"],
    }),
    addProduct: build.mutation<Product, ProductPayload>({
      query: (body) => ({ url: "products", method: "POST", body }),
      async onQueryStarted(_arg, { dispatch, queryFulfilled }) {
        const { data } = await queryFulfilled;
        dispatch(api.util.updateQueryData("getProducts", undefined, (draft) => {
          draft.unshift(data);
        }));
      },
    }),
    updateProduct: build.mutation<Product, { id: string; body: ProductPayload }>({
      query: ({ id, body }) => ({ url: `products/${id}`, method: "PATCH", body }),
      async onQueryStarted(_arg, { dispatch, queryFulfilled }) {
        const { data } = await queryFulfilled;
        dispatch(api.util.updateQueryData("getProducts", undefined, (draft) => {
          const index = draft.findIndex((p) => p.id === data.id);
          if (index !== -1) draft[index] = { ...draft[index], ...data };
        }));
      },
    }),
    getCustomers: build.query<Customer[], void>({
      query: () => "customers",
      providesTags: ["Customers"],
    }),
    getCustomer: build.query<CustomerDetailResponse, string>({
      query: (id) => `customers/${id}`,
    }),
  }),
});

export const {
  useGetStatsQuery,
  useGetOrdersQuery,
  useGetProductsQuery,
  useAddProductMutation,
  useUpdateProductMutation,
  useGetCustomersQuery,
  useGetCustomerQuery,
} = api;
