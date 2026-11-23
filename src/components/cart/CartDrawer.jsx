import { useEffect } from "react";
import { Link } from "react-router-dom";
import { X, Trash2, ArrowRight } from "lucide-react";
import { useCart } from "../../context/CartContext";
import { useLanguage } from "../../i18n/LanguageContext";
import { formatPrice } from "../../utils/helpers";
import QuantitySelector from "../common/QuantitySelector";

export default function CartDrawer({ open, onClose }) {
  const { items, removeItem, updateQty, subtotal } = useCart();
  const { t } = useLanguage();

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => { if (event.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = previous; };
  }, [open, onClose]);

  if (!open) return null;

  const itemLabel = items.length === 1 ? t("common.item") : t("common.items");

  return (
    <div className="fixed inset-0 z-[70]" role="dialog" aria-modal="true" aria-label={t("cart.title")}>
      <button type="button" className="absolute inset-0 cursor-default bg-black/35" onClick={onClose} aria-label={t("common.close")} />
      <aside className="fade-in absolute bottom-0 right-0 top-0 flex w-[min(94vw,440px)] flex-col border-l border-border bg-surface shadow-2xl">
        <div className="flex items-center justify-between border-b border-border px-5 py-5">
          <div>
            <h2 className="text-lg font-semibold">{t("cart.title")}</h2>
            <p className="mt-0.5 text-xs text-subtle">{items.length} {itemLabel}</p>
          </div>
          <button type="button" onClick={onClose} aria-label={t("common.close")} className="rounded-full p-2 transition-colors hover:bg-muted"><X size={20} /></button>
        </div>
        <div className="flex-1 space-y-4 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="py-16 text-center">
              <p className="mb-4 text-subtle">{t("cart.empty")}</p>
              <Link to="/shop" onClick={onClose} className="btn btn-primary">{t("common.startShopping")}</Link>
            </div>
          ) : items.map((item) => (
            <div key={item.id} className="flex gap-4 border-b border-border/70 pb-4 last:border-0">
              <img src={item.image} alt={item.name} width="96" height="112" loading="lazy" decoding="async" className="h-28 w-24 rounded-xl border border-border/50 bg-muted object-cover" />
              <div className="min-w-0 flex-1 py-0.5">
                <Link to={`/product/${item.id}`} onClick={onClose} className="line-clamp-2 text-sm font-medium leading-snug transition-colors hover:text-accent">{item.name}</Link>
                <p className="mt-1 text-sm text-subtle">{formatPrice(item.price)}</p>
                <div className="mt-3 flex items-center justify-between gap-2">
                  <QuantitySelector value={item.quantity} onChange={(quantity) => updateQty(item.id, quantity)} max={item.stock || 99} />
                  <button type="button" onClick={() => removeItem(item.id)} aria-label={`${t("cart.removeItem")}: ${item.name}`} className="rounded-full p-2 text-subtle transition-colors hover:bg-danger/5 hover:text-danger"><Trash2 size={16} /></button>
                </div>
              </div>
            </div>
          ))}
        </div>
        {items.length > 0 && (
          <div className="space-y-3 border-t border-border bg-bg/30 px-5 py-5">
            <div className="flex justify-between text-sm"><span className="text-subtle">{t("common.subtotal")}</span><span className="font-semibold tabular-nums">{formatPrice(subtotal)}</span></div>
            <p className="text-xs text-subtle">{t("cart.shippingCalc")}</p>
            <Link to="/checkout" onClick={onClose} className="btn btn-primary w-full">{t("common.checkout")} <ArrowRight size={16} /></Link>
            <Link to="/cart" onClick={onClose} className="btn btn-outline w-full">{t("common.viewCart")}</Link>
          </div>
        )}
      </aside>
    </div>
  );
}
