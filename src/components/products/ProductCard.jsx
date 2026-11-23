import { memo, useState } from "react";
import { Link } from "react-router-dom";
import { Heart, ShoppingBag, Eye, Check } from "lucide-react";
import Rating from "../common/Rating";
import PriceDisplay from "../common/PriceDisplay";
import { useLanguage } from "../../i18n/LanguageContext";
import { badgeKey } from "../../i18n";
import { calcDiscount, cn, isInStock } from "../../utils/helpers";

function ProductCard({ product, wishlisted = false, onAdd, onToggleWishlist, onQuickView }) {
  const { t } = useLanguage();
  const [added, setAdded] = useState(false);
  const available = isInStock(product);
  const badgeLabel = product.badge
    ? (badgeKey(product.badge) ? t(badgeKey(product.badge)) : product.badge)
    : null;

  const handleAdd = () => {
    onAdd?.(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <article className="group flex h-full flex-col">
      <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-border/70 bg-muted/50">
        <Link to={`/product/${product.id}`} className="block h-full w-full" aria-label={product.name}>
          <img
            src={product.image}
            alt={product.name}
            width="600"
            height="800"
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
        </Link>
        <div className="absolute left-3 top-3 flex flex-col gap-2">
          {badgeLabel && <span className="badge border border-border/70 bg-surface text-foreground">{badgeLabel}</span>}
          {calcDiscount(product.price, product.originalPrice) > 0 && (
            <span className="badge bg-foreground text-bg">-{calcDiscount(product.price, product.originalPrice)}%</span>
          )}
        </div>
        <div className="absolute right-3 top-3 flex flex-col gap-2 opacity-100 transition-all duration-300 sm:translate-x-1 sm:opacity-0 sm:group-hover:translate-x-0 sm:group-hover:opacity-100">
          <button
            type="button"
            aria-label={wishlisted ? t("common.remove") : t("common.wishlist")}
            onClick={() => onToggleWishlist?.(product)}
            className={cn(
              "grid h-9 w-9 place-items-center rounded-full border border-border/70 bg-surface text-foreground transition-colors hover:bg-muted",
              wishlisted && "text-rose-500"
            )}
          >
            <Heart size={16} fill={wishlisted ? "currentColor" : "none"} />
          </button>
          <button
            type="button"
            aria-label={t("common.quickView")}
            onClick={() => onQuickView?.(product)}
            className="grid h-9 w-9 place-items-center rounded-full border border-border/70 bg-surface text-foreground transition-colors hover:bg-muted"
          >
            <Eye size={16} />
          </button>
        </div>
        <div className="absolute inset-x-3 bottom-3 translate-y-0 opacity-100 transition-all duration-300 sm:translate-y-2 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100">
          <button
            type="button"
            onClick={handleAdd}
            disabled={!available}
            className="btn btn-primary !w-full !py-2.5 !text-sm shadow-lg disabled:!opacity-70"
          >
            {added ? <><Check size={15} /> {t("common.added")}</> : <><ShoppingBag size={15} /> {available ? t("common.addToCart") : t("common.outOfStock")}</>}
          </button>
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-1.5 pt-4">
        <p className="text-[11px] font-medium uppercase tracking-[.14em] text-subtle">{product.brand}</p>
        <Link to={`/product/${product.id}`} className="line-clamp-2 font-medium leading-snug transition-colors hover:text-accent">{product.name}</Link>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-2 gap-y-1 pt-1">
          <PriceDisplay price={product.price} originalPrice={product.originalPrice} />
          <Rating value={product.rating} />
        </div>
      </div>
    </article>
  );
}

export default memo(ProductCard);
