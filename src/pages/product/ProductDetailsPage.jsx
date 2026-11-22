import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { Heart, ShoppingBag, Check, Truck, Shield } from "lucide-react";
import Breadcrumb from "../../components/common/Breadcrumb";
import Rating from "../../components/common/Rating";
import PriceDisplay from "../../components/common/PriceDisplay";
import QuantitySelector from "../../components/common/QuantitySelector";
import ProductGrid from "../../components/products/ProductGrid";
import { products } from "../../data/products";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";
import { useShop } from "../../context/ShopContext";

export default function ProductDetailsPage() {
  const { id } = useParams();
  const product = products.find((p) => p.id === id);
  const [qty, setQty] = useState(1);
  const [activeImg, setActiveImg] = useState(0);
  const { addItem } = useCart();
  const { toggle, has } = useWishlist();
  const { addRecent } = useShop();

  useEffect(() => { if (product) addRecent(product); }, [product, addRecent]);
  const images = product?.images || (product ? [product.image] : []);
  const safeImg = Math.min(activeImg, Math.max(0, images.length - 1));

  if (!product) {
    return <div className="container-app py-16"><div className="card-surface p-10 text-center">Product not found. <Link to="/shop" className="text-primary font-semibold">Browse shop</Link></div></div>;
  }

  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <div className="container-app py-8 md:py-10">
      <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "Shop", to: "/shop" }, { label: product.category, to: `/category/${product.category}` }, { label: product.name }]} />
      <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
        <div>
          <div className="card-surface overflow-hidden bg-muted aspect-[4/5]">
            <img src={images[safeImg] || product.image} alt={product.name} className="w-full h-full object-cover" />
          </div>
          <div className="grid grid-cols-4 gap-3 mt-3">
            {images.map((img, i) => (
              <button key={i} onClick={() => setActiveImg(i)} className={`card-surface overflow-hidden aspect-square ${safeImg === i ? "ring-2 ring-primary" : ""}`}>
                <img src={img} alt={`${product.name} view ${i + 1}`} className="w-full h-full object-cover" loading="lazy" />
              </button>
            ))}
          </div>
        </div>
        <div>
          <p className="text-sm uppercase tracking-wider text-subtle">{product.brand} Â· {product.category}</p>
          <h1 className="text-3xl md:text-4xl font-bold mt-2">{product.name}</h1>
          <div className="mt-3 flex items-center gap-3"><Rating value={product.rating} /><span className="text-sm text-subtle">{product.reviews} reviews</span></div>
          <div className="mt-5"><PriceDisplay price={product.price} originalPrice={product.originalPrice} className="text-lg" /></div>
          <p className="text-subtle leading-7 mt-5">{product.description}</p>
          <div className="mt-6 p-4 rounded-xl bg-muted/60 border border-border grid sm:grid-cols-2 gap-3 text-sm">
            {Object.entries(product.specs || {}).map(([k, v]) => <div key={k}><span className="text-subtle">{k}:</span> <span className="font-medium">{v}</span></div>)}
          </div>
          <div className="mt-6 text-sm">
            <span className={`inline-flex items-center gap-1 font-medium ${product.stock > 0 ? "text-success" : "text-danger"}`}>
              <Check size={16} />{product.stock > 0 ? `In stock (${product.stock} available)` : "Out of stock"}
            </span>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <QuantitySelector value={qty} onChange={setQty} max={product.stock || 99} />
            <button className="btn btn-primary" onClick={() => addItem(product, qty)} disabled={product.stock <= 0}><ShoppingBag size={16} />Add to Cart</button>
            <button className="btn btn-outline" onClick={() => toggle(product)}><Heart size={16} fill={has(product.id) ? "currentColor" : "none"} />{has(product.id) ? "Saved" : "Wishlist"}</button>
          </div>
          <div className="mt-8 grid sm:grid-cols-2 gap-3 text-sm">
            <div className="flex items-center gap-3 p-3 rounded-xl border border-border"><Truck size={18} className="text-primary" /><span>Free shipping over $100</span></div>
            <div className="flex items-center gap-3 p-3 rounded-xl border border-border"><Shield size={18} className="text-primary" /><span>30-day easy returns</span></div>
          </div>
        </div>
      </div>
      {related.length > 0 && <section className="mt-16"><h2 className="text-2xl font-bold mb-6">Related products</h2><ProductGrid products={related} /></section>}
    </div>
  );
}


