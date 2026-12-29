"use client";
import { buildCustomCodeDocument } from "@/lib/custom-code";

export default function CustomCodePreview({content,title}:{content:Record<string,string>;title:string}) {
  return <iframe
    className="custom-code-frame"
    title={title}
    srcDoc={buildCustomCodeDocument(content)}
    sandbox="allow-scripts"
    referrerPolicy="no-referrer"
  />;
}
