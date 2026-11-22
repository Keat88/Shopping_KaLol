import { useState } from "react";
import Breadcrumb from "../../components/common/Breadcrumb";
import { useToast } from "../../context/ToastContext";

const empty = { id:"", label:"Home", name:"", line1:"", city:"", state:"", zip:"", country:"United States", phone:"", isDefault:false };
export default function AddressesPage() {
  const { add } = useToast();
  const [items, setItems] = useState(() => JSON.parse(localStorage.getItem("addresses") || "[]"));
  const [form, setForm] = useState(empty);
  const [editing, setEditing] = useState(null);
  const saveStore = (next) => { setItems(next); localStorage.setItem("addresses", JSON.stringify(next)); };
  const submit = (e) => { e.preventDefault(); if(!form.name||!form.line1||!form.city) return;
    let next;
    if (editing) next = items.map(i=>i.id===editing?{...form,id:editing}:i);
    else next = [...items, {...form, id: Date.now().toString()}];
    if (form.isDefault) next = next.map(i=>({...i, isDefault: i.id === (editing||next[next.length-1].id)}));
    saveStore(next); setForm(empty); setEditing(null); add(editing?"Address updated":"Address added");
  };
  const edit = (a) => { setForm(a); setEditing(a.id); };
  const del = (id) => { saveStore(items.filter(i=>i.id!==id)); add("Address removed"); };
  return (
    <div className="container-app py-8 md:py-10">
      <Breadcrumb items={[{label:"Home",to:"/"},{label:"Account",to:"/account"},{label:"Addresses"}]} />
      <h1 className="text-3xl font-bold mb-8">Address Book</h1>
      <div className="grid lg:grid-cols-[1fr_380px] gap-8">
        <div className="space-y-4">
          {items.length===0 ? <div className="card-surface p-8 text-subtle">No saved addresses yet.</div> : items.map(a => (
            <div key={a.id} className="card-surface p-5 flex justify-between gap-4">
              <div><div className="flex items-center gap-2"><p className="font-semibold">{a.label}</p>{a.isDefault && <span className="badge bg-primary/10 text-primary">Default</span>}</div><p className="text-sm text-subtle mt-1 leading-6">{a.name}<br/>{a.line1}<br/>{a.city}, {a.state} {a.zip}<br/>{a.country}<br/>{a.phone}</p></div>
              <div className="flex gap-2"><button className="btn btn-outline !py-2 !px-3 text-sm" onClick={()=>edit(a)}>Edit</button><button className="btn btn-outline !py-2 !px-3 text-sm" onClick={()=>del(a.id)}>Delete</button></div>
            </div>
          ))}
        </div>
        <form onSubmit={submit} className="card-surface p-6 h-fit space-y-4">
          <h2 className="font-bold text-lg">{editing?"Edit Address":"Add Address"}</h2>
          {["label","name","line1","city","state","zip","country","phone"].map(k => <label key={k} className="block text-sm"><span className="font-medium mb-1.5 block capitalize">{k==="line1"?"Address line":k}</span><input className="input" value={form[k]} onChange={e=>setForm({...form,[k]:e.target.value})} required={["name","line1","city"].includes(k)}/></label>)}
          <label className="flex gap-2 text-sm"><input type="checkbox" checked={form.isDefault} onChange={e=>setForm({...form,isDefault:e.target.checked})}/>Set as default address</label>
          <div className="flex gap-2"><button className="btn btn-primary">{editing?"Update":"Add Address"}</button>{editing && <button type="button" className="btn btn-outline" onClick={()=>{setEditing(null); setForm(empty);}}>Cancel</button>}</div>
        </form>
      </div>
    </div>
  );
}
