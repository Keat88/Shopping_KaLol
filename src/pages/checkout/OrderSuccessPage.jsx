import { Link } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import { formatPrice, safeParse } from "../../utils/helpers";
import { useLanguage } from "../../i18n/LanguageContext";

export default function OrderSuccessPage() {
  const order = safeParse("lastOrder", null);
  const { t, language } = useLanguage();
  const dateLocale = language === "km" ? "km-KH" : "en-US";

  return (
    <div className="container-app py-12 md:py-20">
      <div className="card-surface mx-auto max-w-2xl p-8 text-center md:p-12">
        <div className="mx-auto mb-5 grid h-16 w-16 place-items-center rounded-full bg-success/10 text-success"><CheckCircle2 size={34} /></div>
        <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">{t("orderSuccess.title")}</h1>
        <p className="mt-3 text-subtle">{t("orderSuccess.desc")}</p>
        {order && (
          <div className="mt-8 rounded-xl border border-border bg-muted/50 p-5 text-left">
            <div className="mb-4 flex flex-wrap justify-between gap-2">
              <span className="font-semibold">{t("orderSuccess.orderLabel")} {order.id}</span>
              <span className="text-subtle">{new Date(order.date).toLocaleDateString(dateLocale)}</span>
            </div>
            <div className="space-y-2 text-sm">
              {order.items.map((item) => (
                <div key={item.id} className="flex justify-between"><span>{item.name} × {item.quantity}</span><span className="tabular-nums">{formatPrice(item.price * item.quantity)}</span></div>
              ))}
            </div>
            <div className="mt-4 flex justify-between border-t border-border pt-3 font-semibold"><span>{t("common.total")}</span><span className="tabular-nums">{formatPrice(order.total)}</span></div>
          </div>
        )}
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/shop" className="btn btn-primary">{t("common.continueShopping")}</Link>
          <Link to="/account/orders" className="btn btn-outline">{t("orderSuccess.viewOrders")}</Link>
        </div>
      </div>
    </div>
  );
}
