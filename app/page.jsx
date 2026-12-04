"use client";
import { useEffect, useRef, useState } from "react";

/* ---------- small inline icons ---------- */
const I = {
  send: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 2 11 13"/><path d="M22 2 15 22l-4-9-9-4 20-7z"/></svg>,
  lock: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>,
  chat: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 21l1.9-5.4A8 8 0 1 1 21 12z"/></svg>,
  shield: <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>,
};

const RATES = { USD:1, EUR:0.9145, GBP:0.79, CAD:1.40, AUD:1.52, AED:3.67, INR:88, PKR:278 };
const CC = { USD:"us", EUR:"eu", GBP:"gb", CAD:"ca", AUD:"au", AED:"ae", INR:"in", PKR:"pk" };
const FEE = 0.00547;
const CURS = Object.keys(RATES);

function fmt(n){ return n.toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2}); }
function numv(v){ return parseFloat(String(v).replace(/[^0-9.]/g,"")) || 0; }

/* ---------- reveal on scroll ---------- */
function useReveal(){
  useEffect(()=>{
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver((es)=>{
      es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target);} });
    },{threshold:0.12});
    els.forEach(e=>io.observe(e));
    return ()=>io.disconnect();
  },[]);
}

/* ---------- Send-money calculator ---------- */
function Calculator(){
  const [send,setSend] = useState("1,000.00");
  const [from,setFrom] = useState("USD");
  const [to,setTo] = useState("EUR");
  const a = numv(send);
  const rate = RATES[to]/RATES[from];
  const feeA = a*FEE;
  const got = Math.max(0,(a-feeA)*rate);
  return (
    <div className="fx">
      <div className="fx-head">
        <span className="fx-title">Send money abroad</span>
        <span className="fx-guard"><svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2"><rect x="4" y="11" width="16" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg> Rate locked</span>
      </div>
      <div className="fx-field">
        <label>You send</label>
        <div className="fx-row">
          <div className="fx-cur">
            <img className="fx-flag" src={`https://flagcdn.com/w40/${CC[from]}.png`} alt=""/>
            <select className="fx-select" value={from} onChange={e=>setFrom(e.target.value)} aria-label="Send currency">
              {CURS.map(c=><option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <input className="fx-amt" value={send} inputMode="decimal"
            onChange={e=>setSend(e.target.value)}
            onBlur={()=>setSend(fmt(numv(send)))} aria-label="Amount to send"/>
        </div>
      </div>
      <div className="fx-rate">1 {from} = {rate.toLocaleString("en-US",{minimumFractionDigits:4,maximumFractionDigits:4})} {to}</div>
      <div className="fx-note">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2l2.4 7.4H22l-6 4.6 2.3 7.4L12 17l-6.3 4.4L8 14 2 9.4h7.6z"/></svg>
        <span>Sending over 25,000? <b>We&rsquo;ll lower your fee.</b></span>
      </div>
      <div className="fx-field">
        <label>Recipient gets</label>
        <div className="fx-row">
          <div className="fx-cur">
            <img className="fx-flag" src={`https://flagcdn.com/w40/${CC[to]}.png`} alt=""/>
            <select className="fx-select" value={to} onChange={e=>setTo(e.target.value)} aria-label="Receive currency">
              {CURS.map(c=><option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div className="fx-amt fx-get">{fmt(got)}</div>
        </div>
      </div>
      <ul className="fx-meta">
        <li><span className="fx-mic"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2"><path d="M13 2L3 14h7l-1 8 10-12h-7z"/></svg></span> Arrives <b>today &mdash; in seconds</b></li>
        <li><span className="fx-mic"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 2h12v20l-3-2-3 2-3-2-3 2z"/><path d="M9 7h6M9 11h6"/></svg></span> Total fees <b>{fmt(feeA)} {from}</b></li>
      </ul>
      <a className="fx-btn" href="/register">Get started &rarr;</a>
      <div className="fx-badge"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2l8 4v6c0 5-3.5 8-8 10-4.5-2-8-5-8-10V6z"/></svg> Protected transfer</div>
    </div>
  );
}

/* ---------- Header ---------- */
function Header(){
  const [open,setOpen] = useState(false);
  useEffect(()=>{
    const h = document.querySelector(".site-header");
    const on = ()=> h && h.classList.toggle("scrolled", window.scrollY>8);
    window.addEventListener("scroll",on); on();
    return ()=>window.removeEventListener("scroll",on);
  },[]);
  return (
    <header className={"site-header"+(open?" nav-open":"")}>
      <div className="wrap nav">
        <a className="brand" href="/"><span className="brand-mark"><svg width="38" height="38" viewBox="0 0 38 38"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#5B8DEF"/><stop offset="1" stopColor="#1B3F73"/></linearGradient></defs><rect width="38" height="38" rx="11" fill="url(#g)"/><text x="19" y="25" fontFamily="Manrope,sans-serif" fontWeight="800" fontSize="17" fill="#fff" textAnchor="middle">A</text></svg></span><span className="brand-word">AR Global</span></a>
        <ul className="menu">
          <li className="current"><a href="/">Home</a></li>
          <li><a href="/about">About</a></li>
          <li><a href="/services">Services</a></li>
          <li><a href="/pricing">Pricing</a></li>
          <li><a href="/faq">FAQ</a></li>
          <li><a href="/contact">Contact</a></li>
        </ul>
        <div className="nav-cta">
          <a className="btn login" href="/login">Log in</a>
          <a className="btn primary" href="/register">Open account</a>
        </div>
        <button className="burger" aria-label="Menu" onClick={()=>setOpen(o=>!o)}><span/><span/><span/></button>
      </div>
    </header>
  );
}

/* ---------- Page ---------- */
export default function Home(){
  useReveal();
  const features = [
    [I.send,"Instant, secure transfers","Most transfers arrive in seconds, protected end to end. Built to deliver, every time."],
    [I.lock,"A rate that won’t change","Lock in exactly what your recipient gets for up to 24 hours. If the rate drops, you won’t lose out."],
    [I.chat,"24/7 customer support","Get help from our team by chat any time, day or night. Real people, real answers."],
  ];
  const dests = [["us","USA"],["gb","UK"],["ca","Canada"],["de","Germany"],["fr","France"],["es","Spain"],["it","Italy"],["ae","UAE"],["in","India"],["pk","Pakistan"],["au","Australia"],["ng","Nigeria"]];
  const steps = [["Create your account","Sign up with your name and email, then set a strong password."],["Verify your identity","Confirm who you are so we can keep your account safe."],["Start using AR Global","Manage your account from your dashboard, and chat with us anytime."]];
  const stats = [["24/7","Live support"],["2 min","Average chat reply"],["100%","Online, no branch visits"],["5 min","To open an account"]];
  const testi = [
    ["https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=320&q=80","Amina K.","Freelancer","I get paid from clients abroad and the money lands in seconds. The fees are clear and I always know what I’ll receive."],
    ["https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=320&q=80","David M.","Small business owner","Setting up took five minutes and support actually replies. It has made paying my overseas suppliers so much easier."],
    ["https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=320&q=80","Sarah L.","Student abroad","My family sends me money and I see it arrive instantly. Simple, safe and no surprises on the fees."],
  ];
  const faqs = [
    ["How long do transfers take?","Most transfers arrive within seconds. Some can take a little longer depending on the destination and checks."],
    ["What does it cost?","A small, clear fee shown before you send. No hidden charges and no inflated exchange rate."],
    ["Is my money safe?","Your account is protected with two-step login, encryption and round-the-clock monitoring."],
    ["Which countries can I send to?","You can send to 50+ countries, with more added regularly."],
  ];
  return (
    <>
      <Header/>

      {/* HERO */}
      <section className="hero">
        <div className="hero-bg"><span className="blob b1"/><span className="blob b2"/><span className="blob b3"/></div>
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="pill reveal"><b>New</b> Your secure online account</p>
            <h1 className="reveal d1">Your money, <em>made simple.</em></h1>
            <p className="lead reveal d2">AR Global gives you a secure online account to manage, send and receive money, with friendly support always one click away.</p>
            <div className="cta-row reveal d3" style={{display:"flex",gap:"12px",flexWrap:"wrap",margin:"8px 0 0"}}>
              <a className="btn primary" href="/register">Open free account &rarr;</a>
              <a className="btn ghost" href="/services">See how it works</a>
            </div>
            <ul className="hero-note reveal d3">
              <li>Sign up in minutes</li><li>Bank-level security</li><li>24/7 live chat</li>
            </ul>
          </div>
          <div className="visual reveal from-right"><Calculator/></div>
        </div>
      </section>

      {/* TRUST */}
      <div className="trust"><div className="wrap"><ul className="trust-row">
        <li><span>256-bit encryption</span></li><li><span>Private by default</span></li><li><span>24/7 support</span></li><li><span>Use it anywhere</span></li>
      </ul></div></div>

      {/* DESTINATIONS */}
      <section className="section"><div className="wrap">
        <div className="head center"><h2 className="reveal">Send money to 50+ countries</h2><p className="lead reveal d1">Low, upfront fees wherever your money needs to go.</p></div>
        <div className="flags-row">
          {dests.map(([c,n])=><span className="flag-pill" key={c}><img src={`https://flagcdn.com/w40/${c}.png`} alt={n} loading="lazy"/><i>{n}</i></span>)}
        </div>
      </div></section>

      {/* FEATURES */}
      <section className="section"><div className="wrap">
        <div className="head center"><h2 className="reveal">Everything you need, in one account</h2><p className="lead reveal d1">Simple tools to manage your money, without the hassle of a traditional bank.</p></div>
        <div className="grid-3">
          {features.map(([ic,t,d],i)=>(
            <div className={"feature reveal d"+((i%3)+1)} key={t}><div className="ic">{ic}</div><h3>{t}</h3><p>{d}</p></div>
          ))}
        </div>
      </div></section>

      {/* MAKE YOUR MONEY DO MORE */}
      <section className="section"><div className="wrap"><div className="grid-2">
        <div className="reveal from-left">
          <h2>Make your money do more</h2>
          <p className="lead">Spend, receive and manage money internationally, as easily as you do at home. Hold multiple currencies in one account and move between them in seconds.</p>
          <ul className="checks"><li>Hold and manage 20+ currencies</li><li>Get paid with local account details</li><li>See every balance in one place</li></ul>
          <a className="btn primary" href="/register" style={{ marginTop: 6 }}>Open free account &rarr;</a>
        </div>
        <div className="balwrap reveal from-right">
          <span className="bc-chip c2"><img src="https://flagcdn.com/w40/gb.png" alt=""/></span>
          <span className="bc-chip c1"><img src="https://flagcdn.com/w40/eu.png" alt=""/></span>
          <div className="balcard">
            <div className="bc-top"><span>USD Balance</span><img className="bc-flag" src="https://flagcdn.com/w40/us.png" alt=""/></div>
            <div className="bc-amt">$200,000<span>.00</span></div>
            <div className="bc-acc"><span className="bc-live"/> 9900 0003 8214 2325</div>
          </div>
        </div>
      </div></div></section>

      {/* TRANSPARENT PRICING */}
      <section className="section ice"><div className="wrap">
        <div className="head center"><h2 className="reveal">100% transparent pricing</h2><p className="lead reveal d1">Banks and other providers inflate the mid-market exchange rate to hide fees and make you pay more. Not AR Global &mdash; you always get our stand-out rate, like the one on Google.</p></div>
        <div className="compare reveal">
          <div className="cmp-row best"><div className="cmp-name"><span className="cmp-badge">AR Global</span></div><div className="cmp-amt">909.49 EUR</div></div>
          <div className="cmp-row"><div className="cmp-name">Typical bank transfer</div><div className="cmp-amt">886.40 EUR</div></div>
          <div className="cmp-row"><div className="cmp-name">Other money providers</div><div className="cmp-amt">883.46 EUR</div></div>
          <p className="cmp-foot">Illustrative example on a 1,000 USD transfer. Your recipient keeps more because our fees are low and shown upfront.</p>
          <div style={{ textAlign: "center", marginTop: 20 }}><a className="btn primary" href="/register">Send money now &rarr;</a></div>
        </div>
      </div></section>

      {/* SAVE ON SPENDING */}
      <section className="section ice"><div className="wrap"><div className="grid-2">
        <div className="arcard-wrap reveal from-left">
          <div className="arcard">
            <div className="arcard-head"><span>AR Global</span><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M8.5 8.5a5 5 0 0 1 0 7M12 6a9 9 0 0 1 0 12M5 11a2 2 0 0 1 0 2"/></svg></div>
            <div className="arcard-chip" />
            <div className="arcard-num">&bull;&bull;&bull;&bull; &nbsp;&bull;&bull;&bull;&bull; &nbsp;&bull;&bull;&bull;&bull; &nbsp;4821</div>
            <div className="arcard-row"><span>CARD HOLDER</span><span>12 / 30</span></div>
          </div>
        </div>
        <div className="reveal from-right">
          <h2>Save on spending abroad</h2>
          <p className="lead">Pay and withdraw worldwide without hidden fees or inflated exchange rates. One card, wherever you are.</p>
          <ul className="checks"><li>Spend in 50+ countries</li><li>No hidden markups on the rate</li><li>Freeze or unfreeze your card anytime</li></ul>
          <a className="btn ghost" href="/services" style={{ marginTop: 6 }}>Learn about AR Global cards</a>
        </div>
      </div></div></section>

      {/* RECEIVE MONEY FAST */}
      <section className="section"><div className="wrap"><div className="grid-2">
        <div className="acct-card reveal from-left">
          <h4 className="acct-title">Your account details</h4>
          <div className="acct-row"><img src="https://flagcdn.com/w40/us.png" alt=""/><div><b>USD account</b><small>9900 0003 8214 2325</small></div></div>
          <div className="acct-row"><img src="https://flagcdn.com/w40/eu.png" alt=""/><div><b>EUR account</b><small>BE09 9670 1234 5678</small></div></div>
          <div className="acct-row"><img src="https://flagcdn.com/w40/gb.png" alt=""/><div><b>GBP account</b><small>23-14-70 &middot; 1234 5678</small></div></div>
        </div>
        <div className="reveal from-right">
          <h2>Receive money fast</h2>
          <p className="lead">Get paid easily in other currencies with local account details. Share them like a local bank account, anywhere in the world.</p>
          <ul className="checks"><li>Get paid in 20+ currencies</li><li>Local account details that feel like home</li><li>Money lands in seconds, not days</li></ul>
          <a className="btn ghost" href="/register" style={{ marginTop: 6 }}>Explore getting paid</a>
        </div>
      </div></div></section>

      {/* SHOWCASE */}
      <section className="section"><div className="wrap"><div className="grid-2">
        <div className="reveal from-left">
          <h2>Money that moves in seconds</h2>
          <p className="lead">Send and receive in real time, watch it land, and get a clear record of every transfer, right from your phone.</p>
          <ul className="checks"><li>77% of transfers arrive in under a minute</li><li>A rate locked for up to 24 hours</li><li>Clear fees, shown before you send</li></ul>
        </div>
        <div className="shot reveal from-right">
          <img className="shot-img" src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1100&q=80" alt="Sending money with AR Global" loading="lazy"/>
          <div className="shot-note ok"><img className="sn-flag" src="https://flagcdn.com/w40/eu.png" alt=""/><div><b>Received</b><small>1,030.95 EUR</small></div></div>
          <div className="shot-note blue"><img className="sn-flag" src="https://flagcdn.com/w40/us.png" alt=""/><div><b>Sent</b><small>1,100.00 USD</small></div></div>
        </div>
      </div></div></section>

      {/* STEPS */}
      <section className="section ice"><div className="wrap">
        <div className="head center"><h2 className="reveal">Get started in three steps</h2><p className="lead reveal d1">From sign up to your first transfer in just a few minutes.</p></div>
        <div className="steps">
          {steps.map(([t,d],i)=><div className={"step reveal d"+(i+1)} key={t}><h3>{t}</h3><p>{d}</p></div>)}
        </div>
      </div></section>

      {/* SECURITY */}
      <section className="section dark"><div className="hero-bg"><span className="blob b1"/></div><div className="wrap"><div className="grid-2">
        <div className="reveal from-left">
          <h2>Security you can count on</h2>
          <p className="lead">Your account is protected at every step, so you can focus on what matters.</p>
          <ul className="checks"><li>Two-step login on every account</li><li>Encrypted data, in transit and at rest</li><li>Round-the-clock monitoring for unusual activity</li><li>Your details are never sold to third parties</li></ul>
        </div>
        <div className="shield reveal from-right"><span className="ring"/><span className="ring"/><span className="ring"/><div className="core">{I.shield}</div></div>
      </div></div></section>

      {/* SUPPORT */}
      <section className="section ice"><div className="wrap"><div className="grid-2">
        <div className="photo reveal from-left">
          <img src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1100&q=80" alt="AR Global support team" loading="lazy"/>
          <span className="photo-tag"><span className="dot"/> Support online now</span>
        </div>
        <div className="reveal from-right">
          <h2>Real people, here to help 24/7</h2>
          <p className="lead">Our support team is online day and night. Reach us by live chat and talk to a real person, usually in under two minutes.</p>
          <div style={{display:"flex",gap:"12px",flexWrap:"wrap",marginTop:"8px"}}>
            <a className="btn primary" href="/contact">Start live chat</a>
            <a className="btn ghost" href="/contact">Contact us</a>
          </div>
        </div>
      </div></div></section>

      {/* STATS */}
      <section className="section"><div className="wrap"><div className="stats">
        {stats.map(([n,l],i)=><div className={"stat reveal d"+Math.min(i+1,3)} key={l}><p className="num">{n}</p><p>{l}</p></div>)}
      </div></div></section>

      {/* TESTIMONIALS */}
      <section className="section"><div className="wrap">
        <div className="head center"><h2 className="reveal">Loved by people around the world</h2><p className="lead reveal d1">Join thousands who move their money the simple way.</p></div>
        <div className="grid-3">
          {testi.map(([img,nm,role,q],i)=>(
            <div className={"tcard reveal d"+(i+1)} key={nm}>
              <div className="stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
              <p>&ldquo;{q}&rdquo;</p>
              <div className="tperson"><span className="tinitial">{nm.charAt(0)}</span><div><b>{nm}</b><small>{role}</small></div></div>
            </div>
          ))}
        </div>
      </div></section>

      {/* FAQ */}
      <section className="section"><div className="wrap">
        <div className="head center"><h2 className="reveal">Questions people ask</h2></div>
        <div className="faq">
          {faqs.map(([q,a],i)=>(
            <details className="faq-item" key={q} open={i===0}><summary>{q}</summary><p>{a}</p></details>
          ))}
        </div>
      </div></section>

      {/* CTA */}
      <section className="section"><div className="wrap">
        <div className="cta-band reveal">
          <div className="cta-text"><h2>Ready to get started?</h2><p>Open your AR Global account today. It only takes a few minutes.</p></div>
          <a className="btn light" href="/register">Open account &rarr;</a>
        </div>
      </div></section>

      {/* FOOTER */}
      <footer className="site-footer"><div className="wrap">
        <div className="foot-grid">
          <div>
            <a className="brand" href="/"><span className="brand-word" style={{color:"#fff"}}>AR Global</span></a>
            <p style={{maxWidth:"300px"}}>A simpler, safer way to manage, send and receive money online.</p>
          </div>
          <div><h4>Product</h4><ul><li><a href="/services">Services</a></li><li><a href="/pricing">Pricing</a></li><li><a href="/register">Open account</a></li></ul></div>
          <div><h4>Company</h4><ul><li><a href="/about">About</a></li><li><a href="/faq">FAQ</a></li><li><a href="/contact">Contact</a></li></ul></div>
          <div><h4>Get in touch</h4><ul><li><a href="/contact">Message us</a></li><li><a href="/contact">Live chat</a></li><li><a href="https://instagram.com/arglobal.co">@arglobal.co</a></li></ul></div>
        </div>
        <p style={{marginTop:"40px",opacity:.7,fontSize:"13px"}}>© {new Date().getFullYear()} AR Global. All rights reserved.</p>
      </div></footer>
    </>
  );
}
