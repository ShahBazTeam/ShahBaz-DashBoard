/**
 * Deterministic, clearly fictional mock data for «فروشگاه نمونه».
 * A seeded PRNG keeps server and client renders identical (no hydration drift).
 */
import type {
  Customer,
  CustomerTier,
  DailySales,
  Kpi,
  Order,
  OrderItem,
  OrderStatus,
  PaymentMethod,
  Product,
} from "@/types";

/** Fixed "today" for the demo so every render produces the same data. */
export const DEMO_NOW = new Date("2026-12-31T14:30:00+03:30");
const DAY = 24 * 60 * 60 * 1000;

function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const rand = mulberry32(1405);
const randInt = (min: number, max: number) => Math.floor(rand() * (max - min + 1)) + min;
function pick<T>(list: readonly T[]): T {
  const item = list[Math.floor(rand() * list.length)];
  if (item === undefined) throw new Error("pick() called on empty list");
  return item;
}
const roundTo = (value: number, step: number) => Math.round(value / step) * step;

/* ---------------------------------- Products --------------------------------- */

const PRODUCT_SEED: Array<Omit<Product, "id" | "sku" | "sold" | "rating" | "status"> & { popularity: number }> = [
  { name: "هدفون بی‌سیم آوا مدل X2", category: "digital", price: 2_850_000, stock: 42, popularity: 10, description: "هدفون بلوتوث با حذف نویز فعال و ۳۰ ساعت شارژدهی." },
  { name: "ساعت هوشمند پویا اسپرت", category: "digital", price: 4_390_000, stock: 18, popularity: 8, description: "پایش ضربان قلب، خواب و ۱۴ حالت ورزشی با صفحه AMOLED." },
  { name: "پاوربانک ۲۰۰۰۰ میلی‌آمپر نیرو", category: "digital", price: 1_240_000, stock: 65, popularity: 9, description: "شارژ سریع ۲۲.۵ وات با دو خروجی USB و یک خروجی Type-C." },
  { name: "اسپیکر قابل حمل نوا مینی", category: "digital", price: 1_690_000, stock: 0, popularity: 6, description: "اسپیکر ضدآب با صدای ۳۶۰ درجه و بند آویز." },
  { name: "کیف دوشی چرم طبیعی ترمه", category: "fashion", price: 3_200_000, stock: 12, popularity: 7, description: "چرم گاوی دباغی گیاهی، دوخت دستی و بند قابل تنظیم." },
  { name: "شال نخی طرح سنتی گلستان", category: "fashion", price: 480_000, stock: 96, popularity: 8, description: "نخ پنبه‌ای ۱۰۰٪ با چاپ دستی قلمکار." },
  { name: "کفش پیاده‌روی سبک رهرو", category: "fashion", price: 2_150_000, stock: 27, popularity: 7, description: "زیره طبی با رویه توری تنفس‌پذیر." },
  { name: "ماگ سرامیکی دست‌ساز فیروزه", category: "home", price: 390_000, stock: 140, popularity: 9, description: "لعاب فیروزه‌ای، ساخت کارگاه‌های سفال لالجین." },
  { name: "ست قابلمه گرانیتی ۷ پارچه", category: "home", price: 6_750_000, stock: 9, popularity: 5, description: "پوشش نچسب گرانیتی، مناسب همه نوع اجاق." },
  { name: "چراغ مطالعه LED تابان", category: "home", price: 890_000, stock: 53, popularity: 6, description: "سه حالت نور و تنظیم شدت با لمس." },
  { name: "کرم مرطوب‌کننده آلوئه‌ورا گیاه", category: "beauty", price: 285_000, stock: 210, popularity: 10, description: "مناسب پوست خشک و حساس، بدون پارابن." },
  { name: "ست مسواک برقی درخشان", category: "beauty", price: 1_150_000, stock: 31, popularity: 5, description: "دو سری یدک با تایمر دو دقیقه‌ای." },
  { name: "چای سیاه ممتاز لاهیجان ۵۰۰ گرمی", category: "food", price: 320_000, stock: 180, popularity: 10, description: "برگ درشت بهاره از باغ‌های شمال." },
  { name: "زعفران سرگل قائنات یک مثقال", category: "food", price: 1_450_000, stock: 74, popularity: 8, description: "زعفران درجه یک با بسته‌بندی خاتم." },
  { name: "دفتر یادداشت جلد چرمی کاغذ کاهی", category: "books", price: 260_000, stock: 120, popularity: 7, description: "۱۹۲ برگ کاغذ کاهی ۸۰ گرمی با بند نگهدارنده." },
  { name: "کتاب «هنر برنامه‌ریزی روزانه»", category: "books", price: 195_000, stock: 0, popularity: 4, description: "راهنمای عملی مدیریت زمان برای کسب‌وکارهای کوچک." },
];

