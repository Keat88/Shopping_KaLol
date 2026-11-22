import { X, Trash2, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect } from "react";
import { useCart } from "../../context/CartContext";
import { formatPrice } from "../../utils/helpers";
import QuantitySelector from "../common/QuantitySelector";

export default function CartDrawer({ open, onClose }) {
  const { items, removeItem, updateQty, subtotal } = useCart();
  useEffect(() => { if (!open) return; const onKey = (e) => e.key === "Escape" && onClose(); document.addEventListener("keydown", onKey); document.body.style.overflow = "hidden"; return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; }; }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[70]" role="dialog" aria-modal="true" aria-label="Shopping cart">
      <div className="absolute inset-0 bg-black/35 backdrop-blur-[2px]" onClick={onClose} />
      <aside className="absolute right-0 top-0 bottom-0 w-[min(94vw,440px)] bg-surface border-l border-border shadow-2xl flex flex-col fade-in">
        <div className="flex items-center justify-between px-5 py-5 border-b border-border">
          <div><h2 className="text-lg font-semibold">Your Cart</h2><p className="text-xs text-subtle mt-0.5">{items.length} item{items.length !== 1 ? "s" : ""}</p></div>
          <button onClick={onClose} aria-label="Close cart" className="p-2 hover:bg-muted rounded-full transition-colors"><X size={20} /></button>
        </div>
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
          {items.length === 0 ? <div className="py-16 text-center"><p className="text-subtle mb-4">Your cart is empty.</p><Link to="/shop" onClick={onClose} className="btn btn-primary">Start Shopping</Link></div> : items.map((item) => (
            <div key={item.id} className="flex gap-4 border-b border-border/70 pb-4 last:border-0">
              <img src={item.image} alt={item.name} className="w-24 h-28 object-cover rounded-xl bg-muted border border-border/50" />
              <div className="flex-1 min-w-0 py-0.5">
                <p className="font-medium text-sm leading-snug line-clamp-2">{item.name}</p>
                <p className="text-sm text-subtle mt-1">{formatPrice(item.price)}</p>
                <div className="mt-3 flex items-center justify-between gap-2">
                  <QuantitySelector value={item.quantity} onChange={(q) => updateQty(item.id, q)} max={item.stock || 99} />
                  <button onClick={() => removeItem(item.id)} aria-label={`Remove ${item.name}`} className="p-2 text-subtle hover:text-danger hover:bg-danger/5 rounded-full transition-colors"><Trash2 size={16} /></button>
                </div>
              </div>
            </div>
          ))}
        </div>
        {items.length > 0 && <div className="px-5 py-5 border-t border-border bg-bg/30 space-y-3">
          <div className="flex justify-between text-sm"><span className="text-subtle">Subtotal</span><span className="font-semibold">{formatPrice(subtotal)}</span></div>
          <p className="text-xs text-subtle">Shipping and taxes calculated at checkout.</p>
          <Link to="/checkout" onClick={onClose} className="btn btn-primary w-full">Checkout <ArrowRight size={16} /></Link>
          <Link to="/cart" onClick={onClose} className="btn btn-outline w-full">View Cart</Link>
        </div>}
      </aside>
    </div>
  );
}
