import { Link } from "react-router-dom";
import { useLanguage } from "../../i18n/LanguageContext";

export default function NotFoundPage() {
  const { t } = useLanguage();
  return (
    <div className="container-app py-16 md:py-24">
      <div className="card-surface mx-auto max-w-2xl p-10 text-center">
        <p className="text-sm font-bold uppercase tracking-wider text-primary">{t("notFound.code")}</p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight md:text-5xl">{t("notFound.title")}</h1>
        <p className="mt-4 text-subtle">{t("notFound.desc")}</p>
        <div className="mt-8 flex justify-center gap-3">
          <Link to="/" className="btn btn-primary">{t("notFound.home")}</Link>
          <Link to="/shop" className="btn btn-outline">{t("notFound.shop")}</Link>
        </div>
      </div>
    </div>
  );
}
