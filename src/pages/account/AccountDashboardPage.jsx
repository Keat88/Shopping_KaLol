import { Link } from "react-router-dom";
import { Package, User, MapPin, Settings, ShoppingBag } from "lucide-react";
import Breadcrumb from "../../components/common/Breadcrumb";

export default function AccountDashboardPage() {
  const user = JSON.parse(localStorage.getItem("demoUser") || '{"name":"Guest","email":"guest@example.com"}');
  const orders = JSON.parse(localStorage.getItem("orders") || "[]");
  const cards = [
    { to: "/account/profile", icon: User, label: "My Profile", desc: "Manage your personal information" },
    { to: "/account/orders", icon: Package, label: "My Orders", desc: `${orders.length} orders` },
    { to: "/account/addresses", icon: MapPin, label: "Addresses", desc: "Manage shipping addresses" },
    { to: "/account/settings", icon: Settings, label: "Settings", desc: "Password & preferences" },
  ];
  return (
    <div className="container-app py-8 md:py-10">
      <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "Account" }]} />
      <div className="card-surface p-6 md:p-8 mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div><p className="text-sm text-subtle">Welcome back</p><h1 className="text-3xl font-bold mt-1">{user.name || "Customer"}</h1><p className="text-subtle mt-1">{user.email}</p></div>
        <Link to="/shop" className="btn btn-primary"><ShoppingBag size={16} />Continue Shopping</Link>
      </div>
      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
        {cards.map((c) => <Link key={c.to} to={c.to} className="card-surface p-5 hover:border-primary/40 transition-colors"><c.icon className="text-primary mb-3" /><h3 className="font-semibold">{c.label}</h3><p className="text-sm text-subtle mt-1">{c.desc}</p></Link>)}
      </div>
      <div className="card-surface p-6">
        <div className="flex items-center justify-between mb-4"><h2 className="font-bold text-lg">Recent Orders</h2><Link to="/account/orders" className="text-primary text-sm font-semibold">View all</Link></div>
        {orders.length === 0 ? <p className="text-subtle">No orders yet. Your placed demo orders will appear here.</p> : (
          <div className="space-y-3">{orders.slice(0, 3).map((o) => <div key={o.id} className="flex items-center justify-between gap-3 p-4 border border-border rounded-xl"><div><p className="font-semibold">{o.id}</p><p className="text-sm text-subtle">{new Date(o.date).toLocaleDateString()} · {o.items.length} items</p></div><Link to={`/account/orders/${o.id}`} className="btn btn-outline !py-2 !px-4 text-sm">Details</Link></div>)}</div>
        )}
      </div>
    </div>
  );
}
