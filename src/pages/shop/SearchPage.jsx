import { useSearchParams, Link } from "react-router-dom";
import { useMemo } from "react";
import Breadcrumb from "../../components/common/Breadcrumb";
import ProductGrid from "../../components/products/ProductGrid";
import { products } from "../../data/products";

export default function SearchPage() {
  const [sp] = useSearchParams();
  const q = (sp.get("q") || "").trim();
  const results = useMemo(() => {
    if (!q) return [];
    if (q.toLowerCase() === "new") return products.filter((p) => p.tags?.includes("new"));
    const s = q.toLowerCase();
    return products.filter((p) => [p.name, p.brand, p.category, p.description, ...(p.tags || [])].join(" ").toLowerCase().includes(s));
  }, [q]);
  const suggestions = ["women", "men", "electronics", "accessories", "new"];
  return (
    <div className="container-app py-8 md:py-10">
      <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "Search" }]} />
      <h1 className="text-3xl md:text-4xl font-bold">Search results</h1>
      <p className="text-subtle mt-2">{q ? <>Showing results for <span className="font-semibold text-foreground">“{q}”</span></> : "Enter a search term to find products."}</p>
      <div className="flex flex-wrap gap-2 mt-4 mb-8">
        {suggestions.map((s) => <Link key={s} to={`/search?q=${encodeURIComponent(s)}`} className="badge bg-muted border border-border hover:bg-surface">{s}</Link>)}
      </div>
      <ProductGrid products={results} emptyMessage={q ? "No matching products found. Try a different keyword or browse the shop." : "Try searching for shirts, electronics, or accessories."} />
    </div>
  );
}
