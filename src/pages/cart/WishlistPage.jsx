import { Link } from "react-router-dom";
import { Heart, ShoppingBag, Trash2 } from "lucide-react";
import Breadcrumb from "../../components/common/Breadcrumb";
import EmptyState from "../../components/common/EmptyState";
import PriceDisplay from "../../components/common/PriceDisplay";
import { useWishlist } from "../../context/WishlistContext";
import { useCart } from "../../context/CartContext";

export default function WishlistPage() {
  const { items, remove } = useWishlist();
  const { addItem } = useCart();
  return (
    <div className="container-app py-8 md:py-10">
      <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "Wishlist" }]} />
      <h1 className="text-3xl md:text-4xl font-bold mb-8">My Wishlist</h1>
      {items.length === 0 ? <EmptyState icon={Heart} title="Your wishlist is empty" description="Save products you love and come back to them anytime." action={<Link to="/shop" className="btn btn-primary">Browse Products</Link>} /> : (
        <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-6">
          {items.map((item) => (
            <div key={item.id} className="card-surface overflow-hidden">
              <Link to={/product/} className="block aspect-[4/5] bg-muted"><img src={item.image} alt={item.name} className="w-full h-full object-cover" /></Link>
              <div className="p-4 space-y-3">
                <Link to={/product/} className="font-semibold line-clamp-2 hover:text-primary">{item.name}</Link>
                <PriceDisplay price={item.price} originalPrice={item.originalPrice} />
                <div className="flex gap-2">
                  <button className="btn btn-primary flex-1 !py-2 text-sm" onClick={() => addItem(item, 1)}><ShoppingBag size={15} />Move to Cart</button>
                  <button className="btn btn-outline !px-3 !py-2" aria-label="Remove from wishlist" onClick={() => remove(item.id)}><Trash2 size={15} /></button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
