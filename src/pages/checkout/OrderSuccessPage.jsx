import { Link } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import { formatPrice } from "../../utils/helpers";

export default function OrderSuccessPage() {
  const order = JSON.parse(localStorage.getItem("lastOrder") || "null");
  return (
    <div className="container-app py-12 md:py-20">
      <div className="max-w-2xl mx-auto card-surface p-8 md:p-12 text-center">
        <div className="w-16 h-16 rounded-full bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400 grid place-items-center mx-auto mb-5"><CheckCircle2 size={34}/></div>
        <h1 className="text-3xl md:text-4xl font-bold">Order placed successfully</h1>
        <p className="text-subtle mt-3">Thank you for your purchase. This is a frontend demo confirmation—no real payment was processed.</p>
        {order && <div className="mt-8 text-left bg-muted/50 rounded-xl p-5 border border-border">
          <div className="flex flex-wrap justify-between gap-2 mb-4"><span className="font-semibold">Order {order.id}</span><span className="text-subtle">{new Date(order.date).toLocaleDateString()}</span></div>
          <div className="space-y-2 text-sm">{order.items.map(i=><div key={i.id} className="flex justify-between"><span>{i.name} × {i.quantity}</span><span>{formatPrice(i.price*i.quantity)}</span></div>)}</div>
          <div className="border-t border-border mt-4 pt-3 flex justify-between font-bold"><span>Total</span><span>{formatPrice(order.total)}</span></div>
        </div>}
        <div className="flex flex-wrap justify-center gap-3 mt-8">
          <Link to="/shop" className="btn btn-primary">Continue Shopping</Link>
          <Link to="/account/orders" className="btn btn-outline">View Orders</Link>
        </div>
      </div>
    </div>
  );
}
