import type { SiteContent, SiteBlock } from "@/types/builder";

const block = (type: SiteBlock["type"], content: Record<string,string>): SiteBlock => ({
  id: crypto.randomUUID(), type, content
});
export function makeTemplate(template: "portfolio" | "business" | "landing"): SiteContent {
  const common = { background: "#f7f7f2", foreground: "#17251f", accent: "#5b8068", font: "Arial" };
  if (template === "portfolio") return { theme: common, blocks: [
    block("header",{brand:"Alex Morgan",links:"Work · About · Contact"}),
    block("text",{eyebrow:"DESIGNER & CREATIVE",title:"Making digital things feel human.",body:"I help ambitious teams turn complex ideas into clear, memorable digital experiences."}),
    block("gallery",{title:"Selected work",images:"https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=900,https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900,https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900"}),
    block("contact",{title:"Have a project in mind?",email:"hello@example.com"})
  ]};
  if (template === "landing") return { theme: {...common,background:"#101827",foreground:"#f8fafc",accent:"#b6ef75"}, blocks: [
    block("header",{brand:"LaunchKit",links:"Features · Pricing · Contact"}),
    block("text",{eyebrow:"A BETTER WAY TO WORK",title:"Bring your next big idea to life.",body:"A simple, focused platform to help your team do its best work. Start building today."}),
    block("button",{label:"Get started",url:"#contact"}),
    block("gallery",{title:"Built for momentum",images:"https://images.unsplash.com/photo-1551434678-e076c223a692?w=900,https://images.unsplash.com/photo-1553877522-43269d4ea984?w=900"})
  ]};
  return { theme: common, blocks: [
    block("header",{brand:"North & Co.",links:"Home · Services · About · Contact"}),
    block("text",{eyebrow:"THOUGHTFUL SERVICE. REAL RESULTS.",title:"A business built around you.",body:"We help people and businesses move forward with thoughtful service, trusted expertise and a personal touch."}),
    block("image",{url:"https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1400",alt:"Bright modern workspace"}),
    block("gallery",{title:"What we do",images:"https://images.unsplash.com/photo-1497366216548-37526070297c?w=900,https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=900"}),
    block("contact",{title:"Let's talk about your next step",email:"hello@example.com"})
  ]};
}
export function safeSlug(value: string) {
  return value.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,48) || "my-website";
}
export function cleanText(value: unknown, max = 2000): string {
  return String(value ?? "").replace(/[<>]/g,"").trim().slice(0,max);
}
export function safeImageUrl(value: string): string {
  try { const url = new URL(value); return ["https:","http:"].includes(url.protocol) ? url.toString() : ""; } catch { return ""; }
}