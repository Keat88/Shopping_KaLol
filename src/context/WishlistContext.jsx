import { createContext, useContext, useEffect, useMemo, useState, useCallback } from "react";
import { safeParse } from "../utils/helpers";
import { useToast } from "./ToastContext";

const WishlistContext = createContext(null);
export function WishlistProvider({ children }) {
  const [items, setItems] = useState(() => safeParse(localStorage.getItem("wishlist"), []));
  const toast = useToast();
  useEffect(() => { localStorage.setItem("wishlist", JSON.stringify(items)); }, [items]);
  const toggle = useCallback((product) => {
    setItems((prev) => {
      const exists = prev.some((i) => i.id === product.id);
      if (exists) { toast(`${product.name} removed from wishlist`); return prev.filter((i) => i.id !== product.id); }
      toast(`${product.name} saved to wishlist`);
      return [...prev, { id: product.id, name: product.name, price: product.price, originalPrice: product.originalPrice, image: product.image, rating: product.rating, category: product.category, stock: product.stock, inStock: product.inStock, brand: product.brand }];
    });
  }, [toast]);
  const has = useCallback((id) => items.some((i) => i.id === id), [items]);
  const remove = useCallback((id) => setItems((p) => p.filter((i) => i.id !== id)), []);
  const moveToCart = useCallback((id, addItem) => { const item = items.find((i) => i.id === id); if (item) { addItem(item, 1); remove(id); } }, [items, remove]);
  const value = useMemo(() => ({ items, toggle, has, remove, moveToCart, count: items.length }), [items, toggle, has, remove, moveToCart]);
  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}
// eslint-disable-next-line react-refresh/only-export-components
export const useWishlist = () => useContext(WishlistContext);
