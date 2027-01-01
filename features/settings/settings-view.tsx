"use client";

import { App, Button, DatePicker, Form, Input, Switch } from "antd";
import dayjs, { type Dayjs } from "dayjs";
import { Monitor, Moon, Sun, type LucideIcon } from "lucide-react";
import { useState } from "react";
import { PageHeader } from "@/components/layout/page-header";
import { Avatar } from "@/components/ui/avatar";
import { Panel, PanelHeader } from "@/components/ui/panel";
import { useTheme } from "@/components/providers/theme-provider";
import { useMounted } from "@/hooks/use-mounted";
import { currentUser } from "@/lib/mock-data";
import { cn, formatDate, formatNumber, sleep } from "@/lib/utils";
import { profileSchema, type ProfileFormInput } from "@/lib/validations";
import { zodRule } from "@/lib/zod-antd";
import type { ThemePreference } from "@/types";

const THEME_OPTIONS: Array<{ value: ThemePreference; label: string; description: string; icon: LucideIcon }> = [
  { value: "light", label: "روشن", description: "برای محیط پرنور", icon: Sun },
  { value: "dark", label: "تیره", description: "برای کار در شب", icon: Moon },
  { value: "system", label: "خودکار", description: "هماهنگ با دستگاه", icon: Monitor },
];

const f = profileSchema.shape;
const jalali = (v: Dayjs) => formatDate(v.toISOString(), { year: "numeric", month: "long", day: "numeric" });

function ProfileForm() {
  const { message } = App.useApp();
  const [form] = Form.useForm<ProfileFormInput>();
  const [saving, setSaving] = useState(false);

  const onFinish = async (values: ProfileFormInput) => {
    setSaving(true);
    await sleep(500);
    setSaving(false);
    form.resetFields();
    form.setFieldsValue(values);
    message.success("اطلاعات حساب ذخیره شد.");
  };

  return (
    <Panel>
      <PanelHeader title="اطلاعات حساب" description="نام فروشگاه و راه‌های تماس روی فاکتورها و پیامک‌ها چاپ می‌شود." />
      <div className="p-5">
        <div className="mb-6 flex items-center gap-4">
          <Avatar name={currentUser.name} className="size-14 text-lg" />
          <div>
            <p className="font-bold">{currentUser.name}</p>
            <p className="text-sm text-slate-500 dark:text-slate-400">{currentUser.role}</p>
          </div>
        </div>
        <Form<ProfileFormInput>
          form={form}
          layout="vertical"
          initialValues={{ name: currentUser.name, email: currentUser.email, phone: currentUser.phone, shopName: currentUser.shopName, bio: currentUser.bio }}
          onFinish={onFinish}
          validateTrigger={["onBlur", "onSubmit"]}
          className="grid gap-x-4 sm:grid-cols-2"
        >
          <Form.Item name="name" label="نام و نام خانوادگی" required rules={[zodRule(f.name)]}>
            <Input autoComplete="name" />
          </Form.Item>
          <Form.Item name="shopName" label="نام فروشگاه" required rules={[zodRule(f.shopName)]}>
            <Input />
          </Form.Item>
          <Form.Item name="email" label="ایمیل" required rules={[zodRule(f.email)]}>
            <Input type="email" dir="ltr" autoComplete="email" />
          </Form.Item>
          <Form.Item name="phone" label="شماره موبایل" required rules={[zodRule(f.phone)]}>
            <Input type="tel" dir="ltr" inputMode="tel" autoComplete="tel" />
          </Form.Item>
          <Form.Item name="bio" label="معرفی کوتاه" rules={[zodRule(f.bio)]} className="sm:col-span-2">
            <Input.TextArea rows={3} maxLength={160} showCount={{ formatter: ({ count, maxLength }) => `${formatNumber(count)} از ${formatNumber(maxLength ?? 160)}` }} />
          </Form.Item>
          <div className="flex justify-end gap-2 sm:col-span-2">
            <Button htmlType="button" onClick={() => form.resetFields()}>
              بازنشانی
            </Button>
            <Button type="primary" htmlType="submit" loading={saving}>
              ذخیره تغییرات
            </Button>
          </div>
        </Form>
      </div>
    </Panel>
  );
}

