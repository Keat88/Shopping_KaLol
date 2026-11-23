import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useToast } from "../../context/ToastContext";
import { useLanguage } from "../../i18n/LanguageContext";

export default function RegisterPage() {
  const nav = useNavigate();
  const { add: toast } = useToast();
  const { t } = useLanguage();
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "", terms: false });
  const [errors, setErrors] = useState({});

  const submit = (event) => {
    event.preventDefault();
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = t("auth.nameRequired");
    if (!/^\S+@\S+\.\S+$/.test(form.email)) nextErrors.email = t("auth.validEmail");
    if (form.password.length < 6) nextErrors.password = t("auth.minPassword");
    if (form.confirm !== form.password) nextErrors.confirm = t("auth.passwordMatch");
    if (!form.terms) nextErrors.terms = t("auth.termsRequired");
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    try { localStorage.setItem("demoUser", JSON.stringify({ name: form.name, email: form.email })); } catch { void 0; }
    toast(t("toast.accountCreated"));
    nav("/account");
  };

  const field = (label, name, type = "text") => (
    <label className="block text-sm">
      <span className="mb-1.5 block font-medium">{label}</span>
      <input className="input" type={type} value={form[name]} onChange={(event) => setForm({ ...form, [name]: event.target.value })} />
      {errors[name] && <span className="text-xs text-danger">{errors[name]}</span>}
    </label>
  );

  return (
    <div className="container-app py-12 md:py-16">
      <div className="card-surface mx-auto max-w-md p-7 md:p-8">
        <h1 className="text-3xl font-semibold tracking-tight">{t("auth.registerTitle")}</h1>
        <p className="mt-2 mb-6 text-subtle">{t("auth.registerSubtitle")}</p>
        <form onSubmit={submit} className="space-y-4">
          {field(t("account.fullName"), "name")}
          {field(t("common.email"), "email", "email")}
          {field(t("common.password"), "password", "password")}
          {field(t("common.confirmPassword"), "confirm", "password")}
          <label className="flex gap-2 text-sm">
            <input type="checkbox" checked={form.terms} onChange={(event) => setForm({ ...form, terms: event.target.checked })} />
            <span>{t("auth.terms")}</span>
          </label>
          {errors.terms && <span className="block text-xs text-danger">{errors.terms}</span>}
          <button type="submit" className="btn btn-primary w-full">{t("common.signUp")}</button>
        </form>
        <p className="mt-6 text-center text-sm text-subtle">{t("auth.haveAccount")} <Link to="/login" className="font-semibold text-primary">{t("auth.signInLink")}</Link></p>
      </div>
    </div>
  );
}
