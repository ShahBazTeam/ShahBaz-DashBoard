import type { CustomerTier, OrderStatus, PaymentMethod, ProductCategory, ProductStatus } from "@/types";

export const SHOP_NAME = "فروشگاه نمونه";

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  pending: "در انتظار پرداخت",
  processing: "در حال پردازش",
  shipped: "ارسال شده",
  delivered: "تحویل شده",
  cancelled: "لغو شده",
};

export const ORDER_STATUS_ORDER: OrderStatus[] = ["pending", "processing", "shipped", "delivered", "cancelled"];

export const PAYMENT_METHOD_LABELS: Record<PaymentMethod, string> = {
  online: "درگاه پرداخت آنلاین",
  cod: "پرداخت در محل",
  wallet: "کیف پول",
};

export const CATEGORY_LABELS: Record<ProductCategory, string> = {
  digital: "کالای دیجیتال",
  fashion: "مد و پوشاک",
  home: "خانه و آشپزخانه",
  beauty: "آرایشی و بهداشتی",
  food: "خوراکی",
  books: "کتاب و لوازم‌التحریر",
};

export const PRODUCT_STATUS_LABELS: Record<ProductStatus, string> = {
  active: "فعال",
  draft: "پیش‌نویس",
};

export const TIER_LABELS: Record<CustomerTier, string> = {
  gold: "طلایی",
  silver: "نقره‌ای",
  bronze: "برنزی",
  new: "مشتری جدید",
};
