import { useMemo } from "react";
import { archiveConfig } from "../data/archive";
import { VisualPlate } from "./VisualPlate";

const disciplines = [
  { id: "youtube", number: "01", title: "YouTube documentary scripts", short: "DOCUMENTARY", kind: "documentary", description: "Research-led stories about power, business, technology, history and society.", count: 21 },
  { id: "brand", number: "02", title: "Brand advertising", short: "CAMPAIGNS", kind: "brand", description: "Commercial concepts built around human insight, visual ideas and narrative.", count: 7 },
  { id: "editorial", number: "03", title: "Editorial articles", short: "EDITORIAL", kind: "editorial", description: "Long-form essays and cultural analysis in English and Marathi.", count: 10 },
  { id: "film", number: "04", title: "Film scripts", short: "SCREENWRITING", kind: "film", description: "Original feature-film and short-film concepts for the screen.", count: 4 }
];

export function SelectedWork({ items }) {
  const cards = useMemo(() => disciplines.map(d => {
    const works = items.filter(w => d.kind === "film" ? w.kind === "feature-film" || w.kind === "short-film" : w.kind === d.kind);
    return { ...d, works, count: works.length, cover: works[0] };
  }), [items]);
  const base = import.meta.env.BASE_URL;
  const go = id => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  return <section className="work section-pad" id="work">
    <div className="section-index"><span>02 / SELECTED WORK</span><span>FOUR CREATIVE DISCIPLINES / {items.length} WORKS</span></div>
    <div className="work-heading"><h2>Selected<br/><em>work.</em></h2><p>Four disciplines. Forty-four pieces of original writing. Explore the work by format, language and audience.</p></div>
    <div className="discipline-cards">
      {cards.map(card => <button className="discipline-card" key={card.id} onClick={() => go(card.id)}>
        <div className="discipline-card-visual">
          <VisualPlate src={card.cover ? (archiveConfig.boardById[card.cover.id] ? base + archiveConfig.boardById[card.cover.id] : archiveConfig.imageById[card.cover.id]) : null} title={card.title}/>
          <span className="discipline-card-index">{card.number}</span>
          <span className="discipline-card-count">{String(card.count).padStart(2,"0")} WORKS</span>
        </div>
        <div className="discipline-card-copy"><span>{card.short}</span><h3>{card.title}</h3><p>{card.description}</p><b>EXPLORE SECTION ↗</b></div>
      </button>)}
    </div>
  </section>;
}
