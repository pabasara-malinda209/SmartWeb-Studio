import { notFound,redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
export default async function UserSites({params}:{params:Promise<{username:string}>}) {
 const {username}=await params; const supabase=await createClient();
 const {data:profile}=await supabase.from("profiles").select("id").eq("username",username).single();
 if(!profile) notFound();
 const {data}=await supabase.from("websites").select("slug").eq("user_id",profile.id).eq("status","published").order("published_at",{ascending:false}).limit(1).maybeSingle();
 if(!data) notFound();
 redirect("/site/"+username+"/"+data.slug);
}