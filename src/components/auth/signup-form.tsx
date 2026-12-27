"use client";

import { useActionState } from "react";
import { signUp, type AuthState } from "@/app/(auth)/actions";

const initialState: AuthState = {};

export function SignupForm() {
  const [state, action, pending] = useActionState(signUp, initialState);
  return (
    <form action={action} className="auth-form">
      <label>Full name<input name="fullName" type="text" autoComplete="name" placeholder="ඔබගේ නම" minLength={2} maxLength={100} required /></label>
      <label>Username<input name="username" type="text" autoComplete="username" placeholder="yourname" pattern="[a-z0-9][a-z0-9_-]{2,29}" minLength={3} maxLength={30} required /></label>
      <small className="auth-hint">අකුරු English වලින්, spaces නැතුව ලියන්න.</small>
      <label>Gmail address<input name="email" type="email" autoComplete="email" placeholder="you@gmail.com" pattern="^[a-zA-Z0-9._%+-]+@gmail\\.com$" maxLength={254} required /></label>
      <small className="auth-hint">මෙහි භාවිතා කළ හැක්කේ @gmail.com ලිපින පමණයි.</small>
      <label>Password<input name="password" type="password" autoComplete="new-password" placeholder="අවම අකුරු 8ක්" minLength={8} maxLength={72} required /></label>
      {state.error && <p className="auth-message error" role="alert">{state.error}</p>}
      <button type="submit" disabled={pending}>{pending ? "Creating account..." : "Create free account"}</button>
    </form>
  );
}
