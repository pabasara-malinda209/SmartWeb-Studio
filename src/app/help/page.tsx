import Link from "next/link";
import { ArrowRight, BookOpen, CircleHelp, LockKeyhole, MessageCircle } from "lucide-react";
import SiteHeader from "@/components/site-header";
import PublicFooter from "@/components/public-footer";
const topics=[
 {title:"Getting started",text:"Create an account, sign in and open your website workspace.",icon:BookOpen},
 {title:"Your account",text:"Use the email address and password connected to your SmartWeb Studio account.",icon:LockKeyhole},
 {title:"Building a website",text:"Add content, adjust the design and preview your changes before publishing.",icon:CircleHelp},
 {title:"Contact and messages",text:"Published websites can collect visitor messages through the available contact form.",icon:MessageCircle},
];
export default function HelpPage(){return <main className="public-shell"><SiteHeader/>
 <section className="public-page-hero section-wrap"><span className="public-eyebrow">HELP CENTRE</span><h1>Need a hand?<br/><span>Start here.</span></h1><p>Quick guidance for the main parts of SmartWeb Studio.</p></section>
 <section className="public-info-grid section-wrap">{topics.map(({title,text,icon:Icon},index)=><article className="public-info-card" key={title}><span className="public-info-index">0{index+1}</span><span className="public-info-icon"><Icon size={23}/></span><h2>{title}</h2><p>{text}</p></article>)}</section>
 <section className="public-help-note section-wrap"><h2>Still need help?</h2><p>Use the contact details provided by the SmartWeb Studio site owner or administrator. No support email or phone number is published here yet.</p><Link href="/signup">Open your account <ArrowRight size={16}/></Link></section>
 <PublicFooter/></main>}
