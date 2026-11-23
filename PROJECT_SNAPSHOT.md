# Shopping LOL — Full Project Data Snapshot

> Purpose: complete context dump for an external AI (ChatGPT) to understand the current codebase before writing a stronger upgrade prompt. Generated 2026-11-23 from the working tree at `D:\Small project\Shopping LOL`.

---

## 1. Executive summary

- **Name:** `shopping-lol` (version `0.0.0`, private, ESM).
- **Type:** single-page **e-commerce frontend demo** (fashion/accessories/electronics storefront). No backend, no API calls, no real payments, no database. All persistence is browser `localStorage`.
- **UI language:** English. **Brand name in UI:** "Shopping." (with accent-colored dot); footer text says "Shopping LOL".
- **Architecture:** React 19 + Vite 8 + Tailwind CSS v4 (Vite plugin) + React Router v7 (data router, lazy routes) + 5 React contexts + lucide-react icons.
- **Scale:** 22 routes, ~40 source files under `src/`, 12 products, 5 categories, 3 testimonials, 6 reusable common components, 6 contexts/utils files.
- **Design:** premium minimal editorial storefront; warm neutral palette `#f6f5f2` / `#171717` with gold accent `#b08d57`; full light/dark theme via CSS variables + `.dark` class.
- **Current state:** `npm run lint` passes. `npm run build` succeeds in ~0.7 s with **1 CSS warning** (Google Fonts `@import` after Tailwind import). Several **functional runtime bugs** exist (see §12) — the app is visually complete but cart/wishlist interactions are broken by a context API mismatch.

---

## 2. Toolchain and configuration

### `package.json`
```json
{
  "name": "shopping-lol", "private": true, "version": "0.0.0", "type": "module",
  "scripts": { "dev": "vite", "build": "vite build", "lint": "eslint .", "preview": "vite preview" },
  "dependencies": {
    "@tailwindcss/vite": "^4.3.1",
    "embla-carousel-autoplay": "^8.6.0",
    "embla-carousel-react": "^8.6.0",
    "lucide-react": "^1.21.0",
    "react": "^19.2.7",
    "react-dom": "^19.2.7",
    "react-icons": "^5.6.0",
    "react-router-dom": "^7.18.6"
  },
  "devDependencies": {
    "@eslint/js": "^10.0.1", "@types/react": "^19.2.17", "@types/react-dom": "^19.2.3",
    "@vitejs/plugin-react": "^6.0.2", "autoprefixer": "^10.5.2", "eslint": "^10.5.0",
    "eslint-plugin-react-hooks": "^7.1.1", "eslint-plugin-react-refresh": "^0.5.3",
    "globals": "^17.6.0", "postcss": "^8.5.15", "tailwindcss": "^4.3.1", "vite": "^8.1.0"
  }
}
```
- **No test framework, no TypeScript, no state library, no HTTP client, no AOS animation library, no CSS-in-JS.**
- `autoprefixer` and `postcss` are installed but unused (Tailwind v4 Vite plugin handles CSS).
- `embla-carousel-*` and `react-icons` are only used by **unused legacy components** (§13).

### `vite.config.js`
```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
export default defineConfig({ plugins: [react(), tailwindcss()] })
```

### `eslint.config.js`
- Flat config; ignores `dist`; applies to `**/*.{js,jsx}`; extends `js.configs.recommended`, `reactHooks.configs.flat.recommended`, `reactRefresh.configs.vite`; browser globals; JSX enabled.

### `index.html`
- `lang="en"`, favicon `/favicon.svg`, viewport meta, title `shopping-lol` (not branded), `<div id="root">`, module script `/src/main.jsx`. No meta description/OG tags.

### Build output (last run)
- 117 modules transformed; ~68 kB CSS (12 kB gzip); main JS ~225 kB (70 kB gzip); 22 lazy page chunks; 9 bundled image assets.
- Warning: `@import url("https://fonts.googleapis.com/...Inter/Sora...")` in `src/index.css:2` must precede all rules other than `@charset`/`@layer` — it is emitted after Tailwind's expanded CSS by the Vite plugin.

---

## 3. File tree and role of each file

