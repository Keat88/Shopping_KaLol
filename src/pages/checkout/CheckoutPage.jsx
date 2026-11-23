import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Breadcrumb from "../../components/common/Breadcrumb";
import { useCart } from "../../context/CartContext";
import { useLanguage } from "../../i18n/LanguageContext";
import { formatPrice, safeParse } from "../../utils/helpers";
import { FREE_SHIPPING_THRESHOLD } from "../../utils/constants";

const initial = {
  firstName: "", lastName: "", email: "", phone: "", address: "", city: "", state: "", zip: "",
  country: "United States", delivery: "standard", payment: "card",
  cardName: "", cardNumber: "", expiry: "", cvc: "",
};

export default function CheckoutPage() {
  const { items, subtotal, shipping, discount, total, clear } = useCart();
  const { t } = useLanguage();
  const nav = useNavigate();
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});

  const set = (key, value) => setForm((current) => ({ ...current, [key]: value }));

  const validate = () => {
    const nextErrors = {};
    ["firstName", "lastName", "email", "phone", "address", "city", "state", "zip", "country"].forEach((key) => {
      if (!form[key].trim()) nextErrors[key] = t("common.required");
    });
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) nextErrors.email = t("checkout.validEmail");
    if (form.payment === "card") {
      ["cardName", "cardNumber", "expiry", "cvc"].forEach((key) => { if (!form[key].trim()) nextErrors[key] = t("common.required"); });
      if (form.cardNumber && form.cardNumber.replace(/\s/g, "").length < 12) nextErrors.cardNumber = t("checkout.validCard");
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const submit = (event) => {
    event.preventDefault();
    if (!validate() || items.length === 0) return;
    const customer = { ...form };
    delete customer.cardName;
    delete customer.cardNumber;
    delete customer.expiry;
    delete customer.cvc;
    const order = {
      id: `ORD-${Date.now().toString().slice(-6)}`,
      date: new Date().toISOString(),
      items,
      subtotal,
      shipping,
      discount,
      total,
      customer,
    };
    try {
      localStorage.setItem("lastOrder", JSON.stringify(order));
      const orders = safeParse("orders", []);
      orders.unshift(order);
      localStorage.setItem("orders", JSON.stringify(orders.slice(0, 20)));
    } catch { void 0; }
    clear();
    nav("/order-success");
  };

  const field = (label, name, type = "text", props = {}) => (
    <label className="block text-sm">
      <span className="mb-1.5 block font-medium">{label}</span>
      <input className="input" type={type} value={form[name]} onChange={(event) => set(name, event.target.value)} {...props} />
      {errors[name] && <span className="mt-1 block text-xs text-danger">{errors[name]}</span>}
    </label>
  );

  const deliveryOptions = [
    ["standard", t("checkout.standard"), t("checkout.standardDesc")],
    ["express", t("checkout.express"), t("checkout.expressDesc")],
  ];
  const paymentOptions = [
    ["card", t("checkout.card")],
    ["paypal", t("checkout.paypal")],
    ["cod", t("checkout.cod")],
  ];

  return (
    <div className="container-app py-8 md:py-10">
      <Breadcrumb items={[{ label: t("navbar.home"), to: "/" }, { label: t("cart.title"), to: "/cart" }, { label: t("checkout.title") }]} />
      <h1 className="mb-8 text-3xl font-semibold tracking-tight md:text-4xl">{t("checkout.title")}</h1>
      {items.length === 0 ? (
        <div className="card-surface p-10 text-center">{t("checkout.empty")} <Link to="/shop" className="font-semibold text-primary">{t("checkout.shopNow")}</Link></div>
      ) : (
        <form onSubmit={submit} className="grid gap-8 lg:grid-cols-[1fr_380px]">
          <div className="space-y-6">
            <section className="card-surface p-6">
              <h2 className="mb-4 text-lg font-semibold">{t("checkout.customerInfo")}</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {field(t("common.firstName"), "firstName")}
                {field(t("common.lastName"), "lastName")}
                {field(t("common.email"), "email", "email")}
                {field(t("common.phone"), "phone")}
              </div>
            </section>
            <section className="card-surface p-6">
              <h2 className="mb-4 text-lg font-semibold">{t("checkout.shippingAddress")}</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">{field(t("common.address"), "address")}</div>
                {field(t("common.city"), "city")}
                {field(t("common.state"), "state")}
                {field(t("common.zip"), "zip")}
                {field(t("common.country"), "country")}
              </div>
            </section>
            <section className="card-surface p-6">
              <h2 className="mb-4 text-lg font-semibold">{t("checkout.deliveryOptions")}</h2>
              <div className="space-y-3">
                {deliveryOptions.map(([value, label, description]) => (
                  <label key={value} className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 ${form.delivery === value ? "border-primary bg-primary/5" : "border-border"}`}>
                    <input type="radio" name="delivery" checked={form.delivery === value} onChange={() => set("delivery", value)} />
                    <div><p className="font-medium">{label}</p><p className="text-sm text-subtle">{description}</p></div>
                  </label>
                ))}
              </div>
            </section>
            <section className="card-surface p-6">
              <h2 className="mb-4 text-lg font-semibold">{t("checkout.paymentMethod")}</h2>
              <div className="mb-4 space-y-3">
                {paymentOptions.map(([value, label]) => (
                  <label key={value} className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 ${form.payment === value ? "border-primary bg-primary/5" : "border-border"}`}>
                    <input type="radio" name="payment" checked={form.payment === value} onChange={() => set("payment", value)} />
                    <span className="font-medium">{label}</span>
                  </label>
                ))}
              </div>
              {form.payment === "card" && (
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="sm:col-span-2">{field(t("checkout.nameOnCard"), "cardName")}</div>
                  <div className="sm:col-span-2">{field(t("checkout.cardNumber"), "cardNumber", "text", { placeholder: "1234 5678 9012 3456", inputMode: "numeric" })}</div>
                  {field(t("checkout.expiry"), "expiry", "text", { placeholder: "MM/YY" })}
                  {field(t("checkout.cvc"), "cvc", "text", { placeholder: "123", inputMode: "numeric" })}
                </div>
              )}
              <p className="mt-4 text-xs text-subtle">{t("common.demoNotice")}</p>
            </section>
          </div>
          <aside className="card-surface sticky top-28 h-fit p-6">
            <h2 className="mb-4 text-lg font-semibold">{t("checkout.orderSummary")}</h2>
            <div className="max-h-64 space-y-3 overflow-auto pr-1 text-sm">
              {items.map((item) => (
                <div key={item.id} className="flex justify-between gap-3"><span className="text-subtle">{item.name} × {item.quantity}</span><span className="tabular-nums">{formatPrice(item.price * item.quantity)}</span></div>
              ))}
            </div>
            <div className="mt-4 space-y-2 border-t border-border pt-4 text-sm">
              <div className="flex justify-between"><span className="text-subtle">{t("common.subtotal")}</span><span className="tabular-nums">{formatPrice(subtotal)}</span></div>
              <div className="flex justify-between"><span className="text-subtle">{t("common.shipping")}</span><span>{shipping === 0 ? t("common.free") : formatPrice(shipping)}</span></div>
              {discount > 0 && <div className="flex justify-between text-success"><span>{t("common.discount")}</span><span>-{formatPrice(discount)}</span></div>}
              <div className="flex justify-between border-t border-border pt-2 text-base font-semibold"><span>{t("common.total")}</span><span className="tabular-nums">{formatPrice(total)}</span></div>
              <p className="text-xs text-subtle">{t("product.freeShipping", { amount: formatPrice(FREE_SHIPPING_THRESHOLD) })}</p>
            </div>
            <button type="submit" className="btn btn-primary mt-6 w-full">{t("checkout.placeOrder")}</button>
          </aside>
        </form>
      )}
    </div>
  );
}
