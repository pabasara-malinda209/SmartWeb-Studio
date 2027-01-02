import Link from "next/link";
import { ArrowRight, Blocks, Image, MonitorSmartphone, Palette, Rocket, ShieldCheck } from "lucide-react";
import SiteHeader from "@/components/site-header";
import PublicFooter from "@/components/public-footer";
const features = [
 {title:"Visual editing",text:"Build and arrange website sections with a visual editor.",icon:Blocks},
 {title:"Your own style",text:"Adjust colours and presentation to suit your brand.",icon:Palette},
 {title:"Images and content",text:"Add text and images to tell visitors about your work.",icon:Image},
 {title:"Responsive preview",text:"Check how your website is presented across screen sizes.",icon:MonitorSmartphone},
 {title:"Publish your site",text:"Make your website available through its public website address.",icon:Rocket},
 {title:"Account protection",text:"Sign-in and ownership controls help protect website editing access.",icon:ShieldCheck},
];
export default function FeaturesPage(){return <main className="public-shell"><SiteHeader/>
 <section className="public-page-hero section-wrap"><span className="public-eyebrow">FEATURES</span><h1>Useful tools.<br/><span>Clear and simple.</span></h1><p>SmartWeb Studio brings the main parts of website creation together in one workspace.</p></section>
 <section className="public-info-grid section-wrap">{features.map(({title,text,icon:Icon},index)=><article className="public-info-card" key={title}><span className="public-info-index">0{index+1}</span><span className="public-info-icon"><Icon size={23}/></span><h2>{title}</h2><p>{text}</p></article>)}</section>
 <div className="public-page-action section-wrap"><Link className="site-start-button" href="/signup">Get started <ArrowRight size={17}/></Link></div><PublicFooter/></main>}
