import { useState } from "react";
import Breadcrumb from "../../components/common/Breadcrumb";
import { useToast } from "../../context/ToastContext";
import { useLanguage } from "../../i18n/LanguageContext";
import { safeParse } from "../../utils/helpers";

export default function AddressesPage() {
  const { add: toast } = useToast();
  const { t } = useLanguage();
  const empty = { id: "", label: t("account.home"), name: "", line1: "", city: "", state: "", zip: "", country: "United States", phone: "", isDefault: false };
  const [items, setItems] = useState(() => safeParse("addresses", []));
  const [form, setForm] = useState(empty);
  const [editing, setEditing] = useState(null);

  const fieldLabels = {
    label: t("account.label"),
    name: t("common.name"),
    line1: t("account.addressLine"),
    city: t("common.city"),
    state: t("common.state"),
    zip: t("common.zip"),
    country: t("common.country"),
    phone: t("common.phone"),
  };

  const saveStore = (next) => {
    setItems(next);
    try { localStorage.setItem("addresses", JSON.stringify(next)); } catch { void 0; }
  };

  const submit = (event) => {
    event.preventDefault();
    if (!form.name || !form.line1 || !form.city) return;
    let next;
    if (editing) next = items.map((item) => (item.id === editing ? { ...form, id: editing } : item));
    else next = [...items, { ...form, id: Date.now().toString() }];
    if (form.isDefault) next = next.map((item) => ({ ...item, isDefault: item.id === (editing || next[next.length - 1].id) }));
    saveStore(next);
    toast(editing ? t("toast.addressUpdated") : t("toast.addressAdded"));
    setForm(empty);
    setEditing(null);
  };

  const edit = (address) => { setForm(address); setEditing(address.id); };
  const remove = (id) => {
    saveStore(items.filter((item) => item.id !== id));
    toast(t("toast.addressRemoved"));
  };

  return (
    <div className="container-app py-8 md:py-10">
      <Breadcrumb items={[{ label: t("navbar.home"), to: "/" }, { label: t("navbar.account"), to: "/account" }, { label: t("account.addresses") }]} />
      <h1 className="mb-8 text-3xl font-semibold tracking-tight">{t("account.addressTitle")}</h1>
      <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
        <div className="space-y-4">
          {items.length === 0 ? (
            <div className="card-surface p-8 text-subtle">{t("account.noAddresses")}</div>
          ) : items.map((address) => (
            <div key={address.id} className="card-surface flex justify-between gap-4 p-5">
              <div>
                <div className="flex items-center gap-2">
                  <p className="font-semibold">{address.label}</p>
                  {address.isDefault && <span className="badge bg-primary/10 text-primary">{t("account.default")}</span>}
                </div>
                <p className="mt-1 text-sm leading-6 text-subtle">
                  {address.name}<br />{address.line1}<br />{address.city}, {address.state} {address.zip}<br />{address.country}<br />{address.phone}
                </p>
              </div>
              <div className="flex gap-2">
                <button type="button" className="btn btn-outline !px-3 !py-2 text-sm" onClick={() => edit(address)}>{t("common.edit")}</button>
                <button type="button" className="btn btn-outline !px-3 !py-2 text-sm" onClick={() => remove(address.id)}>{t("common.delete")}</button>
              </div>
            </div>
          ))}
        </div>
        <form onSubmit={submit} className="card-surface h-fit space-y-4 p-6">
          <h2 className="text-lg font-semibold">{editing ? t("account.editAddress") : t("account.addAddress")}</h2>
          {Object.entries(fieldLabels).map(([key, label]) => (
            <label key={key} className="block text-sm">
              <span className="mb-1.5 block font-medium">{label}</span>
              <input className="input" value={form[key]} onChange={(event) => setForm({ ...form, [key]: event.target.value })} required={["name", "line1", "city"].includes(key)} />
            </label>
          ))}
          <label className="flex gap-2 text-sm"><input type="checkbox" checked={form.isDefault} onChange={(event) => setForm({ ...form, isDefault: event.target.checked })} />{t("account.setDefault")}</label>
          <div className="flex gap-2">
            <button type="submit" className="btn btn-primary">{editing ? t("account.update") : t("account.addAddress")}</button>
            {editing && <button type="button" className="btn btn-outline" onClick={() => { setEditing(null); setForm(empty); }}>{t("common.cancel")}</button>}
          </div>
        </form>
      </div>
    </div>
  );
}
