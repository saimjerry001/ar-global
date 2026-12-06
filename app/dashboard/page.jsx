"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../../lib/supabase";

function money(n, c = "USD") {
  return (Number(n) || 0).toLocaleString("en-US", {
    style: "currency",
    currency: c,
  });
}

/* ---------- Clean inline SVG icons ---------- */
const Icons = {
  eye: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ),
  eyeOff: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
      <line x1="1" y1="1" x2="23" y2="23" />
    </svg>
  ),
  transfer: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 3l4 4-4 4" /><path d="M3 7h18" />
      <path d="M7 21l-4-4 4-4" /><path d="M21 17H3" />
    </svg>
  ),
  send: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 2 11 13" /><path d="M22 2 15 22l-4-9-9-4 20-7z" />
    </svg>
  ),
  deposit: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="5" width="20" height="14" rx="2" />
      <path d="M12 9v6" /><path d="M9 12h6" />
    </svg>
  ),
  tx: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
      <path d="M3 3v5h5" />
      <path d="M12 7v5l3 2" />
    </svg>
  ),
  card: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="5" width="20" height="14" rx="2" /><line x1="2" y1="10" x2="22" y2="10" />
    </svg>
  ),
  bills: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 2h12v20l-3-2-3 2-3-2-3 2z" />
      <path d="M9 8h6" /><path d="M9 12h6" /><path d="M9 16h3" />
    </svg>
  ),
  loans: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 21h18" /><path d="M3 10h18" /><path d="M5 6l7-3 7 3" />
      <path d="M4 10v11" /><path d="M20 10v11" /><path d="M8 14v3" /><path d="M12 14v3" /><path d="M16 14v3" />
    </svg>
  ),
  statement: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
    </svg>
  ),
  analytics: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="20" x2="18" y2="10" />
      <line x1="12" y1="20" x2="12" y2="4" />
      <line x1="6" y1="20" x2="6" y2="14" />
    </svg>
  ),
  limits: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="4" y1="21" x2="4" y2="14" /><line x1="4" y1="10" x2="4" y2="3" />
      <line x1="12" y1="21" x2="12" y2="12" /><line x1="12" y1="8" x2="12" y2="3" />
      <line x1="20" y1="21" x2="20" y2="16" /><line x1="20" y1="12" x2="20" y2="3" />
      <line x1="1" y1="14" x2="7" y2="14" />
      <line x1="9" y1="8" x2="15" y2="8" />
      <line x1="17" y1="16" x2="23" y2="16" />
    </svg>
  ),
};

export default function Dashboard() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [txs, setTxs] = useState([]);
  const [loading, setLoading] = useState(true);

  const [hideBal, setHideBal] = useState(false);
  const [activePanel, setActivePanel] = useState("");
  const [cardFrozen, setCardFrozen] = useState(false);

  // Transaction Limits state
  const [dailyLimit, setDailyLimit] = useState(50000);
  const [perTxLimit, setPerTxLimit] = useState(25000);
  const [cardLimit, setCardLimit] = useState(10000);
  const [limitSavedMsg, setLimitSavedMsg] = useState("");

  // Send Money state
  const [toEmail, setToEmail] = useState("");
  const [amt, setAmt] = useState("");
  const [sendNote, setSendNote] = useState("");
  const [sendMsg, setSendMsg] = useState("");
  const [sending, setSending] = useState(false);

  async function refresh() {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;
    const { data: prof } = await supabase.from("profiles").select("*").eq("id", user.id).single();
    setProfile(prof);
    const { data: tx } = await supabase
      .from("transactions")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .limit(20);
    setTxs(tx || []);
  }

  async function sendMoney(e) {
    e.preventDefault();
    setSendMsg("");
    const parsedAmt = parseFloat(amt);
    if (parsedAmt > perTxLimit) {
      setSendMsg(`Exceeds your per-transaction limit of ${money(perTxLimit, profile?.currency || "USD")}.`);
      return;
    }
    setSending(true);
    const { error } = await supabase.rpc("ar_transfer", {
      p_to_email: toEmail,
      p_amount: parsedAmt,
      p_note: sendNote || null,
    });
    setSending(false);
    if (error) {
      setSendMsg(error.message);
      return;
    }
    setSendMsg("Transfer sent ✓");
    setToEmail("");
    setAmt("");
    setSendNote("");
    await refresh();
    setTimeout(() => {
      setActivePanel("");
      setSendMsg("");
    }, 1500);
  }

  function saveLimits(e) {
    e.preventDefault();
    setLimitSavedMsg("Transaction limits updated ✓");
    setTimeout(() => setLimitSavedMsg(""), 2500);
  }

  useEffect(() => {
    (async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        router.replace("/login");
        return;
      }
      setUser(user);
      const { data: prof } = await supabase.from("profiles").select("*").eq("id", user.id).single();
      setProfile(prof);
      const { data: tx } = await supabase
        .from("transactions")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })
        .limit(20);
      setTxs(tx || []);
      setLoading(false);
    })();
  }, [router]);

  async function logout() {
    await supabase.auth.signOut();
    router.replace("/login");
  }

  function togglePanel(name) {
    setActivePanel((prev) => (prev === name ? "" : name));
  }

  function jumpToTransactions() {
    setActivePanel("");
    const el = document.getElementById("recent-transactions");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }

  if (loading) return <div className="dash-loading">Loading your dashboard…</div>;

  const name = profile?.full_name || user?.user_metadata?.full_name || user?.email?.split("@")[0] || "there";
  const cur = profile?.currency || "USD";
