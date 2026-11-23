import { memo, useState } from "react";
import { Link } from "react-router-dom";
import { CreditCard, ArrowRight } from "lucide-react";
import { categories } from "../../data/products";
import { useLanguage } from "../../i18n/LanguageContext";
import { useToast } from "../../context/ToastContext";
import { categoryKey } from "../../i18n";

function Footer() {
  const { t } = useLanguage();
  const { add: toast } = useToast();
  const [email, setEmail] = useState("");

  const localizedCategory = (slug, fallback) => {
    const key = categoryKey(slug);
    return key ? t(key) : fallback;
  };

  const subscribe = (event) => {
    event.preventDefault();
    try { localStorage.setItem("subscriber", email.trim()); } catch { void 0; }
    toast(t("toast.subscribed"));
    setEmail("");
  };

  return (
    <footer className="mt-20 border-t border-border bg-surface">
      <div className="container-app py-14 md:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_repeat(3,1fr)_1.3fr]">
          <div>
            <Link to="/" className="font-display text-2xl font-bold tracking-tight">Shopping<span className="text-accent">.</span></Link>
            <p className="mt-4 max-w-sm text-sm leading-7 text-subtle">{t("brand.tagline")}</p>
          </div>
          <div>
            <h4 className="mb-4 text-sm font-semibold tracking-wide">{t("footer.shop")}</h4>
            <ul className="space-y-2.5 text-sm text-subtle">
              <li><Link to="/shop" className="transition-colors hover:text-foreground">{t("footer.allProducts")}</Link></li>
              {categories.slice(0, 4).map((category) => (
                <li key={category.id}>
                  <Link to={`/category/${category.slug}`} className="transition-colors hover:text-foreground">{localizedCategory(category.slug, category.name)}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="mb-4 text-sm font-semibold tracking-wide">{t("footer.company")}</h4>
            <ul className="space-y-2.5 text-sm text-subtle">
              <li><Link to="/about" className="transition-colors hover:text-foreground">{t("navbar.about")}</Link></li>
              <li><Link to="/contact" className="transition-colors hover:text-foreground">{t("navbar.contact")}</Link></li>
              <li><Link to="/faq" className="transition-colors hover:text-foreground">{t("navbar.faq")}</Link></li>
              <li><Link to="/account/orders" className="transition-colors hover:text-foreground">{t("footer.orderTracking")}</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-4 text-sm font-semibold tracking-wide">{t("footer.account")}</h4>
            <ul className="space-y-2.5 text-sm text-subtle">
              <li><Link to="/account" className="transition-colors hover:text-foreground">{t("footer.myAccount")}</Link></li>
              <li><Link to="/wishlist" className="transition-colors hover:text-foreground">{t("navbar.wishlist")}</Link></li>
              <li><Link to="/cart" className="transition-colors hover:text-foreground">{t("cart.title")}</Link></li>
              <li><a href="mailto:keatkeng88@gamil.com" className="transition-colors hover:text-foreground">keatkeng88@gamil.com</a></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-4 text-sm font-semibold tracking-wide">{t("footer.newsletter")}</h4>
            <p className="mb-4 text-sm leading-6 text-subtle">{t("footer.newsletterDesc")}</p>
            <form onSubmit={subscribe} className="flex gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                aria-label={t("footer.subscribeAria")}
                placeholder={t("footer.emailPlaceholder")}
                className="input !rounded-full !py-2.5"
              />
              <button type="submit" className="btn btn-primary !px-4" aria-label={t("footer.subscribe")}><ArrowRight size={16} /></button>
            </form>
            <div className="mt-6">
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-subtle">{t("footer.weAccept")}</p>
              <div className="flex flex-wrap gap-2 text-subtle">
                {["Visa", "Mastercard", "Amex", "PayPal"].map((method) => (
                  <span key={method} className="inline-flex items-center gap-1.5 rounded-md border border-border bg-bg/60 px-2.5 py-1.5 text-[11px]"><CreditCard size={12} />{method}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="container-app flex flex-col items-center justify-between gap-2 py-5 text-xs text-subtle sm:flex-row">
          <p>{t("footer.rights", { year: new Date().getFullYear() })}</p>
          <p>{t("footer.demoLine")}</p>
        </div>
      </div>
    </footer>
  );
}

export default memo(Footer);
