import { siteConfig } from "../data/siteConfig";
export function About() {
 const a=siteConfig.about;
 return <section className="about section-pad" id="about"><div className="section-index"><span>01 / INTRODUCTION</span><span>POINT OF VIEW</span></div>
  <div className="about-grid"><div><p className="eyebrow">THE PRACTICE</p><h2>{a.headline}<em> A way of seeing.</em></h2></div><div className="about-copy">{a.paragraphs.map((p,i)=><p key={i}>{p}</p>)}<div className="pillars">{a.pillars.map(([n,t,d])=><div key={n}><span>{n}</span><div><b>{t}</b><p>{d}</p></div></div>)}</div></div></div>
 </section>;
}
