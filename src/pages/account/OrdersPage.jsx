import { Link } from "react-router-dom";
import Breadcrumb from "../../components/common/Breadcrumb";
import EmptyState from "../../components/common/EmptyState";
import { Package } from "lucide-react";
import { formatPrice } from "../../utils/helpers";

export default function OrdersPage() {
  const orders = JSON.parse(localStorage.getItem("orders") || "[]");
  return (
    <div className="container-app py-8 md:py-10">
      <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "Account", to: "/account" }, { label: "Orders" }]} />
      <h1 className="text-3xl font-bold mb-8">My Orders</h1>
      {orders.length === 0 ? <EmptyState icon={Package} title="No orders yet" description="When you place an order, it will appear here." action={<Link to="/shop" className="btn btn-primary">Start Shopping</Link>} /> : (
        <div className="space-y-4">{orders.map((o) => (
          <div key={o.id} className="card-surface p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div><p className="font-semibold">{o.id}</p><p className="text-sm text-subtle">{new Date(o.date).toLocaleDateString()} · {o.items.length} items · {formatPrice(o.total)}</p><span className="badge mt-2 bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300">Processing</span></div>
            <Link to={`/account/orders/${o.id}`} className="btn btn-outline !py-2">View Details</Link>
          </div>
        ))}</div>
      )}
    </div>
  );
}
