"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useTheme } from "@/components/theme-provider";
import { ArrowRight, Menu, Moon, Sparkles, Sun, X } from "lucide-react";

const links = [
  { label: "Home", href: "/" },
  { label: "Templates", href: "/#templates" },
  { label: "Features", href: "/#features" },
  { label: "How it works", href: "/#how-it-works" },
  { label: "Help", href: "/help" },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const { dark, toggleTheme } = useTheme();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const closeMenu = () => setOpen(false);

  return (
    <>
      <header className="site-header section-wrap">
        <Link className="site-brand" href="/" onClick={closeMenu} aria-label="SmartWeb Studio home">
          <span className="site-brand-mark"><Sparkles size={18} strokeWidth={2.4} /></span>
          <span>smartweb<span className="site-brand-light">studio</span></span>
        </Link>

        <nav className="site-desktop-nav" aria-label="Main navigation">
          {links.map((item) => <Link key={item.label} href={item.href}>{item.label}</Link>)}
        </nav>

        <div className="site-header-actions">
          <button className="site-theme-button" type="button" onClick={toggleTheme} aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}>
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <Link className="site-login-link" href="/login">Log in</Link>
          <Link className="site-start-button" href="/signup">Get started <ArrowRight size={15} /></Link>
          <button className="site-menu-button" type="button" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="site-mobile-menu">
            {open ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </header>

      {open && <button className="site-menu-backdrop" type="button" aria-label="Close navigation menu" onClick={closeMenu} />}
      <aside id="site-mobile-menu" className={open ? "site-mobile-menu is-open" : "site-mobile-menu"} aria-hidden={!open}>
        <div className="site-mobile-menu-head">
          <span>Explore SmartWeb</span>
          <button type="button" onClick={closeMenu} aria-label="Close menu"><X size={20} /></button>
        </div>
        <nav aria-label="Mobile navigation">
          {links.map((item) => <Link key={item.label} href={item.href} onClick={closeMenu}>{item.label}<ArrowRight size={16} /></Link>)}
        </nav>
        <div className="site-mobile-menu-actions">
          <Link href="/login" onClick={closeMenu}>Log in</Link>
          <Link className="site-start-button" href="/signup" onClick={closeMenu}>Get started <ArrowRight size={15} /></Link>
        </div>
      </aside>
    </>
  );
}
