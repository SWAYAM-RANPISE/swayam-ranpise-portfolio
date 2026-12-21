import { useMemo, useState } from "react";
import "./discipline-archive.css";
import { archiveConfig } from "../data/archive";
import { VisualPlate } from "./VisualPlate";

const groups = [
  { id:"youtube", number:"01", title:"YouTube documentary scripts", intro:"Research-led documentary writing, developed for distinct audiences and languages.", kind:["documentary"], sections:[["International English","International English",11],["Indian Hinglish","Indian Hinglish",7],["Indian Marathi","Indian Marathi",3]] },
  { id:"brand", number:"02", title:"Brand advertising", intro:"Independent campaign concepts and commercial storytelling.", kind:["brand"], sections:[["International","International brand",6],["Indian","Indian brand",3]] },
  { id:"editorial", number:"03", title:"Editorial articles", intro:"Published-style long-form thinking, cultural writing and commentary.", kind:["editorial"], sections:[["English","English",5],["Marathi","Marathi",5]] },
  { id:"film", number:"04", title:"Film scripts", intro:"Original screen stories, from feature-film concepts to short-film treatments.", kind:["feature-film","short-film"], sections:[["Feature films","Feature Film",2],["Short films","Short Film",2]] }
];

export function DisciplineArchive({ items, onOpen }) {
  const [query,setQuery]=useState("");
  const filtered = useMemo(() => {
    const q=query.trim().toLowerCase();
    return groups.map(group => ({
      ...group,
      sections: group.sections.map(([label,section,count]) => ({
        label,
        section,
        expected: count,
        works: items.filter(work =>
          group.kind.includes(work.kind) &&
          work.section === section &&
          (!q || work.title.toLowerCase().includes(q) || work.body?.toLowerCase().includes(q))
        )
      }))
    }));
  }, [items, query]);

  return <section className="discipline-archive section-pad" id="archive">
    <div className="section-index"><span>03 / THE COMPLETE ARCHIVE</span><span>44 MANUSCRIPTS / 9 COLLECTIONS</span></div>
    <div className="archive-intro">
      <div><p className="eyebrow">THE WORK, IN FULL</p><h2>Every idea has<br/><em>its own file.</em></h2></div>
      <div><p>Browse the complete collection by discipline and language. Every title opens its own reader with the full manuscript—not an excerpt or summary.</p><label className="archive-search"><span>SEARCH ALL 44 WORKS</span><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search titles or manuscript text…"/></label></div>
    </div>
    <div className="archive-groups">
      {filtered.map(group => <section className="archive-group" id={group.id} key={group.id}>
        <header className="archive-group-heading"><span>{group.number} / DISCIPLINE</span><div><h3>{group.title}</h3><p>{group.intro}</p></div><b>{String(group.sections.reduce((n,s)=>n+s.works.length,0)).padStart(2,"0")}</b></header>
        {group.sections.map(section => <div className="archive-subsection" key={section.section}>
          <div className="archive-subsection-heading"><h4>{section.label}</h4><span>{String(section.works.length).padStart(2,"0")} / {String(section.expected).padStart(2,"0")} WORKS</span></div>
          <div className="archive-work-list">
            {section.works.map((work,index) => <button key={work.id} onClick={()=>onOpen(work.id)}>
              <span>{String(index+1).padStart(2,"0")}</span>
              <VisualPlate className="archive-row-visual" src={archiveConfig.boardById[work.id] ? import.meta.env.BASE_URL + archiveConfig.boardById[work.id] : archiveConfig.imageById[work.id]} title={work.title}/>
              <strong>{work.title}</strong><small>{work.kind.replace(/-/g," ").toUpperCase()}</small><b>↗</b>
            </button>)}
            {!section.works.length && <p className="archive-empty">No matching work in this section.</p>}
          </div>
        </div>)}
      </section>)}
    </div>
  </section>;
}
