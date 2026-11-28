"use client";
import { Header, Footer, PageHero, useReveal } from "../../components/chrome";

export default function Services() {
  useReveal();
  const items = [
    ["Online account", "A secure account to hold, send and receive money, managed from your dashboard."],
    ["International transfers", "Send money to 50+ countries with low, upfront fees and a rate locked for 24 hours."],
    ["Instant payments", "Most transfers arrive in seconds, protected end to end."],
    ["Spending overview", "See your activity, statements and transfers in one clear place."],
    ["Two-step security", "Your account is protected with 2FA, encryption and 24/7 monitoring."],
    ["Real human support", "Talk to our team by live chat any time, usually in under two minutes."],
  ];
  return (
    <>
      <Header />
      <PageHero title="Our services" lead="Everything you need to manage your money online, in one secure account." />
      <section className="section"><div className="wrap">
        <div className="grid-3">
          {items.map(([t, d], i) => <div className={"feature reveal d" + ((i % 3) + 1)} key={t}><h3>{t}</h3><p>{d}</p></div>)}
        </div>
      </div></section>
      <section className="section"><div className="wrap"><div className="cta-band reveal">
        <div className="cta-text"><h2>Ready to get started?</h2><p>Open your AR Global account today.</p></div>
        <a className="btn light" href="/register">Open account &rarr;</a>
      </div></div></section>
      <Footer />
    </>
  );
}
