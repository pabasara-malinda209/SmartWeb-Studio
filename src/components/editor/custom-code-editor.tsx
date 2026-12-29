"use client";
import { useMemo, useState } from "react";
import { getCustomCodeBytes, CUSTOM_CODE_FIELD_LIMIT, CUSTOM_CODE_TOTAL_LIMIT } from "@/lib/custom-code";

type CodeField = "html" | "css" | "js";
const fields: { id: CodeField; label: string }[] = [
  { id: "html", label: "HTML" }, { id: "css", label: "CSS" }, { id: "js", label: "JavaScript" }
];
export default function CustomCodeEditor({content,onChange}:{content:Record<string,string>;onChange:(key:string,value:string)=>void}) {
  const [tab,setTab]=useState<CodeField>("html");
  const [limitMessage,setLimitMessage]=useState("");
  const sizes=useMemo(()=>({html:getCustomCodeBytes(content.html||""),css:getCustomCodeBytes(content.css||""),js:getCustomCodeBytes(content.js||"")}),[content.html,content.css,content.js]);
  const total=sizes.html+sizes.css+sizes.js;
  const tooLarge=total>CUSTOM_CODE_TOTAL_LIMIT||Object.values(sizes).some(size=>size>CUSTOM_CODE_FIELD_LIMIT);
  const labels:Record<CodeField,string>={html:"HTML",css:"CSS",js:"JavaScript"};
  return <div className="custom-code-editor">
    <p className="editor-help">Edit the code below. Changes appear in the isolated Live Preview. Your code cannot access the main website.</p>
    <div className="custom-code-tabs" role="tablist" aria-label="Code language">
      {fields.map(field=><button key={field.id} type="button" role="tab" aria-selected={tab===field.id} aria-pressed={tab===field.id} onClick={()=>setTab(field.id)}>{field.label}</button>)}
    </div>
    <label>{labels[tab]} Code<textarea aria-label={labels[tab]+" code"} value={content[tab]||""} spellCheck={false} autoCapitalize="off" autoCorrect="off" onChange={e=>{const next=e.target.value;const nextBytes=getCustomCodeBytes(next);const nextTotal=total-sizes[tab]+nextBytes;if(nextBytes>CUSTOM_CODE_FIELD_LIMIT||nextTotal>CUSTOM_CODE_TOTAL_LIMIT){setLimitMessage("Code limit reached. Each editor is limited to 50 KB and all code together to 150 KB.");return;}setLimitMessage("");onChange(tab,next);}} /></label>
    <div className="custom-code-meta"><span>HTML {Math.ceil(sizes.html/1024)} KB · CSS {Math.ceil(sizes.css/1024)} KB · JS {Math.ceil(sizes.js/1024)} KB</span><span>{Math.ceil(total/1024)} / 150 KB</span></div>
    {(tooLarge||limitMessage)&&<p className="custom-code-warning" role="alert">{limitMessage||"Code size is over the limit. Keep each editor under 50 KB and the total under 150 KB before saving."}</p>}
    <p className="editor-help">Security: sandboxed iframe · scripts allowed · same-origin access blocked.</p>
  </div>;
}
