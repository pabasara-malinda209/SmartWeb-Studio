import Link from "next/link";
import { SignupForm } from "@/components/auth/signup-form";

export default function SignupPage() {
  return (
    <main className="auth-shell">
      <section className="auth-card">
        <Link href="/" className="auth-brand">✦ smartweb<span>studio</span></Link>
        <p className="auth-eyebrow">START BUILDING</p>
        <h1>Create your account.</h1>
        <p className="auth-subtitle">ඔබගේ පළමු Website එක හදන්න අදම පටන් ගන්න.</p>
        <SignupForm />
        <p className="auth-switch">දැනටමත් Account එකක් තිබෙනවාද? <Link href="/login">Login වෙන්න</Link></p>
      </section>
    </main>
  );
}
