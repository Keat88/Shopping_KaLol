export const formatPrice = (n) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(n);
export const calcDiscount = (price, original) => original > price ? Math.round(((original - price) / original) * 100) : 0;
export const getCartCount = (items) => items.reduce((s, i) => s + i.quantity, 0);
export const getCartSubtotal = (items) => items.reduce((s, i) => s + i.price * i.quantity, 0);
export const uid = () => Math.random().toString(36).slice(2, 10);
export const clamp = (n, min, max) => Math.min(max, Math.max(min, n));
export const cn = (...c) => c.filter(Boolean).join(" ");
export const safeParse = (key, fallback) => { try { const v = JSON.parse(localStorage.getItem(key)); return v ?? fallback; } catch { return fallback; } };
