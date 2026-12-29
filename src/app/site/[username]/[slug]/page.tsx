import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { createClient } from "@/lib/supabase/server";
import type { SiteContent,SiteBlock } from "@/types/builder";
import PublicContactForm from "@/components/public/contact-form";
import CustomCodePreview from "@/components/editor/custom-code-preview";
function safeUrl(value:string){try{const u=new URL(value);return ["https:","http:"].includes(u.protocol)?u.toString():""}catch{return ""}}
function Block({block,theme,websiteId,sectionId}:{block:SiteBlock;theme:SiteContent["theme"];websiteId:string;sectionId?:string}) {
 const c=block.content;
 switch(block.type){
 case "header":return <header className="public-header"><b>{c.brand}</b><nav aria-label="Main navigation">{(c.links||"Home · About · Contact").split(/[·,|]/).map((label)=>{const text=label.trim();const key=text.toLowerCase();const target=key.includes("home")?"home":key.includes("about")?"about":key.includes("contact")?"contact":null;return target?<a key={text} href={"#"+target}>{text}</a>:<span key={text}>{text}</span>;})}</nav></header>;
 case "text":return <section id={sectionId} className="public-text"><small>{c.eyebrow}</small><h1>{c.title}</h1><p>{c.body}</p></section>;
 case "image":return <img className="public-image" src={safeUrl(c.url)} alt={c.alt||""}/>;
 case "button":return <div className="public-button-wrap"><a href={/^(https?:|mailto:|#)/i.test(c.url||"")?c.url:"#"} className="public-button">{c.label||"Learn more"} ↗</a></div>;
 case "gallery":return <section className="public-gallery"><h2>{c.title}</h2><div>{(c.images||"").split(",").filter(Boolean).map((url,i)=><img key={i} src={safeUrl(url.trim())} alt="Gallery item"/>)}</div></section>;
 case "contact":return <section className="public-contact" id="contact"><h2>{c.title}</h2><PublicContactForm websiteId={websiteId}/></section>;
 case "footer":return <footer className="public-footer">{c.text}</footer>;
 case "customCode":return <CustomCodePreview content={c} title="Custom website content"/>;
 }
}
export default async function PublicSite({params}:{params:Promise<{username:string;slug:string}>}) {
 const {username,slug}=await params;
 const supabase=await createClient();
 const {data:profile}=await supabase.from("profiles").select("id").eq("username",username).single();
 if(!profile) notFound();
 const {data:site}=await supabase.from("websites").select("id,name,content,status").eq("user_id",profile.id).eq("slug",slug).eq("status","published").single();
 if(!site) notFound();
 const content=site.content as SiteContent;
 const firstTextIndex=content.blocks.findIndex((block:SiteBlock)=>block.type==="text");
 return <main id="home" className="public-site" style={{background:content.theme.background,color:content.theme.foreground,fontFamily:content.theme.font,"--accent":content.theme.accent} as CSSProperties}>{content.blocks.map((b:SiteBlock,index:number)=><Block key={b.id} block={b} theme={content.theme} websiteId={site.id} sectionId={index===firstTextIndex?"about":undefined}/>)}</main>;
}