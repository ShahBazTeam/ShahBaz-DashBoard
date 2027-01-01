# DESIGN.md: داشبورد هوشمند فروشگاه

## Subject, audience, job

- **Subject:** the back office of a small Iranian online shop («فروشگاه نمونه»). It sells turquoise pottery, Lahijan tea, Qaenat saffron, leather bags and gadgets, and ships them across Iran.
- **Audience:** the shop manager. She opens the panel many times a day on a laptop at her desk and on her phone between packing orders.
- **Primary job:** see today's state at a glance (money in, orders waiting, what is selling), then act on one order or one product without friction.
- **Landing (`/`):** a portfolio front door for ShahBaz Team. It has one memorable 3D moment, states plainly what the product is, and has one button into the panel.

## Color: six named values

The palette comes from the materials of Iranian bazaars and tilework. It is not the Tailwind indigo default.

| Name | Hex | Role |
|---|---|---|
| **لاجورد Lajvard (lapis)** | `#233A8C` | Primary: actions, links, the active nav item, chart line. The `brand-*` scale is built from it. |
| **فیروزه Firouzeh (turquoise)** | `#139C8F` | Positive states (delivered, growth) and the glazed tiles in 3D. Replaces emerald. |
| **زعفران Zaferan (saffron)** | `#E9A23B` | Used in one place per screen: the shopping bag in the hero, the leading city bar, the "waiting" status. |
| **انار Anar (pomegranate)** | `#B4233C` | Errors, cancelled orders, drops. Replaces rose. |
| **چینی Chini (porcelain)** | `#F2F4F7` | Light canvas. A cool glazed white, not cream. |
| **شب لاجوردی Shab (night lapis)** | `#0E1630` | Dark canvas and hero background. Blue-tinted, not #111. Its surfaces are `#141E3D` and `#1B2750`. |

Text ink is `#18223F`, with muted text at `#5B6685`. The neutrals are Tailwind `slate`, re-tuned at 900 and 950 to the night-lapis values so dark mode feels like lapis at night and not grey.

## Type

- **Lalezar** is the display face, named after Tehran's Lalezar Street and drawn from its hand-painted shop signs. It is used only for the hero headline and the logo wordmark. This is where the type becomes a visual element: the headline is set very large and tight (`clamp(2.9rem, 7vw, 6rem)`, line-height 1.05). No single word in it is recolored.
- **Vazirmatn** is the single text face for everything else (400/500/700/800). Numerals are Persian digits through `fa-IR` formatting. Order ids and SKUs stay Vazirmatn in an LTR span. There is no monospace.
- **Scale** (a fourth-ish modular scale): 12 / 14 / 16 / 20 / 26 / 34, plus the hero clamp. Body text is 14–16 at line-height 1.9, because Persian script needs more air than Latin. Measure is at most about 70 characters.
- **Labels** are sentence case. There are no ALL-CAPS eyebrows (Persian has no case anyway) and no labels stacked above headings.

## Layout

**Landing:** a dark lapis stage in the hero, then a quiet porcelain page.

```
┌───────────────────────────────────────────────────────────────┐
│ ورود به داشبورد]                              [شهباز تیم ◆]  │  slim bar, logo at start (right)
│                                                               │
│   ╭──── 3D stage (left ~55%) ────╮      داشبورد هوشمند        │
│   │  saffron paper shopping bag  │      فروشگاه — شهباز تیم   │  Lalezar, right-aligned
│   │  turquoise girih tiles, gold │      one plain sentence    │
│   │  toman coins, contact shadow │      [ورود به داشبورد]     │
│   ╰──────────────────────────────╯      مشاهده سفارش‌ها        │
│  ───────────── امروز: ۴۸ سفارش · ۳۸ در صف ارسال ──────────    │  live line from real mock data
└───────────────────────────────────────────────────────────────┘
  porcelain section: three short right-aligned text columns
  (what the panel does), no cards or icons-in-circles
  footer credit
```

**Dashboard:** a right-hand sidebar (RTL start) and a content column with a maximum width of 1400px.

```
┌──────────────────────────────────────────────┬─────────┐
│ topbar: search ............ theme  bell  user │  logo   │
├──────────────────────────────────────────────┤  nav    │
│ h1 + one-line context                  [date]│  ▌active│
│ ┌ KPI ledger: one panel, 4 cells, dividers ─┐ │         │
│ └───────────────────────────────────────────┘ │  queue  │
│ ┌ sales chart (2/3) ───────┐ ┌ top products ┐ │  status │
│ └──────────────────────────┘ └──────────────┘ │         │
│ ┌ city sales 3D (1/3)┐ ┌ recent orders (2/3)┐ │         │
└──────────────────────────────────────────────┴─────────┘
```

Alignment is to the start (right) everywhere. Only empty states are centered.

## Principles

