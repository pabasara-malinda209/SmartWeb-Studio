import Link from "next/link";
import { ArrowRight, BookOpen, LayoutTemplate, LifeBuoy, Sparkles, WandSparkles } from "lucide-react";
import SiteHeader from "@/components/site-header";
import PublicFooter from "@/components/public-footer";

const destinations = [
  { href: "/templates", title: "Explore templates", text: "Find a starting design for your business or idea.", icon: LayoutTemplate, number: "01" },
  { href: "/features", title: "What you can do", text: "See the tools available to create and publish a site.", icon: WandSparkles, number: "02" },
  { href: "/how-it-works", title: "How it works", text: "Follow the simple steps from your idea to a live site.", icon: BookOpen, number: "03" },
  { href: "/help", title: "Help and guidance", text: "Find answers and ways to get support.", icon: LifeBuoy, number: "04" },
];

export default function HomePage() {
  return (
    <main className="public-shell">
      <SiteHeader />
      <section className="public-home-hero section-wrap">
        <div className="public-hero-copy">
          <span className="public-eyebrow"><Sparkles size={14} /> YOUR IDEAS, ONLINE</span>
          <h1>Build a website.<br /><span>Make it yours.</span></h1>
          <p>Create a professional website for your business, service or personal idea — without writing code.</p>
          <Link className="site-start-button public-home-cta" href="/signup">Create your website <ArrowRight size={17} /></Link>
          <div className="public-hero-note">Simple tools. Your content. Your website.</div>
        </div>
        <div className="public-hero-art" aria-hidden="true">
          <div className="public-art-window">
            <div className="public-art-top"><i /><i /><i /><span>your-website.smartweb</span></div>
            <div className="public-art-body">
              <div className="public-art-brand">studio<span>.</span></div>
              <div className="public-art-kicker">A PLACE FOR YOUR IDEAS</div>
              <div className="public-art-heading">Make room<br /><em>for great things.</em></div>
              <div className="public-art-lines"><i /><i /></div>
              <div className="public-art-button">Explore more ↗</div>
              <div className="public-art-image"><span>YOUR STORY<br />STARTS HERE</span></div>
            </div>
          </div>
          <div className="public-art-chip"><Sparkles size={16} /> Made by you</div>
        </div>
      </section>
      <section className="public-destinations section-wrap" aria-labelledby="explore-heading">
        <div className="public-section-intro">
          <div><span className="public-eyebrow">EXPLORE SMARTWEB STUDIO</span><h2 id="explore-heading">Everything starts<br /><span>with one idea.</span></h2></div>
          <p>Choose a section to learn more. Each guide has its own space, so you can find what you need without the clutter.</p>
        </div>
        <div className="public-destination-grid">
          {destinations.map(({href,title,text,icon:Icon,number}) => (
            <Link className="public-destination-card" href={href} key={href}>
              <span className="public-card-number">{number}</span>
              <span className="public-destination-icon"><Icon size={21} /></span>
              <h3>{title}</h3><p>{text}</p>
              <span className="public-card-link">Explore <ArrowRight size={16} /></span>
            </Link>
          ))}
        </div>
      </section>
      <section className="public-bottom-cta section-wrap">
        <div><span className="public-eyebrow">READY WHEN YOU ARE</span><h2>Your website<br />starts here.</h2></div>
        <Link className="site-start-button" href="/signup">Create your website <ArrowRight size={17} /></Link>
      </section>
      <PublicFooter />
    </main>
  );
}
