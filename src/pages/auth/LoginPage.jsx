import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useToast } from "../../context/ToastContext";
import { useLanguage } from "../../i18n/LanguageContext";

export default function LoginPage() {
  const nav = useNavigate();
  const { add: toast } = useToast();
  const { t } = useLanguage();
  const [form, setForm] = useState({
    email: "",
    password: "",
    remember: false,
  });
  const [errors, setErrors] = useState({});

  const submit = (event) => {
    event.preventDefault();
    const nextErrors = {};
    if (!/^\S+@\S+\.\S+$/.test(form.email))
      nextErrors.email = t("auth.validEmail");
    if (form.password.length < 6)
      nextErrors.password = t("auth.passwordLength");
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    try {
      localStorage.setItem(
        "demoUser",
        JSON.stringify({ email: form.email, name: form.email.split("@")[0] }),
      );
    } catch {
      void 0;
    }
    toast(t("toast.signedIn"));
    nav("/account");
  };

  return (
    <div className="container-app py-12 md:py-16">
      <div className="card-surface mx-auto max-w-md p-7 md:p-8">
        <h1 className="text-3xl font-semibold tracking-tight">
          {t("auth.loginTitle")}
        </h1>
        <p className="mt-2 mb-6 text-subtle">{t("auth.loginSubtitle")}</p>
        <form onSubmit={submit} className="space-y-4">
          <label className="block text-sm">
            <span className="mb-1.5 block font-medium">
              {t("common.email")}
            </span>
            <input
              className="input"
              type="email"
              value={form.email}
              onChange={(event) =>
                setForm({ ...form, email: event.target.value })
              }
            />
            {errors.email && (
              <span className="text-xs text-danger">{errors.email}</span>
            )}
          </label>
          <label className="block text-sm">
            <span className="mb-1.5 block font-medium">
              {t("common.password")}
            </span>
            <input
              className="input"
              type="password"
              value={form.password}
              onChange={(event) =>
                setForm({ ...form, password: event.target.value })
              }
            />
            {errors.password && (
              <span className="text-xs text-danger">{errors.password}</span>
            )}
          </label>
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={form.remember}
                onChange={(event) =>
                  setForm({ ...form, remember: event.target.checked })
                }
              />
              {t("common.rememberMe")}
            </label>
            <Link to="/forgot-password" className="font-medium text-primary">
              {t("common.forgotPassword")}
            </Link>
          </div>
          <button type="submit" className="btn btn-primary w-full">
            {t("common.signIn")}
          </button>
          <button
            type="button"
            className="btn btn-outline w-full"
            onClick={() => toast(t("toast.socialPlaceholder"))}
          >
            {t("auth.socialDemo")}
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-subtle">
          {t("auth.noAccount")}{" "}
          <Link to="/register" className="font-semibold text-primary">
            {t("auth.createOne")}
          </Link>
        </p>
      </div>
    </div>
  );
}
