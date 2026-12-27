import Link from "next/link";
import { redirect } from "next/navigation";
import { VerifyForm } from "@/components/auth/verify-form";

export default async function VerifyPage({ searchParams }: { searchParams: Promise<{ email?: string }> }) {
  const { email = "" } = await searchParams;
  if (!email) redirect("/signup");
  return (
    <main className="auth-shell">
      <section className="auth-card">
        <Link href="/" className="auth-brand">✦ smartweb<span>studio</span></Link>
        <p className="auth-eyebrow">EMAIL VERIFICATION</p>
        <h1>Check your Gmail.</h1>
        <p className="auth-subtitle">ඔබගේ Gmail ලිපිනය තහවුරු කිරීමට අප යැවූ ඉලක්කම් 6ක code එක ඇතුළත් කරන්න.</p>
        <VerifyForm initialEmail={email} />
        <p className="auth-switch">Code එක ලැබුණේ නැද්ද? Spam folder එකත් පරීක්ෂා කරන්න. <Link href="/signup">නැවත Signup</Link></p>
      </section>
    </main>
  );
}
