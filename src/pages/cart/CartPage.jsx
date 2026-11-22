import { Link } from "react-router-dom";
import { Trash2, ShoppingBag } from "lucide-react";
import { useState } from "react";
import Breadcrumb from "../../components/common/Breadcrumb";
import EmptyState from "../../components/common/EmptyState";
import QuantitySelector from "../../components/common/QuantitySelector";
import { useCart } from "../../context/CartContext";
import { formatPrice } from "../../utils/helpers";

export default function CartPage() {
  const { items, removeItem, updateQty, subtotal, shipping, discount, total, applyPromo, promo } = useCart();
  const [code, setCode] = useState("");
  return (
    <div className="container-app py-8 md:py-10">
      <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "Cart" }]} />
      <h1 className="text-3xl md:text-4xl font-bold mb-8">Shopping Cart</h1>
      {items.length === 0 ? (
        <EmptyState icon={ShoppingBag} title="Your cart is empty" description="Looks like you haven't added anything yet. Discover products you'll love." action={<Link to="/shop" className="btn btn-primary">Start Shopping</Link>} />
      ) : (
        <div className="grid lg:grid-cols-[1fr_360px] gap-8">
          <div className="card-surface p-4 md:p-6 space-y-5">
            {items.map((item) => (
              <div key={item.id} className="flex gap-4 border-b border-border pb-5 last:border-0 last:pb-0">
                <img src={item.image} alt={item.name} className="w-24 h-28 md:w-28 md:h-32 object-cover rounded-xl bg-muted" />
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between gap-3">
                    <div>
                      <Link to={/product/} className="font-semibold hover:text-primary line-clamp-2">{item.name}</Link>
                      <p className="text-sm text-subtle mt-1">{formatPrice(item.price)}</p>
                    </div>
                    <button onClick={() => removeItem(item.id)} aria-label="Remove item" className="text-subtle hover:text-danger p-1"><Trash2 size={18} /></button>
                  </div>
                  <div className="mt-4 flex items-center justify-between gap-3">
                    <QuantitySelector value={item.quantity} onChange={(q) => updateQty(item.id, q)} max={item.stock || 99} />
                    <span className="font-bold">{formatPrice(item.price * item.quantity)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="card-surface p-6 h-fit sticky top-28">
            <h2 className="font-bold text-lg mb-4">Order Summary</h2>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between"><span className="text-subtle">Subtotal</span><span>{formatPrice(subtotal)}</span></div>
              <div className="flex justify-between"><span className="text-subtle">Shipping estimate</span><span>{shipping === 0 ? "Free" : formatPrice(shipping)}</span></div>
              {discount > 0 && <div className="flex justify-between text-success"><span>Discount {promo?.code ? `(${promo.code})` : ""}</span><span>-{formatPrice(discount)}</span></div>}
              <div className="border-t border-border pt-3 flex justify-between font-bold text-base"><span>Total</span><span>{formatPrice(total)}</span></div>
            </div>
            <div className="mt-5 flex gap-2">
              <input className="input" placeholder="Promo code" value={code} onChange={(e) => setCode(e.target.value)} aria-label="Promo code" />
              <button className="btn btn-outline" onClick={() => { applyPromo(code); setCode(""); }}>Apply</button>
            </div>
            <p className="text-xs text-subtle mt-2">Try <code>SAVE10</code> or <code>FREESHIP</code>.</p>
            <Link to="/checkout" className="btn btn-primary w-full mt-5">Proceed to Checkout</Link>
            <Link to="/shop" className="btn btn-outline w-full mt-3">Continue Shopping</Link>
          </div>
        </div>
      )}
    </div>
  );
}

