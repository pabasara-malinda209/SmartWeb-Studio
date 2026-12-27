"use client";

import { useActionState, useEffect, useState } from "react";
import { resendSignupCode, verifySignup, type AuthState } from "@/app/(auth)/actions";

const initialState: AuthState = {};

export function VerifyForm({ initialEmail }: { initialEmail: string }) {
  const [state, action, pending] = useActionState(verifySignup, initialState);
  const [email, setEmail] = useState(initialEmail);
  const [cooldown, setCooldown] = useState(60);
  const [resending, setResending] = useState(false);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = window.setTimeout(() => setCooldown((value) => Math.max(0, value - 1)), 1000);
    return () => window.clearTimeout(timer);
  }, [cooldown]);

  async function handleResend() {
    if (cooldown > 0 || resending) return;
    setResending(true);
    setNotice("");
    const result = await resendSignupCode(email);
    setNotice(result.success
      ? "මෙම Gmail එකට තහවුරු නොකළ account එකක් තිබේ නම් code එක යැවීමට ඉල්ලීම ලැබුණා. Inbox සහ Spam පරීක්ෂා කරන්න."
      : "දැනට code එක යැවිය නොහැක. Email එක පරීක්ෂා කර පසුව උත්සාහ කරන්න.");
    setCooldown(60);
    setResending(false);
  }

  return (
    <div className="auth-form">
      <form action={action} className="auth-form">
        <label>Gmail address<input name="email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" pattern="^[a-zA-Z0-9._%+-]+@gmail[.]com$" maxLength={254} required /></label>
        <label>6-digit verification code<input name="token" type="text" inputMode="numeric" autoComplete="one-time-code" placeholder="000000" pattern="[0-9]{6}" minLength={6} maxLength={6} required /></label>
        <small className="auth-hint">ඔබගේ Gmail Inbox එකට ලැබුණු ඉලක්කම් 6ක code එක ඇතුළත් කරන්න.</small>
        {state.error && <p className="auth-message error" role="alert">{state.error}</p>}
        <button type="submit" disabled={pending}>{pending ? "Verifying..." : "Verify email"}</button>
      </form>
      {notice && <p className="auth-message success" role="status">{notice}</p>}
      <button type="button" className="studio-ghost" onClick={handleResend} disabled={cooldown > 0 || resending}>
        {resending ? "Sending..." : cooldown > 0 ? "Resend code in " + cooldown + "s" : "Resend code"}
      </button>
    </div>
  );
}
