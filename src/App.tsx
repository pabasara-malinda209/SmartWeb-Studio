import { useState } from 'react'
import {
  ArrowRight, ArrowUpRight, Sparkles, Layers3, WandSparkles, LayoutTemplate,
  FolderKanban, Settings, Monitor, Smartphone, Tablet, Menu, X, Plus,
  Search, MoreHorizontal, Globe2, Palette, ChevronRight, Home, Rocket
} from 'lucide-react'

type Page = 'create' | 'templates' | 'projects' | 'settings'

const templateItems = [
  { name: 'Northstar Studio', type: 'Portfolio', detail: 'A bold home for creative minds.', image: 'photo-1497366754035-f200968a6e72' },
  { name: 'Maison & Co.', type: 'Business', detail: 'A refined digital storefront.', image: 'photo-1600210492486-724fe5c67fb0' },
  { name: 'Forma Fitness', type: 'Fitness', detail: 'Make every first impression count.', image: 'photo-1534438327276-14e5300c3a48' },
]

function App() {
  const [page, setPage] = useState<Page | 'home'>('home')
  const [prompt, setPrompt] = useState('')
  const [notice, setNotice] = useState('')
  const [mobileNav, setMobileNav] = useState(false)

  const enterStudio = () => { setPage('create'); setNotice('') }
  const choosePage = (next: Page) => { setPage(next); setMobileNav(false); setNotice('') }

  if (page === 'home') {
    return (
      <div className="home-screen">
        <header className="home-header">
          <a className="brand" href="#" onClick={(e) => { e.preventDefault(); setPage('home') }}><span className="brand-mark"><Layers3 size={20} /></span><span>smartweb<span className="brand-light">studio</span><i>.</i></span></a>
          <span className="home-status"><span /> YOUR IDEAS, BUILT BEAUTIFULLY</span>
        </header>
        <main className="home-hero">
          <div className="home-copy">
            <div className="home-kicker"><Sparkles size={14} /> MEET YOUR NEW WEBSITE STUDIO</div>
            <h1>Turn your idea<br />into <span>something</span><br /><span>real.</span></h1>
            <p>One simple place to imagine, design and create your next website. No complicated tools. Just start with your idea.</p>
            <button className="home-start" onClick={enterStudio}>Get started <ArrowRight size={18} /></button>
            <div className="home-note"><Globe2 size={14} /> Create for desktop, tablet and mobile</div>
          </div>
          <div className="home-art">
            <div className="art-glow" />
            <div className="art-card art-back"><div className="art-mini-top"><span /><span /><span /></div><div className="art-back-image" /></div>
            <div className="art-card art-front">
              <div className="art-toolbar"><div className="art-dots"><i /><i /><i /></div><span>YOUR NEXT WEBSITE</span><MoreHorizontal size={17} /></div>
              <div className="art-preview"><div className="art-preview-nav"><b>STUDIO<span>.</span></b><small>ABOUT　 WORK　 CONTACT</small></div><div className="art-preview-copy"><small>DESIGN YOUR NEXT CHAPTER</small><strong>Make room<br />for <em>ideas.</em></strong><span>Thoughtful websites start here.</span><i>↗</i></div><div className="art-preview-photo" /></div>
            </div>
            <div className="art-float"><WandSparkles size={17} /><span><b>A fresh start</b><small>Your creative space awaits</small></span></div>
            <div className="art-spark">✳</div>
          </div>
        </main>
        <footer className="home-footer"><span>SMARTWEB STUDIO</span><span>Imagine it. Create it.</span><span>© 2026</span></footer>
      </div>
    )
  }

  const nav = [
    { id: 'create' as Page, label: 'AI Website Builder', icon: WandSparkles },
    { id: 'templates' as Page, label: 'Templates', icon: LayoutTemplate },
    { id: 'projects' as Page, label: 'My Projects', icon: FolderKanban },
    { id: 'settings' as Page, label: 'Settings', icon: Settings },
  ]

  return (
    <div className="studio-shell">
      <aside className={mobileNav ? 'sidebar sidebar-open' : 'sidebar'}>
        <a className="brand side-brand" href="#" onClick={(e) => { e.preventDefault(); setPage('home') }}><span className="brand-mark"><Layers3 size={19} /></span><span>smartweb<span className="brand-light">studio</span><i>.</i></span></a>
        <button className="back-home" onClick={() => setPage('home')}><Home size={15} /> Back to home</button>
        <div className="side-label">WORKSPACE</div>
        <nav className="side-nav">{nav.map(item => { const Icon = item.icon; return <button key={item.id} className={page === item.id ? 'side-link selected' : 'side-link'} onClick={() => choosePage(item.id)}><Icon size={17} />{item.label}{page === item.id && <ChevronRight size={15} />}</button> })}</nav>
        <div className="sidebar-bottom"><div className="help-card"><Sparkles size={17} /><b>Your next big idea starts here.</b><small>Build something you’re proud to share.</small></div><div className="profile-row"><div className="profile-avatar">P</div><span><b>My Workspace</b><small>Free plan</small></span><MoreHorizontal size={18} /></div></div>
      </aside>
      {mobileNav && <button className="nav-scrim" aria-label="Close menu" onClick={() => setMobileNav(false)} />}
      <main className="studio-main">
        <header className="studio-topbar"><button className="mobile-nav-toggle" onClick={() => setMobileNav(!mobileNav)} aria-label="Toggle navigation">{mobileNav ? <X /> : <Menu />}</button><div className="breadcrumbs">Workspace <ChevronRight size={14} /> <b>{nav.find(n => n.id === page)?.label}</b></div><div className="topbar-right"><span className="free-badge">FREE PLAN</span><div className="profile-avatar small-avatar">P</div></div></header>
        <div className="workspace-content">
          {page === 'create' && <section className="workspace-page">
            <div className="page-intro"><div><div className="page-eyebrow"><Sparkles size={14} /> YOUR CREATIVE SPACE</div><h1>What would you like to <span>create?</span></h1><p>Describe your website idea and start shaping it into something real.</p></div><div className="intro-orb"><WandSparkles size={28} /></div></div>
            <div className="builder-panel"><div className="panel-heading"><div><h2>Start with your idea</h2><p>Tell us what kind of website you need.</p></div><span className="ai-label"><span /> AI ASSISTANT</span></div><textarea value={prompt} maxLength={1000} onChange={e => { setPrompt(e.target.value); setNotice('') }} placeholder="Example: Create a modern website for my coffee shop with a menu, photo gallery, opening hours and contact details..." /><div className="builder-panel-footer"><span>{prompt.length}/1000 characters</span><button className="generate-button" onClick={() => setNotice(prompt.trim() ? 'The AI generation engine is the next feature to connect. Your prompt is ready to use.' : 'First, describe the website you want to create.')}>Generate website <WandSparkles size={16} /></button></div>{notice && <div className="workspace-notice">{notice}</div>}<div className="idea-chips"><span>NEED AN IDEA?</span>{['Business website','Online store','Personal portfolio','Restaurant'].map(v => <button key={v} onClick={() => { setPrompt('Create a professional '+v.toLowerCase()+' with a modern design and contact page.'); setNotice('') }}>{v}</button>)}</div></div>
            <div className="below-title"><div><h2>How it works</h2><p>Your website journey, in three simple steps.</p></div></div><div className="mini-steps"><article><span>01</span><WandSparkles /><b>Describe your idea</b><small>Tell the studio what you want to build.</small></article><article><span>02</span><Palette /><b>Customize the design</b><small>Make the layout and style your own.</small></article><article><span>03</span><Rocket /><b>Preview and publish</b><small>Get your website ready to share.</small></article></div>
          </section>}
          {page === 'templates' && <section className="workspace-page"><div className="page-intro"><div><div className="page-eyebrow"><LayoutTemplate size={14} /> DESIGN STARTING POINTS</div><h1>Explore <span>templates.</span></h1><p>Choose a starting design for your next website.</p></div></div><div className="workspace-template-grid">{templateItems.map(t => <article className="workspace-template" key={t.name}><div style={{backgroundImage:`url(https://images.unsplash.com/${t.image}?auto=format&fit=crop&w=900&q=85)`}} /><div><small>{t.type}</small><b>{t.name}</b><p>{t.detail}</p><button onClick={() => { setPage('create'); setNotice('Template selection will connect to the editor in the next stage.') }}>Use template <ArrowUpRight size={15} /></button></div></article>)}</div></section>}
          {page === 'projects' && <section className="workspace-page"><div className="page-intro"><div><div className="page-eyebrow"><FolderKanban size={14} /> YOUR WORK</div><h1>My <span>projects.</span></h1><p>Your saved website projects will appear here.</p></div><button className="generate-button" onClick={enterStudio}><Plus size={16} /> New project</button></div><div className="empty-projects"><div><FolderKanban size={30} /></div><h2>No projects yet</h2><p>Start your first website and it will be saved here.</p><button className="generate-button" onClick={enterStudio}>Create your first website <ArrowRight size={16} /></button></div></section>}
          {page === 'settings' && <section className="workspace-page"><div className="page-intro"><div><div className="page-eyebrow"><Settings size={14} /> PREFERENCES</div><h1>Workspace <span>settings.</span></h1><p>Manage your workspace preferences.</p></div></div><div className="settings-card"><div className="settings-icon"><Settings size={20} /></div><div><b>Workspace preferences</b><p>Account profiles, saved preferences and security options will be available here.</p></div></div></section>}
        </div>
      </main>
    </div>
  )
}

export default App