export const products: Product[] = PRODUCT_SEED.map(({ popularity, ...p }, i) => ({
  ...p,
  id: `p-${i + 1}`,
  sku: `NM-${String(1000 + i * 7).padStart(4, "0")}`,
  sold: popularity * randInt(18, 30),
  rating: Math.round((3.8 + rand() * 1.2) * 10) / 10,
  status: i === 15 ? "draft" : "active",
}));

/* --------------------------------- Customers --------------------------------- */

const FIRST_NAMES = ["سارا", "علی", "مریم", "رضا", "نگار", "امیر", "زهرا", "حسین", "فاطمه", "محمد", "الهام", "پویا", "نرگس", "کاوه", "مهسا", "آرش", "شیرین", "بهراد", "لیلا", "سینا"];
const LAST_NAMES = ["احمدی", "محمدی", "کریمی", "رضایی", "حسینی", "موسوی", "جعفری", "نوری", "صادقی", "اکبری", "رحیمی", "قاسمی", "یزدانی", "طاهری", "شریفی", "فرهادی", "کاظمی", "میرزایی"];
const LATIN_FIRST = ["sara", "ali", "maryam", "reza", "negar", "amir", "zahra", "hossein", "fatemeh", "mohammad", "elham", "pouya", "narges", "kaveh", "mahsa", "arash", "shirin", "behrad", "leila", "sina"];
const CITIES = ["تهران", "اصفهان", "شیراز", "مشهد", "تبریز", "رشت", "کرج", "یزد", "کرمان", "اهواز", "قزوین", "همدان"];

function tierFor(spent: number, orders: number): CustomerTier {
  if (orders <= 1) return "new";
  if (spent >= 35_000_000) return "gold";
  if (spent >= 15_000_000) return "silver";
  return "bronze";
}

const baseCustomers = Array.from({ length: 48 }, (_, i) => {
  const fi = randInt(0, FIRST_NAMES.length - 1);
  const li = randInt(0, LAST_NAMES.length - 1);
  const joinedDaysAgo = randInt(20, 720);
  return {
    id: `c-${i + 1}`,
    name: `${FIRST_NAMES[fi]} ${LAST_NAMES[li]}`,
    email: `${LATIN_FIRST[fi]}.${i + 11}@example.com`,
    phone: `09${randInt(10, 39)}${String(randInt(1000000, 9999999))}`,
    city: pick(CITIES),
    joinedAt: new Date(DEMO_NOW.getTime() - joinedDaysAgo * DAY).toISOString(),
  };
});

/* ----------------------------------- Orders ---------------------------------- */

const STATUS_WEIGHTS: Array<[OrderStatus, number]> = [
  ["delivered", 52],
  ["shipped", 18],
  ["processing", 14],
  ["pending", 9],
  ["cancelled", 7],
];

function weightedStatus(daysAgo: number): OrderStatus {
  // Recent orders are more likely to still be in progress.
  if (daysAgo <= 1) return pick<OrderStatus>(["pending", "processing", "processing", "shipped"]);
  if (daysAgo <= 3) return pick<OrderStatus>(["processing", "shipped", "shipped", "delivered", "cancelled"]);
  const total = STATUS_WEIGHTS.reduce((s, [, w]) => s + w, 0);
  let r = rand() * total;
  for (const [status, w] of STATUS_WEIGHTS) {
    r -= w;
    if (r <= 0) return status;
  }
  return "delivered";
}

const PAYMENT_METHODS: PaymentMethod[] = ["online", "online", "online", "wallet", "cod"];

const productWeights = PRODUCT_SEED.map((p) => p.popularity);
function pickProduct(): Product {
  const total = productWeights.reduce((a, b) => a + b, 0);
  let r = rand() * total;
  for (let i = 0; i < products.length; i++) {
    r -= productWeights[i] ?? 0;
    if (r <= 0) return products[i] as Product;
  }
  return products[0] as Product;
}