```
Shopping LOL/
├─ index.html                  HTML shell
├─ package.json / package-lock.json
├─ vite.config.js / eslint.config.js
├─ README.md                   untouched Vite template README
├─ public/
│  ├─ favicon.svg
│  └─ icons.svg
└─ src/
   ├─ main.jsx                 React root + <StrictMode> + index.css
   ├─ App.jsx                  provider nesting (Theme > Toast > Cart > Wishlist > Shop > Router)
   ├─ App.css                  EMPTY FILE
   ├─ index.css                117 lines: Tailwind import, fonts, light/dark tokens, component classes, animations
   ├─ assets/
   │  ├─ react.svg, vite.svg   unused template files
   │  ├─ hero/                 logo.png, sale.png, shopping.png, women.png
   │  ├─ shirt/                shirt.png, shirt2.png, shirt3.png
   │  ├─ women/                women.png, women2.jpg, women3.jpg, women4.jpg
   │  └─ website/              dark-mode-button.png, light-mode-button.png, footer-pattern.jpg, orange-pattern.jpg
   ├─ data/products.js         41 lines: categories, brands, 12 products, 3 testimonials
   ├─ utils/helpers.js         8 pure helpers
   ├─ context/                 5 providers
   │  ├─ ThemeContext.jsx
   │  ├─ ToastContext.jsx
   │  ├─ CartContext.jsx
   │  ├─ WishlistContext.jsx
   │  └─ ShopContext.jsx
   ├─ routes/AppRouter.jsx     createBrowserRouter, 22 lazy routes, shared MainLayout
   ├─ components/
   │  ├─ layout/               MainLayout.jsx, Navbar.jsx, Footer.jsx  (ACTIVE)
   │  ├─ cart/CartDrawer.jsx   slide-out cart (ACTIVE)
   │  ├─ Products/             ProductCard.jsx, ProductGrid.jsx, QuickViewModal.jsx (ACTIVE; capital P)
   │  ├─ common/               Breadcrumb, EmptyState, PriceDisplay, QuantitySelector, Rating, SectionHeading
   │  └─ [LEGACY/UNUSED]       Banner/, Footer/(old), Hero/, Navbar/(old), Products/Products.jsx,
   │                           Subscribe/, Testimonials/, TopProducts/
   └─ pages/
      ├─ home/HomePage.jsx                  10.3 kB – landing page
      ├─ shop/ShopPage.jsx                  9.8 kB – catalog + URL-driven filters
      ├─ shop/CategoryPage.jsx              2.1 kB
      ├─ shop/SearchPage.jsx                1.6 kB
      ├─ product/ProductDetailsPage.jsx     5.0 kB
      ├─ cart/CartPage.jsx                  4.0 kB
      ├─ cart/WishlistPage.jsx              2.0 kB
      ├─ checkout/CheckoutPage.jsx          6.5 kB
      ├─ checkout/OrderSuccessPage.jsx      1.8 kB
      ├─ auth/                              Login, Register, ForgotPassword
      ├─ account/                           Dashboard, Profile, Orders, OrderDetails, Addresses, Settings
      └─ information/                       About, Contact, FAQ, NotFound
```

---

## 4. Runtime architecture / data flow

### Bootstrap
`src/main.jsx` → `createRoot(#root).render(<StrictMode><App /></StrictMode>)`.

`src/App.jsx` provider nesting (order matters):
```
<ThemeProvider>            // document.documentElement.classList.toggle("dark")
  <ToastProvider>          // renders toast viewport as sibling of children
    <CartProvider>         // depends on Toast
      <WishlistProvider>   // depends on Toast
        <ShopProvider>     // search text, quickView, recentlyViewed
          <AppRouter />
```

### Routing (`src/routes/AppRouter.jsx`)
- `createBrowserRouter([{ element: <MainLayout/>, children: [ ...22 routes ] }])`.
- Every page is `lazy(() => import(...))` and wrapped in `<Suspense fallback={<Fallback/>}>`; fallback = skeleton title + 3 skeleton cards.
- `MainLayout` renders skip link, `ScrollToTop` (scrolls on `pathname` change), `Navbar`, `<main id="main-content"><Outlet context={{ openCart }}/></main>`, `Footer`, `CartDrawer`, `QuickViewModal`.
- `openCart` is passed via Outlet context but **no page currently consumes it** (pages only use direct links to `/cart`).

