import { useParams, Link } from "react-router-dom";
import Breadcrumb from "../../components/common/Breadcrumb";
import { useLanguage } from "../../i18n/LanguageContext";
import { formatPrice, safeParse } from "../../utils/helpers";

export default function OrderDetailsPage() {
  const { id } = useParams();
  const { t, language } = useLanguage();
  const dateLocale = language === "km" ? "km-KH" : "en-US";
  const orders = safeParse("orders", []);
  const order = orders.find((item) => item.id === id);

  if (!order) {
    return (
      <div className="container-app py-16">
        <div className="card-surface p-10 text-center">
          {t("account.orderNotFound")} <Link to="/account/orders" className="font-semibold text-primary">{t("account.backToOrders")}</Link>
        </div>
      </div>
    );
  }

  const steps = [
    t("account.orderPlaced"),
    t("account.processing"),
    t("account.shipped"),
    t("account.delivered"),
  ];

  return (
    <div className="container-app py-8 md:py-10">
      <Breadcrumb items={[
        { label: t("navbar.home"), to: "/" },
        { label: t("navbar.account"), to: "/account" },
        { label: t("account.myOrders"), to: "/account/orders" },
        { label: order.id },
      ]} />
      <h1 className="mb-2 text-3xl font-semibold tracking-tight">{t("account.orderTitle", { id: order.id })}</h1>
      <p className="mb-8 text-subtle">{t("account.placedOn", { date: new Date(order.date).toLocaleString(dateLocale) })}</p>
      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="space-y-6">
          <div className="card-surface p-6">
            <h2 className="mb-4 font-semibold">{t("account.tracking")}</h2>
            <div className="grid gap-3 sm:grid-cols-4">
              {steps.map((step, index) => (
                <div key={step} className={`rounded-xl border p-3 text-sm ${index === 0 ? "border-primary bg-primary/5" : "border-border"}`}>
                  <p className="font-semibold">{step}</p>
                  <p className="text-xs text-subtle">{index === 0 ? t("account.complete") : t("account.pending")}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="card-surface p-6">
            <h2 className="mb-4 font-semibold">{t("account.items")}</h2>
            <div className="space-y-4">
              {order.items.map((item) => (
                <div key={item.id} className="flex items-center gap-4">
                  <img src={item.image} alt={item.name} width="64" height="80" loading="lazy" decoding="async" className="h-20 w-16 rounded-lg bg-muted object-cover" />
                  <div className="flex-1">
                    <p className="font-medium">{item.name}</p>
                    <p className="text-sm text-subtle">{t("common.quantity")}: {item.quantity}</p>
                  </div>
                  <span className="font-semibold tabular-nums">{formatPrice(item.price * item.quantity)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <aside className="space-y-6">
          <div className="card-surface p-6">
            <h2 className="mb-3 font-semibold">{t("account.shipping")}</h2>
            <p className="text-sm leading-6 text-subtle">
              {order.customer?.firstName} {order.customer?.lastName}<br />
              {order.customer?.address}<br />
              {order.customer?.city}, {order.customer?.state} {order.customer?.zip}<br />
              {order.customer?.country}
            </p>
          </div>
          <div className="card-surface p-6">
            <h2 className="mb-3 font-semibold">{t("account.paymentSummary")}</h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-subtle">{t("common.subtotal")}</span><span className="tabular-nums">{formatPrice(order.subtotal)}</span></div>
              <div className="flex justify-between"><span className="text-subtle">{t("common.shipping")}</span><span>{order.shipping === 0 ? t("common.free") : formatPrice(order.shipping)}</span></div>
              {order.discount > 0 && <div className="flex justify-between text-success"><span>{t("common.discount")}</span><span>-{formatPrice(order.discount)}</span></div>}
              <div className="flex justify-between border-t border-border pt-2 font-semibold"><span>{t("common.total")}</span><span className="tabular-nums">{formatPrice(order.total)}</span></div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
