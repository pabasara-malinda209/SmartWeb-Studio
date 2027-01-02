import Link from "next/link";
import { ArrowRight, CheckCircle2, LayoutTemplate, Palette, Rocket } from "lucide-react";
import SiteHeader from "@/components/site-header";
import PublicFooter from "@/components/public-footer";
const steps=[
 {title:"Create your account",text:"Sign up and open your SmartWeb Studio workspace.",icon:CheckCircle2},
 {title:"Build your website",text:"Start with your content, add sections and adjust the design.",icon:LayoutTemplate},
 {title:"Make it yours",text:"Review your colours, images and layout on different screen sizes.",icon:Palette},
 {title:"Publish and share",text:"Publish when you are ready, then share your website address.",icon:Rocket},
];
export default function HowItWorksPage(){return <main className="public-shell"><SiteHeader/>
 <section className="public-page-hero section-wrap"><span className="public-eyebrow">HOW IT WORKS</span><h1>From first idea<br/><span>to your website.</span></h1><p>A clear path to help you get started. You can review your work before making it public.</p></section>
 <section className="public-steps section-wrap">{steps.map(({title,text,icon:Icon},index)=><article className="public-step-card" key={title}><span className="public-step-number">0{index+1}</span><span className="public-info-icon"><Icon size={23}/></span><div><h2>{title}</h2><p>{text}</p></div></article>)}</section>
 <div className="public-page-action section-wrap"><Link className="site-start-button" href="/signup">Create your website <ArrowRight size={17}/></Link></div><PublicFooter/></main>}
