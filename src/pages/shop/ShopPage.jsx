import { useState, useEffect, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { SlidersHorizontal, X, ChevronDown } from "lucide-react";
import ProductGrid from "../../components/products/ProductGrid";
import { products, categories, brands } from "../../data/products";

export default function ShopPage() {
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
      const vals = next.getAll(key);
      next.delete(key);
      if (vals.includes(value)) vals.filter((v) => v !== value).forEach((v) => next.append(key, v));
      else [...vals, value].forEach((v) => next.append(key, v));
    } else {
      if (!value || value === "all" || value === "0") next.delete(key); else next.set(key, value);
    }
    next.delete("page");
    setSp(next);
  };

  const catsKey = selectedCats.join(",");
  const brandsKey = selectedBrands.join(",");
  const filtered = useMemo(() => {
    let list = [...products];
    if (qParam) { const ql = qParam.toLowerCase(); list = list.filter((p) => [p.name, p.category, p.brand, p.description].join(" ").toLowerCase().includes(ql)); }
    if (selectedCats.length) list = list.filter((p) => selectedCats.includes(p.category));
    if (selectedBrands.length) list = list.filter((p) => selectedBrands.includes(p.brand));
    if (rating) list = list.filter((p) => p.rating >= rating);
    if (stock === "in") list = list.filter((p) => p.inStock);
    if (stock === "out") list = list.filter((p) => !p.inStock);
    list = list.filter((p) => p.price <= maxPrice);
    if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
    if (sort === "rating") list.sort((a, b) => b.rating - a.rating);
    if (sort === "new") list.sort((a, b) => (b.tags?.includes("new") ? 1 : 0) - (a.tags?.includes("new") ? 1 : 0));
    return list;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [qParam, catsKey, brandsKey, rating, stock, sort, maxPrice]);

  const perPage = 9;
  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const pageItems = filtered.slice((page - 1) * perPage, page * perPage);
  useEffect(() => { if (page > totalPages) { const n = new URLSearchParams(sp); n.set("page", "1"); setSp(n, { replace: true }); } }, [page, totalPages, sp, setSp]);

  const activeFilters = [
    ...selectedCats.map((c) => ({ k: "category", v: c, label: `Category: ${c}` })),
    ...selectedBrands.map((b) => ({ k: "brand", v: b, label: `Brand: ${b}` })),
    ...(rating ? [{ k: "rating", v: String(rating), label: `${rating}+ stars` }] : []),
    ...(stock !== "all" ? [{ k: "stock", v: stock, label: stock === "in" ? "In stock" : "Out of stock" }] : []),
  ];

  const Filters = () => (
    <div className="space-y-7">
      <div>
        <h4 className="text-sm font-semibold mb-3">Search</h4>
        <form onSubmit={(e) => { e.preventDefault(); update("q", q.trim()); }} className="flex gap-2">
          <input className="input !py-2.5" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products" aria-label="Search products" />
          <button className="btn btn-outline !px-4 !py-2.5">Go</button>
        </form>
      </div>
      <div>
        <h4 className="text-sm font-semibold mb-3">Category</h4>
        <div className="space-y-2.5">{categories.map((c) => <label key={c.id} className="flex gap-2.5 text-sm text-subtle hover:text-foreground cursor-pointer"><input type="checkbox" className="accent-foreground mt-0.5" checked={selectedCats.includes(c.slug)} onChange={() => update("category", c.slug, true)} />{c.name}</label>)}</div>
      </div>
      <div>
        <h4 className="text-sm font-semibold mb-3">Brand</h4>
        <div className="space-y-2.5">{brands.map((b) => <label key={b} className="flex gap-2.5 text-sm text-subtle hover:text-foreground cursor-pointer"><input type="checkbox" className="accent-foreground mt-0.5" checked={selectedBrands.includes(b)} onChange={() => update("brand", b, true)} />{b}</label>)}</div>
      </div>
      <div>
        <div className="flex justify-between text-sm font-semibold mb-3"><h4>Max price</h4><span className="text-subtle font-normal">${maxPrice}</span></div>
        <input type="range" min="20" max="300" value={maxPrice} onChange={(e) => update("maxPrice", e.target.value)} className="w-full accent-foreground" aria-label="Maximum price" />
      </div>
      <div>
        <h4 className="text-sm font-semibold mb-3">Rating</h4>
        <div className="space-y-2.5">{[4, 3, 2].map((r) => <label key={r} className="flex gap-2.5 text-sm text-subtle hover:text-foreground cursor-pointer"><input type="radio" name="rating" className="accent-foreground mt-0.5" checked={rating === r} onChange={() => update("rating", String(r))} />{r}+ stars</label>)}<label className="flex gap-2.5 text-sm text-subtle hover:text-foreground cursor-pointer"><input type="radio" name="rating" className="accent-foreground mt-0.5" checked={rating === 0} onChange={() => update("rating", "0")} />Any rating</label></div>
      </div>
      <div>
        <h4 className="text-sm font-semibold mb-3">Availability</h4>
        <div className="space-y-2.5">{[["all", "All products"], ["in", "In stock"], ["out", "Out of stock"]].map(([v, l]) => <label key={v} className="flex gap-2.5 text-sm text-subtle hover:text-foreground cursor-pointer"><input type="radio" name="stock" className="accent-foreground mt-0.5" checked={stock === v} onChange={() => update("stock", v)} />{l}</label>)}</div>
      </div>
      <button onClick={() => setSp({})} className="btn btn-outline w-full !py-2.5">Clear all filters</button>
    </div>
  );

  return (
    <div className="container-app py-8 md:py-12">
      <div className="mb-8">
        <p className="eyebrow mb-2">Collection</p>
        <h1 className="font-display text-3xl md:text-5xl font-semibold tracking-tight">Shop all products</h1>
        <p className="text-subtle mt-3 max-w-2xl leading-7">Discover curated essentials across fashion, accessories, electronics, and lifestyle.</p>
      </div>
      <div className="flex flex-wrap gap-3 items-center justify-between mb-6 pb-6 border-b border-border">
        <div className="flex gap-2 items-center flex-wrap">
          <button className="btn btn-outline lg:hidden !py-2.5" onClick={() => setMobileFilters(true)}><SlidersHorizontal size={16} /> Filters</button>
          {activeFilters.map((f) => <button key={f.k + f.v} onClick={() => update(f.k, f.v, f.k === "category" || f.k === "brand")} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-muted text-sm hover:bg-border/60 transition-colors">{f.label} <X size={13} /></button>)}
          {activeFilters.length > 0 && <button onClick={() => setSp({})} className="text-sm text-subtle hover:text-foreground underline underline-offset-4">Clear all</button>}
        </div>
        <div className="relative">
          <select className="input !py-2.5 !pr-10 !w-auto appearance-none cursor-pointer" value={sort} onChange={(e) => update("sort", e.target.value)} aria-label="Sort products">
            <option value="featured">Featured</option><option value="new">Newest</option><option value="price-asc">Price: Low to High</option><option value="price-desc">Price: High to Low</option><option value="rating">Top Rated</option>
          </select>
          <ChevronDown size={15} className="absolute right-3 top-1/2 -translate-y-1/2 text-subtle pointer-events-none" />
        </div>
      </div>
      <div className="grid lg:grid-cols-[260px_1fr] gap-10">
        <aside className="hidden lg:block h-fit sticky top-28 pr-2">{Filters()}</aside>
        <div>
          <p className="text-sm text-subtle mb-5">{filtered.length} product{filtered.length !== 1 ? "s" : ""}</p>
          <ProductGrid products={pageItems} emptyMessage="No products match your filters. Try adjusting your search." />
          {totalPages > 1 && (
            <div className="flex justify-center gap-2 mt-10">
              {Array.from({ length: totalPages }).map((_, i) => (
                <button key={i} onClick={() => { const n = new URLSearchParams(sp); n.set("page", String(i + 1)); setSp(n); }} className={`w-10 h-10 rounded-full border text-sm font-medium transition-colors ${page === i + 1 ? "bg-foreground text-bg border-foreground" : "border-border hover:bg-muted"}`}>{i + 1}</button>
              ))}
            </div>
          )}
        </div>
      </div>
      {mobileFilters && (
        <div className="fixed inset-0 z-[70] lg:hidden">
          <div className="absolute inset-0 bg-black/35 backdrop-blur-[2px]" onClick={() => setMobileFilters(false)} />
          <div className="absolute left-0 top-0 bottom-0 w-[min(90vw,360px)] bg-surface p-6 overflow-y-auto shadow-2xl">
            <div className="flex justify-between items-center mb-6"><h3 className="font-semibold text-lg">Filters</h3><button onClick={() => setMobileFilters(false)} aria-label="Close filters" className="p-2 rounded-full hover:bg-muted"><X size={20} /></button></div>
            {Filters()}
          </div>
        </div>
      )}
    </div>
  );
}
