import { useParams, Link } from "react-router-dom";
import Breadcrumb from "../../components/common/Breadcrumb";
import { formatPrice } from "../../utils/helpers";

export default function OrderDetailsPage() {
  const { id } = useParams();
  const orders = JSON.parse(localStorage.getItem("orders") || "[]");
  const order = orders.find((o) => o.id === id);
  if (!order) return <div className="container-app py-16"><div className="card-surface p-10 text-center">Order not found. <Link to="/account/orders" className="text-primary font-semibold">Back to orders</Link></div></div>;
  const steps = ["Order placed", "Processing", "Shipped", "Delivered"];
  return (
    <div className="container-app py-8 md:py-10">
      <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "Account", to: "/account" }, { label: "Orders", to: "/account/orders" }, { label: order.id }]} />
      <h1 className="text-3xl font-bold mb-2">Order {order.id}</h1>
      <p className="text-subtle mb-8">Placed on {new Date(order.date).toLocaleString()}</p>
      <div className="grid lg:grid-cols-[1fr_320px] gap-6">
        <div className="space-y-6">
          <div className="card-surface p-6"><h2 className="font-bold mb-4">Order Tracking</h2><div className="grid sm:grid-cols-4 gap-3">{steps.map((s, i) => <div key={s} className={`p-3 rounded-xl border text-sm ${i === 0 ? "border-primary bg-primary/5" : "border-border"}`}><p className="font-semibold">{s}</p><p className="text-xs text-subtle">{i === 0 ? "Complete" : "Pending"}</p></div>)}</div></div>
          <div className="card-surface p-6"><h2 className="font-bold mb-4">Items</h2><div className="space-y-4">{order.items.map((i) => <div key={i.id} className="flex gap-4 items-center"><img src={i.image} alt={i.name} className="w-16 h-20 object-cover rounded-lg bg-muted" /><div className="flex-1"><p className="font-medium">{i.name}</p><p className="text-sm text-subtle">Qty {i.quantity}</p></div><span className="font-semibold">{formatPrice(i.price * i.quantity)}</span></div>)}</div></div>
        </div>
        <aside className="space-y-6">
          <div className="card-surface p-6"><h2 className="font-bold mb-3">Shipping</h2><p className="text-sm text-subtle leading-6">{order.customer?.firstName} {order.customer?.lastName}<br />{order.customer?.address}<br />{order.customer?.city}, {order.customer?.state} {order.customer?.zip}<br />{order.customer?.country}</p></div>
          <div className="card-surface p-6"><h2 className="font-bold mb-3">Payment Summary</h2><div className="space-y-2 text-sm"><div className="flex justify-between"><span className="text-subtle">Subtotal</span><span>{formatPrice(order.subtotal)}</span></div><div className="flex justify-between"><span className="text-subtle">Shipping</span><span>{formatPrice(order.shipping)}</span></div>{order.discount > 0 && <div className="flex justify-between text-success"><span>Discount</span><span>-{formatPrice(order.discount)}</span></div>}<div className="flex justify-between font-bold border-t border-border pt-2"><span>Total</span><span>{formatPrice(order.total)}</span></div></div></div>
        </aside>
      </div>
    </div>
  );
}
