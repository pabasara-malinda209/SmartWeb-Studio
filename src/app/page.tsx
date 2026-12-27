"use client";

import { useState } from "react";
import {
  ArrowRight, Check, ChevronDown, CirclePlay, Code2, Globe2, LayoutTemplate,
  Menu, Monitor, Moon, MousePointer2, Palette, Rocket, ShieldCheck, Smartphone,
  Sparkles, Tablet, WandSparkles, X, Zap
} from "lucide-react";

const templates = [
  { name: "Portfolio", type: "PERSONAL BRAND", description: "Showcase your work with a beautiful personal portfolio.", className: "portfolio", initials: "JD", label: "JORDAN DESIGN" },
  { name: "Small Business", type: "BUSINESS", description: "A professional home for your business and services.", className: "business", initials: "N", label: "NORTH & CO." },
  { name: "Landing Page", type: "PRODUCT", description: "Launch a product or idea with a focused landing page.", className: "landing", initials: "S", label: "STUDIO ONE" },
];

const features = [
  { icon: MousePointer2, title: "Drag & drop editing", text: "Move sections around and build your page visually. No code, no confusion." },
  { icon: Palette, title: "Make it yours", text: "Choose your colors, fonts, images and layout to match your brand." },
  { icon: Monitor, title: "Looks great everywhere", text: "Preview your website on desktop, tablet and mobile as you create." },
  { icon: Rocket, title: "Publish in a click", text: "When your site is ready, publish it to a clean public link." },
];

