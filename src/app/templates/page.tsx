import Link from "next/link";
import { ArrowRight, BriefcaseBusiness, GraduationCap, Scissors, ShoppingBag, Utensils } from "lucide-react";
import SiteHeader from "@/components/site-header";
import PublicFooter from "@/components/public-footer";
const templateTypes = [
  { title: "Restaurant", text: "Present your menu, opening details, location and contact information.", icon: Utensils },
  { title: "Salon", text: "Introduce your services, showcase your work and help customers contact you.", icon: Scissors },
  { title: "Shop", text: "Organise products into clear categories and share useful product details.", icon: ShoppingBag },
  { title: "Tuition class", text: "Share class information, subjects, schedules and contact details.", icon: GraduationCap },
  { title: "Small business", text: "Explain what you do and make it easy for customers to reach you.", icon: BriefcaseBusiness },
];
export default function TemplatesPage() {
 return <main className="public-shell"><SiteHeader />
  <section className="public-page-hero section-wrap"><span className="public-eyebrow">TEMPLATES</span><h1>A starting point<br /><span>for your next idea.</span></h1><p>Choose a direction that fits your work. You can shape your website around your own content and style.</p><Link className="site-start-button" href="/signup">Create your website <ArrowRight size={17} /></Link></section>
  <section className="public-info-grid section-wrap">{templateTypes.map(({title,text,icon:Icon},index)=><article className="public-info-card" key={title}><span className="public-info-index">0{index+1}</span><span className="public-info-icon"><Icon size={23}/></span><h2>{title}</h2><p>{text}</p></article>)}</section>
  <p className="public-disclaimer section-wrap">These are template categories and examples, not active template previews or one-click imports yet.</p><PublicFooter /></main>;
}
