import { memo, useEffect, useMemo, useState } from "react";
import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";
import { createPortal } from "react-dom";
import { Search, ShoppingBag, Heart, User, Menu, X, ChevronDown, Sun, Moon, ArrowRight } from "lucide-react";
import { categories, products } from "../../data/products";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";
import { useTheme } from "../../context/ThemeContext";
import { useShop } from "../../context/ShopContext";
import { useLanguage } from "../../i18n/LanguageContext";
import { LanguageSelect, LanguageToggle } from "../../i18n/LanguageSelect";
import { categoryKey } from "../../i18n";
import { formatPrice } from "../../utils/helpers";
import { FREE_SHIPPING_THRESHOLD } from "../../utils/constants";

function Navbar({ onOpenCart }) {
  const [menuOpenFor, setMenuOpenFor] = useState(null);
  const [q, setQ] = useState("");
  const { count: cartCount } = useCart();
  const { count: wishCount } = useWishlist();
  const { theme, toggle } = useTheme();
  const { setSearch } = useShop();
  const { t } = useLanguage();
  const nav = useNavigate();
  const location = useLocation();
  const locKey = location.pathname + location.search;
  const mobileOpen = menuOpenFor === locKey;
  const closeMenu = () => setMenuOpenFor(null);

  useEffect(() => { window.addEventListener("popstate", closeMenu); return () => window.removeEventListener("popstate", closeMenu); }, []);
  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKey = (event) => { if (event.key === "Escape") closeMenu(); };
    window.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = previous; };
  }, [mobileOpen]);

  const suggestions = useMemo(() => {
    const value = q.trim().toLowerCase();
    if (value.length < 2) return [];
    return products.filter((product) => (
      product.name.toLowerCase().includes(value)
      || product.category.toLowerCase().includes(value)
      || product.brand.toLowerCase().includes(value)
    )).slice(0, 5);
  }, [q]);

  const localizedCategory = (slug, fallback) => {
    const key = categoryKey(slug);
    return key ? t(key) : fallback;
  };

  const submit = (event) => {
    event.preventDefault();
    const value = q.trim();
    setSearch(value);
    nav(value ? `/search?q=${encodeURIComponent(value)}` : "/shop");
    closeMenu();
  };

  const linkCls = ({ isActive }) => `rounded-lg px-3 py-2 text-sm font-medium transition-colors ${isActive ? "bg-muted/70 text-foreground" : "text-subtle hover:bg-muted/60 hover:text-foreground"}`;

  const navLinks = [
    ["/", t("navbar.home")],
    ["/shop", t("navbar.shop")],
    ["/wishlist", t("navbar.wishlist")],
    ["/cart", t("cart.title")],
    ["/account", t("navbar.account")],
    ["/about", t("navbar.about")],
    ["/contact", t("navbar.contact")],
    ["/faq", t("navbar.faq")],
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-surface">
      <div className="border-b border-border/70 bg-bg/70 text-[11px] tracking-wide text-subtle">
        <div className="container-app flex items-center justify-between gap-3 py-2">
          <p>{t("navbar.announcement", { amount: formatPrice(FREE_SHIPPING_THRESHOLD) })}</p>
          <div className="hidden items-center gap-4 sm:flex">
            <Link to="/faq" className="transition-colors hover:text-foreground">{t("navbar.faq")}</Link>
            <Link to="/contact" className="transition-colors hover:text-foreground">{t("navbar.support")}</Link>
          </div>
        </div>
      </div>
      <div className="container-app flex items-center gap-3 py-4 lg:gap-6">
        <button type="button" className="-ml-2 rounded-full p-2 transition-colors hover:bg-muted lg:hidden" aria-label={t("navbar.openMenu")} aria-expanded={mobileOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpenFor(locKey)}>
          <Menu size={20} />
        </button>
        <Link to="/" className="font-display text-xl font-bold tracking-tight sm:text-2xl" aria-label={t("brand.name")}>Shopping<span className="text-accent">.</span></Link>
        <nav className="hidden items-center gap-1 lg:flex" aria-label={t("navbar.mobileNav")}>
          <NavLink to="/" end className={linkCls}>{t("navbar.home")}</NavLink>
          <NavLink to="/shop" className={linkCls}>{t("navbar.shop")}</NavLink>
          <div className="group relative">
            <button type="button" className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-subtle transition-colors hover:text-foreground">
              {t("navbar.collections")} <ChevronDown size={14} className="transition-transform group-hover:rotate-180" />
            </button>
            <div className="invisible absolute left-0 top-full translate-y-2 pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
              <div className="card-surface min-w-64 p-2 shadow-lg">
                {categories.map((category) => (
                  <Link key={category.id} to={`/category/${category.slug}`} className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm transition-colors hover:bg-muted">
                    <span>{localizedCategory(category.slug, category.name)}</span>
                    <ArrowRight size={14} className="text-subtle" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
          <NavLink to="/about" className={linkCls}>{t("navbar.about")}</NavLink>
          <NavLink to="/contact" className={linkCls}>{t("navbar.contact")}</NavLink>
        </nav>
        <div className="relative ml-auto hidden max-w-md flex-1 md:block">
          <form onSubmit={submit}>
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-subtle" aria-hidden="true" />
            <input value={q} onChange={(event) => setQ(event.target.value)} className="input !rounded-full !bg-bg/70 !py-2.5 !pl-10 !pr-4" placeholder={t("common.searchPlaceholder")} aria-label={t("common.search")} />
          </form>
          {suggestions.length > 0 && (
            <div className="card-surface fade-in absolute top-full mt-2 w-full p-2 shadow-lg">
              <p className="px-3 py-2 text-[11px] font-semibold uppercase tracking-wider text-subtle">{t("common.searchSuggestions")}</p>
              {suggestions.map((product) => (
                <button
                  key={product.id}
                  type="button"
                  onClick={() => { setQ(product.name); setSearch(product.name); nav(`/search?q=${encodeURIComponent(product.name)}`); closeMenu(); }}
                  className="flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-muted"
                >
                  <span className="truncate text-sm">{product.name}</span>
                  <span className="shrink-0 text-xs text-subtle">{formatPrice(product.price)}</span>
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="ml-auto flex items-center gap-0.5 sm:gap-1 md:ml-0">
          <button type="button" onClick={toggle} className="rounded-full p-2.5 text-subtle transition-colors hover:bg-muted hover:text-foreground" aria-label={t("navbar.toggleTheme")}>
            {theme === "dark" ? <Sun size={19} /> : <Moon size={19} />}
          </button>
          <div className="hidden sm:block"><LanguageSelect compact /></div>
          <Link to="/wishlist" className="relative rounded-full p-2.5 text-subtle transition-colors hover:bg-muted hover:text-foreground" aria-label={t("navbar.wishlist")}>
            <Heart size={19} />
            {wishCount > 0 && <span className="absolute right-1 top-1 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-foreground px-1 text-[10px] font-bold text-bg">{wishCount}</span>}
          </Link>
          <button type="button" onClick={onOpenCart} className="relative rounded-full p-2.5 text-subtle transition-colors hover:bg-muted hover:text-foreground" aria-label={t("navbar.openCart")}>
            <ShoppingBag size={19} />
            {cartCount > 0 && <span className="absolute right-1 top-1 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-foreground px-1 text-[10px] font-bold text-bg">{cartCount}</span>}
          </button>
          <div className="group relative hidden sm:block">
            <Link to="/account" className="block rounded-full p-2.5 text-subtle transition-colors hover:bg-muted hover:text-foreground" aria-label={t("navbar.account")}><User size={19} /></Link>
            <div className="invisible absolute right-0 top-full translate-y-2 pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
              <div className="card-surface min-w-48 p-2 text-sm shadow-lg">
                <Link to="/login" className="block rounded-xl px-3 py-2.5 transition-colors hover:bg-muted">{t("navbar.signIn")}</Link>
                <Link to="/register" className="block rounded-xl px-3 py-2.5 transition-colors hover:bg-muted">{t("navbar.createAccount")}</Link>
                <div className="my-1 border-t border-border" />
                <Link to="/account/orders" className="block rounded-xl px-3 py-2.5 transition-colors hover:bg-muted">{t("navbar.orders")}</Link>
                <Link to="/account/settings" className="block rounded-xl px-3 py-2.5 transition-colors hover:bg-muted">{t("navbar.settings")}</Link>
              </div>
            </div>
          </div>
          <Link to="/account" className="rounded-full p-2.5 text-subtle transition-colors hover:bg-muted hover:text-foreground sm:hidden" aria-label={t("navbar.account")}><User size={19} /></Link>
        </div>
      </div>
      {mobileOpen && createPortal(
        <div id="mobile-navigation" className="fade-up fixed inset-0 z-[60] lg:hidden" role="dialog" aria-modal="true" aria-label={t("navbar.mobileNav")}>
          <button type="button" className="absolute inset-0 cursor-default bg-black/35" onClick={closeMenu} aria-label={t("common.close")} />
          <div className="absolute bottom-0 left-0 top-0 w-[min(88vw,360px)] overflow-y-auto overscroll-contain border-r border-border bg-surface p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-[max(1.25rem,env(safe-area-inset-top))] shadow-2xl">
            <div className="mb-6 flex items-center justify-between">
              <span className="font-display text-xl font-bold">{t("navbar.menu")}</span>
              <button type="button" onClick={closeMenu} aria-label={t("navbar.closeMenu")} className="rounded-full p-2 transition-colors hover:bg-muted"><X size={20} /></button>
            </div>
            <div className="mb-6 flex items-center justify-between gap-3">
              <LanguageToggle />
              <button type="button" onClick={toggle} className="rounded-full p-2.5 text-subtle transition-colors hover:bg-muted" aria-label={t("navbar.toggleTheme")}>
                {theme === "dark" ? <Sun size={19} /> : <Moon size={19} />}
              </button>
            </div>
            <form onSubmit={submit} className="relative mb-6 md:hidden">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-subtle" aria-hidden="true" />
              <input value={q} onChange={(event) => setQ(event.target.value)} className="input !rounded-full !pl-10" placeholder={t("common.searchShort")} aria-label={t("common.search")} />
            </form>
            <div className="flex flex-col gap-1">
              {navLinks.map(([to, label]) => (
                <NavLink key={to} to={to} onClick={closeMenu} className={({ isActive }) => `rounded-xl px-3 py-3 font-medium transition-colors ${isActive ? "bg-muted text-foreground" : "text-subtle hover:bg-muted hover:text-foreground"}`}>{label}</NavLink>
              ))}
            </div>
            <div className="mt-7 border-t border-border pt-6">
              <p className="mb-3 px-3 text-[11px] font-bold uppercase tracking-[.16em] text-subtle">{t("navbar.collections")}</p>
              <div className="flex flex-col gap-1">
                {categories.map((category) => (
                  <Link key={category.id} to={`/category/${category.slug}`} onClick={closeMenu} className="rounded-xl px-3 py-2.5 text-subtle transition-colors hover:bg-muted hover:text-foreground">
                    {localizedCategory(category.slug, category.name)}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}
    </header>
  );
}

export default memo(Navbar);
