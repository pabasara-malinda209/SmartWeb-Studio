export type BlockType = "header" | "text" | "image" | "button" | "gallery" | "contact" | "footer" | "customCode";
export type SiteBlock = {
  id: string;
  type: BlockType;
  content: Record<string, string>;
};
export type SiteContent = {
  theme: { background: string; foreground: string; accent: string; font: string };
  blocks: SiteBlock[];
};
export type WebsiteRecord = {
  id: string;
  user_id: string;
  name: string;
  slug: string;
  template: "portfolio" | "business" | "landing";
  status: "draft" | "published";
  content: SiteContent;
  created_at: string;
  updated_at: string;
};