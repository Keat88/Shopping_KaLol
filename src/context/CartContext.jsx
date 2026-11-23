import { createContext, useContext, useEffect, useMemo, useState, useCallback } from "react";
import { getCartCount, getCartSubtotal, safeParse } from "../utils/helpers";
import { FREE_SHIPPING_THRESHOLD, PROMO_CODES, SHIPPING_FEE } from "../utils/constants";
import { useToast } from "./ToastContext";
import { useLanguage } from "../i18n/LanguageContext";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => safeParse("cart", []));
  const [promo, setPromo] = useState(() => safeParse("promo", null));
  const { add: toast } = useToast();
  const { t } = useLanguage();

  useEffect(() => { localStorage.setItem("cart", JSON.stringify(items)); }, [items]);
  useEffect(() => { localStorage.setItem("promo", JSON.stringify(promo)); }, [promo]);

  const addItem = useCallback((product, qty = 1) => {
    setItems((previous) => {
      const found = previous.find((item) => item.id === product.id);
      if (found) {
        return previous.map((item) => item.id === product.id
          ? { ...item, quantity: Math.min(item.quantity + qty, product.stock || 99) }
          : item);
      }
      return [...previous, {
        id: product.id, name: product.name, price: product.price, image: product.image,
        stock: product.stock, inStock: product.stock > 0,
        quantity: Math.min(qty, product.stock || 99), category: product.category, brand: product.brand,
      }];
    });
    toast(t("toast.addedToCart", { name: product.name }));
  }, [toast, t]);

  const removeItem = useCallback((id) => setItems((previous) => previous.filter((item) => item.id !== id)), []);
  const updateQty = useCallback((id, qty) => setItems((previous) => previous.map((item) => item.id === id
    ? { ...item, quantity: Math.max(1, Math.min(qty, item.stock || 99)) }
    : item)), []);
  const clear = useCallback(() => { setItems([]); setPromo(null); }, []);

  const subtotal = getCartSubtotal(items);
  const discount = promo?.type === "percent" ? subtotal * (promo.value / 100) : 0;
  const shipping = subtotal === 0 ? 0 : subtotal > FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  const shippingFinal = promo?.type === "freeship" ? 0 : shipping;
  const total = Math.max(0, subtotal - discount + shippingFinal);

  const applyPromo = useCallback((code) => {
    const normalized = code.trim().toUpperCase();
    if (normalized === PROMO_CODES.SAVE10) {
      setPromo({ code: normalized, type: "percent", value: 10 });
      toast(t("toast.promoApplied"));
      return true;
    }
    if (normalized === PROMO_CODES.FREESHIP) {
      setPromo({ code: normalized, type: "freeship", value: 0 });
      toast(t("toast.freeShippingApplied"));
      return true;
    }
    toast(t("toast.invalidPromo"), "error");
    return false;
  }, [toast, t]);

  const value = useMemo(() => ({
    items, addItem, removeItem, updateQty, clear, subtotal,
    shipping: shippingFinal, discount, total, promo, applyPromo, count: getCartCount(items),
  }), [items, addItem, removeItem, updateQty, clear, subtotal, shippingFinal, discount, total, promo, applyPromo]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export const useCart = () => useContext(CartContext);
