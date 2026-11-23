import { createContext, useContext, useEffect, useMemo, useState, useCallback } from "react";
import { safeParse } from "../utils/helpers";
import { useToast } from "./ToastContext";
import { useLanguage } from "../i18n/LanguageContext";

const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const [items, setItems] = useState(() => safeParse("wishlist", []));
  const { add: toast } = useToast();
  const { t } = useLanguage();

  useEffect(() => { localStorage.setItem("wishlist", JSON.stringify(items)); }, [items]);

  const toggle = useCallback((product) => {
    setItems((previous) => {
      const exists = previous.some((item) => item.id === product.id);
      if (exists) {
        toast(t("toast.removedFromWishlist", { name: product.name }));
        return previous.filter((item) => item.id !== product.id);
      }
      toast(t("toast.savedToWishlist", { name: product.name }));
      return [...previous, {
        id: product.id, name: product.name, price: product.price,
        originalPrice: product.originalPrice, image: product.image, rating: product.rating,
        category: product.category, stock: product.stock, inStock: product.stock > 0, brand: product.brand,
      }];
    });
  }, [toast, t]);

  const has = useCallback((id) => items.some((item) => item.id === id), [items]);
  const remove = useCallback((id) => setItems((previous) => previous.filter((item) => item.id !== id)), []);
  const moveToCart = useCallback((id, addItem) => {
    const item = items.find((entry) => entry.id === id);
    if (item) { addItem(item, 1); remove(id); }
  }, [items, remove]);

  const value = useMemo(() => ({ items, toggle, has, remove, moveToCart, count: items.length }), [items, toggle, has, remove, moveToCart]);
  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export const useWishlist = () => useContext(WishlistContext);
