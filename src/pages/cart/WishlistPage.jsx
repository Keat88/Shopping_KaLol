import { Link } from "react-router-dom";
import { Heart, ShoppingBag, Trash2 } from "lucide-react";
import Breadcrumb from "../../components/common/Breadcrumb";
import EmptyState from "../../components/common/EmptyState";
import PriceDisplay from "../../components/common/PriceDisplay";
import { useWishlist } from "../../context/WishlistContext";
import { useCart } from "../../context/CartContext";
import { useLanguage } from "../../i18n/LanguageContext";

export default function WishlistPage() {
  const { items, remove } = useWishlist();
  const { addItem } = useCart();
  const { t } = useLanguage();

  return (
    <div className="container-app py-8 md:py-10">
      <Breadcrumb items={[{ label: t("navbar.home"), to: "/" }, { label: t("wishlist.title") }]} />
      <h1 className="mb-8 text-3xl font-semibold tracking-tight md:text-4xl">{t("wishlist.title")}</h1>
      {items.length === 0 ? (
        <EmptyState icon={Heart} title={t("wishlist.empty")} description={t("wishlist.emptyDesc")} action={<Link to="/shop" className="btn btn-primary">{t("wishlist.browse")}</Link>} />
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {items.map((item) => (
            <div key={item.id} className="card-surface overflow-hidden">
              <Link to={`/product/${item.id}`} className="block aspect-[4/5] bg-muted">
                <img src={item.image} alt={item.name} width="400" height="500" loading="lazy" decoding="async" className="h-full w-full object-cover" />
              </Link>
              <div className="space-y-3 p-4">
                <Link to={`/product/${item.id}`} className="line-clamp-2 font-semibold transition-colors hover:text-primary">{item.name}</Link>
                <PriceDisplay price={item.price} originalPrice={item.originalPrice} />
                <div className="flex gap-2">
                  <button type="button" className="btn btn-primary flex-1 !py-2 text-sm" onClick={() => addItem(item, 1)}><ShoppingBag size={15} /> {t("wishlist.moveToCart")}</button>
                  <button type="button" className="btn btn-outline !px-3 !py-2" aria-label={`${t("common.remove")}: ${item.name}`} onClick={() => remove(item.id)}><Trash2 size={15} /></button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
