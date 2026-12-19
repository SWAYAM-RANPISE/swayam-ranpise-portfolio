import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { siteConfig } from "./data/siteConfig";
import { loadArchive } from "./data/archive";
import { Navigation } from "./components/Navigation";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { SelectedWork } from "./components/SelectedWork";
import { ProjectDetail } from "./components/ProjectDetail";
import { FilmArchive } from "./components/FilmArchive";
import { WritingArchive } from "./components/WritingArchive";
import { Capabilities } from "./components/Capabilities";
import { ContactFooter } from "./components/ContactFooter";
import "./darkroom.css";
function ArchiveSearch({items,onClose,onOpen}) {
 const [q,setQ]=useState("");
 useEffect(()=>{const k=e=>e.key==="Escape"&&onClose();addEventListener("keydown",k);const old=document.body.style.overflow;document.body.style.overflow="hidden";return()=>{removeEventListener("keydown",k);document.body.style.overflow=old}},[onClose]);
 const matches=items.filter(w=>(w.title+" "+w.kind+" "+(w.section||"")+" "+(w.body||"")).toLowerCase().includes(q.toLowerCase())).slice(0,30);
 return <motion.div className="search-overlay" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onMouseDown={e=>e.target===e.currentTarget&&onClose()}><section><button className="search-close" onClick={onClose}>CLOSE ×</button><span className="eyebrow">THE COMPLETE ARCHIVE / {items.length} WORKS</span><input autoFocus value={q} onChange={e=>setQ(e.target.value)} placeholder="A title, subject or idea…"/><div className="search-results">{matches.map((w,i)=><button key={w.id} onClick={()=>onOpen(w.id)}><small>{String(i+1).padStart(2,"0")} / {w.kind.toUpperCase()}</small><b>{w.title}</b><span>↗</span></button>)}</div></section></motion.div>;
}
export default function App(){
 const [items,setItems]=useState([]),[loading,setLoading]=useState(true),[error,setError]=useState(""),[active,setActive]=useState(null),[search,setSearch]=useState(false);
 useEffect(()=>{let live=true;loadArchive(import.meta.env.BASE_URL).then(data=>{if(live){setItems(data);setLoading(false)}}).catch(e=>{if(live){setError(e.message);setLoading(false)}});return()=>{live=false}},[]);
 const open=useCallback(id=>{setSearch(false);setActive(id);history.replaceState(null,"", "#work/"+id);window.scrollTo({top:0,behavior:"instant"})},[]);
 const close=useCallback(()=>{setActive(null);history.replaceState(null,"",location.pathname+location.search);},[]);
 const selected=items.find(w=>w.id===active);
 useEffect(()=>{document.title=selected?selected.title+" — "+siteConfig.name:siteConfig.name+" — Writer & Filmmaker"},[selected]);
 if(loading)return <div className="boot-screen"><b>SR<span>®</span></b><p>DEVELOPING THE ARCHIVE</p><i/></div>;
 if(error)return <div className="boot-screen"><b>ARCHIVE UNAVAILABLE</b><p>{error}</p><button onClick={()=>location.reload()}>RETRY ↻</button></div>;
 return <MotionConfig reducedMotion="user"><div className="portfolio-shell">
  <AnimatePresence mode="wait">{selected?<ProjectDetail key={selected.id} work={selected} items={items} onClose={close} onNavigate={open}/>:<motion.main key="home" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}><Navigation onSearch={()=>setSearch(true)}/><Hero count={items.length} onExplore={()=>document.getElementById("work")?.scrollIntoView({behavior:"smooth"})}/><About/><SelectedWork items={items} onOpen={open}/><FilmArchive items={items} onOpen={open}/><WritingArchive items={items} onOpen={open}/><Capabilities/><ContactFooter/></motion.main>}</AnimatePresence>
  <AnimatePresence>{search&&<ArchiveSearch items={items} onClose={()=>setSearch(false)} onOpen={open}/>}</AnimatePresence>
 </div></MotionConfig>;
}
