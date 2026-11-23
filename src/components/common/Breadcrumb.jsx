import { memo } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../../i18n/LanguageContext";

function Breadcrumb({ items = [] }) {
  const { t } = useLanguage();
  return (
    <nav aria-label={t("common.breadcrumb")} className="mb-6 text-sm text-subtle">
      <ol className="flex flex-wrap items-center gap-2">
        <li><Link to="/" className="hover:text-foreground transition-colors">{t("navbar.home")}</Link></li>
        {items.map((item, index) => (
          <li key={`${item.label}-${index}`} className="flex items-center gap-2">
            <span aria-hidden="true" className="text-border-strong">/</span>
            {item.to
              ? <Link to={item.to} className="hover:text-foreground transition-colors">{item.label}</Link>
              : <span className="text-foreground font-medium">{item.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export default memo(Breadcrumb);
