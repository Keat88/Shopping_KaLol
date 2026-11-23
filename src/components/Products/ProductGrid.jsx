import { Search } from "lucide-react";
import EmptyState from "../common/EmptyState";
import ProductCard from "./ProductCard";

export default function ProductGrid({ products = [], emptyMessage = "No products found." }) {
  if (!products.length) return <EmptyState icon={Search} title="No products found" description={emptyMessage} />;
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-8 md:gap-x-6 md:gap-y-10">
      {products.map((p) => <ProductCard key={p.id} product={p} />)}
    </div>
  );
}
