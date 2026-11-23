import { useEffect } from "react";
import { X, ShoppingBag, Heart } from "lucide-react";
import { Link } from "react-router-dom";
import Rating from "../common/Rating";
import PriceDisplay from "../common/PriceDisplay";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";
import { useShop } from "../../context/ShopContext";
import { useLanguage } from "../../i18n/LanguageContext";
import { categoryKey, localizedDescription } from "../../i18n";
import { isInStock } from "../../utils/helpers";

export default function QuickViewModal() {
  const { quickView: product, setQuickView } = useShop();
  const { addItem } = useCart();
  const { toggle, has } = useWishlist();
  const { t, language } = useLanguage();

  useEffect(() => {
    if (!product) return undefined;
    const onKey = (event) => { if (event.key === "Escape") setQuickView(null); };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [product, setQuickView]);

  if (!product) return null;
  const category = categoryKey(product.category) ? t(categoryKey(product.category)) : product.category;
  const wished = has(product.id);

  return (
    <div className="fixed inset-0 z-[80] grid place-items-center p-4" role="dialog" aria-modal="true" aria-label={product.name}>
      <button type="button" className="absolute inset-0 cursor-default bg-black/45" onClick={() => setQuickView(null)} aria-label={t("common.close")} />
      <div className="card-surface relative grid w-full max-w-4xl overflow-hidden shadow-lg fade-up md:grid-cols-2">
        <button
          type="button"
          onClick={() => setQuickView(null)}
          className="absolute right-3 top-3 z-10 grid h-10 w-10 place-items-center rounded-full border border-border bg-surface transition-colors hover:bg-muted"
          aria-label={t("common.close")}
        >
          <X size={18} />
        </button>
        <div className="bg-muted/50">
          <img src={product.image} alt={product.name} width="600" height="800" className="max-h-[520px] h-full w-full object-cover" />
        </div>
        <div className="flex flex-col p-6 md:p-8 lg:p-10">
          <p className="text-[11px] font-semibold uppercase tracking-[.16em] text-subtle">{product.brand} · {category}</p>
          <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight md:text-3xl">{product.name}</h2>
          <div className="mt-3"><Rating value={product.rating} count={product.reviews} /></div>
          <div className="mt-4"><PriceDisplay price={product.price} originalPrice={product.originalPrice} /></div>
          <p className="mt-5 text-sm leading-7 text-subtle">{localizedDescription(product, language)}</p>
          <div className="mt-auto flex flex-wrap gap-3 pt-8">
            <button
              type="button"
              className="btn btn-primary flex-1"
              disabled={!isInStock(product)}
              onClick={() => { addItem(product, 1); setQuickView(null); }}
            >
              <ShoppingBag size={16} /> {isInStock(product) ? t("common.addToCart") : t("common.outOfStock")}
            </button>
            <button type="button" className="btn btn-outline" onClick={() => toggle(product)} aria-label={t("common.wishlist")}>
              <Heart size={16} fill={wished ? "currentColor" : "none"} className={wished ? "text-rose-500" : ""} />
            </button>
          </div>
          <Link to={`/product/${product.id}`} onClick={() => setQuickView(null)} className="mt-4 text-sm font-medium text-subtle underline underline-offset-4 transition-colors hover:text-foreground">
            {t("common.viewDetails")}
          </Link>
        </div>
      </div>
    </div>
  );
}
