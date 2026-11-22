import { useState } from "react";
import { Link } from "react-router-dom";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [err, setErr] = useState("");
  const submit = (e) => { e.preventDefault(); if(!/^\S+@\S+\.\S+$/.test(email)){ setErr("Enter a valid email"); return; } setErr(""); setSent(true); };
  return (
    <div className="container-app py-12 md:py-16"><div className="max-w-md mx-auto card-surface p-7 md:p-8">
      <h1 className="text-3xl font-bold">Reset password</h1><p className="text-subtle mt-2 mb-6">Enter your email and we'll send reset instructions.</p>
      {sent ? <div className="bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300 p-4 rounded-xl text-sm">If an account exists for <strong>{email}</strong>, password reset instructions have been sent (demo).</div> : (
        <form onSubmit={submit} className="space-y-4">
          <label className="block text-sm"><span className="font-medium mb-1.5 block">Email</span><input className="input" type="email" value={email} onChange={e=>setEmail(e.target.value)} />{err&&<span className="text-danger text-xs">{err}</span>}</label>
          <button className="btn btn-primary w-full">Send Reset Link</button>
        </form>
      )}
      <p className="text-sm text-subtle mt-6 text-center"><Link to="/login" className="text-primary font-semibold">Back to sign in</Link></p>
    </div></div>
  );
}
