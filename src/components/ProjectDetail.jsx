import { useEffect, useMemo, useState } from "react";
import DOMPurify from "dompurify";
import { marked } from "marked";
import { archiveConfig } from "../data/archive";
import { VisualPlate } from "./VisualPlate";
const renderBody=s=>DOMPurify.sanitize(marked.parse(String(s||"").replace(/<callout\b[^>]*>/gi,"<blockquote>").replace(/<\/callout>/gi,"</blockquote>").replace(/<table-of-contents\s*\/?>/gi,""),{gfm:true,breaks:true}),{USE_PROFILES:{html:true},ADD_ATTR:["target","rel","class"]});
export function ProjectDetail({ work, items, onClose, onNavigate }) {
 const [zoom,setZoom]=useState(false), base=import.meta.env.BASE_URL;
 const related=useMemo(()=>items.filter(x=>x.kind===work.kind),[items,work.kind]);
 const index=related.findIndex(x=>x.id===work.id),prev=related[index-1],next=related[index+1];
 const src=archiveConfig.boardById[work.id]?base+archiveConfig.boardById[work.id]:(archiveConfig.imageById[work.id]||null);
 useEffect(()=>{const old=document.body.style.overflow;document.body.style.overflow="hidden";const key=e=>{if(e.key==="Escape")zoom?setZoom(false):onClose()};addEventListener("keydown",key);return()=>{document.body.style.overflow=old;removeEventListener("keydown",key)}},[onClose,zoom]);
 return <div className="project-detail"><header className="detail-nav"><button onClick={onClose}>← BACK TO ARCHIVE</button><span>SR® / PROJECT FILE</span><a href={`mailto:swayamranpise.in31@gmail.com?subject=${encodeURIComponent("Project enquiry — "+work.title)}`}>DISCUSS A PROJECT ↗</a></header>
  <section className="detail-hero"><div className="detail-meta"><span>{work.kind.replace(/-/g," ").toUpperCase()} / {work.section||work.market||"ORIGINAL"}</span><span>WRITTEN & DEVELOPED BY SWAYAM RANPISE</span></div><h1>{work.title}</h1><p className="detail-deck">A project from the writing and research archive.</p>{work.kind === "brand" && <p className="speculative-label">INDEPENDENT SPECULATIVE PORTFOLIO CONCEPT · NOT COMMISSIONED OR BRAND-AFFILIATED</p>}<button className="detail-cover" onClick={()=>src&&setZoom(true)}><VisualPlate src={src} title={work.title}/>{src&&<span>VIEW FRAME ↗</span>}</button></section>
  <div className="detail-facts"><div><small>DISCIPLINE</small><b>{work.kind.replace(/-/g," ")}</b></div><div><small>LANGUAGE / MARKET</small><b>{work.section||work.market||"Original work"}</b></div><div><small>AUTHOR</small><b>Swayam Ranpise</b></div><div><small>FORMAT</small><b>Research / Narrative / Script</b></div></div>
  <article className="detail-manuscript"><div className="detail-manuscript-label">THE MANUSCRIPT <span>FULL PROJECT TEXT</span></div><div className="manuscript-body" dangerouslySetInnerHTML={{__html:renderBody(work.body)}}/></article>
  <nav className="detail-pagination"><button disabled={!prev} onClick={()=>prev&&onNavigate(prev.id)}><small>PREVIOUS</small><b>{prev?.title||"—"}</b></button><button onClick={onClose}><small>RETURN TO</small><b>ALL WORK ↗</b></button><button disabled={!next} onClick={()=>next&&onNavigate(next.id)}><small>NEXT</small><b>{next?.title||"—"}</b></button></nav>
  {zoom&&<div className="image-zoom" onClick={()=>setZoom(false)}><button onClick={()=>setZoom(false)}>CLOSE ×</button><img src={src} alt={work.title}/></div>}
 </div>;
}
