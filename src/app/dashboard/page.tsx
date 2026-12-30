import { redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { signOut } from "@/app/(auth)/actions";
import { createWebsite, renameWebsite, duplicateWebsite, deleteWebsite } from "./actions";
import { Plus, Globe, Pencil, Copy, Trash2, ExternalLink, LayoutTemplate, Mail } from "lucide-react";
import ConfirmDeleteButton from "@/components/dashboard/confirm-delete-button";

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  if (!user.email_confirmed_at) redirect("/verify?email=" + encodeURIComponent(user.email || ""));
  const { data: sites } = await supabase.from("websites").select("id,name,slug,template,status,updated_at").eq("user_id",user.id).order("updated_at",{ascending:false});
  const { data: profile } = await supabase.from("profiles").select("username").eq("id",user.id).single();
  return <main className="studio-shell">
    <header className="studio-top"><Link href="/" className="studio-logo"><span>✦</span> SmartWeb <b>Studio</b></Link><div className="studio-user"><Link href="/dashboard/messages" className="studio-ghost"><Mail size={14}/> Messages</Link><span>{user.email}</span><form action={signOut}><button className="studio-ghost">Log out</button></form></div></header>
    <section className="studio-content">
      <div className="studio-heading"><div><p className="studio-kicker">YOUR CREATIVE WORKSPACE</p><h1>Websites</h1><p>ඔබගේ websites සියල්ල එකම තැනකින් කළමනාකරණය කරන්න.</p></div><span className="studio-avatar">{(user.email||"U").slice(0,1).toUpperCase()}</span></div>
      <div className="studio-stats"><div><small>Total websites</small><strong>{sites?.length || 0}</strong></div><div><small>Published</small><strong>{sites?.filter(s=>s.status==="published").length || 0}</strong></div><div><small>Drafts</small><strong>{sites?.filter(s=>s.status==="draft").length || 0}</strong></div></div>
      <div className="studio-section-title"><div><h2>Your projects</h2><span>Build something brilliant.</span></div><span className="studio-count">{sites?.length || 0} projects</span></div>
      <div className="studio-grid">
        <Link href="/dashboard/create" className="new-site-card"><div className="new-site-icon"><Plus size={25}/></div><h3>Create a website</h3><p>Template එකක් තෝරා ඔබගේ website එක නිර්මාණය කරන්න.</p><span className="studio-primary"><Plus size={16}/> Create website</span></Link>
        {sites?.map(site=><article className="site-card" key={site.id}><div className={"site-card-art art-"+site.template}><div className="site-art-window"><span/><span/><span/><b>{site.template==="portfolio"?"Your work. Your story.":site.template==="landing"?"Make it happen.":"Welcome to our business."}</b><i>{site.template} template</i></div><span className={"site-status "+site.status}>{site.status}</span></div><div className="site-card-body"><div><h3>{site.name}</h3><p><LayoutTemplate size={13}/> {site.template} · Updated {new Date(site.updated_at).toLocaleDateString()}</p></div><div className="site-card-actions"><Link href={"/editor/"+site.id} className="studio-primary"><Pencil size={14}/> Edit</Link>{site.status==="published"&&<Link href={"/site/"+(profile?.username||user.id)+"/"+site.slug} target="_blank" className="studio-icon" aria-label="Open published site"><ExternalLink size={15}/></Link>}<form action={duplicateWebsite}><input type="hidden" name="id" value={site.id}/><button className="studio-icon" aria-label="Duplicate"><Copy size={15}/></button></form><form action={deleteWebsite}><input type="hidden" name="id" value={site.id}/><ConfirmDeleteButton /></form></div><form action={renameWebsite} className="rename-row"><input type="hidden" name="id" value={site.id}/><input name="name" placeholder="New website name" aria-label="Rename website" maxLength={80}/><button className="studio-ghost"><Pencil size={12}/> Rename</button></form></div></article>)}
      </div>
      {!sites?.length&&<div className="studio-empty"><Globe size={30}/><h3>Your first website starts here</h3><p>වම් පැත්තේ form එකෙන් template එකක් තෝරලා Create website ඔබන්න.</p></div>}
    </section>
  <nav className="studio-bottom-nav" aria-label="Dashboard navigation"><Link className="active" href="/dashboard"><Globe size={18}/>Websites</Link><Link href="/dashboard/create"><Plus size={18}/>Create</Link><Link href="/dashboard/messages"><Mail size={18}/>Messages</Link><Link href="/dashboard/account"><Pencil size={18}/>Account</Link><form action={signOut}><button type="submit"><ExternalLink size={18}/>Log out</button></form></nav>
  </main>;
}