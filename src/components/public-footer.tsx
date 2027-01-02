import Link from "next/link";
import { Sparkles } from "lucide-react";

export default function PublicFooter() {
  return (
    <footer className="public-footer section-wrap">
      <Link className="site-brand" href="/" aria-label="SmartWeb Studio home">
        <span className="site-brand-mark"><Sparkles size={17} /></span>
        <span>smartweb<span className="site-brand-light">studio</span></span>
      </Link>
      <nav aria-label="Footer navigation">
        <Link href="/templates">Templates</Link>
        <Link href="/features">Features</Link>
        <Link href="/help">Help</Link>
        <Link href="/privacy-policy">Privacy</Link>
        <Link href="/terms">Terms</Link>
      </nav>
      <span className="public-footer-copy">© 2027 SmartWeb Studio</span>
    </footer>
  );
}
