"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../../lib/supabase";

function money(n, c = "USD") {
  return (Number(n) || 0).toLocaleString("en-US", { style: "currency", currency: c });
}

export default function Admin() {
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [allowed, setAllowed] = useState(false);
  const [users, setUsers] = useState([]);
  const [support, setSupport] = useState([]);
  const [sel, setSel] = useState("");
  const [kind, setKind] = useState("received");
  const [amount, setAmount] = useState("");
  const [party, setParty] = useState("");
  const [msg, setMsg] = useState("");

  async function load() {
    const { data } = await supabase.from("profiles").select("*").order("created_at", { ascending: false });
    setUsers(data || []);
    const { data: sm } = await supabase.from("support_messages").select("*").order("created_at", { ascending: false }).limit(30);
    setSupport(sm || []);
  }

  useEffect(() => {
    (async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { router.replace("/login"); return; }
      const { data: prof } = await supabase.from("profiles").select("is_admin").eq("id", user.id).single();
      if (!prof?.is_admin) { setReady(true); setAllowed(false); return; }
      setAllowed(true);
      await load();
      setReady(true);
    })();
  }, [router]);

  async function addTx(e) {
    e.preventDefault();
    setMsg("");
    const amt = parseFloat(amount);
    if (!sel || !amt) { setMsg("Pick a user and enter an amount."); return; }
    const u = users.find((x) => x.id === sel);
    const { error: e1 } = await supabase.from("transactions").insert({
      user_id: sel, kind, amount: amt, currency: u?.currency || "USD", counterparty: party || null, status: "completed",
    });
    const newBal = (Number(u?.balance) || 0) + (kind === "received" ? amt : -amt);
    const { error: e2 } = await supabase.from("profiles").update({ balance: newBal }).eq("id", sel);
    if (e1 || e2) { setMsg("Error: " + (e1?.message || e2?.message)); return; }
    setAmount(""); setParty("");
    setMsg("Transaction added ✓");
    await load();
  }

  if (!ready) return <div className="dash-loading">Loading…</div>;
  if (!allowed) return (
    <div className="dash-loading" style={{ flexDirection: "column", gap: 12 }}>
      <p>You don&rsquo;t have admin access.</p>
      <a className="btn primary" href="/dashboard">Go to your dashboard</a>
    </div>
  );

  return (
    <div className="dash">
      <header className="dash-top">
        <a className="brand" href="/"><span className="brand-word" style={{ color: "#1B3F73" }}>AR Global · Admin</span></a>
        <div style={{ display: "flex", gap: 10 }}>
          <a className="btn ghost" href="/dashboard">My dashboard</a>
          <button className="btn ghost" onClick={async () => { await supabase.auth.signOut(); router.replace("/login"); }}>Log out</button>
        </div>
      </header>
      <main className="dash-main" style={{ maxWidth: 1000 }}>
        <h1>Admin dashboard</h1>
        <p className="dash-sub">Manage accounts and record transactions.</p>

        <div className="dash-card" style={{ marginBottom: 22 }}>
          <h3>Record a transaction</h3>
          <form className="admin-form" onSubmit={addTx}>
            <select value={sel} onChange={(e) => setSel(e.target.value)}>
              <option value="">Select user…</option>
              {users.map((u) => <option key={u.id} value={u.id}>{u.email}</option>)}
            </select>
            <select value={kind} onChange={(e) => setKind(e.target.value)}>
              <option value="received">Received (credit)</option>
              <option value="sent">Sent (debit)</option>
            </select>
            <input type="number" step="0.01" placeholder="Amount" value={amount} onChange={(e) => setAmount(e.target.value)} />
            <input type="text" placeholder="Note / counterparty (optional)" value={party} onChange={(e) => setParty(e.target.value)} />
            <button className="btn primary" type="submit">Add</button>
          </form>
          {msg && <p className="admin-msg">{msg}</p>}
        </div>

        <div className="dash-card">
          <h3>All accounts ({users.length})</h3>
          <div className="admin-table">
            <div className="admin-head"><span>Email</span><span>Name</span><span>Balance</span></div>
            {users.map((u) => (
              <div className="admin-rowr" key={u.id}>
                <span>{u.email}{u.is_admin ? " · admin" : ""}</span>
                <span>{u.full_name || "—"}</span>
                <span>{money(u.balance, u.currency || "USD")}</span>
              </div>
            ))}
            {users.length === 0 && <p className="dash-empty">No accounts yet.</p>}
          </div>
        </div>

        <div className="dash-card" style={{ marginTop: 22 }}>
          <h3>Support messages ({support.length})</h3>
          {support.length === 0 ? (
            <p className="dash-empty">No support messages yet.</p>
          ) : (
            <div className="sm-list">
              {support.map((m) => (
                <div className="sm-item" key={m.id}>
                  <div className="sm-top"><b>{m.name || "Visitor"}</b><span>{m.email}</span><small>{new Date(m.created_at).toLocaleString()}</small></div>
                  <p>{m.message}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
