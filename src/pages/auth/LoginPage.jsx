import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useToast } from "../../context/ToastContext";

export default function LoginPage() {
  const nav = useNavigate();
  const { add } = useToast();
  const [form, setForm] = useState({ email:"", password:"", remember:false });
  const [errors, setErrors] = useState({});
  const submit = (e) => {
    e.preventDefault(); const err={};
    if(!/^\S+@\S+\.\S+$/.test(form.email)) err.email="Valid email required";
    if(form.password.length < 6) err.password="Password must be at least 6 characters";
    setErrors(err); if(Object.keys(err).length) return;
    localStorage.setItem("demoUser", JSON.stringify({ email: form.email, name: form.email.split("@")[0] }));
    add("Signed in successfully (demo)");
    nav("/account");
  };
  return (
    <div className="container-app py-12 md:py-16"><div className="max-w-md mx-auto card-surface p-7 md:p-8">
      <h1 className="text-3xl font-bold">Welcome back</h1><p className="text-subtle mt-2 mb-6">Sign in to your Shopping LOL account.</p>
      <form onSubmit={submit} className="space-y-4">
        <label className="block text-sm"><span className="font-medium mb-1.5 block">Email</span><input className="input" type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/>{errors.email&&<span className="text-danger text-xs">{errors.email}</span>}</label>
        <label className="block text-sm"><span className="font-medium mb-1.5 block">Password</span><input className="input" type="password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/>{errors.password&&<span className="text-danger text-xs">{errors.password}</span>}</label>
        <div className="flex items-center justify-between text-sm"><label className="flex items-center gap-2"><input type="checkbox" checked={form.remember} onChange={e=>setForm({...form,remember:e.target.checked})}/>Remember me</label><Link to="/forgot-password" className="text-primary font-medium">Forgot password?</Link></div>
        <button className="btn btn-primary w-full">Sign In</button>
        <button type="button" className="btn btn-outline w-full" onClick={()=>add("Social login is a demo UI placeholder")}>Continue with Google (UI)</button>
      </form>
      <p className="text-sm text-subtle mt-6 text-center">Don't have an account? <Link to="/register" className="text-primary font-semibold">Create one</Link></p>
    </div></div>
  );
}
