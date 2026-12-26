import { useMemo, useState } from 'react'
import {
  ArrowRight, ArrowUpRight, WandSparkles, LayoutTemplate, Monitor,
  Smartphone, Sparkles, Check, ChevronDown, Menu, X, Globe2,
  Palette, Code2, Zap, Layers3, Play, Plus, Search, Eye
} from 'lucide-react'

type Template = { name: string; category: string; description: string; image: string; tone: string }

const templates: Template[] = [
  { name: 'Northstar Studio', category: 'Portfolio', description: 'A bold home for creative minds.', image: 'photo-1497366754035-f200968a6e72', tone: 'violet' },
  { name: 'Maison & Co.', category: 'Business', description: 'A refined digital storefront.', image: 'photo-1600210492486-724fe5c67fb0', tone: 'sand' },
  { name: 'Forma Fitness', category: 'Fitness', description: 'Make every first impression count.', image: 'photo-1534438327276-14e5300c3a48', tone: 'lime' },
]

const features = [
  { icon: WandSparkles, title: 'Start with an idea', text: 'Describe your business and the kind of website you want. Your brief becomes the starting point.' },
  { icon: Palette, title: 'Make it yours', text: 'Explore layouts, adjust colours, refine your content and shape every detail to your brand.' },
  { icon: Monitor, title: 'Ready for every screen', text: 'Preview responsive layouts for desktop, tablet and mobile as you build.' },
]

