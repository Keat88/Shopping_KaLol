import { useParams } from "react-router-dom";
import { useMemo, useState } from "react";
import Breadcrumb from "../../components/common/Breadcrumb";
import ProductGrid from "../../components/Products/ProductGrid";
import { categories, products } from "../../data/products";
import { useLanguage } from "../../i18n/LanguageContext";
import { categoryKey } from "../../i18n";

export default function CategoryPage() {
  const { slug } = useParams();
  const { t } = useLanguage();
  const category = categories.find((item) => item.slug === slug);
  const [sort, setSort] = useState("featured");
  const list = useMemo(() => {
    let items = products.filter((product) => product.category === slug);
    if (sort === "price-asc") items = [...items].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") items = [...items].sort((a, b) => b.price - a.price);
    if (sort === "rating") items = [...items].sort((a, b) => b.rating - a.rating);
    return items;
  }, [slug, sort]);

  if (!category) return <div className="container-app py-16"><div className="card-surface p-10 text-center">{t("category.notFound")}</div></div>;

  const nameKey = categoryKey(slug);
  const name = nameKey ? t(nameKey) : category.name;
  const descriptionKey = `category.${slug}.description`;
  const description = t(descriptionKey) === descriptionKey ? category.description : t(descriptionKey);

  return (
    <div className="container-app py-8 md:py-10">
      <Breadcrumb items={[{ label: t("navbar.home"), to: "/" }, { label: t("navbar.shop"), to: "/shop" }, { label: name }]} />
      <div className="card-surface mb-8 grid overflow-hidden md:grid-cols-[1fr_320px]">
        <div className="p-8 md:p-10">
          <p className="text-sm font-bold uppercase tracking-wider text-primary">{t("category.label")}</p>
          <h1 className="mt-2 text-4xl font-semibold tracking-tight">{name}</h1>
          <p className="mt-3 max-w-2xl leading-7 text-subtle">{description}</p>
        </div>
        <img src={category.image} alt={name} width="320" height="320" className="h-56 w-full object-cover md:h-full" />
      </div>
      <div className="mb-6 flex items-center justify-between gap-3">
        <p className="text-sm text-subtle">{t("shop.found", { count: list.length })}</p>
        <select className="input !w-auto" value={sort} onChange={(event) => setSort(event.target.value)} aria-label={t("shop.sortAria")}>
          <option value="featured">{t("shop.sortFeatured")}</option>
          <option value="price-asc">{t("shop.sortPriceAsc")}</option>
          <option value="price-desc">{t("shop.sortPriceDesc")}</option>
          <option value="rating">{t("shop.sortRating")}</option>
        </select>
      </div>
      <ProductGrid products={list} />
    </div>
  );
}
