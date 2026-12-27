"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { makeTemplate, safeSlug, cleanText } from "@/lib/builder";
import type { SiteContent } from "@/types/builder";

async function userOrRedirect() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  return { supabase, user };
}
export async function createWebsite(formData: FormData) {
  const { supabase, user } = await userOrRedirect();
  const name = cleanText(formData.get("name"),80) || "My website";
  const template = String(formData.get("template") || "business") as "portfolio"|"business"|"landing";
  if (!["portfolio","business","landing"].includes(template)) throw new Error("Invalid template");
  const base = safeSlug(name);
  const slug = base + "-" + crypto.randomUUID().slice(0,5);
  const { data, error } = await supabase.from("websites").insert({
    user_id:user.id,name,slug,template,status:"draft",content:makeTemplate(template)
  }).select("id").single();
  if (error) throw new Error(error.message);
  redirect("/editor/" + data.id);
}
export async function renameWebsite(formData: FormData) {
  const { supabase } = await userOrRedirect();
  const id = String(formData.get("id") || "");
  const name = cleanText(formData.get("name"),80);
  if (!id || !name) return;
  const { error } = await supabase.from("websites").update({name,updated_at:new Date().toISOString()}).eq("id",id);
  if (error) throw new Error(error.message);
  revalidatePath("/dashboard");
}
export async function duplicateWebsite(formData: FormData) {
  const { supabase,user } = await userOrRedirect();
  const id = String(formData.get("id") || "");
  const { data: source,error: readError } = await supabase.from("websites").select("*").eq("id",id).eq("user_id",user.id).single();
  if (readError || !source) throw new Error("Website not found");
  const { data,error } = await supabase.from("websites").insert({
    user_id:user.id,name:source.name+" (Copy)",slug:safeSlug(source.name)+"-"+crypto.randomUUID().slice(0,6),
    template:source.template,status:"draft",content:source.content
  }).select("id").single();
  if (error) throw new Error(error.message);
  redirect("/editor/"+data.id);
}
export async function deleteWebsite(formData: FormData) {
  const { supabase } = await userOrRedirect();
  const id = String(formData.get("id") || "");
  const { error } = await supabase.from("websites").delete().eq("id",id);
  if (error) throw new Error(error.message);
  revalidatePath("/dashboard");
}
export async function saveWebsite(id: string, content: SiteContent) {
  const { supabase,user } = await userOrRedirect();
  if (!id || !content || !Array.isArray(content.blocks) || content.blocks.length > 80) throw new Error("Invalid website content");
  const safeContent: SiteContent = {
    theme: {
      background: /^#[0-9a-f]{6}$/i.test(content.theme?.background || "") ? content.theme.background : "#ffffff",
      foreground: /^#[0-9a-f]{6}$/i.test(content.theme?.foreground || "") ? content.theme.foreground : "#111827",
      accent: /^#[0-9a-f]{6}$/i.test(content.theme?.accent || "") ? content.theme.accent : "#5b8068",
      font: ["Arial","Georgia","Verdana","Tahoma","Trebuchet MS"].includes(content.theme?.font) ? content.theme.font : "Arial"
    },
    blocks: content.blocks.map((b) => ({
      id: String(b.id).slice(0,80),
      type: ["header","text","image","button","gallery","contact","footer"].includes(b.type) ? b.type : "text",
      content: Object.fromEntries(Object.entries(b.content || {}).slice(0,20).map(([k,v]) => [k,cleanText(v,3000)]))
    }))
  };
  const { error } = await supabase.from("websites").update({content:safeContent,updated_at:new Date().toISOString()}).eq("id",id).eq("user_id",user.id);
  if (error) throw new Error(error.message);
  revalidatePath("/dashboard");
}
export async function publishWebsite(id: string) {
  const { supabase,user } = await userOrRedirect();
  const { data,error } = await supabase.from("websites").update({status:"published",published_at:new Date().toISOString(),updated_at:new Date().toISOString()}).eq("id",id).eq("user_id",user.id).select("slug").single();
  if (error || !data) throw new Error(error?.message || "Could not publish website");
  const { data: profile } = await supabase.from("profiles").select("username").eq("id",user.id).single();
  revalidatePath("/dashboard");
  return { url: "/site/"+(profile?.username || user.id)+"/"+data.slug };
}