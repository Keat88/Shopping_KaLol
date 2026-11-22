import { useParams } from "react-router-dom";
import { useMemo, useState } from "react";
import Breadcrumb from "../../components/common/Breadcrumb";
import ProductGrid from "../../components/products/ProductGrid";
import { categories, products } from "../../data/products";

export default function CategoryPage() {
  const { slug } = useParams();
  const cat = categories.find(c => c.slug === slug);
  const [sort, setSort] = useState("featured");
  const list = useMemo(() => {
    let l = products.filter(p => p.category === slug);
    if (sort==="price-asc") l=[...l].sort((a,b)=>a.price-b.price);
    if (sort==="price-desc") l=[...l].sort((a,b)=>b.price-a.price);
    if (sort==="rating") l=[...l].sort((a,b)=>b.rating-a.rating);
    return l;
  }, [slug, sort]);

  if (!cat) return <div className="container-app py-16"><div className="card-surface p-10 text-center">Category not found.</div></div>;
  return (
    <div className="container-app py-8 md:py-10">
      <Breadcrumb items={[{label:"Home",to:"/"},{label:"Shop",to:"/shop"},{label:cat.name}]} />
      <div className="card-surface overflow-hidden mb-8 grid md:grid-cols-[1fr_320px]">
        <div className="p-8 md:p-10">
          <p className="text-sm font-bold uppercase tracking-wider text-primary">Category</p>
          <h1 className="text-4xl font-bold mt-2">{cat.name}</h1>
          <p className="text-subtle mt-3 max-w-2xl leading-7">{cat.description}</p>
        </div>
        <img src={cat.image} alt={cat.name} className="w-full h-56 md:h-full object-cover" />
      </div>
      <div className="flex justify-between items-center gap-3 mb-6">
        <p className="text-sm text-subtle">{list.length} products</p>
        <select className="input !w-auto" value={sort} onChange={e=>setSort(e.target.value)} aria-label="Sort category products">
          <option value="featured">Featured</option><option value="price-asc">Price: Low to High</option><option value="price-desc">Price: High to Low</option><option value="rating">Top Rated</option>
        </select>
      </div>
      <ProductGrid products={list} />
    </div>
  );
}
