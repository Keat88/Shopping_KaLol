import { useState } from "react";
import Breadcrumb from "../../components/common/Breadcrumb";
import { useToast } from "../../context/ToastContext";

export default function ProfilePage() {
  const { add } = useToast();
  const stored = JSON.parse(localStorage.getItem("demoUser") || '{"name":"","email":"","phone":""}');
  const [f, setF] = useState({ name: stored.name||"", email: stored.email||"", phone: stored.phone||"" });
  const save = (e) => { e.preventDefault(); localStorage.setItem("demoUser", JSON.stringify({...stored, ...f})); add("Profile updated (demo)"); };
  return (
    <div className="container-app py-8 md:py-10">
      <Breadcrumb items={[{label:"Home",to:"/"},{label:"Account",to:"/account"},{label:"Profile"}]} />
      <div className="max-w-2xl card-surface p-6 md:p-8">
        <h1 className="text-3xl font-bold mb-6">My Profile</h1>
        <div className="flex items-center gap-4 mb-8">
          <div className="w-16 h-16 rounded-full bg-primary/15 text-primary grid place-items-center text-xl font-bold">{(f.name||"U").slice(0,1).toUpperCase()}</div>
          <div><p className="font-semibold">{f.name || "Your name"}</p><p className="text-sm text-subtle">Profile avatar (demo)</p></div>
        </div>
        <form onSubmit={save} className="space-y-4">
          <label className="block text-sm"><span className="font-medium mb-1.5 block">Full name</span><input className="input" value={f.name} onChange={e=>setF({...f,name:e.target.value})}/></label>
          <label className="block text-sm"><span className="font-medium mb-1.5 block">Email</span><input className="input" type="email" value={f.email} onChange={e=>setF({...f,email:e.target.value})}/></label>
          <label className="block text-sm"><span className="font-medium mb-1.5 block">Phone</span><input className="input" value={f.phone} onChange={e=>setF({...f,phone:e.target.value})}/></label>
          <button className="btn btn-primary">Save Changes</button>
        </form>
      </div>
    </div>
  );
}