1. **The hero takes all the boldness.** It is the one loud thing: dark lapis, a Lalezar headline and a tactile 3D still-life. The dashboard is calm, dense and legible.
2. **Materials, not gradients.** Color comes from glaze, paper and gold in 3D. In the UI it is flat fills. There are no decorative gradient washes on cards.
3. **Hierarchy through radius and weight.** Shell panels use 20px radius, inner wells and inputs 12px, chips and badges are fully round. Panels have a 1px border and no shadow. Only floating layers (dialogs, popovers, toasts) cast shadows.
4. **Structure carries information.** KPIs are one ledger strip with dividers, not four identical cards. Numbers appear only for real sequences: the order-status timeline and top-product rank.
5. **Motion answers the user.** Drawers, dialogs, the segmented toggle and sort feedback move. The only ambient motion is the hero scene: float, pointer parallax and scroll-linked tilt. There are no fade-up entrances per section. KPI counters run once. `prefers-reduced-motion` stops the float, parallax, counters and transitions.
6. **Quality floor.** Visible focus rings (2px lapis or saffron on dark), keyboard-operable tables and dialogs, AA contrast on porcelain and night-lapis, and layouts that hold at 360px.

## Review against the AI-default clichés

| Cliché | Status in this plan |
|---|---|
| Cream #F4F1EA + serif + terracotta | Avoided: cool porcelain, no serif, no clay accent. |
| Near-black + one acid accent | Avoided: the dark canvas is blue (lapis) and carries three material hues, with saffron used sparingly. |
| Broadsheet hairlines, zero radius | Not used. |
| SaaS card kit (identical cards, one radius, grey shadow, gradient washes) | **Revised:** the first draft had four KPI cards with icon chips and a gradient promo card in the sidebar. It now has a single KPI ledger, a radius hierarchy, no card shadows, and the sidebar promo is replaced by a plain "queue" status with real counts. |
| ALL-CAPS eyebrows, `A · B · C` meta strings, mono data labels, `→` on buttons | **Revised:** removed the middle-dot meta strings in top products and product rows (now two separate lines), removed the monospace order ids, and removed the 👋 emoji greeting. No arrows on buttons. |
| Fade-up on every section | **Revised:** removed the staggered KPI entrance and trimmed the route transition to a 180ms opacity fade. |
| One accented word in the headline | Avoided: the headline is one color. The brief's em dash is kept because the client specified the exact text. |

The footer credit «طراحی و توسعه: تیم شهباز — shahbazteam.ir» keeps its em dash because the client specified it.

## Engineering notes tied to the design

- Design tokens live as CSS custom properties in `app/globals.css` (`@theme`) and are shared by Tailwind utilities and the SCSS modules (`*.module.scss` for the shell and the landing).
- 3D is procedural only (RoundedBox, extruded 8-point girih stars, cylinders). Lighting comes from drei `Environment` built from `Lightformer`s, so no HDRI or model downloads are needed. DPR is capped at 1.75, the canvas pauses off-screen, and the dashboard accent is loaded with `next/dynamic({ ssr: false })` behind a 2D fallback.

## v1.1 polish pass

- **Type scale as tokens.** `text-caption` (12), `text-meta` (13), `text-sm` (14), `text-base` (16), `text-title` (20) and `text-page` (26) live in `@theme`, so no component uses arbitrary pixel sizes. 11px text was raised to 12px.
- **Contrast (WCAG AA).** Muted ink (`slate-500`) moved from `#6a7597` to `#5a6587`: 5.2:1 on porcelain instead of 4.1:1. Light-mode text never uses `slate-400`. In dark mode, antd's tertiary and placeholder text moved off `#6a7597` (3.6:1), and the primary is a lighter lapis `#7d8fd0` with night-ink text on solid fills (5.7:1), because white on the old `#6b7fc4` was 3.9:1. The active pagination page now has readable text in both themes.
- **Radius hierarchy.** Added `--radius-control` (10px) between wells (12px) and pills. `--shadow-float` is the only shadow and is used only by floating layers (tooltips, popovers, dialogs).
- **Phones (390px).** Recent orders become a stacked list, and the orders table turns into one stacked column that can still be sorted by date, with simple pagination. Nothing scrolls sideways.
- **Top products.** The name gets the whole line, with sales and revenue on a second line, so long names no longer collide with the amount.
- **Sales chart.** A dashed saffron line marks the daily average. Its value is in the panel header, not drawn over the curve.
- **Customers at 1280–1600px.** The table drops the city and last-order columns, which the detail panel already shows, so it fits beside the panel without scrolling sideways.
- **Focus.** There is a base `:focus-visible` outline (lapis, or saffron in dark mode) for anything without its own ring, such as antd sorters and links inside rich text. antd's focus line width is 2px.
- **Hero.** The em dash stays with «فروشگاه» and never starts a line.
