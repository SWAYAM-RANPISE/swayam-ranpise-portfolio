import { siteConfig } from "../data/siteConfig";
export function Hero({ count, onExplore }) {
 return <section className="hero" id="top">
   <div className="hero-grain" aria-hidden="true"/>
   <div className="hero-meta"><span>INDEPENDENT WRITER & FILMMAKER</span><span>PUNE, INDIA <i>·</i> PORTFOLIO / 2026</span></div>
   <div className="hero-content">
    <div className="hero-copy"><p className="eyebrow">RESEARCH / WRITING / DIRECTION</p>
      <h1>Stories of<br/><em>people,</em> power<br/>& systems<span className="hero-period">.</span></h1>
      <p className="hero-intro">{siteConfig.openingStatement}</p>
      <button className="text-link" onClick={onExplore}>EXPLORE THE ARCHIVE <span>↘</span></button>
    </div>
    <div className="hero-art" aria-label="Abstract cinematic frame">
      <div className="art-window"><div className="art-light"/></div><div className="art-shadow"/>
      <div className="art-caption"><span>FIG. 01</span><span>THE OBSERVER / THE STORY</span></div>
      <div className="art-index">SR<span>®</span></div>
    </div>
   </div>
   <div className="hero-foot"><span>DOCUMENTARY · EDITORIAL · CINEMA</span><span>{String(count).padStart(2,"0")} WORKS IN THE ARCHIVE</span><span>SCROLL TO DISCOVER ↓</span></div>
 </section>;
}