export default function HomePage() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dark, setDark] = useState(true);
  return (
    <main className={dark ? "app-shell" : "app-shell light-mode"}>
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className="topbar">
        <a className="brand" href="#" aria-label="SmartWeb Studio home">
          <span className="brand-mark"><Sparkles size={19} strokeWidth={2.4} /></span>
          <span>smartweb<span className="brand-light">studio</span></span>
        </a>
        <nav className={mobileOpen ? "nav-links nav-open" : "nav-links"}>
          <a href="#templates" onClick={() => setMobileOpen(false)}>Templates</a>
          <a href="#features" onClick={() => setMobileOpen(false)}>Features</a>
          <a href="#how-it-works" onClick={() => setMobileOpen(false)}>How it works</a>
        </nav>
        <div className="nav-actions">
          <button className="icon-button theme-toggle" onClick={() => setDark(!dark)} aria-label="Toggle theme">
            {dark ? <Moon size={17} /> : <Sparkles size={17} />}
          </button>
          <a className="login-link" href="#get-started">Log in</a>
          <a className="button button-small button-primary" href="#templates">Get started <ArrowRight size={15} /></a>
          <button className="icon-button menu-toggle" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <section className="hero section-wrap">
        <div className="hero-copy">
          <div className="eyebrow"><span className="live-dot" /> YOUR IDEAS, ONLINE <span className="eyebrow-line" /></div>
          <h1>Make a website.<br /><span>Make it yours.</span></h1>
          <p className="hero-description">A beautiful website starts with an idea. Build, customize and publish yours — all without writing a single line of code.</p>
          <div className="hero-actions">
            <a className="button button-primary button-large" href="#templates">Create your website <ArrowRight size={17} /></a>
            <a className="button button-quiet button-large" href="#how-it-works"><CirclePlay size={18} /> See how it works</a>
          </div>
          <div className="hero-proof">
            <div className="avatar-stack"><span>J</span><span>M</span><span>A</span><span>K</span></div>
            <div><strong>Your next idea deserves a website.</strong><small>Simple tools. Beautiful results.</small></div>
          </div>
        </div>

        <div className="hero-visual" aria-label="Website editor preview illustration">
          <div className="editor-window">
            <div className="window-bar">
              <div className="window-dots"><i /><i /><i /></div>
              <div className="window-address"><ShieldCheck size={11} /> smartweb.studio / my-website</div>
              <div className="window-menu"><span /><span /><span /></div>
            </div>
            <div className="editor-toolbar">
              <div className="mini-brand"><span className="mini-brand-icon"><Sparkles size={12} /></span> Studio</div>
              <div className="toolbar-center"><span className="tool-active"><Monitor size={13} /></span><span><Tablet size={13} /></span><span><Smartphone size={13} /></span></div>
              <div className="publish-pill"><span /> Publish</div>
            </div>
            <div className="editor-content">
              <aside className="editor-sidebar"><div className="side-label">ELEMENTS</div><div className="side-item selected"><LayoutTemplate size={14} /> Sections</div><div className="side-item"><Code2 size={14} /> Text</div><div className="side-item"><Palette size={14} /> Styles</div><div className="side-item"><Globe2 size={14} /> Pages</div><div className="side-separator" /><div className="side-label">YOUR PAGE</div><div className="layer-item"><span /> Header</div><div className="layer-item"><span /> Hero</div><div className="layer-item"><span /> About</div></aside>
              <div className="canvas">
                <div className="canvas-nav"><b>studio.</b><div><span>Work</span><span>About</span><span>Contact</span></div><button>Let's talk <ArrowRight size={10} /></button></div>
                <div className="canvas-hero">
                  <div className="canvas-kicker">INDEPENDENT CREATIVE STUDIO</div>
                  <h3>Ideas into<br /><em>experiences.</em></h3>
                  <p>Thoughtful design for brands<br />that want to make a difference.</p>
                  <div className="canvas-cta">Explore our work <ArrowRight size={11} /></div>
                </div>
                <div className="canvas-bottom"><span>01 / 03</span><div className="canvas-progress"><i /></div><span>SCROLL TO EXPLORE ↓</span></div>
                <div className="selection-outline"><span className="selection-tag">Hero section</span><i /><i /><i /><i /></div>
              </div>
            </div>
            <div className="floating-tip"><span><WandSparkles size={15} /></span><div><b>Looking good!</b><small>Your design is taking shape.</small></div><Check size={16} /></div>
            <div className="floating-cursor"><MousePointer2 size={18} fill="currentColor" /><span>You're in control</span></div>
          </div>
          <div className="visual-glow" />
        </div>
      </section>

      <section className="trust-strip section-wrap">
        <span>EVERYTHING YOU NEED TO GET ONLINE</span><div><span><Zap size={15} /> No code needed</span><span><ShieldCheck size={15} /> Your content, your site</span><span><Globe2 size={15} /> Ready for the web</span></div>
      </section>

      <section className="templates-section section-wrap" id="templates">
        <div className="section-heading">
          <div><div className="eyebrow">START WITH A TEMPLATE</div><h2>A head start to<br /><span>something great.</span></h2></div>
          <p>Pick a starting point. Make it yours. Every detail is yours to customize.</p>
        </div>
        <div className="template-grid">
          {templates.map((template, index) => (
            <article className="template-card" key={template.name}>
              <div className={"template-art " + template.className}>
                <div className="template-browser"><div className="template-browser-top"><span /><span /><span /></div>
                  {index === 0 && <div className="portfolio-preview"><div className="preview-brand">J / D</div><div className="preview-portrait"><div className="portrait-shape" /></div><div className="preview-title">Designing<br /><i>what's next.</i></div><div className="preview-foot">SELECTED WORK · 2025</div></div>}
                  {index === 1 && <div className="business-preview"><div className="business-nav">{template.label}<span>MENU</span></div><div className="business-copy"><small>GOOD THINGS, MADE LOCAL.</small><b>Made with<br />purpose.</b><i>Discover our story ↗</i></div><div className="business-sun" /></div>}
                  {index === 2 && <div className="landing-preview"><div className="landing-nav">{template.label}<span>GET STARTED ↗</span></div><div className="landing-center"><small>INTRODUCING THE NEW</small><b>Less noise.<br /><i>More focus.</i></b><span>One simple space for your best ideas.</span><div className="landing-button">Explore now</div></div><div className="landing-orb" /></div>}
                </div>
                <span className="template-number">0{index + 1}</span>
              </div>
              <div className="template-info"><div><span>{template.type}</span><h3>{template.name}</h3><p>{template.description}</p></div><a href="#get-started" aria-label={"Choose " + template.name + " template"}><ArrowRight size={19} /></a></div>
            </article>
          ))}
        </div>
      </section>

      <section className="features-section" id="features">
        <div className="section-wrap">
          <div className="section-heading feature-heading"><div><div className="eyebrow">BUILT FOR YOUR FLOW</div><h2>Powerful tools.<br /><span>Zero complexity.</span></h2></div><p>Everything works together, so you can focus on what matters: bringing your idea to life.</p></div>
          <div className="feature-grid">
            {features.map(({ icon: Icon, title, text }, index) => <article className="feature-card" key={title}><div className="feature-icon"><Icon size={20} /></div><span className="feature-index">0{index + 1}</span><h3>{title}</h3><p>{text}</p></article>)}
          </div>
        </div>
      </section>

      <section className="steps-section section-wrap" id="how-it-works">
        <div className="steps-intro"><div className="eyebrow">A SIMPLE WAY FORWARD</div><h2>From idea to<br /><span>online in 3 steps.</span></h2><p>No tutorials to binge. No code to learn. Just a clear path from blank page to published website.</p></div>
        <div className="steps-list"><div className="step"><div className="step-number">01</div><div><h3>Choose your starting point</h3><p>Pick a template that fits your idea and start with a layout you love.</p></div><LayoutTemplate size={21} /></div><div className="step"><div className="step-number">02</div><div><h3>Make it yours</h3><p>Add your content, choose your style and arrange each section.</p></div><Palette size={21} /></div><div className="step"><div className="step-number">03</div><div><h3>Publish and share</h3><p>Preview every screen size, then share your website with the world.</p></div><Rocket size={21} /></div></div>
      </section>

      <section className="cta-section section-wrap" id="get-started"><div className="cta-card"><div className="cta-orb" /><div className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</div><h2>Ready to make<br />something <span>yours?</span></h2><p>Your idea is the hard part. Building the website shouldn't be.</p><a className="button button-primary button-large" href="#templates">Explore templates <ArrowRight size={17} /></a><div className="cta-spark"><Sparkles size={22} /></div></div></section>

      <footer className="footer section-wrap"><a className="brand" href="#"><span className="brand-mark"><Sparkles size={18} /></span><span>smartweb<span className="brand-light">studio</span></span></a><span>© 2026 SmartWeb Studio. Create. Design. Publish.</span><a href="#top">Back to top ↑</a></footer>
    </main>
  );
}