### Route table
| Path | Page | Notes |
|---|---|---|
| `/` | HomePage | hero, benefits, categories, 4 product rails, testimonials, newsletter |
| `/shop` | ShopPage | filters/sort/pagination encoded in query string |
| `/category/:slug` | CategoryPage | filters `products` by category slug; own sort state |
| `/search?q=` | SearchPage | matches name/brand/category/description/tags; `q=new` special-case |
| `/product/:id` | ProductDetailsPage | gallery, specs, qty, add to cart/wishlist, related products, adds to recently viewed |
| `/wishlist` | WishlistPage | saved items, move to cart, remove |
| `/cart` | CartPage | line items, qty, promo code, order summary |
| `/checkout` | CheckoutPage | demo form + validation + localStorage order |
| `/order-success` | OrderSuccessPage | reads `lastOrder` |
| `/login`, `/register`, `/forgot-password` | auth pages | demo validation only, writes `demoUser` |
| `/account` | AccountDashboardPage | user greeting + 4 cards + recent orders |
| `/account/profile` | ProfilePage | edit `demoUser` |
| `/account/orders` | OrdersPage | list `orders` |
| `/account/orders/:id` | OrderDetailsPage | static 4-step tracking timeline |
| `/account/addresses` | AddressesPage | full CRUD on `addresses` |
| `/account/settings` | SettingsPage | demo password form + `prefs` toggles |
| `/about`, `/contact`, `/faq` | information pages | static content / demo contact form |
| `*` | NotFoundPage | 404 |

---

## 5. Complete data layer (`src/data/products.js`)

### Categories (5)
| id/slug | name | description | image |
|---|---|---|---|
| `women` | Women | Modern silhouettes, elevated essentials, and everyday statement pieces. | `assets/women/women.png` |
| `men` | Men | Refined casualwear and smart staples built for comfort and confidence. | `assets/shirt/shirt.png` |
| `kids` | Kids | Play-ready styles made with soft fabrics and durable finishes. | `assets/women/women3.jpg` |
| `accessories` | Accessories | Complete every look with curated accessories and finishing touches. | `assets/women/women4.jpg` |
| `electronics` | Electronics | Smart lifestyle picks and daily tech essentials for modern living. | `assets/hero/shopping.png` |

### Brands (5)
`Keat`, `Northlane`, `Urban Loom`, `Pulse`, `Aura`.

### Products (12) — full records

Every product object has: `id, name, slug, category, brand, price, originalPrice, rating, reviews, stock, badge, image, images[], description, specs{Material,Fit,Care}, tags[]`.
**No product has an `inStock` boolean** (see bug §12.1).

| id | name / slug | cat | brand | price / original | rating (reviews) | stock | badge | specs (Material / Fit / Care) | tags | image(s) |
|---|---|---|---|---|---|---|---|---|---|---|
| p1 | Aurora Linen Shirt / `aurora-linen-shirt` | women | Aura | 49 / 69 | 4.8 (124) | 18 | Best Seller | Linen blend / Relaxed / Machine wash cold | new, featured, women | women.png, women2.jpg, women3.jpg |
| p2 | Mesa Printed Dress / `mesa-printed-dress` | women | Keat | 59 / 79 | 4.6 (88) | 12 | New | Viscose / Regular / Hand wash | new, trending, women | women2.jpg, women.png, women4.jpg |
| p3 | Sable Everyday Tote / `sable-everyday-tote` | accessories | Urban Loom | 39 / 55 | 4.5 (64) | 25 | Sale | Vegan leather / One size / Wipe clean | featured, accessories | women4.jpg, shopping.png |
| p4 | Marin Casual Shirt / `marin-casual-shirt` | men | Northlane | 42 / 60 | 4.7 (142) | 20 | Trending | Cotton / Slim / Machine wash | featured, men, trending | shirt.png, shirt2.png, shirt3.png |
| p5 | Atlas Printed Shirt / `atlas-printed-shirt` | men | Pulse | 45 / 45 | 4.4 (53) | 15 | Popular | Cotton / Regular / Machine wash | men | shirt2.png, shirt.png |
| p6 | Vista Comfort Tee / `vista-comfort-tee` | men | Keat | 28 / 35 | 4.3 (39) | 30 | Deal | Cotton jersey / Regular / Machine wash | men, new | shirt3.png, shirt.png |
| p7 | Luna Sunglasses / `luna-sunglasses` | accessories | Aura | 34 / 50 | 4.6 (77) | 22 | Hot | Acetate / One size / Use case | accessories, trending | women3.jpg, women4.jpg |
| p8 | Harbor Kids Set / `harbor-kids-set` | kids | Keat | 36 / 48 | 4.7 (41) | 16 | Kids Pick | Cotton blend / Regular / Machine wash | kids, featured | women3.jpg, women2.jpg |
| p9 | Pulse Wireless Buds / `pulse-wireless-buds` | electronics | Pulse | 79 / 99 | 4.5 (210) | 14 | Tech | Matte plastic / In-ear / Keep dry | electronics, featured | shopping.png, sale.png |
| p10 | Northlane Smart Watch / `northlane-smart-watch` | electronics | Northlane | 129 / 159 | 4.6 (156) | 10 | New | Aluminum / Adjustable / Wipe clean | electronics, new, trending | sale.png, shopping.png |
| p11 | Urban Crossbody Bag / `urban-crossbody-bag` | accessories | Urban Loom | 44 / 58 | 4.4 (59) | 19 | Style | Vegan leather / Adjustable strap / Wipe clean | accessories, new | women.png, women4.jpg |
| p12 | Keat Kids Hoodie / `keat-kids-hoodie` | kids | Keat | 32 / 40 | 4.8 (33) | 21 | Comfort | Fleece / Regular / Machine wash | kids, new | shirt3.png, shirt2.png |

