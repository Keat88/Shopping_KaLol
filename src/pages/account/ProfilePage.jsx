import { useState } from "react";
import Breadcrumb from "../../components/common/Breadcrumb";
import { useToast } from "../../context/ToastContext";
import { useLanguage } from "../../i18n/LanguageContext";
import { safeParse } from "../../utils/helpers";

export default function ProfilePage() {
  const { add: toast } = useToast();
  const { t } = useLanguage();
  const stored = safeParse("demoUser", { name: "", email: "", phone: "" });
  const [form, setForm] = useState({ name: stored.name || "", email: stored.email || "", phone: stored.phone || "" });

  const save = (event) => {
    event.preventDefault();
    try { localStorage.setItem("demoUser", JSON.stringify({ ...stored, ...form })); } catch { void 0; }
    toast(t("toast.profileUpdated"));
  };

  return (
    <div className="container-app py-8 md:py-10">
      <Breadcrumb items={[{ label: t("navbar.home"), to: "/" }, { label: t("navbar.account"), to: "/account" }, { label: t("account.profileTitle") }]} />
      <div className="card-surface max-w-2xl p-6 md:p-8">
        <h1 className="mb-6 text-3xl font-semibold tracking-tight">{t("account.profileTitle")}</h1>
        <div className="mb-8 flex items-center gap-4">
          <div className="grid h-16 w-16 place-items-center rounded-full bg-primary/15 text-xl font-bold text-primary">{(form.name || "U").slice(0, 1).toUpperCase()}</div>
          <div><p className="font-semibold">{form.name || t("account.customer")}</p><p className="text-sm text-subtle">{t("account.profileAvatar")}</p></div>
        </div>
        <form onSubmit={save} className="space-y-4">
          <label className="block text-sm"><span className="mb-1.5 block font-medium">{t("account.fullName")}</span><input className="input" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} /></label>
          <label className="block text-sm"><span className="mb-1.5 block font-medium">{t("common.email")}</span><input className="input" type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} /></label>
          <label className="block text-sm"><span className="mb-1.5 block font-medium">{t("common.phone")}</span><input className="input" value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} /></label>
          <button type="submit" className="btn btn-primary">{t("account.saveChanges")}</button>
        </form>
      </div>
    </div>
  );
}
