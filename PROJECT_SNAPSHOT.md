

## 1. File tree and role of each file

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