- Category distribution: women 2, men 3, kids 2, accessories 3, electronics 2.
- Price range `$28–$129`; ratings `4.3–4.8`; stock `10–30` (all positive).
- Derived home rails: `featured` = p1,p3,p4,p9; `trending` (tag or badge) = p2,p4,p7,p10; `new` = p1,p2,p6,p10,p11,p12 (sliced to 4).
- Images are reused across products (e.g., `women3.jpg` for sunglasses and kids set) — placeholder-quality catalog.

### Testimonials (3)
1. Maya Chen — Verified Buyer — 5★ — avatar `images.unsplash.com/photo-1494790108377...`
2. Jordan Patel — Frequent Shopper — 5★ — avatar `images.unsplash.com/photo-1500648767791...`
3. Sophia Nguyen — Style Enthusiast — 4★ — avatar `images.unsplash.com/photo-1438761681033...`
(External Unsplash URLs = network dependency. Text is fully written, not lorem ipsum.)

---

## 6. State management details

### `ThemeContext.jsx`
- State: `theme` initialized from `localStorage.theme || "light"`.
- Effect toggles `document.documentElement.classList` `dark`, writes `localStorage.theme`.
- API: `{ theme, toggle, setTheme }`. No system-preference detection, no "system" option.

### `ToastContext.jsx`
- `toasts: [{id,message,type}]`, incremental module-level `idc`, auto-dismiss after **3200 ms**.
- API: **`{ add, remove }`** where `add(message, type="success")`, type `"error"` → red left border.
- Renders fixed top-right viewport with `aria-live="polite"` and a dismiss button.
- **All pages correctly destructure `{ add }`; CartContext and WishlistContext incorrectly treat the whole object as a function (§12.2).**

### `CartContext.jsx`
- State: `items` (localStorage `cart`), `promo` (localStorage `promo`).
- Cart line shape: `{ id, name, price, image, stock, quantity, category, brand }`.
- `addItem(product, qty=1)` caps qty at `product.stock || 99`; `updateQty` clamps `1..stock`; `removeItem`, `clear` (also clears promo).
- `subtotal = Σ price*quantity`; `count = Σ quantity`.
- `discount = promo.type === "percent" ? subtotal * value/100 : 0`.
- Base shipping: `subtotal === 0 ? 0 : subtotal > 100 ? 0 : 9.99`.
- `applyPromo(code)`: `SAVE10` → `{code,type:"percent",value:10}`; `FREESHIP` → `{type:"freeship",value:0}` (forces shipping to 0); anything else → error toast, returns false.
- `total = Math.max(0, subtotal - discount + shippingFinal)`.
- API: `{ items, addItem, removeItem, updateQty, clear, subtotal, shipping, discount, total, promo, applyPromo, count }`.

### `WishlistContext.jsx`
- State: `items` (localStorage `wishlist`), line shape `{id,name,price,originalPrice,image,rating,category,stock,inStock,brand}`.
- `toggle(product)` adds/removes with toast; `has(id)`; `remove(id)`; `moveToCart(id, addItem)`; `count`.
- Note: stored `inStock` comes from product (undefined in current data).

### `ShopContext.jsx`
- `search` / `setSearch` — set by navbar and search page, but **catalog filtering uses URL `?q=` instead**; this state is effectively write-only.
- `recentlyViewed` — array of product ids, max 8, persisted in `localStorage.recentlyViewed`; `addRecent(product)` de-dupes and moves to front.
- `quickView` / `setQuickView` — product object driving the global `QuickViewModal`.

