"use client";
import { useState } from "react";
import { supabase } from "../lib/supabase";

export default function SupportWidget() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);

  async function send(e) {
    e.preventDefault();
    setBusy(true);
    await supabase.from("support_messages").insert({ name, email, message });
    setBusy(false);
    setSent(true);
  }

  return (
    <div className="sw">
      {open && (
        <div className="sw-panel" role="dialog" aria-label="Support chat">
          <div className="sw-head">
            <div className="sw-head-l">
              <span className="sw-avatar">AR</span>
              <div>
                <b>AR Global Support</b>
                <small><span className="sw-dot" /> Online now · replies in ~2 min</small>
              </div>
            </div>
            <button className="sw-x" onClick={() => setOpen(false)} aria-label="Close">×</button>
          </div>
          <div className="sw-body">
            {sent ? (
              <div className="sw-done">
                <div className="sw-check">✓</div>
                <b>Thanks! Message received.</b>
                <p>Our team will get back to you shortly{email ? ` at ${email}` : ""}.</p>
                <button className="sw-btn" onClick={() => { setSent(false); setName(""); setEmail(""); setMessage(""); }}>Send another</button>
              </div>
            ) : (
              <>
                <div className="sw-greet">👋 Hi there! How can we help you today? Send us a message and we&rsquo;ll reply fast.</div>
                <form onSubmit={send} className="sw-form">
                  <input placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} required />
                  <input type="email" placeholder="Email (so we can reply)" value={email} onChange={(e) => setEmail(e.target.value)} required />
                  <textarea placeholder="Type your message…" rows={3} value={message} onChange={(e) => setMessage(e.target.value)} required />
                  <button className="sw-btn" type="submit" disabled={busy}>{busy ? "Sending…" : "Send message"}</button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
      <button className={"sw-fab" + (open ? " act" : "")} onClick={() => setOpen((o) => !o)} aria-label="Chat with support">
        {open ? (
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>
        ) : (
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 21l1.9-5.4A8 8 0 1 1 21 12z"/></svg>
        )}
        {!open && <span className="sw-badge">1</span>}
      </button>
    </div>
  );
}
