"use client";
import { Header, Footer, PageHero, useReveal } from "../../components/chrome";

export default function Faq() {
  useReveal();
  const faqs = [
    ["How do I open an account?", "Sign up online with your name and email, set a password and verify your identity. It takes just a few minutes."],
    ["How long do transfers take?", "Most transfers arrive within seconds. Some take a little longer depending on the destination and security checks."],
    ["What are the fees?", "A small, clear fee shown before you send. No hidden charges and no inflated exchange rate."],
    ["Which countries can I send to?", "You can send to 50+ countries, with more added regularly."],
    ["Is my money safe?", "Your account is protected with two-step login, encryption and round-the-clock monitoring."],
    ["How do I contact support?", "Reach us any time through live chat or the contact form. We usually reply in under two minutes."],
  ];
  return (
    <>
      <Header />
      <PageHero title="Frequently asked questions" lead="Quick answers to the questions we hear most. Still stuck? Our team is one chat away." />
      <section className="section"><div className="wrap">
        <div className="faq">
          {faqs.map(([q, a], i) => (
            <details className="faq-item" key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>
          ))}
        </div>
      </div></section>
      <Footer />
    </>
  );
}