### Persistence keys (all `localStorage`)
`cart`, `promo`, `wishlist`, `recentlyViewed`, `theme`, `lastOrder`, `orders` (max 20), `demoUser`, `addresses`, `prefs`.

### `utils/helpers.js`
`formatPrice` (Intl USD), `calcDiscount(price,original)`, `getCartCount`, `getCartSubtotal`, `uid` (Math.random), `clamp`, `cn` (join truthy), `safeParse(key, fallback)` — **broken, see §12.3**.

---

## 7. Design system (`src/index.css`)

- Tailwind v4: `@import "tailwindcss";`, `@custom-variant dark (&:where(.dark, .dark *));`, `@theme` mapping semantic colors to CSS variables.
- Fonts: `Inter` (body) + `Sora` (display) from Google Fonts.
- CSS variables:
  - **Light:** `--bg #f6f5f2`, `--bg-elev #ffffff`, `--bg-muted #eceae5`, `--bg-soft #f3f1ec`, `--text #171717`, `--muted #66635d`, `--border #e4e1db`, `--border-strong #d1ccc3`, `--primary #1a1a1a`, `--primary-fg #fff`, `--accent #b08d57`, `--danger #c24141`, `--success #1f8a5b`, `--warning #b7791f`, `--radius 1rem`, shadows sm/default/lg.
  - **Dark (`.dark`):** `--bg #111110`, `--bg-elev #191918`, `--bg-muted #232220`, `--bg-soft #1d1c1a`, `--text #f3f1ed`, `--muted #aea89f`, `--border #302e2b`, `--primary #f3f1ed`, `--primary-fg #141413`, `--accent #c9a46d`, danger/success/warning brightened.
- `@theme` aliases: `--color-bg/surface/muted/soft/foreground/subtle/border/border-strong/primary/primary-fg/accent/danger/success/warning`, `--font-sans`, `--font-display`.
- Custom reusable classes: `.container-app` (max 1320px), `.section-pad` (5rem, 3.5rem mobile), `.card-surface`, `.surface-soft`, `.btn` + `.btn-primary/.btn-outline/.btn-ghost`, `.input`, `.field-label`, `.badge`, `.eyebrow`, `.line-clamp-2`, `.skeleton`, `.fade-up`, `.fade-in`.
- Animations: `shimmer` 1.5s, `fadeUp` .5s cubic-bezier, `fadeIn` .35s. `@media (prefers-reduced-motion: reduce)` disables animations/transitions.
- Global: smooth scroll, border-box, focus-visible accent ring, selection accent, accessible contrast in both themes.
- Responsive breakpoints used: `sm` 640, `md` 768, `lg` 1024, `xl` 1280 (Tailwind defaults). Mobile nav `lg:hidden`; shop sidebar `hidden lg:block`.

---

## 8. Component inventory (active)

| File | Responsibility / notable behavior |
|---|---|
| `layout/MainLayout.jsx` | Skip-to-content link, `ScrollToTop` on pathname, Outlet context `openCart`, global cart drawer + quick view. |
| `layout/Navbar.jsx` (116 lines) | Sticky/blurred header; top announcement bar ("Complimentary shipping over $50 · 30-day returns"); desktop nav with Collections hover dropdown; search form with live suggestions (min 2 chars, top 5 by name/category/brand) → `/search?q=`; theme toggle; wishlist/cart count badges; account hover dropdown; **mobile drawer via `createPortal(document.body)`** with `aria-modal`, Escape-to-close, body scroll lock, `popstate` close, safe-area padding. Last commit modified this file to fix mobile menu state keyed to `location.pathname + location.search`. |
| `layout/Footer.jsx` (71 lines) | 5-column footer: brand + 4 inline SVG socials (href `#`), Shop/Company/Account link lists, newsletter form (resets only, no persistence), payment badges, copyright + "Premium frontend demo · Ready for backend integration". |
| `cart/CartDrawer.jsx` | Right slide-out `z-[70]`, backdrop, Escape/body-lock, line items with `QuantitySelector`, remove, subtotal, links to `/checkout` and `/cart`. |
| `Products/ProductCard.jsx` | Image with hover zoom; badge + discount %; wishlist + quick-view icon buttons; "Add to Cart" with transient "Added" state (1200 ms); brand, name, `PriceDisplay`, `Rating`. Note: `disabled={!product.inStock}`. |
| `Products/ProductGrid.jsx` | Responsive 2/3/4-col grid; renders `EmptyState` when empty. |
| `Products/QuickViewModal.jsx` | Global modal `z-[80]`; image + brand/category/name/rating/price/description; add to cart, wishlist toggle, "View full details"; Escape/backdrop close, body lock. |
| `common/Breadcrumb.jsx` | Home + items array (`{label,to?}`). |
| `common/EmptyState.jsx` | Icon/title/description/action card. |
| `common/PriceDisplay.jsx` | Price + struck-through original. |
| `common/QuantitySelector.jsx` | Minus/value/plus pill, min 1 max 99, disabled at bounds. |
| `common/Rating.jsx` | 5 lucide stars (filled by rounded value), optional count. |
| `common/SectionHeading.jsx` | Eyebrow/title/description/action, `align="center"` option. |

