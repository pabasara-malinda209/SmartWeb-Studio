"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export type AuthState = { error?: string; success?: string };

export async function signIn(_previousState: AuthState, formData: FormData): Promise<AuthState> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");

  if (!email || !/^\S+@\S+\.\S+$/.test(email) || !password) {
    return { error: "නිවැරදි Email සහ Password එක ඇතුළත් කරන්න." };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) return { error: "Login වුණේ නැහැ. Email සහ Password පරීක්ෂා කරන්න." };
  redirect("/dashboard");
}

export async function signUp(_previousState: AuthState, formData: FormData): Promise<AuthState> {
  const fullName = String(formData.get("fullName") ?? "").trim();
  const username = String(formData.get("username") ?? "").trim().toLowerCase();
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");

  if (fullName.length < 2) return { error: "ඔබගේ නම ඇතුළත් කරන්න." };
  if (!/^[a-z0-9][a-z0-9_-]{2,29}$/.test(username)) {
    return { error: "Username එක අකුරු/ඉලක්කම් 3-30 අතර විය යුතුයි." };
  }
  if (!/^\S+@\S+\.\S+$/.test(email)) return { error: "නිවැරදි Email එකක් ඇතුළත් කරන්න." };
  if (password.length < 8) return { error: "Password එක අවම වශයෙන් අකුරු 8ක් විය යුතුයි." };

  const supabase = await createClient();
  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: { full_name: fullName, username }, emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"}/auth/callback` },
  });

  if (error) {
    return { error: error.message.toLowerCase().includes("already") ? "මෙම Email එක දැනටමත් භාවිතා කරලා." : "Account එක සාදන්න බැරි වුණා. තොරතුරු පරීක්ෂා කරන්න." };
  }

  return { success: "Account එක සාර්ථකව සෑදුවා. Email confirmation අවශ්‍ය නම් ඔබගේ Email එක පරීක්ෂා කර Login වෙන්න." };
}

export async function signOut() {
  const supabase = await createClient();
  const { error } = await supabase.auth.signOut();
  if (error) redirect("/login?message=logout-failed");
  redirect("/login?message=logged-out");
}
