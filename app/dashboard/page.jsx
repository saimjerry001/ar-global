"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../../lib/supabase";

function money(n, c = "USD") {
  return (Number(n) || 0).toLocaleString("en-US", { style: "currency", currency: c });
}

export default function Dashboard() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [txs, setTxs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { router.replace("/login"); return; }
      setUser(user);
      const { data: prof } = await supabase.from("profiles").select("*").eq("id", user.id).single();
      setProfile(prof);
      const { data: tx } = await supabase.from("transactions").select("*").eq("user_id", user.id).order("created_at", { ascending: false }).limit(20);
      setTxs(tx || []);
      setLoading(false);
    })();
  }, [router]);

  async function logout() { await supabase.auth.signOut(); router.replace("/login"); }

  if (loading) return <div className="dash-loading">Loading your dashboard…</div>;

  const name = profile?.full_name || user?.user_metadata?.full_name || user?.email?.split("@")[0] || "there";
  const cur = profile?.currency || "USD";

  return (
    <div className="dash">
      <header className="dash-top">
        <a className="brand" href="/"><span className="brand-mark"><svg width="34" height="34" viewBox="0 0 38 38"><defs><linearGradient id="gd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#5B8DEF"/><stop offset="1" stopColor="#1B3F73"/></linearGradient></defs><rect width="38" height="38" rx="11" fill="url(#gd)"/><text x="19" y="25" fontFamily="Manrope,sans-serif" fontWeight="800" fontSize="17" fill="#fff" textAnchor="middle">A</text></svg></span><span className="brand-word">AR Global</span></a>
        <div style={{ display: "flex", gap: 10 }}>
          {profile?.is_admin && <a className="btn ghost" href="/admin">Admin</a>}
          <button className="btn ghost" onClick={logout}>Log out</button>
        </div>
      </header>

      <main className="dash-main">
        <h1>Welcome back, {name} 👋</h1>
        <p className="dash-sub">Here&rsquo;s your account overview.</p>

        <div className="dash-balance">
          <span>Total balance</span>
          <b>{money(profile?.balance, cur)}</b>
          <div className="dash-actions">
            <a className="btn primary" href="#">Send money</a>
            <a className="btn ghost" href="#">Add money</a>
          </div>
        </div>

        <div className="dash-grid">
          <div className="dash-card">
            <h3>Recent transactions</h3>
            {txs.length === 0 ? (
              <p className="dash-empty">No transactions yet. Your activity will appear here.</p>
            ) : (
              <ul className="tx-list">
                {txs.map((t) => (
                  <li key={t.id} className="tx-row">
                    <span className={"tx-ic " + (t.kind === "received" ? "in" : "out")}>{t.kind === "received" ? "↓" : "↑"}</span>
                    <div className="tx-main">
                      <b>{t.kind === "received" ? "Received" : "Sent"}{t.counterparty ? ` · ${t.counterparty}` : ""}</b>
                      <small>{new Date(t.created_at).toLocaleDateString()} · {t.status}</small>
                    </div>
                    <span className={"tx-amt " + (t.kind === "received" ? "in" : "out")}>{t.kind === "received" ? "+" : "−"}{money(t.amount, t.currency || cur)}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div className="dash-card">
            <h3>Your details</h3>
            <p><b>Name:</b> {name}</p>
            <p><b>Email:</b> {user.email}</p>
            <p><b>Status:</b> Active</p>
          </div>
        </div>
      </main>
    </div>
  );
}