---

## 9. Page behavior inventory

### HomePage (10.3 kB)
Hero grid (7/5 cols) with "New Season / 2026", headline, CTA buttons, 3 stats (`12k+` customers, `350+` pieces, `4.8★` rating), featured image with overlay; 4 benefits (free shipping `$50`, 30-day returns, secure checkout, curated quality); category cards (`aspect-[3/4]`); Trending rail; two promo banners (30% off, new arrivals); Best Sellers rail (`/shop?sort=rating`); New arrivals rail; 3 testimonials; Recently Viewed rail (conditional); newsletter CTA.

### ShopPage (9.8 kB)
- All filters live in **URLSearchParams**: `q`, `category` (multi), `brand` (multi), `rating`, `stock`, `sort`, `page`, `maxPrice`.
- `update(key,value,multi)` deletes `page` on change; single values `"all"`/`"0"`/`""` delete the key.
- Sorting: featured, new, price-asc, price-desc, rating. Pagination **9 per page** with numbered buttons; auto-reset to page 1 if out of range.
- Filters: search box, 5 category checkboxes, 5 brand checkboxes, price range slider `$20–$300` (default 300), rating radios 4/3/2/any, availability radios all/in/out, clear all.
- Active filter chips with remove; sticky desktop sidebar; mobile filter drawer (`z-[70]`, backdrop, no focus trap).
- `qParam` synced into local `q` via render-time state adjustment (`if (qParam !== prevQ)`).

### Other pages
- **CategoryPage** — category banner (description + image), local sort state, breadcrumb, ProductGrid. Invalid slug → "Category not found."
- **SearchPage** — URL `q`; special-case `q=new` → `tags.includes("new")`; otherwise substring over name/brand/category/description/tags; suggestion chips `women, men, electronics, accessories, new`.
- **ProductDetailsPage** — image gallery with thumbnails (`safeImg` clamp), brand/category, rating + review count, price, description, specs grid, stock text, quantity selector, add-to-cart, wishlist, free shipping over `$100`, 30-day returns, related products (same category, max 4), `addRecent` in effect.
- **CartPage** — line items with thumbnail/qty/remove/item total; sticky summary with subtotal/shipping/discount/total; promo input with hint `SAVE10` / `FREESHIP`; checkout and continue links.
- **WishlistPage** — saved items grid, "Move to Cart" (`addItem` then `remove`), remove button.
- **CheckoutPage** — 14-field controlled form (`firstName,lastName,email,phone,address,city,state,zip,country,delivery,payment,cardName,cardNumber,expiry,cvc`), required-field + email regex + card length ≥12 validation; delivery standard/express (UI only, no price effect); payment card/PayPal/COD; on submit builds order `{id: 'ORD-'+Date.now().toString().slice(-6), date, items, subtotal, shipping, discount, total, customer: form}`, writes `lastOrder` + unshifts into `orders` (cap 20), clears cart, navigates `/order-success`. Explicit "Frontend demo only. No real payment is processed."
- **OrderSuccessPage** — reads `lastOrder`, shows items/total and links.
- **Auth pages** — client-side validation only (email regex, password ≥6, confirm match, terms); write `demoUser`; Google button is toast placeholder; forgot-password shows demo confirmation.
- **Account pages** — dashboard cards + recent orders; profile edit; orders list with "Processing" badge; order detail with 4-step timeline (`Order placed` complete, rest pending), items, shipping address, payment summary; address book full add/edit/delete/default with `toast.add`; settings password validation (≥6 + match) and 3 preference toggles.
- **Information pages** — About (mission/vision/4 values), Contact (validated demo form + fake contact details `support@shoppinglol.com`, `+1 (555) 012-3456`, SF address), FAQ (5 accordion items, first open by default), NotFound.

