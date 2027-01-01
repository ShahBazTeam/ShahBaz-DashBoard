import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

const TIME_ZONE = "Asia/Tehran";

/** Persian digits with Persian grouping, e.g. 12500 → «۱۲٬۵۰۰» */
export function formatNumber(value: number, options?: Intl.NumberFormatOptions): string {
  return value.toLocaleString("fa-IR", options);
}

/** Full Toman amount, e.g. «۱۲٬۵۰۰٬۰۰۰ تومان» */
export function formatToman(value: number): string {
  return `${formatNumber(Math.round(value))} تومان`;
}

/** Compact Toman amount for KPI/axis labels, e.g. «۱۲٫۴ میلیون» */
export function formatCompactToman(value: number, withUnit = true): string {
  const abs = Math.abs(value);
  let scaled = value;
  let unit = "";
  if (abs >= 1_000_000_000) {
    scaled = value / 1_000_000_000;
    unit = "میلیارد";
  } else if (abs >= 1_000_000) {
    scaled = value / 1_000_000;
    unit = "میلیون";
  } else if (abs >= 1_000) {
    scaled = value / 1_000;
    unit = "هزار";
  }
  const num = formatNumber(scaled, { maximumFractionDigits: 1 });
  const parts = [num, unit, withUnit ? "تومان" : ""].filter(Boolean);
  return parts.join(" ");
}

export function formatPercent(value: number, fractionDigits = 1): string {
  return `${formatNumber(value, { maximumFractionDigits: fractionDigits, minimumFractionDigits: 0 })}٪`;
}

/** Solar Hijri (Jalali) date, e.g. «۱۰ دی ۱۴۰۵» */
export function formatDate(iso: string, options?: Intl.DateTimeFormatOptions): string {
  return new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
    timeZone: TIME_ZONE,
    year: "numeric",
    month: "long",
    day: "numeric",
    ...options,
  }).format(new Date(iso));
}

export function formatDateTime(iso: string): string {
  return formatDate(iso, { hour: "2-digit", minute: "2-digit" });
}

export function formatShortDate(iso: string): string {
  return new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
    timeZone: TIME_ZONE,
    month: "short",
    day: "numeric",
  }).format(new Date(iso));
}

export function toPersianDigits(input: string | number): string {
  return String(input).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)] ?? d);
}

/** Converts Persian/Arabic digits typed by a user to Latin digits. */
export function toLatinDigits(input: string): string {
  return input
    .replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)));
}

export function initials(name: string): string {
  const parts = name.trim().split(/\s+/);
  return parts
    .slice(0, 2)
    .map((p) => p.charAt(0))
    .join("‌");
}

export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
