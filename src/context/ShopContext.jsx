/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useMemo, useState, useCallback, useEffect } from "react";

const ShopContext = createContext(null);
export const useShop = () => useContext(ShopContext);

export function ShopProvider({ children }) {
  const [search, setSearch] = useState("");
  const [recentlyViewed, setRecentlyViewed] = useState(() => {
    try { return JSON.parse(localStorage.getItem("recentlyViewed")) || []; } catch { return []; }
  });
  const [quickView, setQuickView] = useState(null);
  useEffect(() => { localStorage.setItem("recentlyViewed", JSON.stringify(recentlyViewed)); }, [recentlyViewed]);
  const addRecent = useCallback((product) => {
    setRecentlyViewed((prev) => [product.id, ...prev.filter((id) => id !== product.id)].slice(0, 8));
  }, []);
  const value = useMemo(() => ({ search, setSearch, recentlyViewed, addRecent, quickView, setQuickView }), [search, recentlyViewed, addRecent, quickView]);
  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}
