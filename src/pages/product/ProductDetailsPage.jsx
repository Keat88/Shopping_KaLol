import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { Heart, ShoppingBag, Check, Truck, Shield } from "lucide-react";
import Breadcrumb from "../../components/common/Breadcrumb";
import Rating from "../../components/common/Rating";
import PriceDisplay from "../../components/common/PriceDisplay";
import QuantitySelector from "../../components/common/QuantitySelector";
import ProductGrid from "../../components/Products/ProductGrid";
import { products } from "../../data/products";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";
import { useShop } from "../../context/ShopContext";
import { useLanguage } from "../../i18n/LanguageContext";
import { categoryKey, localizedDescription, specLabelKey, specValueKey } from "../../i18n";
import { formatPrice, isInStock } from "../../utils/helpers";
import { FREE_SHIPPING_THRESHOLD } from "../../utils/constants";

export default function ProductDetailsPage() {
  const { id } = useParams();
  const { t, language } = useLanguage();
  const product = products.find((item) => item.id === id);
  const [qty, setQty] = useState(1);
  const [activeImg, setActiveImg] = useState(0);
  const { addItem } = useCart();
  const { toggle, has } = useWishlist();
  const { addRecent } = useShop();

  useEffect(() => { if (product) addRecent(product); }, [product, addRecent]);

  if (!product) {
    return (
      <div className="container-app py-16">
        <div className="card-surface p-10 text-center">
          {t("product.notFound")} <Link to="/shop" className="font-semibold text-primary">{t("product.browseShop")}</Link>
        </div>
      </div>
    );
  }

  const images = product.images?.length ? product.images : [product.image];
  const safeImg = Math.min(activeImg, Math.max(0, images.length - 1));
  const available = isInStock(product);
  const categoryName = categoryKey(product.category) ? t(categoryKey(product.category)) : product.category;
  const wished = has(product.id);
  const related = products.filter((item) => item.category === product.category && item.id !== product.id).slice(0, 4);

  return (
    <div className="container-app py-8 md:py-10">
      <Breadcrumb items={[
        { label: t("navbar.home"), to: "/" },
        { label: t("navbar.shop"), to: "/shop" },
        { label: categoryName, to: `/category/${product.category}` },
        { label: product.name },
      ]} />
      <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
        <div>
          <div className="card-surface aspect-[4/5] overflow-hidden bg-muted">
            <img src={images[safeImg] || product.image} alt={product.name} width="800" height="1000" className="h-full w-full object-cover" />
          </div>
          <div className="mt-3 grid grid-cols-4 gap-3" aria-label={t("product.galleryLabel")}>
            {images.map((image, index) => (
              <button key={index} type="button" onClick={() => setActiveImg(index)} className={`card-surface aspect-square overflow-hidden ${safeImg === index ? "ring-2 ring-primary" : ""}`} aria-label={`${product.name} ${index + 1}`}>
                <img src={image} alt="" width="200" height="200" loading="lazy" decoding="async" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </div>
        <div>
          <p className="text-sm uppercase tracking-wider text-subtle">{product.brand} · {categoryName}</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight md:text-4xl">{product.name}</h1>
          <div className="mt-3 flex items-center gap-3">
            <Rating value={product.rating} />
            <span className="text-sm text-subtle">{t("product.reviewCount", { count: product.reviews })}</span>
          </div>
          <div className="mt-5"><PriceDisplay price={product.price} originalPrice={product.originalPrice} className="text-lg" /></div>
          <p className="mt-5 leading-7 text-subtle">{localizedDescription(product, language)}</p>
          <div className="mt-6 grid gap-3 rounded-xl border border-border bg-muted/60 p-4 text-sm sm:grid-cols-2">
            {Object.entries(product.specs || {}).map(([key, value]) => {
              const label = specLabelKey(key);
              const specValue = String(value);
              const valueKey = specValueKey(specValue);
              return (
                <div key={key}>
                  <span className="text-subtle">{label ? t(label) : key}:</span>{" "}
                  <span className="font-medium">{valueKey ? t(valueKey) : specValue}</span>
                </div>
              );
            })}
          </div>
          <div className="mt-6 text-sm">
            <span className={`inline-flex items-center gap-1 font-medium ${available ? "text-success" : "text-danger"}`}>
              <Check size={16} />
              {available ? t("product.inStockCount", { count: product.stock }) : t("common.outOfStock")}
            </span>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <QuantitySelector value={qty} onChange={setQty} max={product.stock || 99} />
            <button type="button" className="btn btn-primary" onClick={() => addItem(product, qty)} disabled={!available}><ShoppingBag size={16} /> {t("common.addToCart")}</button>
            <button type="button" className="btn btn-outline" onClick={() => toggle(product)}>
              <Heart size={16} fill={wished ? "currentColor" : "none"} /> {wished ? t("product.saved") : t("product.wishlist")}
            </button>
          </div>
          <div className="mt-8 grid gap-3 text-sm sm:grid-cols-2">
            <div className="flex items-center gap-3 rounded-xl border border-border p-3"><Truck size={18} className="text-primary" /><span>{t("product.freeShipping", { amount: formatPrice(FREE_SHIPPING_THRESHOLD) })}</span></div>
            <div className="flex items-center gap-3 rounded-xl border border-border p-3"><Shield size={18} className="text-primary" /><span>{t("product.returns")}</span></div>
          </div>
        </div>
      </div>
      {related.length > 0 && <section className="mt-16"><h2 className="mb-6 text-2xl font-semibold tracking-tight">{t("product.related")}</h2><ProductGrid products={related} /></section>}
    </div>
  );
}
