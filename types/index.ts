export type OrderStatus = "pending" | "processing" | "shipped" | "delivered" | "cancelled";

export type PaymentMethod = "online" | "cod" | "wallet";

export type ProductCategory = "digital" | "fashion" | "home" | "beauty" | "food" | "books";

export type ProductStatus = "active" | "draft";

export type CustomerTier = "gold" | "silver" | "bronze" | "new";

export type ThemePreference = "light" | "dark" | "system";

export interface Product {
  id: string;
  sku: string;
  name: string;
  category: ProductCategory;
  /** Price in Toman */
  price: number;
  stock: number;
  sold: number;
  rating: number;
  status: ProductStatus;
  description: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  city: string;
  joinedAt: string;
  lastOrderAt: string;
  ordersCount: number;
  /** Lifetime spend in Toman */
  totalSpent: number;
  tier: CustomerTier;
}

export interface OrderItem {
  productId: string;
  name: string;
  quantity: number;
  unitPrice: number;
}

export interface Order {
  id: string;
  customerId: string;
  customerName: string;
  city: string;
  date: string;
  items: OrderItem[];
  shippingCost: number;
  total: number;
  status: OrderStatus;
  paymentMethod: PaymentMethod;
}

export interface DailySales {
  date: string;
  revenue: number;
  orders: number;
}

export interface Kpi {
  key: "revenue" | "orders" | "customers" | "conversion";
  label: string;
  value: number;
  /** Percentage change vs previous period */
  delta: number;
  format: "toman" | "number" | "percent";
}

export type SortDirection = "asc" | "desc";

export interface CitySales {
  city: string;
  revenue: number;
  orders: number;
}

export interface DashboardStats {
  kpis: Kpi[];
  dailySales: DailySales[];
  topProducts: Product[];
  salesByCity: CitySales[];
  recentOrders: Order[];
  openOrders: number;
}

export type OrderSortKey = "date" | "total" | "customerName";

export interface OrdersQuery {
  q?: string;
  from?: string;
  to?: string;
  status?: OrderStatus | "all";
  sort?: OrderSortKey;
  dir?: SortDirection;
  page?: number;
  pageSize?: number;
}

export interface OrdersResponse {
  items: Order[];
  total: number;
  page: number;
  pageCount: number;
  pageSize: number;
  counts: Record<OrderStatus | "all", number>;
}

export interface CustomerDetailResponse {
  customer: Customer;
  recentOrders: Order[];
}

export interface ApiError {
  message: string;
  issues?: Array<{ path: string; message: string }>;
}