function ThemeSettings() {
  const { preference, setPreference } = useTheme();
  const mounted = useMounted();
  const current = mounted ? preference : "system";
  return (
    <Panel>
      <PanelHeader title="ظاهر پنل" description="انتخاب شما در همین مرورگر ذخیره می‌شود." />
      <fieldset className="p-5">
        <legend className="sr-only">پوسته پنل</legend>
        <div className="grid grid-cols-3 gap-2">
          {THEME_OPTIONS.map(({ value, label, description, icon: Icon }) => (
            <label
              key={value}
              className={cn(
                "flex cursor-pointer flex-col gap-2 rounded-[var(--radius-well)] border p-3 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-brand-600",
                current === value ? "border-brand-600 bg-brand-50 dark:border-brand-400 dark:bg-slate-800" : "border-slate-200 hover:border-slate-300 dark:border-slate-700",
              )}
            >
              <input type="radio" name="theme" value={value} checked={current === value} onChange={() => setPreference(value)} className="sr-only" />
              <Icon className={cn("size-5", current === value ? "text-brand-700 dark:text-saffron-400" : "text-slate-500 dark:text-slate-400")} aria-hidden />
              <span className="text-sm font-bold">{label}</span>
              <span className="text-xs leading-5 text-slate-500 dark:text-slate-400">{description}</span>
            </label>
          ))}
        </div>
      </fieldset>
    </Panel>
  );
}

function StoreSettings() {
  const { message } = App.useApp();
  const [prefs, setPrefs] = useState({ newOrder: true, lowStock: true, weeklyReport: false, sms: false });
  const [closed, setClosed] = useState<[Dayjs, Dayjs] | null>(null);
  const items: Array<{ key: keyof typeof prefs; label: string; description: string }> = [
    { key: "newOrder", label: "سفارش جدید", description: "با ثبت هر سفارش اعلان بگیرید." },
    { key: "lowStock", label: "هشدار موجودی", description: "وقتی موجودی کالایی کمتر از ۱۵ عدد شود." },
    { key: "weeklyReport", label: "گزارش هفتگی", description: "خلاصه فروش هر شنبه صبح به ایمیل شما می‌رسد." },
    { key: "sms", label: "پیامک به مشتری", description: "کد رهگیری مرسوله برای مشتری پیامک شود." },
  ];

  return (
    <Panel>
      <PanelHeader title="اعلان‌ها و تعطیلی" description="چه خبرهایی برسد و فروشگاه چه روزهایی سفارش نگیرد." />
      <ul className="divide-y divide-slate-200 px-5 dark:divide-slate-800">
        {items.map((it) => (
          <li key={it.key} className="flex items-center justify-between gap-4 py-3">
            <div>
              <label htmlFor={`sw-${it.key}`} className="cursor-pointer text-sm font-semibold">
                {it.label}
              </label>
              <p id={`sw-${it.key}-desc`} className="text-xs text-slate-500 dark:text-slate-400">
                {it.description}
              </p>
            </div>
            <Switch
              id={`sw-${it.key}`}
              aria-describedby={`sw-${it.key}-desc`}
              checked={prefs[it.key]}
              onChange={(v) => {
                setPrefs((p) => ({ ...p, [it.key]: v }));
                message.info(`${it.label} ${v ? "روشن" : "خاموش"} شد.`);
              }}
            />
          </li>
        ))}
      </ul>
      <div className="border-t border-slate-200 p-5 dark:border-slate-800">
        <label htmlFor="closed-range" className="text-sm font-semibold">
          تعطیلی فروشگاه
        </label>
        <p className="mb-2 text-xs text-slate-500 dark:text-slate-400">در این بازه، سفارش جدید پذیرفته نمی‌شود و پیام تعطیلی در سایت نمایش داده می‌شود.</p>
        <DatePicker.RangePicker
          id="closed-range"
          className="w-full"
          format={jalali}
          value={closed}
          onChange={(v) => setClosed(v?.[0] && v[1] ? [v[0], v[1]] : null)}
          disabledDate={(d) => d.isBefore(dayjs("2026-12-31"), "day")}
          placeholder={["از تاریخ", "تا تاریخ"]}
        />
        {closed ? (
          <p className="mt-2 text-xs text-saffron-800 dark:text-saffron-300" role="status">
            فروشگاه از {jalali(closed[0])} تا {jalali(closed[1])} سفارش نمی‌گیرد.
          </p>
        ) : null}
      </div>
    </Panel>
  );
}

export function SettingsView() {
  return (
    <>
      <PageHeader title="تنظیمات" description="حساب کاربری، ظاهر پنل، اعلان‌ها و تعطیلی فروشگاه" />
      <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-6 xl:grid-cols-[minmax(0,1fr)_420px]">
        <ProfileForm />
        <div className="space-y-6">
          <ThemeSettings />
          <StoreSettings />
        </div>
      </div>
    </>
  );
}
