import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useToast } from "../../context/ToastContext";

export default function RegisterPage() {
  const nav = useNavigate(); const { add } = useToast();
  const [f, setF] = useState({ name:"", email:"", password:"", confirm:"", terms:false });
  const [e, setE] = useState({});
  const submit = (ev) => { ev.preventDefault(); const err={};
    if(!f.name.trim()) err.name="Full name is required";
    if(!/^\S+@\S+\.\S+$/.test(f.email)) err.email="Valid email required";
    if(f.password.length<6) err.password="At least 6 characters";
    if(f.confirm!==f.password) err.confirm="Passwords do not match";
    if(!f.terms) err.terms="You must accept the terms";
    setE(err); if(Object.keys(err).length) return;
    localStorage.setItem("demoUser", JSON.stringify({ name:f.name, email:f.email }));
    add("Account created (demo)"); nav("/account");
  };
  const field = (label,name,type="text") => <label className="block text-sm"><span className="font-medium mb-1.5 block">{label}</span><input className="input" type={type} value={f[name]} onChange={x=>setF({...f,[name]:x.target.value})}/>{e[name]&&<span className="text-danger text-xs">{e[name]}</span>}</label>;
  return (
    <div className="container-app py-12 md:py-16"><div className="max-w-md mx-auto card-surface p-7 md:p-8">
      <h1 className="text-3xl font-bold">Create account</h1><p className="text-subtle mt-2 mb-6">Join Shopping LOL for a smoother shopping experience.</p>
      <form onSubmit={submit} className="space-y-4">
        {field("Full name","name")}
        {field("Email","email","email")}
        {field("Password","password","password")}
        {field("Confirm password","confirm","password")}
        <label className="flex gap-2 text-sm"><input type="checkbox" checked={f.terms} onChange={x=>setF({...f,terms:x.target.checked})}/><span>I agree to the Terms and Conditions</span></label>
        {e.terms&&<span className="text-danger text-xs block">{e.terms}</span>}
        <button className="btn btn-primary w-full">Create Account</button>
      </form>
      <p className="text-sm text-subtle mt-6 text-center">Already have an account? <Link to="/login" className="text-primary font-semibold">Sign in</Link></p>
    </div></div>
  );
}
