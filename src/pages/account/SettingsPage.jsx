import { useState } from "react";
import Breadcrumb from "../../components/common/Breadcrumb";
import { useToast } from "../../context/ToastContext";
import { useLanguage } from "../../i18n/LanguageContext";
import { safeParse } from "../../utils/helpers";

export default function SettingsPage() {
  const { add: toast } = useToast();
  const { t } = useLanguage();
  const [password, setPassword] = useState({ current: "", next: "", confirm: "" });
  const [prefs, setPrefs] = useState(() => safeParse("prefs", { newsletter: true, orderUpdates: true, promotions: false }));

  const savePassword = (event) => {
    event.preventDefault();
    if (password.next.length < 6 || password.next !== password.confirm) {
      toast(t("toast.passwordFail"), "error");
      return;
    }
    setPassword({ current: "", next: "", confirm: "" });
    toast(t("toast.passwordUpdated"));
  };

  const savePrefs = (event) => {
    event.preventDefault();
    try { localStorage.setItem("prefs", JSON.stringify(prefs)); } catch { void 0; }
    toast(t("toast.prefsSaved"));
  };

  const preferences = [
    ["newsletter", t("account.newsletter")],
    ["orderUpdates", t("account.orderUpdates")],
    ["promotions", t("account.promotions")],
  ];

  return (
    <div className="container-app py-8 md:py-10">
      <Breadcrumb items={[{ label: t("navbar.home"), to: "/" }, { label: t("navbar.account"), to: "/account" }, { label: t("account.settings") }]} />
      <h1 className="mb-8 text-3xl font-semibold tracking-tight">{t("account.settingsTitle")}</h1>
      <div className="grid gap-6 lg:grid-cols-2">
        <form onSubmit={savePassword} className="card-surface space-y-4 p-6">
          <h2 className="text-lg font-semibold">{t("account.changePassword")}</h2>
          <label className="block text-sm"><span className="mb-1.5 block font-medium">{t("account.currentPassword")}</span><input className="input" type="password" value={password.current} onChange={(event) => setPassword({ ...password, current: event.target.value })} /></label>
          <label className="block text-sm"><span className="mb-1.5 block font-medium">{t("account.newPassword")}</span><input className="input" type="password" value={password.next} onChange={(event) => setPassword({ ...password, next: event.target.value })} /></label>
          <label className="block text-sm"><span className="mb-1.5 block font-medium">{t("account.confirmNewPassword")}</span><input className="input" type="password" value={password.confirm} onChange={(event) => setPassword({ ...password, confirm: event.target.value })} /></label>
          <button type="submit" className="btn btn-primary">{t("account.updatePassword")}</button>
        </form>
        <form onSubmit={savePrefs} className="card-surface space-y-4 p-6">
          <h2 className="text-lg font-semibold">{t("account.preferences")}</h2>
          {preferences.map(([key, label]) => (
            <label key={key} className="flex items-center justify-between gap-4 rounded-xl border border-border p-3">
              <span className="text-sm">{label}</span>
              <input type="checkbox" checked={!!prefs[key]} onChange={(event) => setPrefs({ ...prefs, [key]: event.target.checked })} />
            </label>
          ))}
          <button type="submit" className="btn btn-primary">{t("account.savePreferences")}</button>
        </form>
      </div>
    </div>
  );
}