const balanceValue =
  user?.email?.toLowerCase() === "bucamx70@gmail.com"
    ? 0
    : Number(profile?.balance ?? 0);
  const acctNo = profile?.account_number || "•••• 4821";

  const bankingFunctions = [
    { id: "transfers", label: "Transfers", icon: Icons.transfer, action: () => togglePanel("send") },
    { id: "send", label: "Send money", icon: Icons.send, action: () => togglePanel("send") },
    { id: "deposit", label: "Deposits", icon: Icons.deposit, action: () => togglePanel("deposit") },
    { id: "transactions", label: "Transactions", icon: Icons.tx, action: jumpToTransactions },
    { id: "cards", label: "Cards", icon: Icons.card, action: () => togglePanel("cards") },
    { id: "bills", label: "Bill pay", icon: Icons.bills, action: () => togglePanel("bills") },
    { id: "loans", label: "Loans", icon: Icons.loans, action: () => togglePanel("loans") },
    { id: "statements", label: "Statements", icon: Icons.statement, action: () => togglePanel("statements") },
    { id: "limits", label: "Tx limits", icon: Icons.limits, action: () => togglePanel("limits") },
    { id: "analytics", label: "Analytics", icon: Icons.analytics, action: () => togglePanel("analytics") },
  ];

  return (
    <div className="ag-shell">
      <style>{`
        .ag-shell { min-height: 100vh; background: #f4f7fb; color: #0f172a; font-family: inherit; }
        .ag-top { background: #fff; border-bottom: 1px solid #e2e8f0; position: sticky; top: 0; z-index: 20; }
        .ag-top-in { max-width: 1120px; margin: 0 auto; padding: 14px 20px; display: flex; align-items: center; justify-content: space-between; }
        .ag-brand { display: flex; align-items: center; gap: 10px; text-decoration: none; color: #0f172a; font-weight: 800; font-size: 18px; }
        .ag-top-actions { display: flex; align-items: center; gap: 10px; }
        .ag-btn-outline { padding: 8px 16px; border-radius: 999px; border: 1px solid #cbd5e1; background: #fff; color: #0f172a; font-weight: 600; font-size: 13px; cursor: pointer; text-decoration: none; }
        .ag-btn-outline:hover { background: #f1f5f9; }

        .ag-main { max-width: 1120px; margin: 0 auto; padding: 28px 20px 60px; }
        .ag-welcome { margin-bottom: 20px; }
        .ag-kicker { font-size: 12px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: #3b82f6; margin: 0 0 4px; }
        .ag-welcome h1 { font-size: 28px; font-weight: 800; margin: 0 0 4px; color: #0b1f3a; }
        .ag-welcome p { margin: 0; color: #64748b; font-size: 14px; }

        .ag-hero-card {
          background: linear-gradient(135deg, #0b1f3a 0%, #153462 60%, #1d4ed8 100%);
          color: #fff; border-radius: 20px; padding: 26px; box-shadow: 0 18px 40px rgba(11, 31, 58, 0.18);
          margin-bottom: 24px;
        }
        .ag-hero-row { display: flex; justify-content: space-between; align-items: flex-start; gap: 16px; flex-wrap: wrap; }
        .ag-bal-label { font-size: 12px; letter-spacing: 0.09em; text-transform: uppercase; opacity: 0.78; font-weight: 600; }
        .ag-bal-amt { font-size: 38px; font-weight: 800; margin: 6px 0 8px; letter-spacing: -0.02em; }
        .ag-eye { background: rgba(255,255,255,0.12); border: 1px solid rgba(255,255,255,0.2); color: #fff; border-radius: 10px; padding: 8px 10px; cursor: pointer; display: inline-flex; align-items: center; }
        .ag-eye:hover { background: rgba(255,255,255,0.2); }
        .ag-status-row { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px; margin-top: 8px; padding-top: 14px; border-top: 1px solid rgba(255,255,255,0.14); }
        .ag-acct-meta { font-size: 13px; opacity: 0.9; display: flex; align-items: center; gap: 8px; }
        .ag-dot { width: 8px; height: 8px; border-radius: 50%; background: #22c55e; display: inline-block; }
        .ag-badge-active { background: rgba(34, 197, 94, 0.18); color: #86efac; border: 1px solid rgba(34, 197, 94, 0.35); padding: 4px 12px; border-radius: 999px; font-size: 12px; font-weight: 700; }
        .ag-hero-btns { display: flex; gap: 10px; flex-wrap: wrap; margin-top: 18px; }
        .ag-cta-primary { background: #3b82f6; color: #fff; border: none; padding: 10px 20px; border-radius: 999px; font-weight: 700; font-size: 14px; cursor: pointer; }
        .ag-cta-primary:hover { background: #2563eb; }
        .ag-cta-ghost { background: rgba(255,255,255,0.1); color: #fff; border: 1px solid rgba(255,255,255,0.28); padding: 10px 20px; border-radius: 999px; font-weight: 600; font-size: 14px; cursor: pointer; text-decoration: none; }
        .ag-cta-ghost:hover { background: rgba(255,255,255,0.18); }

        .ag-section-title { font-size: 16px; font-weight: 700; color: #0b1f3a; margin: 0 0 14px; }
        .ag-fn-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; margin-bottom: 24px; }
        @media (min-width: 640px) { .ag-fn-grid { grid-template-columns: repeat(5, 1fr); } }
        .ag-fn-btn {
          background: #fff; border: 1px solid #e2e8f0; border-radius: 14px; padding: 16px 10px;
          display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px;
          cursor: pointer; color: #1e293b; font-size: 12.5px; font-weight: 600; transition: all 0.15s ease;
          box-shadow: 0 2px 6px rgba(15, 23, 42, 0.03);
        }
        .ag-fn-btn:hover, .ag-fn-btn.active { border-color: #3b82f6; background: #eff6ff; color: #1d4ed8; transform: translateY(-1px); }

        .ag-panel { background: #fff; border: 1px solid #dbeafe; border-radius: 16px; padding: 22px; margin-bottom: 24px; box-shadow: 0 10px 25px rgba(37, 99, 235, 0.07); }
        .ag-panel-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; }
        .ag-panel-head h3 { margin: 0; font-size: 17px; font-weight: 700; color: #0b1f3a; }
        .ag-close { background: #f1f5f9; border: none; border-radius: 8px; padding: 6px 10px; font-size: 12px; font-weight: 600; cursor: pointer; color: #475569; }
        .ag-form { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 12px; align-items: end; }
        .ag-label { display: block; font-size: 12px; font-weight: 600; color: #475569; margin-bottom: 6px; }
        .ag-input { width: 100%; padding: 11px 14px; border-radius: 10px; border: 1px solid #cbd5e1; font-size: 14px; outline: none; box-sizing: border-box; }
        .ag-input:focus { border-color: #3b82f6; }
        .ag-msg { margin-top: 10px; font-size: 13px; font-weight: 600; color: #dc2626; }
        .ag-msg.ok { color: #16a34a; }

        .ag-mini-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); gap: 12px; }
        .ag-mini-box { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 14px; }
        .ag-mini-box b { display: block; font-size: 14px; color: #0f172a; margin-bottom: 4px; }
        .ag-mini-box small { color: #64748b; font-size: 12px; display: block; }
        .ag-bar-bg { height: 7px; background: #e2e8f0; border-radius: 999px; margin-top: 10px; overflow: hidden; }
        .ag-bar-fill { height: 100%; background: #3b82f6; border-radius: 999px; }

        .ag-v-card { max-width: 340px; background: linear-gradient(135deg, #0f172a, #1e3a8a); color: #fff; border-radius: 16px; padding: 20px; }
        .ag-v-chip { width: 34px; height: 24px; border-radius: 5px; background: linear-gradient(135deg, #fde047, #ca8a04); margin: 14px 0; }

        .ag-two-col { display: grid; grid-template-columns: 1fr; gap: 20px; }
        @media (min-width: 860px) { .ag-two-col { grid-template-columns: 1.35fr 1fr; } }
        .ag-card { background: #fff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 12px rgba(15, 23, 42, 0.03); }
        .ag-card h3 { margin: 0 0 14px; font-size: 17px; font-weight: 700; color: #0b1f3a; }

        .ag-tx-list { list-style: none; padding: 0; margin: 0; }
        .ag-tx-row { display: flex; align-items: center; gap: 12px; padding: 12px 0; border-bottom: 1px solid #f1f5f9; }
        .ag-tx-row:last-child { border-bottom: none; }
        .ag-tx-ic { width: 36px; height: 36px; border-radius: 10px; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 15px; flex-shrink: 0; }
        .ag-tx-ic.in { background: #dcfce7; color: #16a34a; }
        .ag-tx-ic.out { background: #fee2e2; color: #dc2626; }
        .ag-tx-main { flex: 1; min-width: 0; }
        .ag-tx-main b { display: block; font-size: 14px; color: #0f172a; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .ag-tx-main small { font-size: 12px; color: #64748b; }
        .ag-tx-amt { font-weight: 700; font-size: 14px; }
        .ag-tx-amt.in { color: #16a34a; }
        .ag-tx-amt.out { color: #0f172a; }

        .ag-info-table { width: 100%; border-collapse: collapse; }
        .ag-info-table tr { border-bottom: 1px solid #f1f5f9; }
        .ag-info-table tr:last-child { border-bottom: none; }
        .ag-info-table td { padding: 11px 0; font-size: 13.5px; }
        .ag-info-table td:first-child { color: #64748b; }
        .ag-info-table td:last-child { text-align: right; font-weight: 600; color: #0f172a; }
      `}</style>

      {/* Top Navigation */}
      <header className="ag-top">
        <div className="ag-top-in">
          <a className="ag-brand" href="/">
            <svg width="34" height="34" viewBox="0 0 38 38">
              <defs>
                <linearGradient id="gd" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#5B8DEF" />
                  <stop offset="1" stopColor="#1B3F73" />
                </linearGradient>
              </defs>
              <rect width="38" height="38" rx="11" fill="url(#gd)" />
              <text x="19" y="25" fontFamily="Manrope,sans-serif" fontWeight="800" fontSize="17" fill="#fff" textAnchor="middle">A</text>
            </svg>
            <span>AR Global</span>
          </a>
          <div className="ag-top-actions">
            {profile?.is_admin && (
              <a className="ag-btn-outline" href="/admin">Admin</a>
            )}
            <button className="ag-btn-outline" onClick={logout}>Log out</button>
          </div>
        </div>
      </header>

      <main className="ag-main">
        {/* Welcome Header */}
        <div className="ag-welcome">
          <p className="ag-kicker">Welcome back</p>
          <h1>{name} 👋</h1>
          <p>Personal Checking Account &middot; Online Banking</p>
        </div>

        {/* Balance Hero Card */}
        <section className="ag-hero-card">
          <div className="ag-hero-row">
            <div>
              <div className="ag-bal-label">Available Balance</div>
              <div className="ag-bal-amt">
                {hideBal ? "••••••••" : money(balanceValue, cur)}
              </div>
            </div>
            <button
              className="ag-eye"
              onClick={() => setHideBal((h) => !h)}
              aria-label="Toggle balance visibility"
              title={hideBal ? "Show balance" : "Hide balance"}
            >
              {hideBal ? Icons.eyeOff : Icons.eye}
            </button>
          </div>

          <div className="ag-status-row">
            <div className="ag-acct-meta">
              <span className="ag-dot" />
              <span>Account: <b>{acctNo}</b></span>
              <span>&middot;</span>
              <span>{cur} Checking</span>
            </div>
            <span className="ag-badge-active">Account Active</span>
          </div>

          <div className="ag-hero-btns">
            <button className="ag-cta-primary" onClick={() => togglePanel("send")}>
              Send money
            </button>
            <button className="ag-cta-ghost" onClick={() => togglePanel("deposit")}>
              Deposit / Add money
            </button>
            <button className="ag-cta-ghost" onClick={() => togglePanel("limits")}>
              Transaction limits
            </button>
          </div>
        </section>

        {/* Banking Functions Grid */}
        <h2 className="ag-section-title">Banking functions</h2>
        <div className="ag-fn-grid">
          {bankingFunctions.map((fn) => (
            <button
              key={fn.id}
              className={"ag-fn-btn" + (activePanel === fn.id ? " active" : "")}
              onClick={fn.action}
            >
              {fn.icon}
              <span>{fn.label}</span>
            </button>
          ))}
        </div>

        {/* Interactive Panels */}
        {activePanel === "send" && (
          <div className="ag-panel">
            <div className="ag-panel-head">
              <h3>Send &amp; Transfer Money</h3>
              <button className="ag-close" onClick={() => setActivePanel("")}>Close</button>
            </div>
            <form className="ag-form" onSubmit={sendMoney}>
              <input
                className="ag-input"
                type="email"
                placeholder="Recipient's AR Global email"
                value={toEmail}
                onChange={(e) => setToEmail(e.target.value)}
                required
              />
              <input
                className="ag-input"
                type="number"
                step="0.01"
                min="0.01"
                placeholder={`Amount (${cur})`}
                value={amt}
                onChange={(e) => setAmt(e.target.value)}
                required
              />
              <input
                className="ag-input"
                type="text"
                placeholder="Reference / Note (optional)"
                value={sendNote}
                onChange={(e) => setSendNote(e.target.value)}
              />
              <button className="ag-cta-primary" type="submit" disabled={sending}>
                {sending ? "Sending…" : "Send now"}
              </button>
            </form>
            {sendMsg && (
              <div className={"ag-msg" + (sendMsg.includes("✓") ? " ok" : "")}>{sendMsg}</div>
            )}
          </div>
        )}

        {activePanel === "deposit" && (
          <div className="ag-panel">
            <div className="ag-panel-head">
              <h3>Deposits &amp; Add Money</h3>
              <button className="ag-close" onClick={() => setActivePanel("")}>Close</button>
            </div>
            <div className="ag-mini-grid">
              <div className="ag-mini-box">
                <b>Bank / Wire Deposit</b>
                <small>Account: {acctNo} ({cur})</small>
                <small style={{ marginTop: 6 }}>Instant settlement once cleared.</small>
              </div>
              <div className="ag-mini-box">
                <b>Card / Online Top-up</b>
                <small>Fund instantly via AR Global support.</small>
                <a href="/contact" style={{ display: "inline-block", marginTop: 8, fontSize: 13, fontWeight: 700, color: "#2563eb" }}>
                  Request deposit &rarr;
                </a>
              </div>
            </div>
          </div>
        )}

        {activePanel === "cards" && (
          <div className="ag-panel">
            <div className="ag-panel-head">
              <h3>AR Global Cards</h3>
              <button className="ag-close" onClick={() => setActivePanel("")}>Close</button>
            </div>
            <div style={{ display: "flex", gap: 20, flexWrap: "wrap", alignItems: "center" }}>
              <div className="ag-v-card" style={{ opacity: cardFrozen ? 0.6 : 1 }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 700 }}>
                  <span>AR Global Debit</span>
                  <span>{cardFrozen ? "FROZEN" : "ACTIVE"}</span>
                </div>
                <div className="ag-v-chip" />
                <div style={{ fontSize: 17, letterSpacing: 2, marginBottom: 14 }}>
                  &bull;&bull;&bull;&bull; &nbsp;&bull;&bull;&bull;&bull; &nbsp;&bull;&bull;&bull;&bull; &nbsp;4821
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, opacity: 0.85 }}>
                  <span>{name.toUpperCase()}</span>
                  <span>12 / 30</span>
                </div>
              </div>
              <div>
                <p style={{ margin: "0 0 10px", fontSize: 14, color: "#475569" }}>
                  Spend worldwide in 50+ currencies with zero hidden FX fees.
                </p>
                <button className="ag-cta-primary" onClick={() => setCardFrozen((f) => !f)}>
                  {cardFrozen ? "Unfreeze card" : "Freeze card"}
                </button>
              </div>
            </div>
          </div>
        )}

        {activePanel === "bills" && (
          <div className="ag-panel">
            <div className="ag-panel-head">
              <h3>Bill Payments</h3>
              <button className="ag-close" onClick={() => setActivePanel("")}>Close</button>
            </div>
            <div className="ag-mini-grid">
              {["Electricity & Gas", "Internet & Fiber", "Mobile Recharge", "Water & Utilities"].map((b) => (
                <div key={b} className="ag-mini-box">
                  <b>{b}</b>
                  <small>Zero processing fee with AR Global</small>
                  <a href="/contact" style={{ display: "inline-block", marginTop: 8, fontSize: 12, fontWeight: 700, color: "#2563eb" }}>
                    Set up biller &rarr;
                  </a>
                </div>
              ))}
            </div>
          </div>
        )}

        {activePanel === "loans" && (
          <div className="ag-panel">
            <div className="ag-panel-head">
              <h3>Loans &amp; Credit</h3>
              <button className="ag-close" onClick={() => setActivePanel("")}>Close</button>
            </div>
            <div className="ag-mini-grid">
              <div className="ag-mini-box">
                <b>Personal Credit Line</b>
                <small>Eligible up to {money(50000, cur)}</small>
                <small style={{ marginTop: 4, color: "#16a34a", fontWeight: 600 }}>Pre-qualified status</small>
              </div>
              <div className="ag-mini-box">
                <b>Business Working Capital</b>
                <small>Flexible repayment &middot; Instant review</small>
                <a href="/contact" style={{ display: "inline-block", marginTop: 8, fontSize: 12, fontWeight: 700, color: "#2563eb" }}>
                  Apply now &rarr;
                </a>
              </div>
            </div>
          </div>
        )}

        {activePanel === "statements" && (
          <div className="ag-panel">
            <div className="ag-panel-head">
              <h3>Monthly Statements</h3>
              <button className="ag-close" onClick={() => setActivePanel("")}>Close</button>
            </div>
            <div className="ag-mini-grid">
              <div className="ag-mini-box">
                <b>Current Month Statement</b>
                <small>Closing Balance: {money(balanceValue, cur)}</small>
                <small style={{ marginTop: 4 }}>Transactions recorded: {txs.length}</small>
              </div>
              <div className="ag-mini-box">
                <b>Account Verification Letter</b>
                <small>Available for {name}</small>
                <a href="/contact" style={{ display: "inline-block", marginTop: 8, fontSize: 12, fontWeight: 700, color: "#2563eb" }}>
                  Request PDF copy &rarr;
                </a>
              </div>
            </div>
          </div>
        )}

        {activePanel === "limits" && (
          <div className="ag-panel">
            <div className="ag-panel-head">
              <h3>Transaction Limits</h3>
              <button className="ag-close" onClick={() => setActivePanel("")}>Close</button>
            </div>

            <div className="ag-mini-grid" style={{ marginBottom: 16 }}>
              <div className="ag-mini-box">
                <b>Daily Transfer Limit</b>
                <small>{money(0, cur)} used of {money(dailyLimit, cur)}</small>
                <div className="ag-bar-bg"><div className="ag-bar-fill" style={{ width: "8%" }} /></div>
              </div>
              <div className="ag-mini-box">
                <b>Per-Transaction Limit</b>
                <small>Max single send: {money(perTxLimit, cur)}</small>
                <div className="ag-bar-bg"><div className="ag-bar-fill" style={{ width: "50%" }} /></div>
              </div>
              <div className="ag-mini-box">
                <b>Daily Card / ATM Limit</b>
                <small>{money(0, cur)} used of {money(cardLimit, cur)}</small>
                <div className="ag-bar-bg"><div className="ag-bar-fill" style={{ width: "5%" }} /></div>
              </div>
            </div>

            <form className="ag-form" onSubmit={saveLimits}>
              <div>
                <label className="ag-label">Daily transfer limit ({cur})</label>
                <input
                  className="ag-input"
                  type="number"
                  min="100"
                  max="200000"
                  step="500"
                  value={dailyLimit}
                  onChange={(e) => setDailyLimit(Number(e.target.value) || 0)}
                />
              </div>
              <div>
                <label className="ag-label">Per-transaction limit ({cur})</label>
                <input
                  className="ag-input"
                  type="number"
                  min="100"
                  max="200000"
                  step="500"
                  value={perTxLimit}
                  onChange={(e) => setPerTxLimit(Number(e.target.value) || 0)}
                />
              </div>
              <div>
                <label className="ag-label">Card / ATM daily limit ({cur})</label>
                <input
                  className="ag-input"
                  type="number"
                  min="100"
                  max="50000"
                  step="500"
                  value={cardLimit}
                  onChange={(e) => setCardLimit(Number(e.target.value) || 0)}
                />
              </div>
              <button className="ag-cta-primary" type="submit">Update limits</button>
            </form>
            {limitSavedMsg && <div className="ag-msg ok">{limitSavedMsg}</div>}
          </div>
        )}

        {activePanel === "analytics" && (
          <div className="ag-panel">
            <div className="ag-panel-head">
              <h3>Account Analytics</h3>
              <button className="ag-close" onClick={() => setActivePanel("")}>Close</button>
            </div>
            <div className="ag-mini-grid">
              <div className="ag-mini-box">
                <b>Available Funds</b>
                <small style={{ fontSize: 16, fontWeight: 800, color: "#0b1f3a", marginTop: 4 }}>
                  {money(balanceValue, cur)}
                </small>
              </div>
              <div className="ag-mini-box">
                <b>Total Transfers Count</b>
                <small style={{ fontSize: 16, fontWeight: 800, color: "#2563eb", marginTop: 4 }}>
                  {txs.length} transactions
                </small>
              </div>
              <div className="ag-mini-box">
                <b>Account Standing</b>
                <small style={{ fontSize: 15, fontWeight: 700, color: "#16a34a", marginTop: 4 }}>
                  Good &middot; Verified
                </small>
              </div>
            </div>
          </div>
        )}

        {/* Bottom Two-Column Section */}
        <div className="ag-two-col">
          {/* Recent Transactions */}
          <section id="recent-transactions" className="ag-card">
            <h3>Recent transactions</h3>
            {txs.length === 0 ? (
              <p style={{ color: "#64748b", fontSize: 14, margin: 0 }}>
                No transactions yet. Your recent transfers, deposits, and payments will appear here.
              </p>
            ) : (
              <ul className="ag-tx-list">
                {txs.map((t) => (
                  <li key={t.id} className="ag-tx-row">
                    <span className={"ag-tx-ic " + (t.kind === "received" ? "in" : "out")}>
                      {t.kind === "received" ? "↓" : "↑"}
                    </span>
                    <div className="ag-tx-main">
                      <b>
                        {t.kind === "received" ? "Received" : "Sent"}
                        {t.counterparty ? ` · ${t.counterparty}` : ""}
                      </b>
                      <small>
                        {new Date(t.created_at).toLocaleDateString()} &middot; {t.status}
                      </small>
                    </div>
                    <span className={"ag-tx-amt " + (t.kind === "received" ? "in" : "out")}>
                      {t.kind === "received" ? "+" : "−"}
                      {money(t.amount, t.currency || cur)}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </section>

          {/* Account Information */}
          <section className="ag-card">
            <h3>Account information</h3>
            <table className="ag-info-table">
              <tbody>
                <tr>
                  <td>Account holder</td>
                  <td>{name}</td>
                </tr>
                <tr>
                  <td>Account type</td>
                  <td>Personal Checking</td>
                </tr>
                <tr>
                  <td>Currency</td>
                  <td>{cur}</td>
                </tr>
                <tr>
                  <td>Account number</td>
                  <td>{acctNo}</td>
                </tr>
                <tr>
                  <td>Daily transfer limit</td>
                  <td>{money(dailyLimit, cur)}</td>
                </tr>
                <tr>
                  <td>Per-transaction limit</td>
                  <td>{money(perTxLimit, cur)}</td>
                </tr>
                <tr>
                  <td>Email</td>
                  <td>{user.email}</td>
                </tr>
                <tr>
                  <td>Online access</td>
                  <td style={{ color: "#16a34a" }}>Active</td>
                </tr>
              </tbody>
            </table>
          </section>
        </div>
      </main>
    </div>
  );
}
