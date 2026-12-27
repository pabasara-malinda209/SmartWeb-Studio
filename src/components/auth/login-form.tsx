"use client";

import { useActionState } from "react";
import { signIn, type AuthState } from "@/app/(auth)/actions";

const initialState: AuthState = {};

export function LoginForm() {
  const [state, action, pending] = useActionState(signIn, initialState);
  return (
    <form action={action} className="auth-form">
      <label>Gmail address<input name="email" type="email" autoComplete="email" placeholder="you@gmail.com" pattern="^[a-zA-Z0-9._%+-]+@gmail[.]com$" maxLength={254} required /></label>
      <label>Password<input name="password" type="password" autoComplete="current-password" placeholder="ඔබගේ Password එක" maxLength={72} required /></label>
      {state.error && <p className="auth-message error" role="alert">{state.error}</p>}
      <button type="submit" disabled={pending}>{pending ? "Logging in..." : "Log in to SmartWeb Studio"}</button>
    </form>
  );
}
