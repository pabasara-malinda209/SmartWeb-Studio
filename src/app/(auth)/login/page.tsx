import Link from "next/link";
import { LoginForm } from "@/components/auth/login-form";

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ message?: string }> }) {
  const { message } = await searchParams;
  const statusMessage = message === "confirm-email"
    ? "Email verification සම්පූර්ණ කරලා නැවත Login වෙන්න. Email එකේ link එක පරීක්ෂා කරන්න."
    : message === "logged-out"
      ? "ඔබ සාර්ථකව Log out වුණා."
      : message === "logout-failed"
        ? "Log out කරන්න බැරි වුණා. නැවත උත්සාහ කරන්න."
        : null;
  return (
    <main className="auth-shell">
      <section className="auth-card">
        <Link href="/" className="auth-brand">✦ smartweb<span>studio</span></Link>
        <p className="auth-eyebrow">WELCOME BACK</p>
        <h1>Log in to your studio.</h1>
        <p className="auth-subtitle">ඔබගේ Websites නැවත කළමනාකරණය කරන්න.</p>
        {statusMessage && <p className="auth-message success" role="status">{statusMessage}</p>}
        <LoginForm />
        <p className="auth-switch">අලුත් සාමාජිකයෙක්ද? <Link href="/signup">Account එකක් සාදන්න</Link></p>
      </section>
    </main>
  );
}
