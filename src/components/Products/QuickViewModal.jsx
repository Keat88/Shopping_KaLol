import { X, ShoppingBag, Heart } from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect } from "react";
import Rating from "../common/Rating";
import PriceDisplay from "../common/PriceDisplay";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";
import { useShop } from "../../context/ShopContext";

export default function QuickViewModal() {
  const { quickView: p, setQuickView } = useShop();
  const { addItem } = useCart();
  const { toggle, has } = useWishlist();
  useEffect(() => { if (!p) return; const onKey = (e) => e.key === "Escape" && setQuickView(null); document.addEventListener("keydown", onKey); document.body.style.overflow = "hidden"; return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; }; }, [p, setQuickView]);
  if (!p) return null;
  return (
    <div className="fixed inset-0 z-[80] p-4 grid place-items-center" role="dialog" aria-modal="true" aria-label={p.name}>
      <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" onClick={() => setQuickView(null)} />
      <div className="relative card-surface w-full max-w-4xl overflow-hidden grid md:grid-cols-2 shadow-2xl fade-up">
        <button className="absolute top-3 right-3 z-10 p-2.5 rounded-full bg-surface/90 backdrop-blur border border-border hover:bg-muted transition-colors" onClick={() => setQuickView(null)} aria-label="Close quick view"><X size={18} /></button>
        <div className="bg-muted/50"><img src={p.image} alt={p.name} className="w-full h-full object-cover max-h-[520px]" /></div>
        <div className="p-6 md:p-8 lg:p-10 flex flex-col">
          <p className="text-[11px] uppercase tracking-[.16em] text-subtle font-semibold">{p.brand} · {p.category}</p>
          <h2 className="text-2xl md:text-3xl font-display font-semibold mt-3 tracking-tight">{p.name}</h2>
          <div className="mt-3"><Rating value={p.rating} /></div>
          <div className="mt-4"><PriceDisplay price={p.price} originalPrice={p.originalPrice} /></div>
          <p className="text-subtle mt-5 leading-7 text-sm">{p.description}</p>
          <div className="mt-auto pt-8 flex flex-wrap gap-3">
            <button className="btn btn-primary flex-1" onClick={() => { addItem(p, 1); setQuickView(null); }}><ShoppingBag size={16} />Add to Cart</button>
            <button className="btn btn-outline" onClick={() => toggle(p)} aria-label="Toggle wishlist"><Heart size={16} fill={has(p.id) ? "currentColor" : "none"} className={has(p.id) ? "text-rose-500" : ""} /></button>
          </div>
          <Link to={`/product/${p.id}`} onClick={() => setQuickView(null)} className="mt-4 text-sm font-medium text-subtle hover:text-foreground transition-colors underline underline-offset-4">View full details</Link>
        </div>
      </div>
    </div>
  );
}
