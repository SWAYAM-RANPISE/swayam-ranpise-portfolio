import { useState } from "react";
const links = [["work","Selected work"],["about","About"],["practice","Practice"],["contact","Contact"]];
export function Navigation({ onSearch }) {
  const [open, setOpen] = useState(false);
  return <header className="site-nav">
    <a className="wordmark" href="#top" aria-label="Swayam Ranpise home">SR<span>®</span></a>
    <nav className={open ? "nav-links is-open" : "nav-links"} aria-label="Main navigation">
      {links.map(([id,label],i)=><a key={id} href={`#${id}`} onClick={()=>setOpen(false)}><small>0{i+1}</small>{label}</a>)}
    </nav>
    <div className="nav-actions"><button className="nav-search" onClick={onSearch}>INDEX ↗</button><button className="nav-toggle" onClick={()=>setOpen(v=>!v)} aria-expanded={open}>{open?"CLOSE":"MENU"}</button></div>
  </header>;
}
