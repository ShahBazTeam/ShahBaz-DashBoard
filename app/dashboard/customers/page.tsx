import type { Metadata } from "next";
import { CustomersView } from "@/features/customers/customers-view";

export const metadata: Metadata = { title: "مشتریان" };

export default function CustomersPage() {
  return <CustomersView />;
}
