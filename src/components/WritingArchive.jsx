import { useMemo, useState } from "react";
export function WritingArchive({ items, onOpen }) {
 const [query,setQuery]=useState("");
 const writings=useMemo(()=>items.filter(w=>w.kind==="editorial"),[items]);
 const shown=writings.filter(w=>(w.title+" "+(w.section||"")).toLowerCase().includes(query.toLowerCase()));
 return <section className="writing section-pad" id="writing"><div className="section-index"><span>04 / WRITING ARCHIVE</span><span>ESSAYS / IDEAS / NOTES</span></div><div className="writing-heading"><h2>Thoughts in<br/><em>long form.</em></h2><label className="writing-search"><span>FIND A SUBJECT</span><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search writing…"/></label></div>
  <div className="writing-list">{shown.map((w,i)=><button key={w.id} onClick={()=>onOpen(w.id)}><span>{String(i+1).padStart(2,"0")} / {w.section||"EDITORIAL"}</span><div><h3>{w.title}</h3><p>Open the manuscript to read the full piece.</p></div><b>↗</b></button>)}{!shown.length&&<p className="empty-state">No writing matches that search.</p>}</div>
 </section>;
}
