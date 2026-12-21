import { siteConfig } from "../data/siteConfig";

export function About() {
  const a = siteConfig.about;
  return (
    <section className="about section-pad" id="about">
      <div className="section-index"><span>01 / INTRODUCTION</span><span>POINT OF VIEW</span></div>
      <div className="about-grid">
        <div className="about-heading">
          <p className="eyebrow">THE PRACTICE</p>
          <h2>{a.headline}<em> A way of seeing.</em></h2>
          <p className="about-role">WRITER · FILMMAKER · RESEARCHER</p>
        </div>
        <div className="about-copy">
          {a.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
          <div className="pillars">{a.pillars.map(([number, title, description]) => (
            <div key={number}><span>{number}</span><div><b>{title}</b><p>{description}</p></div></div>
          ))}</div>
          <div className="about-social"><span className="eyebrow">ELSEWHERE</span><div className="social-links">
            <a href={siteConfig.social.instagram} target="_blank" rel="noreferrer">Instagram ↗</a>
            <a href={siteConfig.social.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
            <a href={siteConfig.social.x} target="_blank" rel="noreferrer">X ↗</a>
          </div></div>
        </div>
      </div>
    </section>
  );
}
