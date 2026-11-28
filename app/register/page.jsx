"use client";
import { useState } from "react";
import { Header, Footer } from "../../components/chrome";
import { supabase } from "../../lib/supabase";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [done, setDone] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    setErr(""); setBusy(true);
    const redirectTo = typeof window !== "undefined" ? `${window.location.origin}/login` : undefined;
    const { error } = await supabase.auth.signUp({
      email,
      password: pw,
      options: { data: { full_name: name }, emailRedirectTo: redirectTo },
    });
    setBusy(false);
    if (error) setErr(error.message);
    else setDone(true);
  }

  return (
    <>
      <Header />
      <section className="auth-wrap">
        <div className="auth-card form reveal in">
          {done ? (
            <div className="form-done">
              <h3>Check your email</h3>
              <p>We&rsquo;ve sent a confirmation link to <b>{email}</b>. Click it to activate your account, then log in.</p>
              <a className="btn primary" href="/login" style={{ marginTop: 10 }}>Go to login</a>
            </div>
          ) : (
            <>
              <h2>Open your account</h2>
              <p className="auth-sub">It only takes a minute. No paperwork.</p>
              <form onSubmit={onSubmit}>
                <label>Full name<input type="text" value={name} onChange={(e) => setName(e.target.value)} required autoComplete="name" /></label>
                <label>Email address<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" /></label>
                <label>Password<input type="password" value={pw} onChange={(e) => setPw(e.target.value)} required minLength={6} autoComplete="new-password" /></label>
                {err && <p className="auth-err">{err}</p>}
                <button className="btn primary" type="submit" disabled={busy}>{busy ? "Creating…" : "Create account"}</button>
              </form>
              <p className="auth-alt">Already have an account? <a href="/login">Log in</a></p>
            </>
          )}
        </div>
      </section>
      <Footer />
    </>
  );
}
