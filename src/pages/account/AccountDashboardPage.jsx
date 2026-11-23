import { Link } from "react-router-dom";
import { Package, User, MapPin, Settings, ShoppingBag } from "lucide-react";
import Breadcrumb from "../../components/common/Breadcrumb";
import { useLanguage } from "../../i18n/LanguageContext";
import { safeParse } from "../../utils/helpers";

export default function AccountDashboardPage() {
  const { t, language } = useLanguage();
  const dateLocale = language === "km" ? "km-KH" : "en-US";
  const user = safeParse("demoUser", { name: "", email: "" });
  const orders = safeParse("orders", []);
  const cards = [
    ["/account/profile", User, t("account.myProfile"), t("account.profileDesc")],
    ["/account/orders", Package, t("account.myOrders"), t("account.ordersCount", { count: orders.length })],
    ["/account/addresses", MapPin, t("account.addresses"), t("account.addressDesc")],
    ["/account/settings", Settings, t("account.settings"), t("account.settingsDesc")],
  ];

  return (
    <div className="container-app py-8 md:py-10">
      <Breadcrumb items={[{ label: t("navbar.home"), to: "/" }, { label: t("navbar.account") }]} />
      <div className="card-surface mb-8 flex flex-col justify-between gap-4 p-6 md:flex-row md:items-center md:p-8">
        <div>
          <p className="text-sm text-subtle">{t("account.welcomeBack")}</p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight">{user.name || t("account.customer")}</h1>
          <p className="mt-1 text-subtle">{user.email}</p>
        </div>
        <Link to="/shop" className="btn btn-primary"><ShoppingBag size={16} /> {t("common.continueShopping")}</Link>
      </div>
      <div className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map(([to, Icon, label, description]) => (
          <Link key={to} to={to} className="card-surface p-5 transition-colors hover:border-primary/40">
            <Icon className="mb-3 text-primary" />
            <h3 className="font-semibold">{label}</h3>
            <p className="mt-1 text-sm text-subtle">{description}</p>
          </Link>
        ))}
      </div>
      <div className="card-surface p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold">{t("account.recentOrders")}</h2>
          <Link to="/account/orders" className="text-sm font-semibold text-primary">{t("account.viewAll")}</Link>
        </div>
        {orders.length === 0 ? (
          <p className="text-subtle">{t("account.noOrders")}</p>
        ) : (
          <div className="space-y-3">
            {orders.slice(0, 3).map((order) => (
              <div key={order.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border p-4">
                <div>
                  <p className="font-semibold">{order.id}</p>
                  <p className="text-sm text-subtle">{new Date(order.date).toLocaleDateString(dateLocale)} · {order.items.length} {t("common.items")}</p>
                </div>
                <Link to={`/account/orders/${order.id}`} className="btn btn-outline !px-4 !py-2 text-sm">{t("account.details")}</Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
