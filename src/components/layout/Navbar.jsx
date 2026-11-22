import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";
import { Search, ShoppingBag, Heart, User, Menu, X, ChevronDown, Sun, Moon, ArrowRight } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { categories, products } from "../../data/products";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";
import { useTheme } from "../../context/ThemeContext";
import { useShop } from "../../context/ShopContext";
import { formatPrice } from "../../utils/helpers";

export default function Navbar({ onOpenCart }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [q, setQ] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const { count: cartCount } = useCart();
  const { count: wishCount } = useWishlist();
  const { theme, toggle } = useTheme();
  const { setSearch } = useShop();
  const nav = useNavigate();
  const location = useLocation();
  const [prevLoc, setPrevLoc] = useState(location.pathname + location.search);
  const locKey = location.pathname + location.search;
  if (locKey !== prevLoc) { setPrevLoc(locKey); setMobileOpen(false); }
  useEffect(() => { const onScroll = () => setScrolled(window.scrollY > 8); onScroll(); window.addEventListener("scroll", onScroll, { passive: true }); return () => window.removeEventListener("scroll", onScroll); }, []);
  const suggestions = useMemo(() => { const v = q.trim().toLowerCase(); if (v.length < 2) return []; return products.filter((p) => p.name.toLower().includes(v) || p.category.toLowerCase().includes(v) || p.brand.toLowerCase().includes(v)).slice(0, 5); }, [q]);
  const submit = (e) => { e.preventDefault(); const v = q.trim(); setSearch(v); nav(v ? "/search?q=" + encodeURIComponent(v) : "/shop"); setMobileOpen(false); };
  const linkCls = ({ isActive }) => `px-3 py-2 text-sm font-medium transition-colors ${isActive ? "text-foreground" : "text-subtle hover:text-foreground"}`;
  return (
    <header className={`sticky top-0 z-50 border-b transition-all duration-300 ${scrolled ? "bg-surface/92 backdrop-blur-xl border-border shadow-[0_4px_24px_rgba(0,0,0,.04)]" : "bg-surface/96 backdrop-blur border-border/80"}`}>
      <div className="border-b border-border/70 bg-bg/70 text-[11px] tracking-wide text-subtle">
        <div className="container-app py-2 flex items-center justify-between gap-3">
          <p>Complimentary shipping over $50 · 30-day returns</p>
          <div className="hidden sm:flex items-center gap-4"><Link to="/faq" className="hover:text-foreground transition-colors">FAQ</Link><Link to="/contact" className="hover:text-foreground transition-colors">Support</Link></div>
        </div>
      </div>
      <div className="container-app py-4 flex items-center gap-3 lg:gap-6">
        <button className="lg:hidden p-2 -ml-2 rounded-full hover:bg-muted transition-colors" aria-label="Open menu" onClick={() => setMobileOpen(true)}><Menu size={20} /></button>
        <Link to="/" className="font-display text-xl sm:text-2xl font-bold tracking-tight">Shopping<span className="text-accent">.</span></Link>
        <nav className="hidden lg:flex items-center gap-1">
          <NavLink to="/" className={linkCls}>Home</NavLink>
          <NavLink to="/shop" className={linkCls}>Shop</NavLink>
          <div className="relative group">
            <button className="px-3 py-2 text-sm font-medium text-subtle hover:text-foreground flex items-center gap-1 transition-colors">Collections <ChevronDown size={14} className="transition-transform group-hover:rotate-180" /></button>
            <div className="absolute left-0 top-full pt-3 opacity-0 invisible translate-y-2 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-200">
              <div className="card-surface p-2 min-w-64 shadow-lg">
                {categories.map((c) => <Link key={c.id} to={`/category/${c.slug}`} className="flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-muted text-sm transition-colors"><span>{c.name}</span><ArrowRight size={14} className="text-subtle" /></Link>)}
              </div>
            </div>
          </div>
          <NavLink to="/about" className={linkCls}>About</NavLink>
          <NavLink to="/contact" className={linkCls}>Contact</NavLink>
        </nav>
        <div className="hidden md:block ml-auto flex-1 max-w-md relative">
          <form onSubmit={submit}>
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-subtle" />
            <input value={q} onChange={(e) => setQ(e.target.value)} className="input !pl-10 !pr-4 !py-2.5 !rounded-full !bg-bg/70" placeholder="Search products, brands..." aria-label="Search products" />
          </form>
          {suggestions.length > 0 && <div className="absolute top-full mt-2 w-full card-surface p-2 shadow-lg fade-in"><p className="px-3 py-2 text-[11px] font-semibold uppercase tracking-wider text-subtle">Suggestions</p>{suggestions.map((p) => <button key={p.id} onClick={() => { setQ(p.name); setSearch(p.name); nav(`/search?q=${encodeURIComponent(p.name)}`); }} className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-muted flex items-center justify-between gap-3"><span className="text-sm truncate">{p.name}</span><span className="text-xs text-subtle shrink-0">{formatPrice(p.price)}</span></button>)}</div>}
        </div>
        <div className="ml-auto md:ml-0 flex items-center gap-0.5 sm:gap-1">
          <button onClick={toggle} className="p-2.5 rounded-full hover:bg-muted transition-colors text-subtle hover:text-foreground" aria-label="Toggle theme">{theme === "dark" ? <Sun size={19} /> : <Moon size={19} />}</button>
          <Link to="/wishlist" className="p-2.5 rounded-full hover:bg-muted transition-colors relative text-subtle hover:text-foreground" aria-label="Wishlist"><Heart size={19} />{wishCount > 0 && <span className="absolute top-1 right-1 min-w-[18px] h-[18px] px-1 text-[10px] font-bold bg-foreground text-bg rounded-full grid place-items-center">{wishCount}</span>}</Link>
          <button onClick={onOpenCart} className="p-2.5 rounded-full hover:bg-muted transition-colors relative text-subtle hover:text-foreground" aria-label="Open cart"><ShoppingBag size={19} />{cartCount > 0 && <span className="absolute top-1 right-1 min-w-[18px] h-[18px] px-1 text-[10px] font-bold bg-foreground text-bg rounded-full grid place-items-center">{cartCount}</span>}</button>
          <div className="relative group hidden sm:block">
            <Link to="/account" className="p-2.5 rounded-full hover:bg-muted transition-colors text-subtle hover:text-foreground block" aria-label="Account"><User size={19} /></Link>
            <div className="absolute right-0 top-full pt-3 opacity-0 invisible translate-y-2 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-200">
              <div className="card-surface p-2 min-w-48 shadow-lg text-sm">
                <Link to="/login" className="block px-3 py-2.5 rounded-xl hover:bg-muted">Sign in</Link>
                <Link to="/register" className="block px-3 py-2.5 rounded-xl hover:bg-muted">Create account</Link>
                <div className="my-1 border-t border-border" />
                <Link to="/account/orders" className="block px-3 py-2.5 rounded-xl hover:bg-muted">Orders</Link>
                <Link to="/account/settings" className="block px-3 py-2.5 rounded-xl hover:bg-muted">Settings</Link>
              </div>
            </div>
          </div>
          <Link to="/account" className="sm:hidden p-2.5 rounded-full hover:bg-muted transition-colors text-subtle hover:text-foreground" aria-label="Account"><User size={19} /></Link>
        </div>
      </div>
      {mobileOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <div className="absolute inset-0 bg-black/35 backdrop-blur-[2px]" onClick={() => setMobileOpen(false)} />
          <div className="absolute left-0 top-0 bottom-0 w-[min(88vw,360px)] bg-surface border-r border-border p-5 overflow-y-auto shadow-2xl fade-up">
            <div className="flex items-center justify-between mb-6">
              <span className="font-display text-xl font-bold">Menu</span>
              <button onClick={() => setMobileOpen(false)} aria-label="Close menu" className="p-2 rounded-full hover:bg-muted"><X size={20} /></button>
            </div>
            <form onSubmit={submit} className="relative mb-6 md:hidden">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-subtle" />
              <input value={q} onChange={(e) => setQ(e.target.value)} className="input !pl-10 !rounded-full" placeholder="Search products..." />
            </form>
            <div className="flex flex-col gap-1">
              {[["/", "Home"], ["/shop", "Shop"], ["/wishlist", "Wishlist"], ["/cart", "Cart"], ["/account", "Account"], ["/about", "About"], ["/contact", "Contact"], ["/faq", "FAQ"]].map(([to, label]) => (
                <NavLink key={to} to={to} onClick={() => setMobileOpen(false)} className={({ isActive }) => `px-3 py-3 rounded-xl font-medium transition-colors ${isActive ? "bg-muted text-foreground" : "text-subtle hover:bg-muted hover:text-foreground"}`}>{label}</NavLink>
              ))}
            </div>
            <div className="mt-7 pt-6 border-t border-border">
              <p className="text-[11px] font-bold uppercase tracking-[.16em] text-subtle mb-3 px-3">Collections</p>
              <div className="flex flex-col gap-1">{categories.map((c) => <Link key={c.id} to={`/category/${c.slug}`} onClick={() => setMobileOpen(false)} className="px-3 py-2.5 rounded-xl text-subtle hover:bg-muted hover:text-foreground transition-colors">{c.name}</Link>)}</div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
