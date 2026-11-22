import { createContext, useContext, useEffect, useMemo, useState, useCallback } from "react";
import { getCartCount, getCartSubtotal, safeParse } from "../utils/helpers";
import { useToast } from "./ToastContext";

const CartContext = createContext(null);
export function CartProvider({ children }) {
  const [items, setItems] = useState(() => safeParse(localStorage.getItem("cart"), []));
  const [promo, setPromo] = useState(() => safeParse(localStorage.getItem("promo"), null));
  const toast = useToast();
  useEffect(() => { localStorage.setItem("cart", JSON.stringify(items)); }, [items]);
  useEffect(() => { localStorage.setItem("promo", JSON.stringify(promo)); }, [promo]);

  const addItem = useCallback((product, qty = 1) => {
    setItems((prev) => {
      const found = prev.find((i) => i.id === product.id);
      if (found) return prev.map((i) => i.id === product.id ? { ...i, quantity: Math.min(i.quantity + qty, product.stock || 99) } : i);
      return [...prev, { id: product.id, name: product.name, price: product.price, image: product.image, stock: product.stock, quantity: Math.min(qty, product.stock || 99), category: product.category, brand: product.brand }];
    });
    toast(`${product.name} added to cart`);
  }, [toast]);
  const removeItem = useCallback((id) => setItems((p) => p.filter((i) => i.id !== id)), []);
  const updateQty = useCallback((id, qty) => setItems((p) => p.map((i) => i.id === id ? { ...i, quantity: Math.max(1, Math.min(qty, i.stock || 99)) } : i)), []);
  const clear = useCallback(() => { setItems([]); setPromo(null); }, []);

  const subtotal = getCartSubtotal(items);
  const discount = promo?.type === "percent" ? subtotal * (promo.value / 100) : 0;
  const shipping = subtotal === 0 ? 0 : subtotal > 100 ? 0 : 9.99;
  const applyPromo = useCallback((code) => {
    const c = code.trim().toUpperCase();
    if (c === "SAVE10") { setPromo({ code: c, type: "percent", value: 10 }); toast("Promo code applied: 10% off"); return true; }
    if (c === "FREESHIP") { setPromo({ code: c, type: "freeship", value: 0 }); toast("Free shipping code applied"); return true; }
    toast("Invalid promo code", "error"); return false;
  }, [toast]);
  const shippingFinal = promo?.type === "freeship" ? 0 : shipping;
  const total = Math.max(0, subtotal - discount + shippingFinal);

  const value = useMemo(() => ({ items, addItem, removeItem, updateQty, clear, subtotal, shipping: shippingFinal, discount, total, promo, applyPromo, count: getCartCount(items) }), [items, addItem, removeItem, updateQty, clear, subtotal, shippingFinal, discount, total, promo, applyPromo]);
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
// eslint-disable-next-line react-refresh/only-export-components
export const useCart = () => useContext(CartContext);
