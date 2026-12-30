"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles, Menu, X, Moon, Sun, LayoutTemplate, WandSparkles, Route, CircleHelp } from "lucide-react";

const cards = [
  { href: "/templates", title: "Templates", text: "Start with a design and make it yours.", icon: LayoutTemplate, number: "01" },
  { href: "/features", title: "Features", text: "Explore the tools available in your studio.", icon: WandSparkles, number: "02" },
  { href: "/how-it-works", title: "How it works", text: "See the simple path from idea to website.", icon: Route, number: "03" },
  { href: "/help", title: "Help", text: "Find guidance and answers when you need them.", icon: CircleHelp, number: "04" },
];

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [light, setLight] = useState(true);
  return <main className={light ? "sw-home light-mode" : "sw-home dark-mode"}>
    <header className="sw-header">
      <Link href="/" className="sw-brand"><span className="sw-brand-mark"><Sparkles size={18}/></span> SmartWeb <b>Studio</b></Link>
      <nav className={menuOpen ? "sw-nav open" : "sw-nav"}>{cards.map(c=><Link key={c.href} href={c.href} onClick={()=>setMenuOpen(false)}>{c.title}</Link>)}</nav>
      <div className="sw-header-actions">
        <button className="sw-theme" onClick={()=>setLight(v=>!v)} aria-label="Toggle light and dark mode">{light?<Moon size={18}/>:<Sun size={18}/>}</button>
        <Link href="/login" className="sw-login">Log in</Link>
        <Link href="/signup" className="sw-start">Get started <ArrowRight size={16}/></Link>
        <button className="sw-menu" onClick={()=>setMenuOpen(v=>!v)} aria-label="Open menu">{menuOpen?<X/>:<Menu/>}</button>
      </div>
    </header>
    <section className="sw-hero">
      <div className="sw-eyebrow"><span/> YOUR IDEAS, ONLINE</div>
      <h1>Build a website<br/><em>that feels like yours.</em></h1>
      <p>Create, customize and publish your website with simple tools. Start with a template and shape every detail your way.</p>
      <Link href="/signup" className="sw-primary">Create your website <ArrowRight size={18}/></Link>
      <div className="sw-hero-note"><span>✦</span> Simple tools. Beautiful results. No coding required.</div>
    </section>
    <section className="sw-card-section">
      <div className="sw-section-intro"><div><span>EXPLORE YOUR STUDIO</span><h2>Everything you need,<br/>in one clear place.</h2></div><p>Choose a section to learn more. Each one opens its own page.</p></div>
      <div className="sw-card-grid">{cards.map(c=><Link href={c.href} className="sw-home-card" key={c.href}><div className="sw-card-top"><span>{c.number}</span><c.icon size={22}/></div><h3>{c.title}</h3><p>{c.text}</p><span className="sw-card-link">Explore <ArrowRight size={16}/></span></Link>)}</div>
    </section>
    <footer className="sw-footer"><Link href="/" className="sw-brand"><span className="sw-brand-mark"><Sparkles size={16}/></span> SmartWeb <b>Studio</b></Link><span>© 2026 SmartWeb Studio</span><Link href="/help">Help & support</Link></footer>
  </main>;
}