function App() {
  const [prompt, setPrompt] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeCategory, setActiveCategory] = useState('All')
  const [showAll, setShowAll] = useState(false)
  const [notice, setNotice] = useState('')
  const categories = ['All', 'Business', 'Portfolio', 'Fitness', 'Store']
  const visibleTemplates = useMemo(() => {
    const filtered = activeCategory === 'All' ? templates : templates.filter(t => t.category === activeCategory)
    return showAll ? filtered : filtered.slice(0, 3)
  }, [activeCategory, showAll])

  const startBuilding = () => {
    if (!prompt.trim()) {
      setNotice('Tell us a little about the website you want to create.')
      return
    }
    setNotice('Your idea is ready. The website editor and generation engine are planned for the next milestone.')
  }

  return (
    <div className="app-shell">
      <div className="announcement"><Sparkles size={13} /> Your next big idea deserves a beautiful website <span>Explore the studio <ArrowUpRight size={13} /></span></div>
      <header className="site-header">
        <a className="brand" href="#" aria-label="SmartWeb Studio home"><span className="brand-mark"><Layers3 size={20} /></span><span>smartweb<span className="brand-light">studio</span><i>.</i></span></a>
        <nav className={menuOpen ? 'nav-links nav-open' : 'nav-links'}>
          <a href="#templates" onClick={() => setMenuOpen(false)}>Templates</a>
          <a href="#how-it-works" onClick={() => setMenuOpen(false)}>How it works</a>
          <a href="#features" onClick={() => setMenuOpen(false)}>Features</a>
        </nav>
        <div className="header-actions"><button className="sign-in" onClick={() => setNotice('Account sign-in will be added in a later stage.')}>Sign in</button><a className="header-cta" href="#create">Start creating <ArrowUpRight size={15} /></a></div>
        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X /> : <Menu />}</button>
      </header>

      <main>
        <section className="hero-section">
          <div className="hero-glow glow-one" /><div className="hero-glow glow-two" />
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-dot" /> THE WEBSITE STUDIO FOR EVERYONE</div>
            <h1>Your vision.<br /><span>Your website.</span><br />Made simple.</h1>
            <p className="hero-description">Turn the idea in your head into a website you’re proud to share. Start with a prompt, find your style, and make it yours.</p>
            <div className="hero-buttons"><a className="primary-button" href="#create">Create your website <ArrowRight size={17} /></a><a className="secondary-button" href="#templates"><Play size={15} /> Explore templates</a></div>
            <div className="hero-proof"><div className="avatar-stack"><span>J</span><span>M</span><span>A</span><span>+</span></div><div><strong>A fresh start for your next idea</strong><small>Simple tools. Beautiful possibilities.</small></div></div>
          </div>
          <div className="hero-visual">
            <div className="visual-orbit orbit-a" /><div className="visual-orbit orbit-b" />
            <div className="browser-window">
              <div className="browser-top"><div className="browser-dots"><i /><i /><i /></div><div className="browser-address"><LockIcon /> northstar.studio</div><div className="browser-menu">•••</div></div>
              <div className="mock-site">
                <div className="mock-nav"><b>northstar<span>®</span></b><div>WORK&nbsp;&nbsp;&nbsp; ABOUT&nbsp;&nbsp;&nbsp; CONTACT</div><span className="mock-nav-dot">↗</span></div>
                <div className="mock-content"><div className="mock-kicker">INDEPENDENT CREATIVE STUDIO · EST. 2024</div><div className="mock-title">Ideas into<br /><em>impact.</em></div><div className="mock-bottom"><span>We build brands and digital<br />experiences with meaning.</span><span className="mock-circle">↘</span></div></div>
                <div className="mock-photo" />
              </div>
              <div className="floating-tag tag-top"><span className="tag-icon"><WandSparkles size={14} /></span><span><b>Looking good!</b><small>Your design is taking shape</small></span><Check size={15} className="tag-check" /></div>
              <div className="floating-tag tag-bottom"><span className="tag-pulse" /><span><b>Responsive preview</b><small>Desktop · Tablet · Mobile</small></span><Smartphone size={17} /></div>
            </div>
            <div className="sparkle sparkle-one">✳</div><div className="sparkle sparkle-two">✦</div>
          </div>
        </section>

        <section className="create-section" id="create">
          <div className="section-label"><Sparkles size={14} /> YOUR IDEA, YOUR STARTING POINT</div>
          <div className="create-card">
            <div className="create-heading"><div><h2>What are we creating today?</h2><p>Give your idea a few words. We’ll help you find the right direction.</p></div><span className="ai-pill"><span /> STUDIO ASSIST</span></div>
            <div className="prompt-box"><WandSparkles size={20} /><textarea value={prompt} onChange={e => { setPrompt(e.target.value); setNotice('') }} placeholder="e.g. A modern website for my photography business, with a portfolio and contact page..." rows={3} /><button onClick={startBuilding}>Start building <ArrowRight size={16} /></button></div>
            <div className="prompt-footer"><span><Sparkles size={13} /> No coding required to get started</span><span>{prompt.length}/500</span></div>
            {notice && <p className="inline-notice">{notice}</p>}
            <div className="prompt-suggestions"><span>TRY AN IDEA</span><button onClick={() => setPrompt('A stylish website for a local coffee shop')}>Coffee shop</button><button onClick={() => setPrompt('A professional portfolio for a photographer')}>Photography portfolio</button><button onClick={() => setPrompt('A clean website for a digital agency')}>Creative agency</button></div>
          </div>
        </section>

        <section className="templates-section" id="templates">
          <div className="section-heading"><div><div className="section-label">A LITTLE INSPIRATION</div><h2>A great place to <span>start.</span></h2><p>Thoughtful starting points for whatever you have in mind.</p></div><button className="text-link" onClick={() => setShowAll(!showAll)}>{showAll ? 'Show featured' : 'Explore all templates'} <ArrowUpRight size={16} /></button></div>
          <div className="category-row">{categories.map(c => <button key={c} className={activeCategory === c ? 'category active' : 'category'} onClick={() => setActiveCategory(c)}>{c}</button>)}</div>
          <div className="template-grid">{visibleTemplates.length ? visibleTemplates.map((t, i) => <article className="template-card" key={t.name}><div className={`template-image ${t.tone}`} style={{ backgroundImage: `url(https://images.unsplash.com/${t.image}?auto=format&fit=crop&w=900&q=85)` }}><span className="template-number">0{i + 1}</span><button aria-label={`Preview ${t.name}`} onClick={() => setNotice(`${t.name} preview will be available in the template editor stage.`)}><Eye size={16} /></button></div><div className="template-info"><div><span>{t.category}</span><h3>{t.name}</h3><p>{t.description}</p></div><ArrowUpRight size={19} /></div></article>) : <div className="empty-templates">More templates are on the way. Try another category.</div>}</div>
        </section>

        <section className="features-section" id="features"><div className="section-heading centered"><div className="section-label">MADE TO FEEL EASY</div><h2>From first thought to <span>first look.</span></h2><p>A calmer, clearer way to bring your website to life.</p></div><div className="feature-grid">{features.map(({ icon: Icon, title, text }, i) => <article className="feature-card" key={title}><div className="feature-icon"><Icon size={21} /></div><span className="feature-index">0{i + 1}</span><h3>{title}</h3><p>{text}</p></article>)}</div></section>

        <section className="how-section" id="how-it-works"><div className="how-copy"><div className="section-label">A SIMPLE WAY FORWARD</div><h2>Less figuring out.<br /><span>More making.</span></h2><p>You don’t need to know where to begin. Start with what you want to say, then shape the details as you go.</p><a href="#create" className="text-link">Bring your idea in <ArrowRight size={16} /></a></div><div className="steps-list"><div className="step"><span>01</span><div><h3>Tell us about your idea</h3><p>Share what you do and who your website is for.</p></div><Plus size={18} /></div><div className="step"><span>02</span><div><h3>Find your direction</h3><p>Choose a starting layout and make it feel like you.</p></div><Plus size={18} /></div><div className="step"><span>03</span><div><h3>Make it ready to share</h3><p>Preview your work and prepare it for publishing.</p></div><Plus size={18} /></div></div></section>
      </main>

      <footer className="site-footer"><a className="brand footer-brand" href="#"><span className="brand-mark"><Layers3 size={19} /></span><span>smartweb<span className="brand-light">studio</span><i>.</i></span></a><span>Make something worth sharing.</span><span>© 2026 SmartWeb Studio</span></footer>
      {notice && <div className="toast" role="status"><Check size={16} />{notice}<button onClick={() => setNotice('')} aria-label="Dismiss"><X size={15} /></button></div>}
    </div>
  )
}

function LockIcon() { return <Globe2 size={11} /> }

export default App