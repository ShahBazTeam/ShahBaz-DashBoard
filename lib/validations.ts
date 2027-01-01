import { z } from "zod";
import { toLatinDigits } from "./utils";

/** Accepts Persian, Arabic or Latin digits and thousands separators, returns a number. */
const numericString = (label: string) =>
  z
    .string()
    .trim()
    .min(1, `${label} را وارد کنید.`)
    .transform((v) => toLatinDigits(v).replace(/[,٬\s]/g, ""))
    .refine((v) => /^\d+$/.test(v), `${label} باید فقط عدد باشد.`)
    .transform(Number);

export const productSchema = z.object({
  name: z.string().trim().min(3, "نام محصول باید حداقل ۳ حرف باشد.").max(80, "نام محصول حداکثر ۸۰ حرف است."),
  sku: z
    .string()
    .trim()
    .toUpperCase()
    .regex(/^[A-Z]{2}-\d{4}$/, "کد کالا باید به شکل NM-1234 باشد."),
  category: z.enum(["digital", "fashion", "home", "beauty", "food", "books"], { message: "یک دسته‌بندی انتخاب کنید." }),
  price: numericString("قیمت")
    .pipe(z.number().min(10_000, "حداقل قیمت ۱۰٬۰۰۰ تومان است.").max(500_000_000, "قیمت بیش از حد مجاز است.")),
  stock: numericString("موجودی").pipe(z.number().int().max(100_000, "موجودی بیش از حد مجاز است.")),
  status: z.enum(["active", "draft"]),
  description: z.string().trim().max(300, "توضیحات حداکثر ۳۰۰ حرف است."),
});

/** API payload (numbers already parsed) — used by the route handlers for server-side validation. */
export const productPayloadSchema = productSchema.extend({
  price: z.number().min(10_000, "حداقل قیمت ۱۰٬۰۰۰ تومان است.").max(500_000_000, "قیمت بیش از حد مجاز است."),
  stock: z.number().int().min(0).max(100_000, "موجودی بیش از حد مجاز است."),
});

export type ProductPayload = z.infer<typeof productPayloadSchema>;

export type ProductFormInput = z.input<typeof productSchema>;
export type ProductFormValues = z.output<typeof productSchema>;

export const profileSchema = z.object({
  name: z.string().trim().min(3, "نام و نام خانوادگی را کامل وارد کنید."),
  email: z.string().trim().email("ایمیل معتبر نیست."),
  phone: z
    .string()
    .trim()
    .transform((v) => toLatinDigits(v))
    .refine((v) => /^09\d{9}$/.test(v), "شماره موبایل باید ۱۱ رقم و با ۰۹ شروع شود."),
  shopName: z.string().trim().min(2, "نام فروشگاه را وارد کنید."),
  bio: z.string().trim().max(160, "معرفی کوتاه حداکثر ۱۶۰ حرف است."),
});

export type ProfileFormInput = z.input<typeof profileSchema>;
export type ProfileFormValues = z.output<typeof profileSchema>;
