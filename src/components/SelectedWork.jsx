import { useMemo, useState } from "react";
import { archiveConfig } from "../data/archive";
import { VisualPlate } from "./VisualPlate";
const filters=[["all","All work"],["documentary","Documentary"],["brand","Brand"],["editorial","Editorial"],["feature-film","Feature films"],["short-film","Short films"]];
export function SelectedWork({ items, onOpen }) {
 const [filter,setFilter]=useState("all"),[layout,setLayout]=useState("grid");
 const shown=useMemo(()=>items.filter(w=>filter==="all"||w.kind===filter),[items,filter]);
 const base=import.meta.env.BASE_URL;
 return <section className="work section-pad" id="work"><div className="section-index"><span>02 / SELECTED WORK</span><span>THE ARCHIVE — {String(shown.length).padStart(2,"0")} ENTRIES</span></div>
  <div className="work-heading"><h2>Selected<br/><em>work.</em></h2><p>Documentaries, campaigns, essays and original screen stories. Each project begins with a question worth following.</p></div>
  <div className="work-toolbar"><div className="work-filters">{filters.map(([v,l])=><button key={v} className={filter===v?"active":""} onClick={()=>setFilter(v)}>{l}</button>)}</div><div className="layout-switch"><button className={layout==="grid"?"active":""} onClick={()=>setLayout("grid")}>GRID</button><button className={layout==="list"?"active":""} onClick={()=>setLayout("list")}>INDEX</button></div></div>
  <div className={`work-grid ${layout==="list"?"work-list":""}`}>{shown.map((w,i)=><button className="work-card" key={w.id} onClick={()=>onOpen(w.id)}>
    <VisualPlate src={archiveConfig.boardById[w.id]?base+archiveConfig.boardById[w.id]:null} title={w.title} className="work-card-plate"/>
    <div className="work-card-meta"><span>{String(i+1).padStart(2,"0")} / {w.kind.replace(/-/g," ").toUpperCase()}</span><span>{w.section||w.market||"ORIGINAL"}</span></div>
    <h3>{w.title}</h3><div className="work-card-bottom"><span>OPEN PROJECT</span><b>↗</b></div>
   </button>)}</div>
 </section>;
}
