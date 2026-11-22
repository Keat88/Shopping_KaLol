import { useState } from "react";
import { Mail, Phone, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../components/common/Breadcrumb";
import { useToast } from "../../context/ToastContext";

function Field({ name, label, type = "text", textarea, value, onChange, error }) {
  return (
    <label className="block text-sm">
      <span className="font-medium mb-1.5 block">{label}</span>
      {textarea ? (
        <textarea className="input min-h-32" value={value} onChange={(e) => onChange(name, e.target.value)} />
      ) : (
        <input className="input" type={type} value={value} onChange={(e) => onChange(name, e.target.value)} />
      )}
      {error && <span className="text-danger text-xs">{error}</span>}
    </label>
  );
}

export default function ContactPage() {
  const { add } = useToast();
  const [f, setF] = useState({ name: "", email: "", subject: "", message: "" });
  const [err, setErr] = useState({});
  const onChange = (name, value) => setF((p) => ({ ...p, [name]: value }));
  const submit = (e) => {
    e.preventDefault();
    const er = {};
    if (!f.name.trim()) er.name = "Required";
    if (!/^\S+@\S+\.\S+$/.test(f.email)) er.email = "Valid email required";
    if (!f.message.trim()) er.message = "Required";
    setErr(er);
    if (Object.keys(er).length) return;
    add("Message sent (frontend demo)");
    setF({ name: "", email: "", subject: "", message: "" });
  };
  return (
    <div className="container-app py-8 md:py-10">
      <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "Contact" }]} />
      <div className="grid lg:grid-cols-[1fr_420px] gap-8">
        <form onSubmit={submit} className="card-surface p-6 md:p-8 space-y-4">
          <h1 className="text-3xl font-bold">Contact Us</h1>
          <p className="text-subtle !mt-1">Have a question? Send us a message and we'll get back to you.</p>
          <Field name="name" label="Full name" value={f.name} onChange={onChange} error={err.name} />
          <Field name="email" label="Email" type="email" value={f.email} onChange={onChange} error={err.email} />
          <Field name="subject" label="Subject" value={f.subject} onChange={onChange} error={err.subject} />
          <Field name="message" label="Message" textarea value={f.message} onChange={onChange} error={err.message} />
          <button className="btn btn-primary">Send Message</button>
          <p className="text-xs text-subtle">Frontend demo form. Connect to a backend/email service for production.</p>
        </form>
        <div className="space-y-4">
          <div className="card-surface p-6">
            <h2 className="font-bold text-lg mb-4">Contact Information</h2>
            <div className="space-y-4 text-sm text-subtle">
              <p className="flex gap-3"><Mail size={18} className="text-primary" />support@shoppinglol.com</p>
              <p className="flex gap-3"><Phone size={18} className="text-primary" />+1 (555) 012-3456</p>
              <p className="flex gap-3"><MapPin size={18} className="text-primary" />548 Market Street, Suite 410, San Francisco, CA</p>
            </div>
          </div>
          <div className="card-surface p-6">
            <h2 className="font-bold text-lg mb-2">Need quick answers?</h2>
            <p className="text-subtle text-sm mb-4">Visit our FAQ for shipping, returns, and account questions.</p>
            <Link to="/faq" className="btn btn-outline">View FAQ</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
