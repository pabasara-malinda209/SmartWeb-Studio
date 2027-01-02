import Link from "next/link";
import SiteHeader from "@/components/site-header";
import PublicFooter from "@/components/public-footer";
export default function NotFound(){return <main className="public-shell public-message-page"><SiteHeader/><section className="public-message section-wrap">
 <span className="public-eyebrow">404 · PAGE NOT FOUND</span><h1>This page<br/><span>isn't here.</span></h1><p>The address may be incorrect, or the page may have moved.</p><Link className="site-start-button" href="/">Back to home</Link>
 </section><PublicFooter/></main>}
