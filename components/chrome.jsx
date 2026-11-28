"use client";
import { useEffect } from "react";

export function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
      { threshold: 0.12 }
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);
}

export function Header() {
  useEffect(() => {
    const h = document.querySelector(".site-header");
    const on = () => h && h.classList.toggle("scrolled", window.scrollY > 8);
    window.addEventListener("scroll", on); on();
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header className="site-header">
      <div className="wrap nav">
        <a className="brand" href="/">
          <span className="brand-mark"><svg width="38" height="38" viewBox="0 0 38 38"><defs><linearGradient id="gh" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#5B8DEF"/><stop offset="1" stopColor="#1B3F73"/></linearGradient></defs><rect width="38" height="38" rx="11" fill="url(#gh)"/><text x="19" y="25" fontFamily="Manrope,sans-serif" fontWeight="800" fontSize="17" fill="#fff" textAnchor="middle">A</text></svg></span>
          <span className="brand-word">AR Global</span>
        </a>
        <ul className="menu">
          <li><a href="/">Home</a></li>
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
      </div>
    </header>
  );
}

export function PageHero({ title, lead }) {
  return (
    <section className="page-hero">
      <div className="hero-bg"><span className="blob b1"/></div>
      <div className="wrap">
        <h1 className="reveal">{title}</h1>
        {lead && <p className="lead reveal d1">{lead}</p>}
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="site-footer"><div className="wrap">
      <div className="foot-grid">
        <div>
          <a className="brand" href="/"><span className="brand-word" style={{ color: "#fff" }}>AR Global</span></a>
          <p style={{ maxWidth: "300px" }}>A simpler, safer way to manage, send and receive money online.</p>
        </div>
        <div><h4>Product</h4><ul><li><a href="/services">Services</a></li><li><a href="/pricing">Pricing</a></li><li><a href="/register">Open account</a></li></ul></div>
        <div><h4>Company</h4><ul><li><a href="/about">About</a></li><li><a href="/faq">FAQ</a></li><li><a href="/contact">Contact</a></li></ul></div>
        <div><h4>Get in touch</h4><ul><li><a href="/contact">Message us</a></li><li><a href="/contact">Live chat</a></li><li><a href="https://instagram.com/arglobal.co">@arglobal.co</a></li></ul></div>
      </div>
      <p style={{ marginTop: "40px", opacity: .7, fontSize: "13px" }}>© {new Date().getFullYear()} AR Global. All rights reserved.</p>
    </div></footer>
  );
}
