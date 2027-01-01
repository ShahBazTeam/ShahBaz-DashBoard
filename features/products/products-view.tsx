"use client";

import { App, Button, Input, Segmented, Select, Skeleton } from "antd";
import { LayoutGrid, List, PackageOpen, Plus } from "lucide-react";
import { useCallback, useDeferredValue, useMemo } from "react";
import { PageHeader } from "@/components/layout/page-header";
import { EmptyState } from "@/components/ui/empty-state";
import { Panel } from "@/components/ui/panel";
import { CATEGORY_LABELS } from "@/lib/constants";
import { useAddProductMutation, useGetProductsQuery, useUpdateProductMutation } from "@/lib/store/api";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import { formatNumber } from "@/lib/utils";
import type { ProductFormValues } from "@/lib/validations";
import type { ProductCategory } from "@/types";
import { ProductCard, ProductRow } from "./product-card";
import { ProductFormModal } from "./product-form-modal";
import { productsActions } from "./products-slice";

export function ProductsView() {
  const dispatch = useAppDispatch();
  const { message } = App.useApp();
  const { view, query, category, dialog } = useAppSelector((s) => s.products);
  const { data: products = [], isLoading, isError, refetch } = useGetProductsQuery();
  const [addProduct, addState] = useAddProductMutation();
  const [updateProduct, updateState] = useUpdateProductMutation();
  const deferredQuery = useDeferredValue(query);

  const visible = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    return products.filter((p) => (category === "all" || p.category === category) && (!q || p.name.includes(q) || p.sku.toLowerCase().includes(q)));
  }, [products, deferredQuery, category]);

  const editing = dialog.editingId ? (products.find((p) => p.id === dialog.editingId) ?? null) : null;
  const suggestedSku = `NM-${String(1000 + products.length * 7).padStart(4, "0")}`;
  const onEdit = useCallback((id: string) => dispatch(productsActions.openEdit(id)), [dispatch]);

  const handleSubmit = async (values: ProductFormValues) => {
    try {
      if (editing) {
        await updateProduct({ id: editing.id, body: values }).unwrap();
        message.success(`تغییرات «${values.name}» ذخیره شد.`);
      } else {
        await addProduct(values).unwrap();
        message.success(`«${values.name}» به محصولات اضافه شد.`);
      }
      dispatch(productsActions.closeDialog());
    } catch {
      message.error("ذخیره نشد. اطلاعات را بررسی کنید و دوباره ذخیره کنید.");
    }
  };

  return (
    <>
      <PageHeader
        title="محصولات"
        description={`${formatNumber(products.length)} محصول در ${formatNumber(Object.keys(CATEGORY_LABELS).length)} دسته‌بندی`}
        actions={
          <Button type="primary" icon={<Plus className="size-4" aria-hidden />} onClick={() => dispatch(productsActions.openCreate())}>
            افزودن محصول
          </Button>
        }
      />

      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center">
        <Input.Search
          allowClear
          value={query}
          onChange={(e) => dispatch(productsActions.setQuery(e.target.value))}
          placeholder="نام محصول یا کد کالا"
          aria-label="جستجوی محصول"
          className="sm:max-w-xs"
        />
        <Select<ProductCategory | "all">
          value={category}
          onChange={(v) => dispatch(productsActions.setCategory(v))}
          aria-label="فیلتر دسته‌بندی"
          className="sm:w-56"
          options={[{ value: "all", label: "همه دسته‌بندی‌ها" }, ...(Object.keys(CATEGORY_LABELS) as ProductCategory[]).map((c) => ({ value: c, label: CATEGORY_LABELS[c] }))]}
        />
        <Segmented<"grid" | "list">
          className="sm:ms-auto"
          value={view}
          onChange={(v) => dispatch(productsActions.setView(v))}
          aria-label="نحوه نمایش"
          options={[
            { value: "grid", icon: <LayoutGrid className="size-4" aria-hidden />, title: "نمایش شبکه‌ای", label: <span className="sr-only">شبکه‌ای</span> },
            { value: "list", icon: <List className="size-4" aria-hidden />, title: "نمایش فهرستی", label: <span className="sr-only">فهرستی</span> },
          ]}
        />
      </div>

      {isLoading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4" role="status" aria-label="در حال بارگذاری محصولات">
          {Array.from({ length: 8 }, (_, i) => (
            <Panel key={i} className="p-3">
              <Skeleton.Node active style={{ width: "100%", height: 112 }} className="w-full!" />
              <Skeleton active paragraph={{ rows: 2 }} className="mt-3" />
            </Panel>
          ))}
        </div>
      ) : isError ? (
        <Panel>
          <EmptyState icon={PackageOpen} title="محصولات دریافت نشد" description="ارتباط با سرور برقرار نشد." action={<Button onClick={() => refetch()}>تلاش دوباره</Button>} />
        </Panel>
      ) : visible.length === 0 ? (
        <Panel>
          <EmptyState
            icon={PackageOpen}
            title="محصولی با این جستجو نیست"
            description="جستجو یا دسته‌بندی را تغییر دهید، یا همین محصول را اضافه کنید."
            action={
              <div className="flex gap-2">
                <Button onClick={() => dispatch(productsActions.resetFilters())}>پاک کردن فیلترها</Button>
                <Button type="primary" onClick={() => dispatch(productsActions.openCreate())}>
                  افزودن محصول
                </Button>
              </div>
            }
          />
        </Panel>
      ) : (
        <ul className={view === "grid" ? "grid gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4" : "space-y-3"} aria-label="فهرست محصولات">
          {visible.map((p) => (
            <li key={p.id}>{view === "grid" ? <ProductCard product={p} onEdit={onEdit} /> : <ProductRow product={p} onEdit={onEdit} />}</li>
          ))}
        </ul>
      )}

      <ProductFormModal
        open={dialog.open}
        product={editing}
        suggestedSku={suggestedSku}
        submitting={addState.isLoading || updateState.isLoading}
        onCancel={() => dispatch(productsActions.closeDialog())}
        onSubmit={handleSubmit}
      />
    </>
  );
}
