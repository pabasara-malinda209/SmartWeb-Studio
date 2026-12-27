import Link from "next/link";
import { LoginForm } from "@/components/auth/login-form";

export default function LoginPage() {
  return (
    <main className="auth-shell">
      <section className="auth-card">
        <Link href="/" className="auth-brand">✦ smartweb<span>studio</span></Link>
        <p className="auth-eyebrow">WELCOME BACK</p>
        <h1>Log in to your studio.</h1>
        <p className="auth-subtitle">ඔබගේ Websites නැවත කළමනාකරණය කරන්න.</p>
        <LoginForm />
        <p className="auth-switch">අලුත් සාමාජිකයෙක්ද? <Link href="/signup">Account එකක් සාදන්න</Link></p>
      </section>
    </main>
  );
}
