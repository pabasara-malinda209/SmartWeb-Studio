"use client";
import Link from "next/link";
import { AlertTriangle } from "lucide-react";
export default function GlobalError({reset}:{error:Error & {digest?:string};reset:()=>void}){return <html lang="si"><body className="public-error-body"><main className="public-message public-error-message">
 <span className="public-info-icon"><AlertTriangle size={23}/></span><span className="public-eyebrow">SOMETHING WENT WRONG</span><h1>Please try<br/><span>again.</span></h1><p>An unexpected error stopped this page from loading.</p>
 <div className="public-error-actions"><button className="site-start-button" type="button" onClick={()=>reset()}>Try again</button><Link href="/">Back to home</Link></div>
 </main></body></html>}
