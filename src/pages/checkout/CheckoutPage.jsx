import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Breadcrumb from "../../components/common/Breadcrumb";
import { useCart } from "../../context/CartContext";
import { formatPrice } from "../../utils/helpers";

const initial = { firstName: "", lastName: "", email: "", phone: "", address: "", city: "", state: "", zip: "", country: "United States", delivery: "standard", payment: "card", cardName: "", cardNumber: "", expiry: "", cvc: "" };

export default function CheckoutPage() {
  const { items, subtotal, shipping, discount, total, clear } = useCart();
  const nav = useNavigate();
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const validate = () => {
    const e = {};
    ["firstName", "lastName", "email", "phone", "address", "city", "state", "zip", "country"].forEach((k) => { if (!form[k].trim()) e[k] = "Required"; });
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Enter a valid email";
    if (form.payment === "card") {
      ["cardName", "cardNumber", "expiry", "cvc"].forEach((k) => { if (!form[k].trim()) e[k] = "Required"; });
      if (form.cardNumber && form.cardNumber.replace(/\s/g, "").length < 12) e.cardNumber = "Enter a valid card number";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };
  const submit = (e) => {
    e.preventDefault();
    if (!validate() || items.length === 0) return;
    const order = { id: `ORD-${Date.now().toString().slice(-6)}`, date: new Date().toISOString(), items, subtotal, shipping, discount, total, customer: form };
    localStorage.setItem("lastOrder", JSON.stringify(order));
    const orders = JSON.parse(localStorage.getItem("orders") || "[]");
    orders.unshift(order);
    localStorage.setItem("orders", JSON.stringify(orders.slice(0, 20)));
    clear();
    nav("/order-success");
  };
  const field = (label, name, type = "text", props = {}) => (
    <label className="block text-sm">
      <span className="font-medium mb-1.5 block">{label}</span>
      <input className="input" type={type} value={form[name]} onChange={(e) => set(name, e.target.value)} {...props} />
      {errors[name] && <span className="text-danger text-xs mt-1 block">{errors[name]}</span>}
    </label>
  );
  return (
    <div className="container-app py-8 md:py-10">
      <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "Cart", to: "/cart" }, { label: "Checkout" }]} />
      <h1 className="text-3xl md:text-4xl font-bold mb-8">Checkout</h1>
      {items.length === 0 ? <div className="card-surface p-10 text-center">Your cart is empty. <Link to="/shop" className="text-primary font-semibold">Shop now</Link></div> : (
        <form onSubmit={submit} className="grid lg:grid-cols-[1fr_380px] gap-8">
          <div className="space-y-6">
            <section className="card-surface p-6"><h2 className="font-bold text-lg mb-4">Customer Information</h2><div className="grid sm:grid-cols-2 gap-4">{field("First name","firstName")}{field("Last name","lastName")}{field("Email","email","email")}{field("Phone","phone")}</div></section>
            <section className="card-surface p-6"><h2 className="font-bold text-lg mb-4">Shipping Address</h2><div className="grid sm:grid-cols-2 gap-4"><div className="sm:col-span-2">{field("Address","address")}</div>{field("City","city")}{field("State","state")}{field("ZIP code","zip")}{field("Country","country")}</div></section>
            <section className="card-surface p-6"><h2 className="font-bold text-lg mb-4">Delivery Options</h2><div className="space-y-3">{[["standard", "Standard Delivery", "3-5 business days"], ["express", "Express Delivery", "1-2 business days"]].map(([v, l, d]) => <label key={v} className={`flex items-center gap-3 p-4 border rounded-xl cursor-pointer ${form.delivery === v ? "border-primary bg-primary/5" : "border-border"}`}><input type="radio" name="delivery" checked={form.delivery === v} onChange={() => set("delivery", v)} /><div><p className="font-medium">{l}</p><p className="text-sm text-subtle">{d}</p></div></label>)}</div></section>
            <section className="card-surface p-6"><h2 className="font-bold text-lg mb-4">Payment Method</h2><div className="space-y-3 mb-4">{[["card", "Credit / Debit Card"], ["paypal", "PayPal (UI only)"], ["cod", "Cash on Delivery"]].map(([v, l]) => <label key={v} className={`flex items-center gap-3 p-4 border rounded-xl cursor-pointer ${form.delivery === v ? "border-primary bg-primary/5" : "border-border"}`}><input type="radio" name="payment" checked={form.payment === v} onChange={() => set("payment", v)} /><span className="font-medium">{l}</span></label>)}</div>
              {form.payment === "card" && <div className="grid sm:grid-cols-2 gap-4"><div className="sm:col-span-2">{field("Name on card","cardName")}</div><div className="sm:col-span-2">{field("Card number","cardNumber","text",{placeholder:"1234 5678 9012 3456"})}</div>{field("Expiry","expiry","text",{placeholder:"MM/YY"})}{field("CVC","cvc","text",{placeholder:"123"})}</div>}
              <p className="text-xs text-subtle mt-4">Frontend demo only. No real payment is processed.</p>
            </section>
          </div>
          <aside className="card-surface p-6 h-fit sticky top-28">
            <h2 className="font-bold text-lg mb-4">Order Summary</h2>
            <div className="space-y-3 max-h-64 overflow-auto pr-1">{items.map((i) => <div key={i.id} className="flex justify-between gap-3 text-sm"><span className="text-subtle">{i.name} Ã— {i.quantity}</span><span>{formatPrice(i.price * i.quantity)}</span></div>)}</div>
            <div className="border-t border-border mt-4 pt-4 space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-subtle">Subtotal</span><span>{formatPrice(subtotal)}</span></div>
              <div className="flex justify-between"><span className="text-subtle">Shipping</span><span>{shipping === 0 ? "Free" : formatPrice(shipping)}</span></div>
              {discount > 0 && <div className="flex justify-between text-success"><span>Discount</span><span>-{formatPrice(discount)}</span></div>}
              <div className="flex justify-between font-bold text-base pt-2 border-t border-border"><span>Total</span><span>{formatPrice(total)}</span></div>
            </div>
            <button type="submit" className="btn btn-primary w-full mt-6">Place Order</button>
          </aside>
        </form>
      )}
    </div>
  );
}


