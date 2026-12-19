import { useMemo, useState } from "react";
import { archiveConfig } from "../data/archive";
import { VisualPlate } from "./VisualPlate";
export function FilmArchive({ items, onOpen }) {
 const films=useMemo(()=>items.filter(w=>w.kind==="feature-film"||w.kind==="short-film"),[items]);
 const [active,setActive]=useState(films[0]?.id||"");
 const current=films.find(w=>w.id===active)||films[0]; const base=import.meta.env.BASE_URL;
 if(!current)return null;
 return <section className="film section-pad" id="film"><div className="section-index"><span>03 / FILM & SCREEN</span><span>ORIGINAL NARRATIVE</span></div><div className="film-heading"><h2>Stories built<br/>for the <em>screen.</em></h2><p>Original feature and short-film work, presented as part of the developing screen archive.</p></div>
  <div className="film-layout"><div className="film-index">{films.map((f,i)=><button key={f.id} className={active===f.id?"active":""} onClick={()=>setActive(f.id)}><span>REEL {String(i+1).padStart(2,"0")}</span><b>{f.title}</b><small>{f.kind.replace(/-/g," ").toUpperCase()}</small></button>)}</div>
   <div className="film-selected"><VisualPlate src={archiveConfig.boardById[current.id]?base+archiveConfig.boardById[current.id]:null} title={current.title}/><div className="film-selected-copy"><span>{current.kind.replace(/-/g," ").toUpperCase()} / {current.section||"SCREEN ARCHIVE"}</span><h3>{current.title}</h3><p>{current.body?.replace(/<[^>]*>/g," ").replace(/\s+/g," ").slice(0,330)}…</p><button onClick={()=>onOpen(current.id)}>OPEN PROJECT FILE ↗</button></div></div>
  </div></section>;
}
