import { Link } from "react-router-dom";
import { Trash2, ShoppingBag } from "lucide-react";
import { useState } from "react";
import Breadcrumb from "../../components/common/Breadcrumb";
import EmptyState from "../../components/common/EmptyState";
import QuantitySelector from "../../components/common/QuantitySelector";
import { useCart } from "../../context/CartContext";
import { useLanguage } from "../../i18n/LanguageContext";
import { formatPrice } from "../../utils/helpers";
import { FREE_SHIPPING_THRESHOLD } from "../../utils/constants";

export default function CartPage() {
  const { items, removeItem, updateQty, subtotal, shipping, discount, total, applyPromo, promo } = useCart();
  const { t } = useLanguage();
  const [code, setCode] = useState("");

  return (
    <div className="container-app py-8 md:py-10">
      <Breadcrumb items={[{ label: t("navbar.home"), to: "/" }, { label: t("cart.title") }]} />
      <h1 className="mb-8 text-3xl font-semibold tracking-tight md:text-4xl">{t("cart.title")}</h1>
      {items.length === 0 ? (
        <EmptyState icon={ShoppingBag} title={t("cart.empty")} description={t("cart.emptyDesc")} action={<Link to="/shop" className="btn btn-primary">{t("common.startShopping")}</Link>} />
      ) : (
        <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
          <div className="card-surface space-y-5 p-4 md:p-6">
            {items.map((item) => (
              <div key={item.id} className="flex gap-4 border-b border-border pb-5 last:border-0 last:pb-0">
                <img src={item.image} alt={item.name} width="112" height="128" loading="lazy" decoding="async" className="h-28 w-24 rounded-xl bg-muted object-cover md:h-32 md:w-28" />
                <div className="min-w-0 flex-1">
                  <div className="flex justify-between gap-3">
                    <div>
                      <Link to={`/product/${item.id}`} className="line-clamp-2 font-semibold transition-colors hover:text-primary">{item.name}</Link>
                      <p className="mt-1 text-sm text-subtle">{formatPrice(item.price)}</p>
                    </div>
                    <button type="button" onClick={() => removeItem(item.id)} aria-label={`${t("cart.removeItem")}: ${item.name}`} className="p-1 text-subtle transition-colors hover:text-danger"><Trash2 size={18} /></button>
                  </div>
                  <div className="mt-4 flex items-center justify-between gap-3">
                    <QuantitySelector value={item.quantity} onChange={(quantity) => updateQty(item.id, quantity)} max={item.stock || 99} />
                    <span className="font-semibold tabular-nums">{formatPrice(item.price * item.quantity)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="card-surface sticky top-28 h-fit p-6">
            <h2 className="mb-4 text-lg font-semibold">{t("cart.orderSummary")}</h2>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between"><span className="text-subtle">{t("common.subtotal")}</span><span className="tabular-nums">{formatPrice(subtotal)}</span></div>
              <div className="flex justify-between"><span className="text-subtle">{t("cart.shippingEstimate")}</span><span>{shipping === 0 ? t("common.free") : formatPrice(shipping)}</span></div>
              {discount > 0 && <div className="flex justify-between text-success"><span>{t("common.discount")}{promo?.code ? ` (${promo.code})` : ""}</span><span>-{formatPrice(discount)}</span></div>}
              <div className="flex justify-between border-t border-border pt-3 text-base font-semibold"><span>{t("common.total")}</span><span className="tabular-nums">{formatPrice(total)}</span></div>
            </div>
            <p className="mt-2 text-xs text-subtle">{t("product.freeShipping", { amount: formatPrice(FREE_SHIPPING_THRESHOLD) })}</p>
            <div className="mt-5 flex gap-2">
              <input className="input" placeholder={t("cart.promoPlaceholder")} value={code} onChange={(event) => setCode(event.target.value)} aria-label={t("cart.promoPlaceholder")} />
              <button type="button" className="btn btn-outline" onClick={() => { applyPromo(code); setCode(""); }}>{t("common.apply")}</button>
            </div>
            <p className="mt-2 text-xs text-subtle">{t("cart.promoHint")}</p>
            <Link to="/checkout" className="btn btn-primary mt-5 w-full">{t("cart.proceed")}</Link>
            <Link to="/shop" className="btn btn-outline mt-3 w-full">{t("common.continueShopping")}</Link>
          </div>
        </div>
      )}
    </div>
  );
}
