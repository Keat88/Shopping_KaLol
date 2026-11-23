import { useState } from "react";
import { Mail, Phone, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../components/common/Breadcrumb";
import { useToast } from "../../context/ToastContext";
import { useLanguage } from "../../i18n/LanguageContext";

function Field({ name, label, type = "text", textarea, value, onChange, error }) {
  return (
    <label className="block text-sm">
      <span className="mb-1.5 block font-medium">{label}</span>
      {textarea ? (
        <textarea className="input min-h-32" value={value} onChange={(event) => onChange(name, event.target.value)} />
      ) : (
        <input className="input" type={type} value={value} onChange={(event) => onChange(name, event.target.value)} />
      )}
      {error && <span className="text-xs text-danger">{error}</span>}
    </label>
  );
}

export default function ContactPage() {
  const { add: toast } = useToast();
  const { t } = useLanguage();
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState({});

  const onChange = (name, value) => setForm((current) => ({ ...current, [name]: value }));

  const submit = (event) => {
    event.preventDefault();
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = t("common.required");
    if (!/^\S+@\S+\.\S+$/.test(form.email)) nextErrors.email = t("auth.validEmail");
    if (!form.message.trim()) nextErrors.message = t("common.required");
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    toast(t("toast.messageSent"));
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div className="container-app py-8 md:py-10">
      <Breadcrumb items={[{ label: t("navbar.home"), to: "/" }, { label: t("navbar.contact") }]} />
      <div className="grid gap-8 lg:grid-cols-[1fr_420px]">
        <form onSubmit={submit} className="card-surface space-y-4 p-6 md:p-8">
          <h1 className="text-3xl font-semibold tracking-tight">{t("contact.title")}</h1>
          <p className="!mt-1 text-subtle">{t("contact.subtitle")}</p>
          <Field name="name" label={t("account.fullName")} value={form.name} onChange={onChange} error={errors.name} />
          <Field name="email" label={t("common.email")} type="email" value={form.email} onChange={onChange} error={errors.email} />
          <Field name="subject" label={t("contact.subject")} value={form.subject} onChange={onChange} error={errors.subject} />
          <Field name="message" label={t("contact.message")} textarea value={form.message} onChange={onChange} error={errors.message} />
          <button type="submit" className="btn btn-primary">{t("contact.send")}</button>
          <p className="text-xs text-subtle">{t("contact.demoForm")}</p>
        </form>
        <div className="space-y-4">
          <div className="card-surface p-6">
            <h2 className="mb-4 text-lg font-semibold">{t("contact.infoTitle")}</h2>
            <div className="space-y-4 text-sm text-subtle">
              <p className="flex gap-3"><Mail size={18} className="text-primary" />support@shoppinglol.com</p>
              <p className="flex gap-3"><Phone size={18} className="text-primary" />+1 (555) 012-3456</p>
              <p className="flex gap-3"><MapPin size={18} className="text-primary" />{t("contact.address")}</p>
            </div>
          </div>
          <div className="card-surface p-6">
            <h2 className="mb-2 text-lg font-semibold">{t("contact.quickTitle")}</h2>
            <p className="mb-4 text-sm text-subtle">{t("contact.quickDesc")}</p>
            <Link to="/faq" className="btn btn-outline">{t("contact.viewFaq")}</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
