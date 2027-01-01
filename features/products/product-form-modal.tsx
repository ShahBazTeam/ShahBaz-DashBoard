"use client";

import { Form, Input, Modal, Radio, Select } from "antd";
import { CATEGORY_LABELS, PRODUCT_STATUS_LABELS } from "@/lib/constants";
import { formatNumber } from "@/lib/utils";
import { productSchema, type ProductFormInput, type ProductFormValues } from "@/lib/validations";
import { zodRule } from "@/lib/zod-antd";
import type { Product, ProductCategory, ProductStatus } from "@/types";

interface ProductFormModalProps {
  open: boolean;
  product: Product | null;
  suggestedSku: string;
  submitting: boolean;
  onCancel: () => void;
  onSubmit: (values: ProductFormValues) => void;
}

const fields = productSchema.shape;

const toInitial = (p: Product | null, sku: string): ProductFormInput =>
  p
    ? { name: p.name, sku: p.sku, category: p.category, price: String(p.price), stock: String(p.stock), status: p.status, description: p.description }
    : { name: "", sku, category: "digital", price: "", stock: "", status: "active", description: "" };

export function ProductFormModal({ open, product, suggestedSku, submitting, onCancel, onSubmit }: ProductFormModalProps) {
  const [form] = Form.useForm<ProductFormInput>();
  const description = Form.useWatch("description", form) ?? "";

  const handleFinish = (values: ProductFormInput) => {
    // Same zod schema as the REST handler: parses Persian digits and returns typed numbers.
    onSubmit(productSchema.parse(values));
  };

  return (
    <Modal
      open={open}
      title={product ? "ویرایش محصول" : "افزودن محصول"}
      okText={product ? "ذخیره تغییرات" : "افزودن محصول"}
      cancelText="انصراف"
      onCancel={onCancel}
      onOk={() => form.submit()}
      confirmLoading={submitting}
      width={640}
      destroyOnHidden
    >
      <p className="-mt-1 mb-5 text-[13px] text-slate-500 dark:text-slate-400">{product ? product.name : "فیلدهای ستاره‌دار الزامی‌اند."}</p>
      <Form<ProductFormInput> form={form} initialValues={toInitial(product, suggestedSku)} layout="vertical" requiredMark onFinish={handleFinish} validateTrigger={["onBlur", "onSubmit"]} className="grid gap-x-4 sm:grid-cols-2">
        <Form.Item name="name" label="نام محصول" required rules={[zodRule(fields.name)]} className="sm:col-span-2">
          <Input autoFocus placeholder="مثلاً ماگ سرامیکی دست‌ساز" />
        </Form.Item>
        <Form.Item name="sku" label="کد کالا" required rules={[zodRule(fields.sku)]} extra="دو حرف لاتین، خط تیره و چهار رقم؛ مثل NM-1234">
          <Input dir="ltr" placeholder="NM-1234" />
        </Form.Item>
        <Form.Item name="category" label="دسته‌بندی" required>
          <Select
            options={(Object.keys(CATEGORY_LABELS) as ProductCategory[]).map((c) => ({ value: c, label: CATEGORY_LABELS[c] }))}
          />
        </Form.Item>
        <Form.Item name="price" label="قیمت (تومان)" required rules={[zodRule(fields.price)]} extra="اعداد فارسی هم پذیرفته می‌شوند">
          <Input inputMode="numeric" placeholder="۲۵۰۰۰۰" />
        </Form.Item>
        <Form.Item name="stock" label="موجودی انبار" required rules={[zodRule(fields.stock)]}>
          <Input inputMode="numeric" placeholder="۰" />
        </Form.Item>
        <Form.Item name="status" label="وضعیت انتشار" className="sm:col-span-2">
          <Radio.Group
            optionType="button"
            buttonStyle="solid"
            options={(Object.keys(PRODUCT_STATUS_LABELS) as ProductStatus[]).map((s) => ({ value: s, label: PRODUCT_STATUS_LABELS[s] }))}
          />
        </Form.Item>
        <Form.Item name="description" label="توضیحات" rules={[zodRule(fields.description)]} extra={`${formatNumber(description.length)} از ۳۰۰ حرف`} className="sm:col-span-2">
          <Input.TextArea rows={3} placeholder="ویژگی‌های اصلی محصول را کوتاه بنویسید." />
        </Form.Item>
      </Form>
    </Modal>
  );
}
