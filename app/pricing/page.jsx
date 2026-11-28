"use client";
import { Header, Footer, PageHero, useReveal } from "../../components/chrome";

export default function Pricing() {
  useReveal();
  const plans = [
    ["Personal", "Free", "For everyday sending and receiving.", ["Open account in minutes", "Send to 50+ countries", "Live chat support"], false],
    ["Plus", "$4.99/mo", "For people who move money often.", ["Everything in Personal", "Lower transfer fees", "Priority support", "Higher limits"], true],
    ["Business", "$14.99/mo", "For teams and growing businesses.", ["Everything in Plus", "Multi-user access", "Detailed statements", "Dedicated support"], false],
  ];
  return (
    <>
      <Header />
      <PageHero title="Simple, honest pricing" lead="No hidden fees. Choose the plan that fits you, upgrade or cancel anytime." />
      <section className="section"><div className="wrap">
        <div className="plans">
          {plans.map(([name, price, desc, feats, featured], i) => (
            <div className={"plan reveal d" + (i + 1) + (featured ? " featured" : "")} key={name}>
              {featured && <span className="plan-badge">Most popular</span>}
              <h3>{name}</h3>
              <div className="plan-price">{price}</div>
              <p>{desc}</p>
              <ul>{feats.map((f) => <li key={f}>{f}</li>)}</ul>
              <a className={"btn " + (featured ? "primary" : "ghost")} href="/register">Get started</a>
            </div>
          ))}
        </div>
      </div></section>
      <Footer />
    </>
  );
}
