"use client";
import { useState } from "react";
import { Header, Footer, PageHero, useReveal } from "../../components/chrome";

export default function Contact() {
  useReveal();
  const [sent, setSent] = useState(false);
  return (
    <>
      <Header />
      <PageHero title="Contact us" lead="Questions about your account? Send us a message, or start a live chat for the fastest reply." />
      <section className="section"><div className="wrap"><div className="contact-grid">
        <div className="reveal from-left">
          <h2>We&rsquo;re here to help</h2>
          <p className="lead">Our support team is online 24/7. Use the form and we&rsquo;ll email you back, usually within a couple of hours.</p>
          <ul className="checks">
            <li>Live chat &mdash; fastest reply</li>
            <li>Instagram: @arglobal.co</li>
            <li>Support available day and night</li>
          </ul>
        </div>
        <div className="form reveal from-right">
          {sent ? (
            <div className="form-done"><h3>Thanks &mdash; message received</h3><p>Our team will get back to you by email shortly.</p></div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
              <label>Your name<input type="text" name="name" required autoComplete="name" /></label>
              <label>Email address<input type="email" name="email" required autoComplete="email" /></label>
              <label>Message<textarea name="message" rows={6} required /></label>
              <button className="btn primary" type="submit">Send message</button>
            </form>
          )}
        </div>
      </div></div></section>
      <Footer />
    </>
  );
}