export const orders: Order[] = Array.from({ length: 124 }, () => {
  const daysAgo = Math.floor(Math.pow(rand(), 1.15) * 30);
  const minutes = randInt(8 * 60, 23 * 60 + 30);
  const date = new Date(DEMO_NOW.getTime() - daysAgo * DAY);
  date.setUTCHours(0, 0, 0, 0);
  const at = new Date(date.getTime() + (minutes - 210) * 60 * 1000); // shift to Tehran wall clock
  const customer = pick(baseCustomers);
  const lineCount = randInt(1, 3);
  const seen = new Set<string>();
  const items: OrderItem[] = [];
  for (let l = 0; l < lineCount; l++) {
    const product = pickProduct();
    if (seen.has(product.id)) continue;
    seen.add(product.id);
    items.push({ productId: product.id, name: product.name, quantity: product.price > 2_000_000 ? 1 : randInt(1, 3), unitPrice: product.price });
  }
  const subtotal = items.reduce((s, it) => s + it.quantity * it.unitPrice, 0);
  const shippingCost = subtotal >= 3_000_000 ? 0 : roundTo(45_000 + rand() * 40_000, 5_000);
  return {
    id: "",
    customerId: customer.id,
    customerName: customer.name,
    city: customer.city,
    date: at.toISOString(),
    items,
    shippingCost,
    total: subtotal + shippingCost,
    status: weightedStatus(daysAgo),
    paymentMethod: pick(PAYMENT_METHODS),
  };
})
  .sort((a, b) => b.date.localeCompare(a.date))
  // Number orders chronologically so the newest order has the highest id.
  .map((o, i, list) => ({ ...o, id: `NM-${14700 + list.length - i}` }));

/* --------------------------- Customers (aggregated) -------------------------- */

export const customers: Customer[] = baseCustomers
  .map((c) => {
    const own = orders.filter((o) => o.customerId === c.id && o.status !== "cancelled");
    // Historical orders before the 30-day window make lifetime values realistic.
    const historicOrders = randInt(0, 9);
    const historicSpend = historicOrders * roundTo(900_000 + rand() * 2_600_000, 10_000);
    const ordersCount = own.length + historicOrders;
    const totalSpent = own.reduce((s, o) => s + o.total, 0) + historicSpend;
    const lastOrderAt = own[0]?.date ?? new Date(DEMO_NOW.getTime() - randInt(35, 160) * DAY).toISOString();
    return { ...c, ordersCount, totalSpent, lastOrderAt, tier: tierFor(totalSpent, ordersCount) };
  })
  .filter((c) => c.ordersCount > 0)
  .sort((a, b) => b.totalSpent - a.totalSpent);

/* -------------------------------- Daily sales -------------------------------- */

export const dailySales: DailySales[] = Array.from({ length: 30 }, (_, i) => {
  const daysAgo = 29 - i;
  const d = new Date(DEMO_NOW.getTime() - daysAgo * DAY);
  const weekday = d.getUTCDay(); // Thursday/Friday are peak shopping days in Iran
  const weekend = weekday === 4 || weekday === 5 ? 1.35 : 1;
  const trend = 1 + i * 0.018;
  const noise = 0.82 + rand() * 0.36;
  const orderCount = Math.round(38 * trend * weekend * noise);
  const revenue = roundTo(orderCount * (1_650_000 + rand() * 450_000), 10_000);
  return { date: d.toISOString(), revenue, orders: orderCount };
});

/* ------------------------------------ KPIs ----------------------------------- */

const totalRevenue = dailySales.reduce((s, d) => s + d.revenue, 0);
const totalOrders = dailySales.reduce((s, d) => s + d.orders, 0);

export const kpis: Kpi[] = [
  { key: "revenue", label: "فروش ۳۰ روز اخیر", value: totalRevenue, delta: 12.4, format: "toman" },
  { key: "orders", label: "سفارش‌ها", value: totalOrders, delta: 8.1, format: "number" },
  { key: "customers", label: "مشتریان فعال", value: 1_284, delta: 5.6, format: "number" },
  { key: "conversion", label: "نرخ تبدیل", value: 3.8, delta: -0.4, format: "percent" },
];

export const topProducts: Product[] = [...products].sort((a, b) => b.sold * b.price - a.sold * a.price).slice(0, 5);

/** Revenue per city over the 30-day window (non-cancelled orders), top 6. */
export const salesByCity: Array<{ city: string; revenue: number; orders: number }> = Object.values(
  orders
    .filter((o) => o.status !== "cancelled")
    .reduce<Record<string, { city: string; revenue: number; orders: number }>>((acc, o) => {
      const entry = (acc[o.city] ??= { city: o.city, revenue: 0, orders: 0 });
      entry.revenue += o.total;
      entry.orders += 1;
      return acc;
    }, {}),
)
  .sort((a, b) => b.revenue - a.revenue)
  .slice(0, 6);

export const currentUser = {
  name: "سمیرا رحمانی",
  role: "مدیر فروشگاه",
  email: "admin@example.com",
  phone: "09121234567",
  shopName: "فروشگاه نمونه",
  bio: "مدیریت سفارش‌ها و پشتیبانی مشتریان فروشگاه نمونه.",
};
