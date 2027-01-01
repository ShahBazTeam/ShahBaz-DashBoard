import { LayoutDashboard, Package, Settings, ShoppingCart, Users, type LucideIcon } from "lucide-react";

export interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
  /** Shows the open-orders count from /api/stats */
  showQueue?: boolean;
}

export const NAV_ITEMS: NavItem[] = [
  { href: "/dashboard", label: "نمای کلی", icon: LayoutDashboard },
  { href: "/dashboard/orders", label: "سفارش‌ها", icon: ShoppingCart, showQueue: true },
  { href: "/dashboard/products", label: "محصولات", icon: Package },
  { href: "/dashboard/customers", label: "مشتریان", icon: Users },
  { href: "/dashboard/settings", label: "تنظیمات", icon: Settings },
];

export function isActive(pathname: string, href: string): boolean {
  return href === "/dashboard" ? pathname === "/dashboard" : pathname === href || pathname.startsWith(`${href}/`);
}
