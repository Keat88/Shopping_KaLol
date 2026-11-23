import { useState } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../../i18n/LanguageContext";

export default function ForgotPasswordPage() {
  const { t } = useLanguage();
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const submit = (event) => {
    event.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) { setError(t("auth.validEmail")); return; }
    setError("");
    setSent(true);
  };

  return (
    <div className="container-app py-12 md:py-16">
      <div className="card-surface mx-auto max-w-md p-7 md:p-8">
        <h1 className="text-3xl font-semibold tracking-tight">{t("auth.forgotTitle")}</h1>
        <p className="mt-2 mb-6 text-subtle">{t("auth.forgotSubtitle")}</p>
        {sent ? (
          <div className="rounded-xl bg-success/10 p-4 text-sm text-success">{t("auth.resetSent", { email })}</div>
        ) : (
          <form onSubmit={submit} className="space-y-4">
            <label className="block text-sm">
              <span className="mb-1.5 block font-medium">{t("common.email")}</span>
              <input className="input" type="email" value={email} onChange={(event) => setEmail(event.target.value)} />
              {error && <span className="text-xs text-danger">{error}</span>}
            </label>
            <button type="submit" className="btn btn-primary w-full">{t("auth.sendReset")}</button>
          </form>
        )}
        <p className="mt-6 text-center text-sm text-subtle"><Link to="/login" className="font-semibold text-primary">{t("auth.backToSignIn")}</Link></p>
      </div>
    </div>
  );
}
