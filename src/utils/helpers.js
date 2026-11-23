export const formatPrice = (n) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(n);
export const calcDiscount = (price, original) => original > price ? Math.round(((original - price) / original) * 100) : 0;
export const getCartCount = (items) => items.reduce((sum, item) => sum + item.quantity, 0);
export const getCartSubtotal = (items) => items.reduce((sum, item) => sum + item.price * item.quantity, 0);
export const isInStock = (product) => (product?.inStock ?? (product?.stock ?? 0) > 0);
export const uid = () => Math.random().toString(36).slice(2, 10);
export const clamp = (n, min, max) => Math.min(max, Math.max(min, n));
export const cn = (...classes) => classes.filter(Boolean).join(" ");
export const safeParse = (key, fallback) => {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return value ?? fallback;
  } catch {
    return fallback;
  }
};