---

## 10. Feature matrix

| Area | Implemented | Backend? |
|---|---|---|
| Catalog browsing, categories, search, filters, sort, pagination | Yes (client-side, 12 static products) | No |
| Product detail gallery, specs, related items, recently viewed | Yes | No |
| Cart, qty limits, promo codes, shipping/discount math | Yes (logic present; runtime bug blocks actions) | No |
| Wishlist, quick view, toasts | Yes (runtime bug blocks toggle) | No |
| Checkout validation, demo order history, success page | Yes; card data written to localStorage | No |
| Auth/account/addresses/preferences | Demo-only, localStorage | No |
| Theme light/dark, responsive layout, a11y basics | Yes | n/a |
| Newsletter/contact forms | UI only (reset/toast) | No |
| Tests, API layer, error boundaries, analytics, SEO meta | **None** | n/a |

---

## 11. Git / working-tree state

- Branch history tip: `9da9028 upgrade old project` (single recent commit shown).
- Uncommitted modifications (from the previous upgrade round):
  1. `src/components/layout/Navbar.jsx` — mobile menu rewritten to use `createPortal` into `document.body`, state keyed by location (`menuOpenFor === locKey`), Escape/popstate handling, scroll lock, `aria-expanded/controls`, safe-area padding, and fixed `p.name.toLower()` → `toLowerCase()` typo.
  2. `src/components/Products/ProductCard.jsx` — price/rating row changed to `flex-wrap` with `gap-x-2 gap-y-1` for narrow cards.
- `npm run lint` → clean. `npm run build` → success with the CSS `@import` warning.
- Line endings: working copy LF; git warns they will become CRLF on checkout.

---

## 12. Known defects / inconsistencies (priority order — high → low)

1. **CRITICAL — toast API mismatch crashes cart & wishlist actions.** `ToastContext` exposes `{ add, remove }` (`ToastContext.jsx:14`), but `CartContext.jsx:9,19,30-32` and `WishlistContext.jsx:8,13,14` do `const toast = useToast(); toast("...")`. Calling an object throws `TypeError: toast is not a function` on add-to-cart, promo apply, and wishlist toggle. Fix: `const { add: toast } = useToast();` in both contexts.
2. **CRITICAL — cart/wishlist do not survive reload.** `helpers.js:8` `safeParse(key, fallback)` calls `localStorage.getItem(key)`; callers pass the *already-read value* (`safeParse(localStorage.getItem("cart"), [])`) instead of a key string, so lookups miss and always return the fallback. Fix callers to `safeParse("cart", [])` or change signature to parse a raw string.
3. **HIGH — all product cards render disabled "Out of Stock" buttons.** `products.js` has no `inStock` property; `ProductCard.jsx:32-33` uses `disabled={!product.inStock}` and `product.inStock ? "Add to Cart" : "Out of Stock"`. With `undefined`, every card is disabled. Also `ShopPage.jsx:45-46` availability filters (`in`/`out`) can never match. Fix: add `inStock: true` to records or derive from `stock > 0`.
4. **HIGH — broken links in cart & wishlist.** `CartPage.jsx:28`, `WishlistPage.jsx:20,22` use `to={/product/}` (a RegExp literal) instead of a product path such as `` to={`/product/${item.id}`} ``.
5. **HIGH — case-sensitive import paths.** Active imports reference `../../components/products/...` (lowercase) while the directory is `src/components/Products/` (capital P). Works on Windows, **fails on Linux/macOS CI/Docker**. Rename directory to `products/` or fix all imports (AppRouter, HomePage, ShopPage, CategoryPage, SearchPage, ProductDetailsPage, MainLayout, etc.).
6. **MEDIUM — checkout payment selection highlight uses wrong state.** `CheckoutPage.jsx:54` compares `form.delivery === v` for payment radio cards; selecting PayPal/COD never highlights. Should be `form.payment === v`.
7. **MEDIUM — shipping threshold contradictions.** Navbar `:42` and HomePage `:49` advertise "free shipping over $50"; `CartContext.jsx:27` uses `subtotal > 100`; `ProductDetailsPage.jsx:69` says "Free shipping over $100". Pick one value (e.g., $100) and centralize as a constant.
8. **MEDIUM — sensitive card data persisted in plaintext.** `CheckoutPage.jsx:29-33` stores the entire `form` (including `cardNumber`, `expiry`, `cvc`) in `localStorage` under `orders`/`lastOrder`. Even in a demo, strip payment fields before persisting.
9. **MEDIUM — CSS build warning.** `index.css:1-2`: Google Fonts `@import url(...)` follows `@import "tailwindcss"`, which expands to rules; move the font import above Tailwind's or load fonts via `<link>` in `index.html`.
10. **LOW — mojibake in source.** `ProductDetailsPage.jsx:50` shows `Â·` and `CheckoutPage.jsx:61` shows `Ã—` (UTF-8 read as Latin-1). Replace with `·` and `×` and ensure files are UTF-8.
11. **LOW — a11y gap:** mobile filter drawer (`ShopPage.jsx:135-143`) lacks `role="dialog"`, `aria-modal`, Escape-to-close and scroll lock (unlike nav/cart/quick-view drawers).
12. **LOW — `ShopContext.search` is dead state:** set by navbar search but never read; catalog uses URL params. Either remove or make it the single source of truth.
13. **LOW — content/asset issues:** reused placeholder images across unrelated products; testimonial avatars are remote Unsplash URLs; `index.html` title is `shopping-lol` with no meta description/OG tags; `App.css` empty; `react.svg`/`vite.svg` unused.
14. **LOW — unused dependencies/files:** `embla-carousel-*`, `react-icons`, `autoprefixer`, `postcss` only serve legacy components; `README.md` is still the Vite template.

