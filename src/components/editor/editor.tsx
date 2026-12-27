"use client";
import { useState,useTransition, type CSSProperties } from "react";
import Link from "next/link";
import { DndContext, closestCenter, PointerSensor, useSensor, useSensors } from "@dnd-kit/core";
import { SortableContext, useSortable, arrayMove, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { ArrowLeft,Eye,Monitor,Tablet,Smartphone,Save,Globe,Plus,Trash2,GripVertical,Image as ImageIcon } from "lucide-react";
import { saveWebsite,publishWebsite } from "@/app/dashboard/actions";
import type { SiteBlock,SiteContent,WebsiteRecord,BlockType } from "@/types/builder";
import { createClient } from "@/lib/supabase/client";

function SortableBlock({block,active,onSelect}:{block:SiteBlock;active:boolean;onSelect:()=>void}) {
 const {attributes,listeners,setNodeRef,transform,transition}=useSortable({id:block.id});
 return <button ref={setNodeRef} style={{transform:CSS.Transform.toString(transform),transition}} className={"layer-row "+(active?"active":"")} onClick={onSelect} {...attributes}><span {...listeners} className="drag-handle"><GripVertical size={14}/></span><span>{block.type[0].toUpperCase()+block.type.slice(1)}</span></button>;
}
const labels:Record<BlockType,string>={header:"Header",text:"Text section",image:"Image",button:"Button",gallery:"Gallery",contact:"Contact form",footer:"Footer"};
export default function Editor({website}:{website:WebsiteRecord}) {
 const [content,setContent]=useState<SiteContent>(website.content);
 const [active,setActive]=useState(content.blocks[0]?.id||"");
 const [device,setDevice]=useState<"desktop"|"tablet"|"mobile">("desktop");
 const [notice,setNotice]=useState("");
 const [uploading,setUploading]=useState(false);
 const [busy,startTransition]=useTransition();
 const sensors=useSensors(useSensor(PointerSensor,{activationConstraint:{distance:5}}));
 const selected=content.blocks.find(b=>b.id===active);
 const update=(key:string,value:string)=>setContent(c=>({...c,blocks:c.blocks.map(b=>b.id===active?{...b,content:{...b.content,[key]:value}}:b)}));
 const add=(type:BlockType)=>{const b:SiteBlock={id:crypto.randomUUID(),type,content:type==="text"?{eyebrow:"NEW SECTION",title:"Your headline",body:"Write something wonderful."}:type==="image"?{url:"https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1200",alt:"Workspace"}:type==="button"?{label:"Learn more",url:"#"}:type==="gallery"?{title:"Gallery",images:"https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900"}:type==="contact"?{title:"Get in touch",email:"hello@example.com"}:type==="header"?{brand:website.name,links:"Home · About · Contact"}:{text:"Thanks for visiting."}};setContent(c=>({...c,blocks:[...c.blocks,b]}));setActive(b.id);};
 const updateTheme=(key:"background"|"foreground"|"accent"|"font",value:string)=>setContent(c=>({...c,theme:{...c.theme,[key]:value}}));
 const uploadImage=async(file?:File)=>{if(!file||!selected)return;if(!["image/jpeg","image/png","image/webp","image/gif"].includes(file.type)||file.size>5*1024*1024){setNotice("Use JPG, PNG, WEBP or GIF images up to 5 MB.");return;}setUploading(true);setNotice("");try{const supabase=createClient();const cleanName=file.name.toLowerCase().replace(/[^a-z0-9.-]/g,"-");const path=website.user_id+"/"+website.id+"/"+Date.now()+"-"+cleanName;const {error}=await supabase.storage.from("site-media").upload(path,file,{upsert:false,contentType:file.type});if(error)throw error;const {data}=supabase.storage.from("site-media").getPublicUrl(path);if(selected.type==="gallery"){update("images",[selected.content.images,data.publicUrl].filter(Boolean).join(","));}else{update("url",data.publicUrl);}setNotice("Image uploaded successfully. Save your website to keep the changes.");}catch(e){setNotice(e instanceof Error?e.message:"Image upload failed");}finally{setUploading(false);}};
 const save=()=>startTransition(async()=>{try{await saveWebsite(website.id,content);setNotice("Saved successfully");}catch(e){setNotice(e instanceof Error?e.message:"Save failed");}});
 const publish=()=>startTransition(async()=>{try{await saveWebsite(website.id,content);const result=await publishWebsite(website.id);setNotice("Published: "+result.url);}catch(e){setNotice(e instanceof Error?e.message:"Publish failed");}});
 const renderBlock=(b:SiteBlock)=>{const c=b.content;switch(b.type){
 case "header":return <div className="preview-header"><b>{c.brand||website.name}</b><span>{c.links}</span></div>;
 case "text":return <section className="preview-text"><small>{c.eyebrow}</small><h1>{c.title}</h1><p>{c.body}</p></section>;
 case "image":return <img className="preview-image" src={safePreviewUrl(c.url)} alt={c.alt||""}/>;
 case "button":return <div className="preview-button-wrap"><a className="preview-button" href={safeHref(c.url)}>{c.label||"Learn more"} ↗</a></div>;
 case "gallery":return <section className="preview-gallery"><h2>{c.title}</h2><div>{(c.images||"").split(",").filter(Boolean).map((url,i)=><img key={i} src={safePreviewUrl(url.trim())} alt="Gallery item"/>)}</div></section>;
 case "contact":return <section className="preview-contact" id="contact"><h2>{c.title}</h2><p>{c.email}</p><span>Contact us to start a conversation.</span></section>;
 case "footer":return <footer className="preview-footer">{c.text}</footer>;
 }};
 return <main className="editor-shell"><header className="editor-topbar"><Link href="/dashboard" className="editor-back"><ArrowLeft size={17}/> Dashboard</Link><div className="editor-site-title"><b>{website.name}</b><small>Unsaved changes are saved when you press Save</small></div><div className="editor-actions"><button className="editor-save" onClick={save} disabled={busy}><Save size={15}/> Save</button><button className="editor-publish" onClick={publish} disabled={busy}><Globe size={15}/> Publish</button></div></header>
 <div className="editor-workspace"><aside className="editor-panel"><h3>Blocks</h3><p className="editor-help">Drag to reorder · tap to edit</p><div className="block-add-grid">{(Object.keys(labels) as BlockType[]).map(type=><button key={type} onClick={()=>add(type)}><Plus size={13}/>{labels[type]}</button>)}</div><h3 className="layer-heading">Page layers</h3><DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={({active:a,over})=>{if(over&&a.id!==over.id)setContent(c=>{const old=c.blocks.findIndex(b=>b.id===a.id),next=c.blocks.findIndex(b=>b.id===over.id);return {...c,blocks:arrayMove(c.blocks,old,next)}})}}><SortableContext items={content.blocks.map(b=>b.id)} strategy={verticalListSortingStrategy}>{content.blocks.map(b=><SortableBlock key={b.id} block={b} active={active===b.id} onSelect={()=>setActive(b.id)}/>)}</SortableContext></DndContext></aside>
 <section className="editor-stage"><div className="device-toolbar"><button className={device==="desktop"?"chosen":""} onClick={()=>setDevice("desktop")}><Monitor size={16}/> Desktop</button><button className={device==="tablet"?"chosen":""} onClick={()=>setDevice("tablet")}><Tablet size={16}/> Tablet</button><button className={device==="mobile"?"chosen":""} onClick={()=>setDevice("mobile")}><Smartphone size={16}/> Mobile</button><span><Eye size={14}/> Live preview</span></div><div className="preview-outer"><div className={"website-canvas "+device} style={{background:content.theme.background,color:content.theme.foreground,fontFamily:content.theme.font,"--accent":content.theme.accent} as CSSProperties}>{content.blocks.map(b=><div key={b.id} className={"preview-select "+(active===b.id?"is-selected":"")} onClick={()=>setActive(b.id)}>{renderBlock(b)}</div>)}</div></div></section>
 <aside className="properties-panel"><h3>Design settings</h3><label>Background<input type="color" value={content.theme.background} onChange={e=>updateTheme("background",e.target.value)}/></label><label>Text color<input type="color" value={content.theme.foreground} onChange={e=>updateTheme("foreground",e.target.value)}/></label><label>Accent color<input type="color" value={content.theme.accent} onChange={e=>updateTheme("accent",e.target.value)}/></label><label>Font<select value={content.theme.font} onChange={e=>updateTheme("font",e.target.value)}>{["Arial","Georgia","Verdana","Tahoma","Trebuchet MS"].map(f=><option key={f}>{f}</option>)}</select></label>{selected?<><div className="property-divider"/><h3>Edit {selected.type}</h3>{Object.entries(selected.content).map(([key,value])=><label key={key}>{key}<textarea value={value} rows={key==="body"||key==="images"?4:2} onChange={e=>update(key,e.target.value)}/></label>)}{(selected.type==="image"||selected.type==="gallery")&&<label>Upload image (JPG, PNG, WEBP, GIF · max 5 MB)<input type="file" accept="image/jpeg,image/png,image/webp,image/gif" disabled={uploading} onChange={e=>void uploadImage(e.target.files?.[0])}/></label>}<button className="delete-block" onClick={()=>{setContent(c=>({...c,blocks:c.blocks.filter(b=>b.id!==active)}));setActive("");}}><Trash2 size={14}/> Delete block</button></>:<p className="editor-help">Select a block in the canvas or layers to edit its content.</p>}{notice&&<p className="editor-notice">{notice}</p>}</aside></div></main>;
}
function safePreviewUrl(value:string){try{const u=new URL(value);return ["https:","http:"].includes(u.protocol)?u.toString():""}catch{return ""}}
function safeHref(value:string){return /^(https?:|mailto:|#)/i.test(value||"")?value:"#"}
