import { useState } from "react";
import Breadcrumb from "../../components/common/Breadcrumb";
import { useToast } from "../../context/ToastContext";

export default function SettingsPage() {
  const { add } = useToast();
  const [pw, setPw] = useState({ current:"", next:"", confirm:"" });
  const [prefs, setPrefs] = useState(() => JSON.parse(localStorage.getItem("prefs") || '{"newsletter":true,"orderUpdates":true,"promotions":false}'));
  const savePw = (e) => { e.preventDefault(); if(pw.next.length<6 || pw.next!==pw.confirm){ add("Password validation failed","error"); return; } setPw({current:"",next:"",confirm:""}); add("Password updated (demo)"); };
  const savePrefs = (e) => { e.preventDefault(); localStorage.setItem("prefs", JSON.stringify(prefs)); add("Preferences saved"); };
  return (
    <div className="container-app py-8 md:py-10">
      <Breadcrumb items={[{label:"Home",to:"/"},{label:"Account",to:"/account"},{label:"Settings"}]} />
      <h1 className="text-3xl font-bold mb-8">Account Settings</h1>
      <div className="grid lg:grid-cols-2 gap-6">
        <form onSubmit={savePw} className="card-surface p-6 space-y-4">
          <h2 className="font-bold text-lg">Change Password</h2>
          <label className="block text-sm"><span className="font-medium mb-1.5 block">Current password</span><input className="input" type="password" value={pw.current} onChange={e=>setPw({...pw,current:e.target.value})}/></label>
          <label className="block text-sm"><span className="font-medium mb-1.5 block">New password</span><input className="input" type="password" value={pw.next} onChange={e=>setPw({...pw,next:e.target.value})}/></label>
          <label className="block text-sm"><span className="font-medium mb-1.5 block">Confirm new password</span><input className="input" type="password" value={pw.confirm} onChange={e=>setPw({...pw,confirm:e.target.value})}/></label>
          <button className="btn btn-primary">Update Password</button>
        </form>
        <form onSubmit={savePrefs} className="card-surface p-6 space-y-4">
          <h2 className="font-bold text-lg">Notification Preferences</h2>
          {[["newsletter","Newsletter and style updates"],["orderUpdates","Order status updates"],["promotions","Promotions and offers"]].map(([k,l])=>(
            <label key={k} className="flex items-center justify-between gap-4 p-3 border border-border rounded-xl"><span className="text-sm">{l}</span><input type="checkbox" checked={prefs[k]} onChange={e=>setPrefs({...prefs,[k]:e.target.checked})}/></label>
          ))}
          <button className="btn btn-primary">Save Preferences</button>
        </form>
      </div>
    </div>
  );
}