---

## 13. Legacy / dead code (safe removal candidates)

Unreferenced by any active import (confirmed via grep; build tree-shakes them out):

| File | Why it is dead |
|---|---|
| `components/Hero/Hero.jsx` | Old Embla autoplay carousel with lorem-ipsum copy and `data-aos` attributes; no AOS library installed. |
| `components/Testimonials/Testimonials.jsx` | Old Embla carousel, picsum.photos avatars, lorem text; active testimonials are inline in HomePage. |
| `components/Banner/Banner.jsx` | "Winter Sale" block with lorem text, react-icons + `data-aos`; not rendered. |
| `components/TopProducts/TopProducts.jsx` | Hardcoded 3 products, takes unused `handleOrderPopup` prop. |
| `components/Products/Products.jsx` | Old "Women Ethnic / Goggles" grid, `data-aos`, unused `aosDelay`. |
| `components/Subscribe/Subscribe.jsx` | Uses `orange-pattern.jpg`, `data-aos`, `container` class not defined in this Tailwind v4 setup. |
| `components/Navbar/Navbar.jsx` | Old "KeatShop" nav; **imports `./DarkMode`, a file that does not exist** — would fail to compile if imported. |
| `components/Footer/Footer.jsx` | Old "KeatGenZ / PrebuiltUI" footer; uses invalid React `class` attributes, 360 lines. |
| `src/App.css`, `assets/react.svg`, `assets/vite.svg`, `website/dark-mode-button.png`, `website/light-mode-button.png`, `website/footer-pattern.jpg` | Unused template/asset leftovers. |

---

## 14. Suggested upgrade axes (raw material for the next prompt)

- Fix the six correctness blockers in §12.1–12.6 before adding features.
- Consolidate catalog data into a typed model/API layer; add `inStock`, real images, richer variants, and server-driven filtering/pagination.
- Replace `localStorage` demo flows with real auth/cart/order APIs, token handling, and payment provider integration (never persist card data).
- Add automated tests (unit for helpers/contexts, e2e for catalog→cart→checkout), error boundaries, and CI with a case-sensitive Linux runner.
- Improve a11y: focus traps for all dialogs/drawers, keyboard navigation, aria-live flows, visible focus, and reduced-motion coverage.
- Add SEO/meta, structured data, image optimization/responsive `srcset`, and route-level metadata.
- Extract reusable UI primitives from the ad-hoc Tailwind classes; consider a component library or design tokens package.
- Remove legacy directories and unused deps; add TypeScript for data/context contracts.
- Consider advanced UX: saved carts across devices, order status API, reviews, inventory reservation, wishlist sharing, AI search.

---

## 15. Commands

```powershell
npm install
npm run dev       # Vite dev server (HMR)
npm run lint      # eslint .
npm run build     # vite build → dist/
npm run preview   # serve dist/
```
