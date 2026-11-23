import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { SlidersHorizontal, X, ChevronDown } from "lucide-react";
import ProductGrid from "../../components/Products/ProductGrid";
import { products, categories, brands } from "../../data/products";
import { useLanguage } from "../../i18n/LanguageContext";
import { categoryKey } from "../../i18n";
import { formatPrice } from "../../utils/helpers";
import { PAGE_SIZE } from "../../utils/constants";

export default function ShopPage() {
  const { t } = useLanguage();
  const [sp, setSp] = useSearchParams();
  const [mobileFilters, setMobileFilters] = useState(false);
  const qParam = sp.get("q") || "";
  const [q, setQ] = useState(qParam);
  const [prevQ, setPrevQ] = useState(qParam);
  if (qParam !== prevQ) { setPrevQ(qParam); setQ(qParam); }

  const selectedCats = sp.getAll("category");
  const selectedBrands = sp.getAll("brand");
  const rating = Number(sp.get("rating") || 0);
  const stock = sp.get("stock") || "all";
  const sort = sp.get("sort") || "featured";
  const page = Math.max(1, Number(sp.get("page") || 1));
  const maxPrice = Number(sp.get("maxPrice") || 300);

  const update = (key, value, multi = false) => {
    const next = new URLSearchParams(sp);
    if (multi) {
      const values = next.getAll(key);
      next.delete(key);
      if (values.includes(value)) values.filter((item) => item !== value).forEach((item) => next.append(key, item));
      else [...values, value].forEach((item) => next.append(key, item));
    } else if (!value || value === "all" || value === "0") {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    next.delete("page");
    setSp(next);
  };

  const filtered = (() => {
    let list = [...products];
    if (qParam) {
      const query = qParam.toLowerCase();
      list = list.filter((product) => [product.name, product.category, product.brand, product.description].join(" ").toLowerCase().includes(query));
    }
    if (selectedCats.length) list = list.filter((product) => selectedCats.includes(product.category));
    if (selectedBrands.length) list = list.filter((product) => selectedBrands.includes(product.brand));
    if (rating) list = list.filter((product) => product.rating >= rating);
    if (stock === "in") list = list.filter((product) => product.inStock);
    if (stock === "out") list = list.filter((product) => !product.inStock);
    list = list.filter((product) => product.price <= maxPrice);
    if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
    if (sort === "rating") list.sort((a, b) => b.rating - a.rating);
    if (sort === "new") list.sort((a, b) => (b.tags?.includes("new") ? 1 : 0) - (a.tags?.includes("new") ? 1 : 0));
    return list;
  })();

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageItems = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  useEffect(() => {
    if (page > totalPages) {
      const next = new URLSearchParams(sp);
      next.set("page", "1");
      setSp(next, { replace: true });
    }
  }, [page, totalPages, sp, setSp]);

  const localizedCategory = (slug, fallback) => {
    const key = categoryKey(slug);
    return key ? t(key) : fallback;
  };

  const activeFilters = [
    ...selectedCats.map((slug) => ({ key: "category", value: slug, label: t("shop.filterCategory", { value: localizedCategory(slug, slug) }) })),
    ...selectedBrands.map((brand) => ({ key: "brand", value: brand, label: t("shop.filterBrand", { value: brand }) })),
    ...(rating ? [{ key: "rating", value: String(rating), label: t("shop.filterRating", { value: rating }) }] : []),
    ...(stock !== "all" ? [{ key: "stock", value: stock, label: stock === "in" ? t("shop.inStock") : t("shop.outOfStock") }] : []),
  ];

  const Filters = () => (
    <div className="space-y-7">
      <div>
        <h4 className="mb-3 text-sm font-semibold">{t("shop.searchTitle")}</h4>
        <form onSubmit={(event) => { event.preventDefault(); update("q", q.trim()); }} className="flex gap-2">
          <input className="input !py-2.5" value={q} onChange={(event) => setQ(event.target.value)} placeholder={t("common.searchShort")} aria-label={t("common.search")} />
          <button type="submit" className="btn btn-outline !px-4 !py-2.5">{t("shop.searchButton")}</button>
        </form>
      </div>
      <div>
        <h4 className="mb-3 text-sm font-semibold">{t("shop.category")}</h4>
        <div className="space-y-2.5">
          {categories.map((category) => (
            <label key={category.id} className="flex cursor-pointer gap-2.5 text-sm text-subtle hover:text-foreground">
              <input type="checkbox" className="mt-0.5 accent-foreground" checked={selectedCats.includes(category.slug)} onChange={() => update("category", category.slug, true)} />
              {localizedCategory(category.slug, category.name)}
            </label>
          ))}
        </div>
      </div>
      <div>
        <h4 className="mb-3 text-sm font-semibold">{t("shop.brand")}</h4>
        <div className="space-y-2.5">
          {brands.map((brand) => (
            <label key={brand} className="flex cursor-pointer gap-2.5 text-sm text-subtle hover:text-foreground">
              <input type="checkbox" className="mt-0.5 accent-foreground" checked={selectedBrands.includes(brand)} onChange={() => update("brand", brand, true)} />
              {brand}
            </label>
          ))}
        </div>
      </div>
      <div>
        <div className="mb-3 flex justify-between text-sm font-semibold"><h4>{t("shop.maxPrice")}</h4><span className="font-normal text-subtle">{formatPrice(maxPrice)}</span></div>
        <input type="range" min="20" max="300" value={maxPrice} onChange={(event) => update("maxPrice", event.target.value)} className="w-full accent-foreground" aria-label={t("shop.maxPriceAria")} />
      </div>
      <div>
        <h4 className="mb-3 text-sm font-semibold">{t("shop.rating")}</h4>
        <div className="space-y-2.5">
          {[4, 3, 2].map((value) => (
            <label key={value} className="flex cursor-pointer gap-2.5 text-sm text-subtle hover:text-foreground">
              <input type="radio" name="rating" className="mt-0.5 accent-foreground" checked={rating === value} onChange={() => update("rating", String(value))} />
              {t("shop.stars", { count: value })}
            </label>
          ))}
          <label className="flex cursor-pointer gap-2.5 text-sm text-subtle hover:text-foreground">
            <input type="radio" name="rating" className="mt-0.5 accent-foreground" checked={rating === 0} onChange={() => update("rating", "0")} />
            {t("shop.anyRating")}
          </label>
        </div>
      </div>
      <div>
        <h4 className="mb-3 text-sm font-semibold">{t("shop.availability")}</h4>
        <div className="space-y-2.5">
          {[[t("shop.allProducts"), "all"], [t("shop.inStock"), "in"], [t("shop.outOfStock"), "out"]].map(([label, value]) => (
            <label key={value} className="flex cursor-pointer gap-2.5 text-sm text-subtle hover:text-foreground">
              <input type="radio" name="stock" className="mt-0.5 accent-foreground" checked={stock === value} onChange={() => update("stock", value)} />
              {label}
            </label>
          ))}
        </div>
      </div>
      <button type="button" onClick={() => setSp({})} className="btn btn-outline w-full !py-2.5">{t("shop.clearFilters")}</button>
    </div>
  );

  return (
    <div className="container-app py-8 md:py-12">
      <div className="mb-8">
        <p className="eyebrow mb-2">{t("shop.eyebrow")}</p>
        <h1 className="font-display text-3xl font-semibold tracking-tight md:text-5xl">{t("shop.title")}</h1>
        <p className="mt-3 max-w-2xl leading-7 text-subtle">{t("shop.desc")}</p>
      </div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-border pb-6">
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" className="btn btn-outline !py-2.5 lg:hidden" onClick={() => setMobileFilters(true)}><SlidersHorizontal size={16} /> {t("shop.mobileFilters")}</button>
          {activeFilters.map((filter) => (
            <button key={filter.key + filter.value} type="button" onClick={() => update(filter.key, filter.value, filter.key === "category" || filter.key === "brand")} className="inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1.5 text-sm transition-colors hover:bg-border/60">
              {filter.label} <X size={13} />
            </button>
          ))}
          {activeFilters.length > 0 && <button type="button" onClick={() => setSp({})} className="text-sm text-subtle underline underline-offset-4 hover:text-foreground">{t("common.clearAll")}</button>}
        </div>
        <div className="relative">
          <select className="input !w-auto !cursor-pointer appearance-none !py-2.5 !pr-10" value={sort} onChange={(event) => update("sort", event.target.value)} aria-label={t("shop.sortAria")}>
            <option value="featured">{t("shop.sortFeatured")}</option>
            <option value="new">{t("shop.sortNewest")}</option>
            <option value="price-asc">{t("shop.sortPriceAsc")}</option>
            <option value="price-desc">{t("shop.sortPriceDesc")}</option>
            <option value="rating">{t("shop.sortRating")}</option>
          </select>
          <ChevronDown size={15} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-subtle" aria-hidden="true" />
        </div>
      </div>
      <div className="grid gap-10 lg:grid-cols-[260px_1fr]">
        <aside className="sticky top-28 hidden h-fit pr-2 lg:block">{Filters()}</aside>
        <div>
          <p className="mb-5 text-sm text-subtle">{filtered.length === 1 ? t("shop.foundOne", { count: filtered.length }) : t("shop.found", { count: filtered.length })}</p>
          <ProductGrid products={pageItems} emptyMessage={t("shop.noMatch")} />
          {totalPages > 1 && (
            <div className="mt-10 flex justify-center gap-2">
              {Array.from({ length: totalPages }).map((_, index) => (
                <button key={index} type="button" onClick={() => { const next = new URLSearchParams(sp); next.set("page", String(index + 1)); setSp(next); }} className={`h-10 w-10 rounded-full border text-sm font-medium transition-colors ${page === index + 1 ? "border-foreground bg-foreground text-bg" : "border-border hover:bg-muted"}`}>{index + 1}</button>
              ))}
            </div>
          )}
        </div>
      </div>
      {mobileFilters && (
        <div className="fixed inset-0 z-[70] lg:hidden" role="dialog" aria-modal="true" aria-label={t("shop.filterDrawer")}>
          <button type="button" className="absolute inset-0 cursor-default bg-black/35" onClick={() => setMobileFilters(false)} aria-label={t("common.close")} />
          <div className="absolute bottom-0 left-0 top-0 w-[min(90vw,360px)] overflow-y-auto bg-surface p-6 shadow-2xl">
            <div className="mb-6 flex items-center justify-between"><h3 className="text-lg font-semibold">{t("shop.filterDrawer")}</h3><button type="button" onClick={() => setMobileFilters(false)} aria-label={t("shop.closeFilters")} className="rounded-full p-2 hover:bg-muted"><X size={20} /></button></div>
            {Filters()}
          </div>
        </div>
      )}
    </div>
  );
}
