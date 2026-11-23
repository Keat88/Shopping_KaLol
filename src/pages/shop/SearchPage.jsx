import { useSearchParams, Link } from "react-router-dom";
import { useMemo } from "react";
import Breadcrumb from "../../components/common/Breadcrumb";
import ProductGrid from "../../components/products/ProductGrid";
import { products } from "../../data/products";
import { useLanguage } from "../../i18n/LanguageContext";

export default function SearchPage() {
  const [sp] = useSearchParams();
  const { t } = useLanguage();
  const q = (sp.get("q") || "").trim();
  const results = useMemo(() => {
    if (!q) return [];
    if (q.toLowerCase() === "new") return products.filter((product) => product.tags?.includes("new"));
    const search = q.toLowerCase();
    return products.filter((product) => [product.name, product.brand, product.category, product.description, ...(product.tags || [])].join(" ").toLowerCase().includes(search));
  }, [q]);

  const suggestions = [
    ["women", t("category.women")],
    ["men", t("category.men")],
    ["electronics", t("category.electronics")],
    ["accessories", t("category.accessories")],
    ["new", t("badge.new")],
  ];

  return (
    <div className="container-app py-8 md:py-10">
      <Breadcrumb items={[{ label: t("navbar.home"), to: "/" }, { label: t("search.title") }]} />
      <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">{t("search.title")}</h1>
      <p className="mt-2 text-subtle">
        {q ? t("search.resultsFor", { query: `“${q}”` }) : t("search.enterTerm")}
      </p>
      <div className="mt-4 mb-8 flex flex-wrap gap-2">
        {suggestions.map(([value, label]) => (
          <Link key={value} to={`/search?q=${encodeURIComponent(value)}`} className="badge border border-border bg-muted transition-colors hover:bg-surface">{label}</Link>
        ))}
      </div>
      <ProductGrid products={results} emptyMessage={q ? t("search.noResults") : t("search.noTerm")} />
    </div>
  );
}
