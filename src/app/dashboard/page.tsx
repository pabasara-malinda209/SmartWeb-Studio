import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { signOut } from "@/app/(auth)/actions";

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const fullName = user.user_metadata?.full_name || user.email || "Creator";

  return (
    <main className="dashboard-shell">
      <header className="dashboard-topbar">
        <a className="auth-brand" href="/">✦ smartweb<span>studio</span></a>
        <form action={signOut}><button className="logout-button">Log out</button></form>
      </header>
      <section className="dashboard-welcome">
        <p className="auth-eyebrow">YOUR WORKSPACE</p>
        <h1>Welcome, {fullName}.</h1>
        <p>ඔබගේ SmartWeb Studio Account එක සාර්ථකව සම්බන්ධයි.</p>
        <div className="dashboard-next">
          <strong>Authentication සාර්ථකයි</strong>
          <span>ඊළඟ අදියරේදී මෙතැනට Website Dashboard එක එකතු කරනවා.</span>
        </div>
      </section>
    </main>
  );
}
