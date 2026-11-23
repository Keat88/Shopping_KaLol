import { Link } from "react-router-dom";
import Breadcrumb from "../../components/common/Breadcrumb";
import EmptyState from "../../components/common/EmptyState";
import { Package } from "lucide-react";
import { useLanguage } from "../../i18n/LanguageContext";
import { formatPrice, safeParse } from "../../utils/helpers";

export default function OrdersPage() {
  const { t, language } = useLanguage();
  const dateLocale = language === "km" ? "km-KH" : "en-US";
  const orders = safeParse("orders", []);

  return (
    <div className="container-app py-8 md:py-10">
      <Breadcrumb items={[{ label: t("navbar.home"), to: "/" }, { label: t("navbar.account"), to: "/account" }, { label: t("account.myOrders") }]} />
      <h1 className="mb-8 text-3xl font-semibold tracking-tight">{t("account.ordersTitle")}</h1>
      {orders.length === 0 ? (
        <EmptyState icon={Package} title={t("account.noOrders")} description={t("account.noOrdersDesc")} action={<Link to="/shop" className="btn btn-primary">{t("common.startShopping")}</Link>} />
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order.id} className="card-surface flex flex-col justify-between gap-4 p-5 md:flex-row md:items-center">
              <div>
                <p className="font-semibold">{order.id}</p>
                <p className="text-sm text-subtle">{new Date(order.date).toLocaleDateString(dateLocale)} · {order.items.length} {t("common.items")} · {formatPrice(order.total)}</p>
                <span className="badge mt-2 bg-success/10 text-success">{t("account.processing")}</span>
              </div>
              <Link to={`/account/orders/${order.id}`} className="btn btn-outline !py-2">{t("account.viewDetails")}</Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
