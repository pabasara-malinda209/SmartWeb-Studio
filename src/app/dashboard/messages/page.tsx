import { redirect } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Mail, MessageSquare, ExternalLink, Globe, Plus, User, LogOut } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { signOut } from "@/app/(auth)/actions";

export default async function MessagesPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const { data: profile } = await supabase.from("profiles").select("username").eq("id", user.id).single();

  const { data: messages, error } = await supabase
    .from("contact_messages")
    .select("id, sender_name, sender_email, message, created_at, websites!inner(name, slug)")
    .order("created_at", { ascending: false });

  return (
    <main className="studio-shell">
      <header className="studio-top">
        <Link href="/" className="studio-logo"><span>✦</span> SmartWeb <b>Studio</b></Link>
        <div className="studio-user">
          <Link href="/dashboard" className="studio-ghost"><ArrowLeft size={14} /> Websites</Link>
          <span>{user.email}</span>
          <form action={signOut}><button className="studio-ghost">Log out</button></form>
        </div>
      </header>

      <section className="studio-content">
        <div className="studio-heading">
          <div>
            <p className="studio-kicker">INBOX</p>
            <h1>Contact messages</h1>
            <p>ඔබගේ published websites වලින් ලැබුණු පණිවිඩ මෙතැනින් බලන්න.</p>
          </div>
          <span className="studio-avatar"><Mail size={22} /></span>
        </div>

        <div className="studio-section-title">
          <div><h2>All messages</h2><span>{messages?.length ?? 0} messages received</span></div>
          <span className="studio-count">{messages?.length ?? 0} total</span>
        </div>

        {error ? (
          <div className="studio-empty">
            <MessageSquare size={30} />
            <h3>Could not load messages</h3>
            <p>{error.message}</p>
            <p>Supabase හි websites සහ contact_messages migrations run කර තිබේදැයි පරීක්ෂා කරන්න.</p>
          </div>
        ) : !messages?.length ? (
          <div className="studio-empty">
            <Mail size={30} />
            <h3>No messages yet</h3>
            <p>ඔබගේ published website එකේ Contact form එක හරහා එවන පණිවිඩ මෙතැන දිස්වෙයි.</p>
            <Link href="/dashboard" className="studio-primary">Back to websites</Link>
          </div>
        ) : (
          <div style={{ display: "grid", gap: 16 }}>
            {messages.map((item) => {
              const related = item.websites as unknown as { name: string; slug: string } | { name: string; slug: string }[] | null;
              const site = Array.isArray(related) ? related[0] : related;
              return (
                <article key={item.id} className="site-card" style={{ padding: 22, display: "grid", gap: 12 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
                    <div>
                      <h3 style={{ margin: 0 }}>{item.sender_name}</h3>
                      <a href={"mailto:" + item.sender_email} style={{ color: "var(--accent, #8db7ff)", overflowWrap: "anywhere" }}>{item.sender_email}</a>
                    </div>
                    <time dateTime={item.created_at} style={{ opacity: 0.7, fontSize: 13 }}>{new Date(item.created_at).toLocaleString()}</time>
                  </div>
                  <p style={{ margin: 0, whiteSpace: "pre-wrap", overflowWrap: "anywhere", lineHeight: 1.65 }}>{item.message}</p>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap", borderTop: "1px solid var(--line, rgba(127,127,127,.2))", paddingTop: 12 }}>
                    <span style={{ fontSize: 13, opacity: 0.75 }}>Website: {site?.name ?? "Website"}</span>
                    {site?.slug && <Link href={"/site/" + encodeURIComponent(profile?.username || user.id) + "/" + encodeURIComponent(site.slug)} className="studio-ghost"><ExternalLink size={13} /> Open site</Link>}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
      <nav className="studio-bottom-nav" aria-label="Dashboard navigation"><Link href="/dashboard"><Globe size={18}/>Websites</Link><Link href="/dashboard/create"><Plus size={18}/>Create</Link><Link className="active" href="/dashboard/messages"><Mail size={18}/>Messages</Link><Link href="/dashboard/account"><User size={18}/>Account</Link><form action={signOut}><button type="submit"><LogOut size={18}/>Log out</button></form></nav>
    </main>
  );
}
