import { useCallback } from "react";
import { Search } from "lucide-react";
import EmptyState from "../common/EmptyState";
import ProductCard from "./ProductCard";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";
import { useShop } from "../../context/ShopContext";
import { useLanguage } from "../../i18n/LanguageContext";

export default function ProductGrid({ products = [], emptyMessage }) {
  const { t } = useLanguage();
  const { addItem } = useCart();
  const { toggle, has } = useWishlist();
  const { setQuickView } = useShop();

  const handleAdd = useCallback((product) => addItem(product, 1), [addItem]);
  const handleWishlist = useCallback((product) => toggle(product), [toggle]);
  const handleQuickView = useCallback((product) => setQuickView(product), [setQuickView]);

  if (!products.length) return <EmptyState icon={Search} title={emptyMessage || t("common.noProductsFound")} />;

  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 md:gap-x-6 md:gap-y-10 xl:grid-cols-4">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          wishlisted={has(product.id)}
          onAdd={handleAdd}
          onToggleWishlist={handleWishlist}
          onQuickView={handleQuickView}
        />
      ))}
    </div>
  );
}
