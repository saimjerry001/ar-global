"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../../lib/supabase";

export default function Dashboard() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (!data.user) { router.replace("/login"); return; }
      setUser(data.user);
      setLoading(false);
    });
  }, [router]);

  async function logout() {
    await supabase.auth.signOut();
    router.replace("/login");
  }

  if (loading) return <div className="dash-loading">Loading your dashboard…</div>;

  const name = user?.user_metadata?.full_name || user?.email?.split("@")[0] || "there";

  return (
    <div className="dash">
      <header className="dash-top">
        <a className="brand" href="/"><span className="brand-mark"><svg width="34" height="34" viewBox="0 0 38 38"><defs><linearGradient id="gd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#5B8DEF"/><stop offset="1" stopColor="#1B3F73"/></linearGradient></defs><rect width="38" height="38" rx="11" fill="url(#gd)"/><text x="19" y="25" fontFamily="Manrope,sans-serif" fontWeight="800" fontSize="17" fill="#fff" textAnchor="middle">A</text></svg></span><span className="brand-word">AR Global</span></a>
        <button className="btn ghost" onClick={logout}>Log out</button>
      </header>

      <main className="dash-main">
        <h1>Welcome back, {name} 👋</h1>
        <p className="dash-sub">Here&rsquo;s your account overview.</p>

        <div className="dash-balance">
          <span>Total balance</span>
          <b>$0.00</b>
          <div className="dash-actions">
            <a className="btn primary" href="#">Send money</a>
            <a className="btn ghost" href="#">Add money</a>
          </div>
        </div>

        <div className="dash-grid">
          <div className="dash-card"><h3>Recent transactions</h3><p className="dash-empty">No transactions yet. Your activity will appear here.</p></div>
          <div className="dash-card"><h3>Your details</h3><p><b>Name:</b> {name}</p><p><b>Email:</b> {user.email}</p><p><b>Status:</b> Active</p></div>
        </div>
      </main>
    </div>
  );
}
