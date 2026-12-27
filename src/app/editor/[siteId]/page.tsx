import { notFound,redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import Editor from "@/components/editor/editor";
import type { WebsiteRecord } from "@/types/builder";
export default async function EditorPage({params}:{params:Promise<{siteId:string}>}) {
  const {siteId}=await params;
  const supabase=await createClient();
  const {data:{user}}=await supabase.auth.getUser();
  if(!user) redirect("/login");
  if(!user.email_confirmed_at) redirect("/verify?email=" + encodeURIComponent(user.email || ""));
  const {data,error}=await supabase.from("websites").select("*").eq("id",siteId).eq("user_id",user.id).single();
  if(error||!data) notFound();
  return <Editor website={data as WebsiteRecord}/>;
}
