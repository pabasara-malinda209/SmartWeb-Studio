"use client";

import { useActionState } from "react";
import { signUp, type AuthState } from "@/app/(auth)/actions";

const initialState: AuthState = {};

export function SignupForm() {
  const [state, action, pending] = useActionState(signUp, initialState);

  return (
    <form action={action} className="auth-form">
      <label>Full name<input name="fullName" type="text" autoComplete="name" placeholder="ඔබගේ නම" minLength={2} required /></label>
      <label>Username<input name="username" type="text" autoComplete="username" placeholder="yourname" pattern="[a-z0-9][a-z0-9_-]{2,29}" minLength={3} maxLength={30} required /></label>
      <small className="auth-hint">අකුරු English වලින්, spaces නැතුව ලියන්න.</small>
      <label>Email address<input name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></label>
      <label>Password<input name="password" type="password" autoComplete="new-password" placeholder="අවම අකුරු 8ක්" minLength={8} required /></label>
      {state.error && <p className="auth-message error" role="alert">{state.error}</p>}
      {state.success && <p className="auth-message success" role="status">{state.success}</p>}
      <button type="submit" disabled={pending}>{pending ? "Creating account..." : "Create free account"}</button>
    </form>
  );
}
