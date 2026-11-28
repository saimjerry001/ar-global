"use client";
import { Header, Footer, PageHero, useReveal } from "../../components/chrome";

export default function About() {
  useReveal();
  const vals = [
    ["Simple by default", "Money should be easy. We cut the jargon, the forms and the branch visits."],
    ["Safe at every step", "Two-step login, encryption and monitoring protect your account around the clock."],
    ["Fair and upfront", "Clear fees shown before you send. No inflated rates, no surprises."],
  ];
  return (
    <>
      <Header />
      <PageHero title="About AR Global" lead="We're building a simpler, safer way to manage money online, with real people behind every account." />
      <section className="section"><div className="wrap"><div className="grid-2">
        <div className="reveal from-left">
          <h2>Money, without the hassle of a bank</h2>
          <p className="lead">AR Global gives you a secure online account to send, receive and manage your money from anywhere. No queues, no paperwork, just a clear app and friendly support one click away.</p>
          <ul className="checks"><li>Open an account in minutes</li><li>Send to 50+ countries</li><li>24/7 live chat support</li></ul>
        </div>
        <div className="photo reveal from-right">
          <img src="https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?auto=format&fit=crop&w=1100&q=80" alt="AR Global team" loading="lazy" />
          <span className="photo-tag"><span className="dot" /> Built for you</span>
        </div>
      </div></div></section>
      <section className="section ice"><div className="wrap">
        <div className="head center"><h2 className="reveal">What we stand for</h2></div>
        <div className="grid-3">
          {vals.map(([t, d], i) => <div className={"feature reveal d" + (i + 1)} key={t}><h3>{t}</h3><p>{d}</p></div>)}
        </div>
      </div></section>
      <section className="section"><div className="wrap"><div className="cta-band reveal">
        <div className="cta-text"><h2>Join AR Global today</h2><p>Open your account in just a few minutes.</p></div>
        <a className="btn light" href="/register">Open account &rarr;</a>
      </div></div></section>
      <Footer />
    </>
  );
}
