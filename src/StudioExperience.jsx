import React,{useEffect,useMemo,useState} from "react";
import DOMPurify from "dompurify";
import {marked} from "marked";
import "./studio-experience.css";

const BASE=import.meta.env.BASE_URL;
const BOARDS={
"42bafc9a1d098113a384e0e97fe00e5e":"storyboards/youtube/english/NVIDIA%20RISE.jpeg",
"42bafc9a1d0981ec948acb8c305e2cd0":"storyboards/youtube/english/NVIDIA%20LEAK.jpeg",
"42bafc9a1d098184b374ed2da0945d14":"storyboards/youtube/english/Balckrock.jpeg",
"42bafc9a1d0981efae59faa189a2c6fe":"storyboards/youtube/english/WEWORK.jpeg",
"42bafc9a1d098182a328c7dc11cee786":"storyboards/youtube/english/LONELINESS.jpeg",
"42bafc9a1d0981ccba03c241e6d81d9d":"storyboards/youtube/english/UPI.jpeg",
"42bafc9a1d098154b458d6601fa44da6":"storyboards/youtube/english/UK.jpeg",
"42bafc9a1d098167a979e30c5eec9aa5":"storyboards/youtube/english/ATTENSION%20ECONOMY.jpeg",
"42bafc9a1d0981e4b062c695e8367530":"storyboards/youtube/english/THE%20HUNT.jpeg",
"42bafc9a1d09812fa555d5f5ffef2b01":"storyboards/youtube/english/USA.jpeg",
"42bafc9a1d09812c80f9c6470458799c":"storyboards/youtube/english/STASI.jpeg",
"42bafc9a1d098111ae32ce550b56a7bd":"storyboards/youtube/Hinglish/RAW.jpeg",
"42bafc9a1d0981cf9ac9db395035f672":"storyboards/youtube/Hinglish/VIJAY%20.jpeg",
"42bafc9a1d09818ab296e18324424875":"storyboards/youtube/Hinglish/SRK.jpeg",
"42bafc9a1d0981038387f9b9e73a260c":"storyboards/youtube/Hinglish/INDIA%20GROWTH.jpeg",
"42bafc9a1d0981cab457f6393ca73e06":"storyboards/youtube/Hinglish/Modern%20men.jpeg",
"42bafc9a1d0981718c54c52c69788955":"storyboards/youtube/Hinglish/Nokia.jpeg",
"42bafc9a1d098179b579e240f7b3742a":"storyboards/youtube/Hinglish/AI%20WAR.jpeg",
"42bafc9a1d0981d78791f340cde0eb17":"storyboards/youtube/marathi/NCP%20SP.jpeg",
"42bafc9a1d0981faa20ed9098d218d0a":"storyboards/youtube/marathi/Rohit%20.jpeg",
"42bafc9a1d098113897ad36ecfad9142":"storyboards/youtube/marathi/PUNE.jpeg",
"42cafc9a1d0981c99bb1cfb164b998b2":"storyboards/brands/amul-yeh-apna-hai-colour-storyboard.webp",
"42cafc9a1d0981a0822ddc532d1eac78":"storyboards/brands/02-nerolac-rang-badalte-hain.png",
"42cafc9a1d09813888e6ef0e75673086":"storyboards/brands/zomato-apno-ka-saath-colour-storyboard.webp",
"42cafc9a1d09818f9d4fde40abca1f6d":"storyboards/brands/04-range-rover-sport-the-chase.png",
"42cafc9a1d0981b09483e0384c7269d2":"storyboards/brands/05-apple-big-cinema-small-camera.png",
"42cafc9a1d098150ae05c98c125485b9":"storyboards/brands/06-amazon-the-neighborhood-route.png",
"42cafc9a1d0981bb8a1ffe63c3b9261c":"storyboards/brands/07-durex-a-christmas-surprise.png"
};
const DEPTS=[
{key:"documentary",label:"DOCUMENTARY",desc:"Research-led stories about power, people, business and the systems shaping everyday life.",kind:"documentary"},
{key:"editorial",label:"EDITORIAL",desc:"Arguments, essays and observations with a point of view.",kind:"editorial"},
{key:"brand",label:"BRAND IDEAS",desc:"Campaign concepts, commercial scripts and visual thinking.",kind:"brand"},
{key:"cinema",label:"FILM & SCREEN",desc:"Original feature and short-film worlds developed for the frame.",kind:"film"}
];
const clean=(raw)=>DOMPurify.sanitize(marked.parse(String(raw||"").replace(/<callout\b[^>]*>/gi,"\n\n> ").replace(/<\/callout>/gi,"\n\n").replace(/<table-of-contents\s*\/?>/gi,"").replace(/<page url="[^"]+">([\s\S]*?)<\/page>/gi,"$1"),{gfm:true,breaks:true}),{USE_PROFILES:{html:true},ADD_ATTR:["target","rel","class"]});
function App(){
 const [works,setWorks]=useState([]),[loading,setLoading]=useState(true),[error,setError]=useState(""),[route,setRoute]=useState(location.hash.replace(/^#\/?/,"")), [menu,setMenu]=useState(false),[query,setQuery]=useState(""),[filter,setFilter]=useState("ALL");
 useEffect(()=>{let live=true;const load=async()=>{try{const api=await fetch("/api/works",{headers:{accept:"application/json"}});if(api.ok){const p=await api.json();if(Array.isArray(p.data)&&p.data.length)return p.data}}catch(e){console.info("API unavailable; using archive files.")}const mr=await fetch(BASE+"data/manifest.json");if(!mr.ok)throw Error("The work archive could not be opened.");const manifest=await mr.json();const groups=await Promise.all(manifest.chunks.map(async c=>{const r=await fetch(BASE+c.path);if(!r.ok)throw Error("A work collection could not be loaded.");return r.json()}));const all=groups.flat();if(all.length!==manifest.total)throw Error("Archive integrity check failed.");return all};load().then(data=>{if(live){setWorks(data);setLoading(false)}}).catch(e=>{if(live){setError(e.message);setLoading(false)}});const hash=()=>{setRoute(location.hash.replace(/^#\/?/,""));setMenu(false);window.scrollTo(0,0)};addEventListener("hashchange",hash);return()=>{live=false;removeEventListener("hashchange",hash)}},[]);
 useEffect(()=>{if(typeof window.gtag==="function"){window.gtag("event","page_view",{page_path:location.pathname+location.hash,page_title:document.title})}},[route]);
 const open=(path)=>{setMenu(false);location.hash=path};const home=()=>open("");
 const selected=route.startsWith("work/")?works.find(w=>w.id===route.split("/")[1]):null;
 const dept=DEPTS.find(d=>d.key===route);
 const filtered=useMemo(()=>works.filter(w=>(filter==="ALL"||w.kind===filter||filter==="film"&&String(w.kind).includes("film"))&&(!query||[w.title,w.section,w.market,w.body].some(v=>String(v||"").toLowerCase().includes(query.toLowerCase())))),[works,filter,query]);
 const featured=useMemo(()=>{const preferred=["42cafc9a1d0981c99bb1cfb164b998b2","42bafc9a1d098184b374ed2da0945d14","42cafc9a1d09813888e6ef0e75673086","42bafc9a1d098167a979e30c5eec9aa5","42cafc9a1d0981bb8a1ffe63c3b9261c","42bafc9a1d0981efae59faa189a2c6fe"];return preferred.map(id=>works.find(w=>w.id===id)).filter(Boolean)},[works]);
 useEffect(()=>{document.title=(selected?.title||dept?.label||"Swayam Ranpise — Independent Creative")+" · Swayam Ranpise"},[route,selected,dept]);
 if(loading)return <div className="loading"><span>SR</span><p>LOADING THE GOOD STUFF…</p></div>;
 if(error)return <div className="loading"><span>SR</span><p>{error}</p><button onClick={()=>location.reload()}>TRY AGAIN</button></div>;
 return <div className="studio">
  <header className="nav"><a className="wordmark" href="#" onClick={home}><b>SR<span>®</span></b><small>INDEPENDENT CREATIVE<br/>PUNE, INDIA</small></a><div className="nav-right"><span className="availability"><i/> OPEN FOR SELECT PROJECTS</span><button className="menu-button" onClick={()=>setMenu(!menu)}>{menu?"CLOSE −":"MENU +"}</button></div></header>
  {menu&&<div className="menu-overlay"><div className="menu-big"><button onClick={home}>HOME <sup>01</sup></button><button onClick={()=>open("work")}>THE WORK <sup>02</sup></button><button onClick={()=>open("about")}>THE THINKING <sup>03</sup></button><button onClick={()=>open("contact")}>SAY HELLO <sup>04</sup></button></div><p>GOOD IDEAS DON'T SIT STILL.</p><span>SWAYAM RANPISE / INDEPENDENT CREATIVE</span></div>}
  {selected?<Project work={selected} all={works} back={()=>open("work")}/>:dept?<Collection dept={dept} works={works} open={open}/>:route==="work"?<Archive works={filtered} filter={filter} setFilter={setFilter} query={query} setQuery={setQuery} open={open}/>:route==="about"?<About/>:route==="contact"?<Contact/>:<Home works={works} featured={featured} open={open}/>}
 </div>
}
function Home({works,featured,open}){
 const [escaped,setEscaped]=useState(false);
 return <main>
  <section className={"hero rupture-hero "+(escaped?"is-escaped":"")}>
   <div className="hero-overline"><span>INDEPENDENT CREATIVE PRACTICE / PUNE, INDIA</span><span>NO TEMPLATE. NO QUIET IDEAS. ↓</span></div>
   <div className="rupture-topline"><span>WRITING × STRATEGY × STORY</span><span>EST. 2026 / STILL FIGURING IT OUT</span></div>
   <div className="rupture-title">
    <h1>THE IDEA<br/>WAS NEVER<br/><em>GOING TO</em><br/><i>BEHAVE.</i></h1>
    <div className="rupture-aside"><span className="rupture-star">✳</span><p>Somewhere between a question and an obsession, an idea gets loose.</p><p className="rupture-aside-small">I write things that make it harder to look away.</p><button onClick={()=>setEscaped(v=>!v)}>{escaped?"TRY TO PUT IT BACK ↗":"LET THE IDEA OUT ↗"}</button></div>
    <div className="rupture-note">WARNING<br/>IDEAS MAY<br/>CAUSE<br/>FEELINGS.</div>
   </div>
   <div className="rupture-reveal" aria-live="polite">{escaped?<><span>WELL. THAT ESCALATED.</span><b>IT'S EVERYWHERE NOW.</b></>:<><span>THIS IS A PORTFOLIO.</span><b>IT JUST DOESN'T KNOW HOW TO SIT STILL.</b></>}</div>
   <div className="hero-collage">
    {featured.slice(0,4).map((w,i)=><button className={"collage-card collage-"+i} key={w.id} onClick={()=>open("work/"+w.id)}>{BOARDS[w.id]?<img src={BASE+BOARDS[w.id]} alt=""/>:<span className="collage-type">{w.title}</span>}<small>{w.kind.toUpperCase()} / 0{i+1}</small></button>)}
    <div className="collage-sticker">NOT<br/>ANOTHER<br/>PORTFOLIO.</div>
   </div>
   <div className="hero-bottom"><span>42 IDEAS. ZERO INTEREST IN PLAYING SAFE.</span><span>MADE IN PUNE. BUILT FOR EVERYWHERE.</span></div>
  </section>
  <ChooseYourRabbitHole works={works} open={open}/>
  <section className="rupture-manifesto"><div className="section-tag">01 / A SMALL DISCLAIMER</div><div className="rupture-manifesto-grid"><p className="manifesto-label">THE SHORT VERSION</p><h2>I'M NOT HERE<br/>TO FILL A <em>GRID.</em><br/>I'M HERE TO<br/>FIND THE <em>THING.</em></h2><div className="manifesto-copy"><span>↳ THE THING THAT MAKES YOU STOP.</span><p>The strange detail. The uncomfortable question. The human truth hiding in plain sight. That's where the work starts. Not with a format. Not with a trend. With something worth saying.</p><button onClick={()=>open("about")}>MEET THE PERSON BEHIND IT ↗</button></div></div></section>
  <section className="work-tease">
   <div className="section-tag"><span>02 / EVIDENCE OF ACTIVITY</span><button onClick={()=>open("work")}>ALL {works.length} PROJECTS ↗</button></div>
   <div className="work-intro"><h2>DON'T TAKE<br/><em>MY WORD.</em></h2><p>Documentaries, brand concepts, essays and screen stories. Different rabbit holes. One recurring habit: following the idea further than is probably sensible.</p></div>
   <div className="feature-grid">{featured.map((w,i)=><button key={w.id} className={"feature feature-"+i} onClick={()=>open("work/"+w.id)}><div className="feature-image">{BOARDS[w.id]?<img src={BASE+BOARDS[w.id]} alt=""/>:<div className="feature-graphic"><span>SR / ORIGINAL</span><b>{w.title}</b></div>}<i>0{i+1} ↗</i></div><div className="feature-meta"><span>{w.kind.toUpperCase()} / {w.section||w.market||"ORIGINAL"}</span><b>{w.title}</b><small>OPEN THE PROJECT ↗</small></div></button>)}</div>
  </section>
  <section className="rupture-interruption"><span>AN UNNECESSARY AMOUNT OF CURIOSITY.</span><b>GOOD.</b><span>DOCUMENTARY ✳ BRAND IDEAS ✳ EDITORIAL ✳ FILM & SCREEN ✳</span></section>
  <section className="services"><div className="section-tag">03 / THE MANY WAYS IN</div><h2>FOUR WAYS<br/>TO <em>MAKE A MARK.</em></h2><div className="service-list">{DEPTS.map((d,i)=><button key={d.key} onClick={()=>open(d.key)}><span>0{i+1}</span><b>{d.label}</b><p>{d.desc}</p><i>↗</i></button>)}</div></section>
  <section className="about-tease"><div className="section-tag">04 / THE HUMAN, NOT THE LOGO</div><div><p className="about-quote">“A good story doesn't just tell you what happened. It changes what you notice next.”</p><div className="about-foot"><span>SWAYAM RANPISE / WRITER & INDEPENDENT CREATIVE</span><button onClick={()=>open("about")}>A LITTLE MORE ABOUT ME ↗</button></div></div></section>
  <Contact/>
 </main>
}

function ChooseYourRabbitHole({works,open}){
 const [path,setPath]=useState("POWER");
 const paths=[
  {id:"POWER",tag:"01 / THE SYSTEMS",title:"WHO REALLY\nPULLS THE STRINGS?",copy:"Power, money, influence and the invisible machinery behind everyday life.",kind:"documentary",accent:"lime"},
  {id:"PEOPLE",tag:"02 / THE HUMAN CONDITION",title:"WHY DO WE\nDO WHAT WE DO?",copy:"Psychology, identity, culture and the contradictions that make us human.",kind:"editorial",accent:"pink"},
  {id:"CULTURE",tag:"03 / THE BIG SCREEN",title:"WHAT IF THE\nWORLD WAS A STORY?",copy:"Brand worlds, cinema, visual narratives and ideas built to be felt.",kind:"brand",accent:"blue"}
 ];
 const active=paths.find(p=>p.id===path);
 const picks=works.filter(w=>w.kind===active.kind).slice(0,3);
 return <section className={"rabbit-hole rabbit-"+active.accent}>
  <div className="rabbit-top"><span>02 / DON'T BROWSE. CHOOSE A RABBIT HOLE.</span><span>THREE CURIOSITIES. ONE VERY RESTLESS MIND.</span></div>
  <div className="rabbit-layout">
   <div className="rabbit-left"><span className="rabbit-eyebrow">WHAT ARE YOU CURIOUS ABOUT?</span><h2>FOLLOW<br/>THE <em>THREAD.</em></h2><p>Every good idea starts somewhere. Pick the question you'd follow at 2 a.m.</p>
    <div className="rabbit-choices">{paths.map((p,i)=><button key={p.id} className={path===p.id?"active":""} onClick={()=>setPath(p.id)}><span>0{i+1}</span><b>{p.id}</b><i>↗</i></button>)}</div>
   </div>
   <div className="rabbit-right" key={active.id}>
    <div className="rabbit-question"><span>{active.tag}</span><h3>{active.title.split("\n").map((line,i)=><React.Fragment key={line}>{i>0&&<br/>}{line}</React.Fragment>)}</h3><p>{active.copy}</p><span className="rabbit-orbit">✳</span></div>
    <div className="rabbit-picks"><div className="rabbit-picks-head"><span>START HERE / SELECTED WORK</span><span>{picks.length.toString().padStart(2,"0")} STORIES</span></div>
     {picks.length?picks.map((w,i)=><button key={w.id} onClick={()=>open("work/"+w.id)}><span>0{i+1}</span><b>{w.title}</b><i>OPEN ↗</i></button>):<p>THIS THREAD IS STILL UNRAVELING. EXPLORE THE FULL INDEX ↗</p>}
     <button className="rabbit-all" onClick={()=>open("work")}>ENTER THE FULL ARCHIVE <span>↗</span></button>
    </div>
   </div>
  </div>
  <div className="rabbit-bottom"><span>YOU'VE BEEN WARNED.</span><b>CURIOSITY IS A TERRIBLE HABIT.</b><span>KEEP GOING ↓</span></div>
 </section>
}
function Archive({works,filter,setFilter,query,setQuery,open}){
 const filters=[["ALL","ALL"],["documentary","DOCUMENTARY"],["editorial","EDITORIAL"],["brand","BRAND"],["film","FILM"]];
 return <main className="archive-page"><div className="page-kicker">THE INDEX / AN UNREASONABLY LARGE FOLDER OF IDEAS</div><h1>THE<br/><em>WORK.</em></h1><p className="archive-intro">Scripts, campaigns, essays and screen stories. Pick a door. See where it goes.</p><div className="archive-tools"><div className="filters">{filters.map(([v,l])=><button className={filter===v?"active":""} key={v} onClick={()=>setFilter(v)}>{l}</button>)}</div><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="FIND SOMETHING…"/></div><div className="archive-count">{works.length} RESULTS / 42 ORIGINAL WORKS</div><div className="archive-list">{works.map((w,i)=><button key={w.id} onClick={()=>open("work/"+w.id)}><span>{String(i+1).padStart(2,"0")}</span><b>{w.title}</b><small>{w.kind.toUpperCase()} / {w.section||w.market||"ORIGINAL"}</small><i>↗</i></button>)}</div></main>
}
function Collection({dept,works,open}){
 const list=works.filter(w=>dept.key==="cinema"?String(w.kind).includes("film"):w.kind===dept.kind);
 return <main className="collection-page"><div className="page-kicker">THE INDEX / COLLECTION</div><h1>{dept.label.split(" ")[0]}<br/><em>{dept.label.split(" ").slice(1).join(" ")||"STORIES."}</em></h1><p className="archive-intro">{dept.desc}</p><div className="collection-grid">{list.map((w,i)=><button key={w.id} onClick={()=>open("work/"+w.id)}><div>{BOARDS[w.id]?<img src={BASE+BOARDS[w.id]} alt=""/>:<b>{w.title}</b>}<span>0{i+1} ↗</span></div><small>{w.kind.toUpperCase()} / {w.section||w.market}</small><strong>{w.title}</strong></button>)}</div></main>
}
function Project({work,all,back}){
 const [progress,setProgress]=useState(0);useEffect(()=>{const fn=()=>{const max=document.documentElement.scrollHeight-innerHeight;setProgress(max>0?scrollY/max*100:0)};addEventListener("scroll",fn,{passive:true});return()=>removeEventListener("scroll",fn)},[]);
 const index=all.findIndex(w=>w.id===work.id);
 return <main className="project-page"><div className="reading-progress"><span style={{width:progress+"%"}}/></div><div className="project-top"><button onClick={back}>← BACK TO THE WORK</button><span>PROJECT {String(index+1).padStart(2,"0")} / {all.length}</span></div><header className="project-heading"><p>{work.kind.toUpperCase()} / {work.section||work.market||"ORIGINAL WORK"}</p><h1>{work.title}</h1><span>AN ORIGINAL WORK BY SWAYAM RANPISE</span></header>{BOARDS[work.id]&&<figure className="project-board"><img src={BASE+BOARDS[work.id]} alt={"Visual development for "+work.title}/><figcaption>VISUAL DEVELOPMENT / STORYBOARD</figcaption></figure>}<article className="project-manuscript" dangerouslySetInnerHTML={{__html:clean(work.body)}}/><div className="project-end"><button onClick={back}>← EXPLORE MORE WORK</button><a href="mailto:swayamranpise.in31@gmail.com?subject=Project%20Enquiry">HAVE A PROJECT IN MIND? LET'S TALK ↗</a></div></main>
}
function About(){return <main className="about-page"><div className="page-kicker">THE THINKING / THE PERSON</div><h1>CURIOUS<br/>BY <em>DEFAULT.</em></h1><div className="about-columns"><p className="about-lead">I'm Swayam Ranpise — an independent writer and creative thinker working across documentary, advertising, editorial and screenwriting.</p><div><p>I like ideas that make you look twice. The kind that begin with a question nobody thought to ask, uncover something worth saying, and find the right form to make it land.</p><p>My process moves between research and instinct, structure and surprise. I care about the detail, the human truth, the line that stays with you after the screen goes dark.</p><p>Based in Pune, India. Open to working with creators, brands, agencies and production teams across geographies.</p></div></div><div className="about-stamp">ASK BETTER<br/>QUESTIONS.<br/>MAKE BETTER<br/>THINGS. ✳</div></main>}
function Contact(){return <section className="contact-section" id="contact"><div className="section-tag">05 / YOUR TURN</div><h2>GOT A GOOD<br/><em>ONE?</em></h2><div className="contact-bottom"><p>A brief, a strange thought, a big ambition, a story that needs telling. I'm listening.</p><div><span>PROJECTS / COLLABORATIONS / GENERAL MISCHIEF</span><a href="mailto:swayamranpise.in31@gmail.com?subject=Let's%20make%20something">LET'S MAKE SOMETHING ↗</a><small>swayamranpise.in31@gmail.com</small></div></div><div className="contact-social"><a href="https://www.linkedin.com/in/ranpise-swayam-31872b219/" target="_blank" rel="noreferrer">LINKEDIN ↗</a><a href="https://www.instagram.com/swayam_ranpise_/?hl=en" target="_blank" rel="noreferrer">INSTAGRAM ↗</a><a href="https://x.com/SWAYAMRANPISE31" target="_blank" rel="noreferrer">X ↗</a><a href="https://substack.com/@swayamwrites" target="_blank" rel="noreferrer">SUBSTACK ↗</a><span>© 2026 SWAYAM RANPISE</span></div></section>}
export default App;
