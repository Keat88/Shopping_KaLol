import { Link } from "react-router-dom";
import { Heart, ShoppingBag, Eye, Check } from "lucide-react";
import { useState } from "react";
import Rating from "../common/Rating";
import PriceDisplay from "../common/PriceDisplay";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";
import { useShop } from "../../context/ShopContext";

export default function ProductCard({ product }) {
  const { addItem } = useCart();
  const { toggle, has } = useWishlist();
  const { setQuickView } = useShop();
  const [added, setAdded] = useState(false);
  const wished = has(product.id);
  const onAdd = (e) => { e.preventDefault(); addItem(product, 1); setAdded(true); setTimeout(() => setAdded(false), 1200); };
  return (
    <div className="group h-full flex flex-col">
      <div className="relative aspect-[3/4] bg-muted/60 rounded-2xl overflow-hidden border border-border/60">
        <Link to={`/product/${product.id}`} className="block w-full h-full" aria-label={product.name}>
          <img src={product.image} alt={product.name} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]" />
        </Link>
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {product.badge && <span className="badge bg-surface/92 text-foreground border border-border/70 backdrop-blur">{product.badge}</span>}
          {product.originalPrice > product.price && <span className="badge bg-foreground text-bg">-{Math.round((1 - product.price / product.originalPrice) * 100)}%</span>}
        </div>
        <div className="absolute top-3 right-3 flex flex-col gap-2 translate-x-1 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 sm:group-hover:translate-x-0 transition-all duration-300">
          <button aria-label={wished ? "Remove from wishlist" : "Add to wishlist"} onClick={() => toggle(product)} className={`w-9 h-9 rounded-full bg-surface/92 backdrop-blur border border-border/70 grid place-items-center hover:bg-surface transition-colors ${wished ? "text-rose-500" : "text-foreground"}`}><Heart size={16} fill={wished ? "currentColor" : "none"} /></button>
          <button aria-label="Quick view" onClick={() => setQuickView(product)} className="w-9 h-9 rounded-full bg-surface/92 backdrop-blur border border-border/70 grid place-items-center hover:bg-surface transition-colors"><Eye size={16} /></button>
        </div>
        <div className="absolute inset-x-3 bottom-3 sm:translate-y-2 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100 transition-all duration-300">
          <button onClick={onAdd} disabled={!product.inStock} className="w-full btn btn-primary !py-2.5 !text-sm shadow-lg disabled:!opacity-70">
            {added ? <><Check size={15} /> Added</> : <><ShoppingBag size={15} /> {product.inStock ? "Add to Cart" : "Out of Stock"}</>}
          </button>
        </div>
      </div>
      <div className="pt-4 flex flex-col gap-1.5 flex-1">
        <p className="text-[11px] uppercase tracking-[.14em] text-subtle font-medium">{product.brand}</p>
        <Link to={`/product/${product.id}`} className="font-medium leading-snug hover:text-accent transition-colors line-clamp-2">{product.name}</Link>
        <div className="flex items-center justify-between gap-2 mt-auto pt-1">
          <PriceDisplay price={product.price} originalPrice={product.originalPrice} />
          <Rating value={product.rating} />
        </div>
      </div>
    </div>
  );
}
