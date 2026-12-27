"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export type AuthState = { error?: string };

const isGmail = (email: string) => /^[a-z0-9._%+-]+@gmail\.com$/.test(email);
const readEmail = (value: FormDataEntryValue | null) => String(value ?? "").trim().toLowerCase();

export async function signIn(_previousState: AuthState, formData: FormData): Promise<AuthState> {
  const email = readEmail(formData.get("email"));
  const password = String(formData.get("password") ?? "");
  if (!isGmail(email) || password.length < 1 || password.length > 72) {
    return { error: "Login වුණේ නැහැ. Email සහ Password පරීක්ෂා කරන්න." };
  }
  const supabase = await createClient();
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error || !data.user?.email_confirmed_at) {
    if (data.session) await supabase.auth.signOut();
    return { error: "Login වුණේ නැහැ. Email සහ Password පරීක්ෂා කරන්න." };
  }
  redirect("/dashboard");
}

export async function signUp(_previousState: AuthState, formData: FormData): Promise<AuthState> {
  const fullName = String(formData.get("fullName") ?? "").trim();
  const username = String(formData.get("username") ?? "").trim().toLowerCase();
  const email = readEmail(formData.get("email"));
  const password = String(formData.get("password") ?? "");
  if (fullName.length < 2 || fullName.length > 100) return { error: "ඔබගේ නම නිවැරදිව ඇතුළත් කරන්න." };
  if (!/^[a-z0-9][a-z0-9_-]{2,29}$/.test(username)) return { error: "Username එක අකුරු/ඉලක්කම් 3-30 අතර විය යුතුයි." };
  if (!isGmail(email)) return { error: "Gmail ලිපිනයක් පමණක් භාවිතා කරන්න (@gmail.com)." };
  if (password.length < 8 || password.length > 72) return { error: "Password එක අකුරු 8-72 අතර විය යුතුයි." };
  const supabase = await createClient();
  const { error } = await supabase.auth.signUp({
    email, password, options: { data: { full_name: fullName, username } },
  });
  if (error) return { error: "Account එක සාදන්න බැරි වුණා. තොරතුරු පරීක්ෂා කර නැවත උත්සාහ කරන්න." };
  redirect("/verify?email=" + encodeURIComponent(email));
}

export async function verifySignup(_previousState: AuthState, formData: FormData): Promise<AuthState> {
  const email = readEmail(formData.get("email"));
  const token = String(formData.get("token") ?? "").trim();
  if (!isGmail(email) || !/^\d{6}$/.test(token)) return { error: "Email හෝ verification code එක නිවැරදි නැහැ." };
  const supabase = await createClient();
  const { data, error } = await supabase.auth.verifyOtp({ email, token, type: "email" });
  if (error || !data.user?.email_confirmed_at) return { error: "Verification code එක වැරදියි හෝ කල් ඉකුත් වී ඇත. නැවත උත්සාහ කරන්න." };
  redirect("/dashboard");
}

export async function resendSignupCode(emailValue: string): Promise<{ success: boolean }> {
  const email = String(emailValue ?? "").trim().toLowerCase();
  if (!isGmail(email)) return { success: false };
  const supabase = await createClient();
  const { error } = await supabase.auth.resend({ type: "signup", email });
  return { success: !error };
}

export async function signOut() {
  const supabase = await createClient();
  const { error } = await supabase.auth.signOut();
  if (error) redirect("/login?message=logout-failed");
  redirect("/login?message=logged-out");
}
