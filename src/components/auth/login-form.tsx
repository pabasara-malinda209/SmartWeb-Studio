"use client";

import { useActionState } from "react";
import { signIn, type AuthState } from "@/app/(auth)/actions";

const initialState: AuthState = {};

export function LoginForm() {
  const [state, action, pending] = useActionState(signIn, initialState);

  return (
    <form action={action} className="auth-form">
      <label>Email address<input name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></label>
      <label>Password<input name="password" type="password" autoComplete="current-password" placeholder="ඔබගේ Password එක" required /></label>
      {state.error && <p className="auth-message error" role="alert">{state.error}</p>}
      <button type="submit" disabled={pending}>{pending ? "Logging in..." : "Log in to SmartWeb Studio"}</button>
    </form>
  );
}
