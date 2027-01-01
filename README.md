<div dir="rtl">

# داشبورد هوشمند فروشگاه — شهباز تیم

پنل مدیریت یک فروشگاه اینترنتی ایرانی (فروشگاه فرضی «فروشگاه نمونه»). رابط کاملاً فارسی و راست‌به‌چپ است و یک صفحه ورود سه‌بعدی دارد. همه داده‌ها ساختگی‌اند و از یک REST API نمونه داخل همین پروژه (`app/api/*`) خوانده می‌شوند.

**طراحی و توسعه: تیم شهباز — [shahbazteam.ir](https://shahbazteam.ir)**

**پیش‌نمایش زنده:** [shahbazteam.github.io/ShahBaz-DashBoard](https://shahbazteam.github.io/ShahBaz-DashBoard/)

## امکانات

- **صفحه ورود (`/`)**: Server Component با SSR و سئو (متادیتا، OpenGraph و JSON-LD). صحنه سه‌بعدی تعاملی با React Three Fiber دارد: کیسه خرید زعفرانی، کاشی‌های شمسه فیروزه‌ای و سکه‌های طلایی، با پارالاکس ماوس و حرکت وابسته به اسکرول (Framer Motion). همه هندسه‌ها کدنویسی شده‌اند و هیچ مدل یا HDRI بیرونی دانلود نمی‌شود.
- **نمای کلی (`/dashboard`)**: نوار شاخص‌های کلیدی با شمارنده متحرک، نمودار فروش ۳۰ روزه (Recharts، بارگذاری تنبل)، پرفروش‌ترین محصولات، نمودار سه‌بعدی فروش به تفکیک شهر (با `next/dynamic` و `ssr: false` و حالت جایگزین دوبعدی) و جدول سفارش‌های اخیر.
- **سفارش‌ها (`/dashboard/orders`)**: جدول Ant Design با جستجو، مرتب‌سازی و صفحه‌بندی سمت سرور از `GET /api/orders`، فیلتر وضعیت با تگ‌های قابل انتخاب، بازه تاریخ (RangePicker) و کشوی جزئیات با Steps.
- **صفحه سفارش (`/dashboard/orders/[id]`)**: Server Component با `generateMetadata` و `generateStaticParams`. سفارش‌های اخیر از پیش ساخته می‌شوند (SSG) و بقیه هنگام درخواست روی سرور رندر می‌شوند.
- **محصولات (`/dashboard/products`)**: نمای شبکه‌ای یا فهرستی، فرم افزودن و ویرایش در Modal و Form آنت‌دیزاین. اعتبارسنجی با zod در کلاینت و در route handler مشترک است. ذخیره با RTK Query mutation انجام می‌شود (`POST` و `PATCH`).
- **مشتریان (`/dashboard/customers`)**: جدول با مرتب‌سازی، فیلتر سطح با Segmented و پنل جزئیات از `GET /api/customers/:id` (در موبایل به شکل Drawer).
- **تنظیمات (`/dashboard/settings`)**: فرم پروفایل، انتخاب پوسته (روشن، تیره، خودکار)، کلیدهای اعلان و بازه تعطیلی فروشگاه.
- **حالت روشن و تیره** در Redux نگه داشته می‌شود و در `localStorage` ذخیره می‌شود. یک اسکریپت پیش از رنگ‌آمیزی اول اجرا می‌شود تا رنگ صفحه پرش نکند. آنت‌دیزاین هم با `darkAlgorithm` و توکن‌های همین پالت هماهنگ می‌شود.
- **دسترس‌پذیری**: لینک پرش به محتوا، حلقه فوکوس واضح، ردیف‌های جدول قابل استفاده با کیبورد، برچسب‌های `aria` و احترام به `prefers-reduced-motion` (شناوری، پارالاکس و شمارنده‌ها خاموش می‌شوند).

## انطباق با نیازمندی‌ها

| نیازمندی | کجا در کد دیده می‌شود |
|---|---|
| React | React 19، هوک‌های سفارشی در `hooks/` (`useWebGL`، `useMediaQuery`، `useDebouncedValue`، `useMounted`) و `memo` در `features/products/product-card.tsx` |
| Next.js | App Router در `app/`: layoutهای تو در تو، `template.tsx`، `loading.tsx`، `not-found.tsx`، route handlerها و `next/dynamic` |
| Redux / Redux Toolkit | `lib/store/index.ts` (`configureStore`)، هوک‌های تایپ‌شده در `lib/store/hooks.ts` و sliceهای هر ماژول (`features/*/…-slice.ts`، `lib/store/slices/ui-slice.ts` و `theme-slice.ts`) |
| JS ES6+ | TypeScript در حالت strict (با `noUncheckedIndexedAccess`) و ES2020+: optional chaining، `??=`، destructuring، async/await و ماژول‌های ES |
| SCSS / CSS | SCSS Modules برای چیدمان: `components/layout/app-shell.module.scss`، `features/landing/landing.module.scss` و mixinها در `styles/_tokens.scss`. توکن‌های CSS در `app/globals.css` بین SCSS و Tailwind مشترک‌اند. |
| Ant Design | `components/providers/antd-provider.tsx` (`direction="rtl"` و `locale={faIR}`)، تم سفارشی در `lib/antd-theme.ts`، و Table، Form، Modal، Drawer، DatePicker، Steps، Segmented و Tag در ماژول‌ها |
| UI واکنش‌گرا و حرفه‌ای | منوی کناری جمع‌شونده در دسکتاپ و کشویی در موبایل، ستون‌های `responsive` جدول و سیستم طراحی مستند در `DESIGN.md` |
| اتصال به REST API | `app/api/stats`، `orders`، `orders/[id]`، `products` (GET و POST)، `products/[id]` (PATCH)، `customers` و `customers/[id]`، مصرف‌شده با RTK Query در `lib/store/api.ts` |
| پروژه بزرگ چندماژوله | پوشه `features/` (dashboard، orders، products، customers، settings، landing) که هر ماژول view، کامپوننت و slice خودش را دارد، به‌علاوه `components/` مشترک، `lib/` و `types/` |
| Git و Git Flow | شاخه‌های `main` و `develop`، شاخه‌های `feature/*` که با `--no-ff` در `develop` ادغام شده‌اند، شاخه `release/1.0.0`، تگ `v1.0.0` و Conventional Commits (`git log --graph`) |
| بهینه‌سازی کارایی | کد سه‌بعدی و Recharts با `next/dynamic` جدا شده‌اند. سقف DPR برابر ۱٫۷۵ است و حلقه رندر وقتی صحنه دیده نمی‌شود متوقف می‌شود. جستجو debounce شده و از `useDeferredValue` و `useMemo`/`memo` استفاده شده است. `optimizePackageImports` برای antd و lucide فعال است، صفحه‌بندی سمت سرور است و فونت‌ها self-host شده‌اند. |
| ری‌فکتورینگ | تاریخچه Git مهاجرت از کامپوننت‌های دست‌ساز و react-hook-form به Ant Design و zod مشترک (`lib/zod-antd.ts`)، و جابه‌جایی state محلی به Redux را نشان می‌دهد. |
| پنل ادمین و داشبورد پیچیده | کل `/dashboard` |
| فروشگاه / CRM | ماژول‌های سفارش، محصول و مشتری (سطح‌بندی مشتری و تاریخچه خرید) |
| SEO و SSR در Next.js | `app/page.tsx` (Server Component و JSON-LD)، `app/layout.tsx` (متادیتا، OpenGraph و canonical)، `app/sitemap.ts`، `app/robots.ts` و `app/dashboard/orders/[id]/page.tsx` (`generateMetadata`). مسیرهای پنل `noindex` هستند. |

## ساختار پروژه

```
app/                      مسیرها، layoutها و API
  page.tsx                صفحه ورود (Server Component)
  dashboard/              پنل: layout (AppShell)، loading، template، صفحه‌ها
  api/                    route handlerهای REST نمونه (route.api.ts؛ فقط در بیلد سرور)
  sitemap.ts · robots.ts
features/                 ماژول‌های دامنه
  dashboard/  orders/  products/  customers/  settings/  landing/
components/
  layout/                 AppShell (SCSS Module)، Sidebar، Topbar، Footer
  providers/              Store، Theme، Antd
  ui/                     Panel، Avatar، EmptyState، StatusTags، CategoryIcon، AnimatedCounter
lib/
  store/                  Redux store، RTK Query api، sliceهای سراسری
  server/                 ابزارهای route handler
  mock-api/               handlerهای مشترک API (سرور و نسخه ایستای مرورگر)
  three/                  هندسه شمسه (شمسه هشت‌پر)
  antd-theme.ts · zod-antd.ts · validations.ts · mock-data.ts · utils.ts
styles/_tokens.scss       mixinها و breakpointهای SCSS
scripts/                  build-pages.mjs و preview-pages.mjs برای GitHub Pages
.github/workflows/        pages.yml (انتشار پیش‌نمایش)
DESIGN.md                 پالت، تایپوگرافی، چیدمان و اصول طراحی
```

## اجرا

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # بیلد production (بدون خطای TypeScript و ESLint)
npm run start
npm run build:pages  # خروجی ایستا برای GitHub Pages در out/
npm run preview:pages
npm run lint
npm run typecheck
```

## تصاویر

تصاویر بیلد production در پوشه `screenshots/` هستند.

| صفحه ورود | نمای کلی | سفارش‌ها (تیره) |
|---|---|---|
| ![صفحه ورود](screenshots/landing.png) | ![نمای کلی](screenshots/dashboard-light.png) | ![سفارش‌ها](screenshots/orders-drawer-dark.png) |

## پیش‌نمایش روی GitHub Pages

نسخه ایستا (بدون سرور) در [shahbazteam.github.io/ShahBaz-DashBoard](https://shahbazteam.github.io/ShahBaz-DashBoard/) منتشر می‌شود.

- `npm run build:pages` خروجی ایستا را با `output: "export"` و مسیر پایه `/ShahBaz-DashBoard` در پوشه `out/` می‌سازد (به‌همراه `.nojekyll`). `npm run preview:pages` همان خروجی را روی `http://localhost:4173/ShahBaz-DashBoard/` نشان می‌دهد.
- در این حالت سروری نیست، پس route handlerها (فایل‌های `route.api.ts`) از بیلد کنار می‌روند و RTK Query همان handlerهای `lib/mock-api/handlers.ts` را داخل مرورگر اجرا می‌کند (`lib/store/mock-base-query.ts`). صفحه همه سفارش‌ها (`/dashboard/orders/[id]`) از پیش ساخته می‌شود.
- بیلد معمولی (`npm run build`) مثل قبل SSR است و API واقعی `app/api/*` را دارد.
- فایل `.github/workflows/pages.yml` با هر push روی `main` خروجی را می‌سازد و با `actions/deploy-pages` منتشر می‌کند.

**فعال‌سازی یک‌باره:** در مخزن به Settings ← Pages بروید و Source را روی **GitHub Actions** بگذارید. اگر از شاخه `gh-pages` منتشر می‌کنید، Source را روی **Deploy from a branch** و شاخه `gh-pages` / پوشه `/ (root)` بگذارید.

## نکته‌ها

- پنجره تقویم `DatePicker` در آنت‌دیزاین با locale فارسی همچنان میلادی است. مقدار انتخاب‌شده در ورودی به شکل تاریخ شمسی نمایش داده می‌شود. در نسخه واقعی باید یک `generateConfig` جلالی جایگزین شود.
- API نمونه چیزی ذخیره نمی‌کند: `POST` و `PATCH` داده را اعتبارسنجی می‌کنند و برمی‌گردانند، و کش RTK Query محصول جدید را نگه می‌دارد.

</div>

---

# Smart Store Dashboard (ShahBaz Team)

A Persian, right-to-left admin panel for a fictional Iranian online shop. It has a 3D landing page and a REST-style mock API inside the same Next.js app.

**Stack:** Next.js 16 (App Router), React 19, TypeScript (strict), Redux Toolkit and RTK Query, Ant Design 5 (RTL, `fa_IR`, custom theme), SCSS Modules and Tailwind CSS v4, Framer Motion, React Three Fiber and drei, Recharts, zod.

## Requirement mapping

- **Redux Toolkit:** `lib/store` plus per-feature slices. RTK Query in `lib/store/api.ts` consumes `app/api/*`.
- **Ant Design:** `components/providers/antd-provider.tsx` and `lib/antd-theme.ts` (tokens from `DESIGN.md`). Table, Form, Modal, Drawer, DatePicker, Steps and Segmented are used in the `features/*` modules.
- **SCSS:** `components/layout/app-shell.module.scss`, `features/landing/landing.module.scss`, `styles/_tokens.scss`.
- **REST:** `GET /api/stats`, `GET /api/orders` (server-side search, filter, sort, paging), `GET /api/orders/:id`, `GET|POST /api/products`, `PATCH /api/products/:id`, `GET /api/customers`, `GET /api/customers/:id`. Payloads are validated with the same zod schemas as the forms.
- **SSR and SEO:** the landing page and `/dashboard/orders/[id]` are Server Components. The app has `generateMetadata`, OpenGraph, JSON-LD, `sitemap.ts` and `robots.ts`, and the admin routes are `noindex`.
- **Performance (Lighthouse-minded):** three.js and recharts are split out with `next/dynamic({ ssr: false })`. The canvas caps DPR at 1.75 and pauses when off-screen, and all geometry is procedural. Search is debounced, with `useDeferredValue` and memoised cards and columns. Paging is server-side. `optimizePackageImports` is set for antd and lucide, fonts are self-hosted, and the public landing HTML is static.
- **Multi-module:** `features/{dashboard,orders,products,customers,settings,landing}`.
- **Git Flow:** `main` and `develop`, `feature/*` branches merged with `--no-ff`, `release/1.0.0`, tags `v1.0.0` and `v1.1.0`, Conventional Commits.

## Run

```bash
npm install && npm run dev
npm run build && npm run start      # server build with the real app/api routes
npm run build:pages                 # static export for GitHub Pages in ./out
npm run preview:pages               # http://localhost:4173/ShahBaz-DashBoard/
```

## GitHub Pages preview

`npm run build:pages` sets `NEXT_PUBLIC_DEPLOY_TARGET=pages`, which switches `next.config.ts` to `output: "export"` with `basePath: "/ShahBaz-DashBoard"`, trailing slashes and unoptimized images. Route handlers are named `route.api.ts`, an extension only the server build reads, so the export leaves them out. RTK Query then uses `lib/store/mock-base-query.ts`, which runs the same handlers from `lib/mock-api/handlers.ts` in the browser with the same latency. Every order detail page is pre-rendered. `.github/workflows/pages.yml` builds the export on every push to `main` and deploys it with `actions/deploy-pages`.

**Enable it once:** Settings → Pages → Source: **GitHub Actions**. If you publish from the `gh-pages` branch instead, choose **Deploy from a branch**, then `gh-pages` and `/ (root)`.

---

Designed & developed by **تیم شهباز — [shahbazteam.ir](https://shahbazteam.ir)**
