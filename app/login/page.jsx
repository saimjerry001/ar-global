"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Header, Footer } from "../../components/chrome";
import { supabase } from "../../lib/supabase";

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    setErr(""); setBusy(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password: pw });
    setBusy(false);
    if (error) setErr(error.message);
    else router.push("/dashboard");
  }

  return (
    <>
      <Header />
      <section className="auth-wrap">
        <div className="auth-card form reveal in">
          <h2>Welcome back</h2>
          <p className="auth-sub">Log in to your AR Global account.</p>
          <form onSubmit={onSubmit}>
            <label>Email address<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" /></label>
            <label>Password<input type="password" value={pw} onChange={(e) => setPw(e.target.value)} required autoComplete="current-password" /></label>
            {err && <p className="auth-err">{err}</p>}
            <button className="btn primary" type="submit" disabled={busy}>{busy ? "Logging in…" : "Log in"}</button>
          </form>
          <p className="auth-alt">New to AR Global? <a href="/register">Open an account</a></p>
        </div>
      </section>
      <Footer />
    </>
  );
}
