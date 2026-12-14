import React,{useEffect,useMemo,useRef,useState} from "react";
import {animate,createScope,stagger} from "animejs";
import RevealPage from "./animations/RevealPage.jsx";
import CircularText from "./components/CircularText";
import DOMPurify from "dompurify";
import {marked} from "marked";
const BASE=import.meta.env.BASE_URL;
const DEPARTMENTS=[
{key:"documentary",kind:"documentary",name:"The Documentary Room",short:"Documentary",descriptor:"Power, systems, intelligence, business and the stories behind the headlines.",navLabel:"01 / INVESTIGATION",enterLabel:"ENTER ROOM",code:"D-01",intro:"Stories that investigate the machinery behind the world — institutions, intelligence, technology, business and power.",groups:[{slug:"international-english",label:"🌐 International (English) Documentary",field:"section",value:"International English"},{slug:"hinglish-indian",label:"🇮🇳 Hinglish (Indian) Documentary",field:"section",value:"Indian Hinglish"},{slug:"marathi-indian",label:"🇮🇳 Marathi (Indian) Documentary",field:"section",value:"Indian Marathi"}]},
{key:"editorial",kind:"editorial",name:"The Editorial Room",short:"Editorial",descriptor:"Essays, arguments, cultural observations and reported ideas.",navLabel:"02 / OBSERVATION",enterLabel:"OPEN JOURNAL",code:"E-02",intro:"Arguments, observations and essays that examine the ideas shaping people, culture and public life.",groups:[{slug:"international-english",label:"🌐 International (English) Editorial",field:"section",value:"English"},{slug:"marathi-indian",label:"🇮🇳 Marathi (Indian) Editorial",field:"section",value:"Marathi"}]},
{key:"brand",kind:"brand",name:"The Brand Studio",short:"Brand Studio",descriptor:"Campaign thinking, creative concepts and commercial storytelling.",navLabel:"03 / COMMUNICATION",enterLabel:"VIEW CAMPAIGNS",code:"B-03",intro:"Campaign concepts built around human insight, visual storytelling and a clear creative proposition.",groups:[{slug:"international",label:"🌐 International Brand Campaigns",field:"market",value:"International brand"},{slug:"indian",label:"🇮🇳 Indian Brand Campaigns",field:"market",value:"Indian brand"}]},
{key:"feature",kind:"feature-film",name:"The Feature Film Vault",short:"Feature Films",descriptor:"Original feature projects, screenplay worlds and development dossiers.",navLabel:"04 / LONG FORM",enterLabel:"ENTER THE VAULT",code:"F-04",intro:"Feature-length story worlds, screenplays and development projects.",groups:[{slug:"feature-film-projects",label:"Feature Film Projects",field:"section",value:"Feature Film"}]},
{key:"short",kind:"short-film",name:"The Short Film Room",short:"Short Films",descriptor:"Contained stories, visual experiments and independent film treatments.",navLabel:"05 / SHORT FORM",enterLabel:"VIEW FILMS",code:"S-05",intro:"Short-form cinema built on atmosphere, character, tension and visual storytelling.",groups:[{slug:"short-film-projects",label:"Short Film Projects",field:"section",value:"Short Film"}]}
];
const STORYBOARD_ASSETS={
// YouTube documentary storyboards — English
"42bafc9a1d098113a384e0e97fe00e5e":{src:"storyboards/youtube/english/NVIDIA%20RISE.jpeg"},
"42bafc9a1d0981ec948acb8c305e2cd0":{src:"storyboards/youtube/english/NVIDIA%20LEAK.jpeg"},
"42bafc9a1d098184b374ed2da0945d14":{src:"storyboards/youtube/english/Balckrock.jpeg"},
"42bafc9a1d0981efae59faa189a2c6fe":{src:"storyboards/youtube/english/WEWORK.jpeg"},
"42bafc9a1d098182a328c7dc11cee786":{src:"storyboards/youtube/english/LONELINESS.jpeg"},
"42bafc9a1d0981ccba03c241e6d81d9d":{src:"storyboards/youtube/english/UPI.jpeg"},
"42bafc9a1d098154b458d6601fa44da6":{src:"storyboards/youtube/english/UK.jpeg"},
"42bafc9a1d098167a979e30c5eec9aa5":{src:"storyboards/youtube/english/ATTENSION%20ECONOMY.jpeg"},
"42bafc9a1d0981e4b062c695e8367530":{src:"storyboards/youtube/english/THE%20HUNT.jpeg"},
"42bafc9a1d09812fa555d5f5ffef2b01":{src:"storyboards/youtube/english/USA.jpeg"},
"42bafc9a1d09812c80f9c6470458799c":{src:"storyboards/youtube/english/STASI.jpeg"},
// YouTube documentary storyboards — Hinglish
"42bafc9a1d098111ae32ce550b56a7bd":{src:"storyboards/youtube/Hinglish/RAW.jpeg"},
"42bafc9a1d0981cf9ac9db395035f672":{src:"storyboards/youtube/Hinglish/VIJAY%20.jpeg"},
"42bafc9a1d09818ab296e18324424875":{src:"storyboards/youtube/Hinglish/SRK.jpeg"},
"42bafc9a1d0981038387f9b9e73a260c":{src:"storyboards/youtube/Hinglish/INDIA%20GROWTH.jpeg"},
"42bafc9a1d0981cab457f6393ca73e06":{src:"storyboards/youtube/Hinglish/Modern%20men.jpeg"},
"42bafc9a1d0981718c54c52c69788955":{src:"storyboards/youtube/Hinglish/Nokia.jpeg"},
"42bafc9a1d098179b579e240f7b3742a":{src:"storyboards/youtube/Hinglish/AI%20WAR.jpeg"},
// YouTube documentary storyboards — Marathi
"42bafc9a1d0981d78791f340cde0eb17":{src:"storyboards/youtube/marathi/NCP%20SP.jpeg"},
"42bafc9a1d0981faa20ed9098d218d0a":{src:"storyboards/youtube/marathi/Rohit%20.jpeg"},
"42bafc9a1d098113897ad36ecfad9142":{src:"storyboards/youtube/marathi/PUNE.jpeg"},
// Commercial advertising storyboards
"42cafc9a1d0981c99bb1cfb164b998b2":{src:"storyboards/brands/amul-yeh-apna-hai-colour-storyboard.webp"},
"42cafc9a1d0981a0822ddc532d1eac78":{src:"storyboards/brands/02-nerolac-rang-badalte-hain.png"},
"42cafc9a1d09813888e6ef0e75673086":{src:"storyboards/brands/zomato-apno-ka-saath-colour-storyboard.webp"},
"42cafc9a1d09818f9d4fde40abca1f6d":{src:"storyboards/brands/04-range-rover-sport-the-chase.png"},
"42cafc9a1d0981b09483e0384c7269d2":{src:"storyboards/brands/05-apple-big-cinema-small-camera.png"},
"42cafc9a1d098150ae05c98c125485b9":{src:"storyboards/brands/06-amazon-the-neighborhood-route.png"},
"42cafc9a1d0981bb8a1ffe63c3b9261c":{src:"storyboards/brands/07-durex-a-christmas-surprise.png"}
};
function safeMarkup(raw){
 let s=String(raw||"").replace(/\r/g,"").replace(/<callout\b[^>]*>/gi,"\n\n<div class='manuscript-callout'>").replace(/<\/callout>/gi,"</div>\n\n").replace(/<table-of-contents\s*\/?>/gi,"").replace(/<page url="([^"]+)">([\s\S]*?)<\/page>/gi,"$2").replace(/<b>/gi,"**").replace(/<\/b>/gi,"**").replace(/<i>/gi,"*").replace(/<\/i>/gi,"*").replace(/<br\s*\/?>/gi,"\n");
 return DOMPurify.sanitize(marked.parse(s,{gfm:true,breaks:true}),{USE_PROFILES:{html:true},ADD_ATTR:["target","rel","class"]});
}
function SRMark({className=""}){return <svg className={className} viewBox="0 0 300 340" role="img" aria-label="Original SR monogram"><path d="M150 12 278 70 260 238 150 326 40 238 22 70Z" fill="none" stroke="currentColor" strokeWidth="2.4"/><path d="M150 38 249 83 233 222 150 294 67 222 51 83Z" fill="none" stroke="currentColor" strokeOpacity=".42" strokeWidth="1.2"/><path d="M205 105H128L94 139 105 158 183 158 204 179 191 205 105 205 87 224 104 242 196 242 229 208 225 173 199 143 121 143 118 135 135 119 205 119Z" fill="currentColor"/><path d="M166 158 222 239H194L139 160Z" fill="#05080b"/></svg>}
function BatFlightBackground(){const bats=[{x:"-12%",y:"19%",s:54,d:31,t:"-8s",o:.3},{x:"8%",y:"34%",s:34,d:24,t:"-17s",o:.2},{x:"26%",y:"14%",s:42,d:29,t:"-5s",o:.22},{x:"44%",y:"27%",s:28,d:21,t:"-13s",o:.18},{x:"66%",y:"12%",s:48,d:34,t:"-22s",o:.22},{x:"88%",y:"31%",s:36,d:26,t:"-9s",o:.25},{x:"-5%",y:"62%",s:31,d:27,t:"-19s",o:.16},{x:"18%",y:"73%",s:46,d:35,t:"-27s",o:.2},{x:"37%",y:"58%",s:25,d:22,t:"-11s",o:.14},{x:"59%",y:"76%",s:38,d:30,t:"-3s",o:.18},{x:"78%",y:"61%",s:29,d:25,t:"-15s",o:.17},{x:"104%",y:"79%",s:52,d:37,t:"-25s",o:.24}];return <div className="bat-flight-background" aria-hidden="true">{bats.map((bat,i)=><svg key={i} className="bat-flight" viewBox="0 0 100 72" style={{"--bat-x":bat.x,"--bat-y":bat.y,"--bat-size":bat.s+"px","--bat-duration":bat.d+"s","--bat-delay":bat.t,"--bat-opacity":bat.o}}><path d="M50 29 C43 18 33 10 21 8 L25 22 L8 16 L14 32 L0 29 C10 48 25 55 40 48 L50 42 L60 48 C75 55 90 48 100 29 L86 32 L92 16 L75 22 L79 8 C67 10 57 18 50 29Z" fill="currentColor"/><path d="M50 28 46 17 50 20 54 17Z" fill="#080b10" opacity=".9"/></svg>)}</div>}
function Intro(){return <section className="opening sr-intro-complete" aria-label="Portfolio introduction">
<div className="opening-copy">
<div className="opening-overline">INDEPENDENT CREATIVE PRACTICE <span>· EST. 2026</span></div>
<div className="name-lockup"><div className="name-first" aria-label="SWAYAM">SWAYAM</div><div className="name-last" aria-label="RANPISE">RANPISE</div></div>
<div className="opening-rule"><span/></div>
<p className="opening-role">INDEPENDENT WRITER <i>·</i> COMMERCIAL SCRIPTWRITER <i>·</i> EDITORIAL WRITER</p>
<p className="opening-disciplines">DOCUMENTARY <b>—</b> EDITORIAL <b>—</b> ADVERTISING <b>—</b> SCREENWRITING</p>
<a className="opening-primary-link" href="#director-lens">EXPLORE THE WORK <span>↓</span></a>
</div>
<div className="opening-bottom"><span>RESEARCH · STORY · EXECUTION</span><a href="#manifesto">SCROLL TO EXPLORE <span className="scroll-chevron">↓</span></a></div>
<div className="opening-edge">SR — CREATIVE ARCHIVE</div>
</section>}
function Manifesto(){return <section className="manifesto-section" id="manifesto"><div className="section-index">01 <span>/ THE POSITION</span></div>
<div className="manifesto-layout" data-sr-reveal><div className="manifesto-stamp"><span className="manifesto-stamp-mark"><SRMark/></span><small>THE ARCHIVE</small><i>01 / 05</i></div><div><p className="manifesto-kicker">DISCIPLINE. INTELLIGENCE. PURPOSE.</p>
<h2>Not a portfolio.<br/><em>A world of work.</em></h2><p className="manifesto-copy">A collection of investigations, ideas, campaigns and stories. Different disciplines, connected by one intent: to make work that holds attention and leaves something behind.</p></div></div>
<div className="manifesto-bottom" data-sr-reveal><span>02 / CHOOSE A CREATIVE WORLD</span><a href="#director-lens">CONTINUE DOWN <b>↓</b></a></div></section>}

const DIRECTOR_LENSES=[
 {id:"chronology",number:"01",tab:"DOCUMENTARY ROOM",name:"The Documentary Room",word:"TIME",statement:"Start with the first frame. Follow the sequence. Watch evidence, decisions and consequences become a story.",steps:["THE FIRST FRAME","THE TURNING POINT","THE AFTERMATH"],detail:"Chronology gives an investigation its pulse. Every event changes the meaning of the one that follows.",room:"documentary",roomLabel:"ENTER THE DOCUMENTARY ROOM"},
 {id:"memory",number:"02",tab:"EDITORIAL ROOM",name:"The Editorial Room",word:"RECALL",statement:"Memory is never a perfect recording. It selects, reshapes and gives meaning to what remains.",steps:["WHAT REMAINS","WHAT IS LOST","WHAT IS REWRITTEN"],detail:"An editorial begins with a point of view: what deserves to be remembered, questioned or reconsidered.",room:"editorial",roomLabel:"ENTER THE EDITORIAL ROOM"},
 {id:"causality",number:"03",tab:"BRAND CAMPAIGNS",name:"Brand Campaigns",word:"IMPACT",statement:"Find the human tension. Trace the decision. See how one clear idea can change what an audience feels or does.",steps:["THE HUMAN INSIGHT","THE CREATIVE IDEA","THE IMPACT"],detail:"Strong campaigns connect cause to effect: insight becomes an idea, and an idea becomes a response.",room:"brand",roomLabel:"EXPLORE BRAND CAMPAIGNS"},
 {id:"scale",number:"04",tab:"FEATURE & SHORT FILMS",name:"Feature & Short Films",word:"SCALE",statement:"Move between the intimate and the immense. One character, one moment or an entire world can hold a story.",steps:["THE CHARACTER","THE STORY WORLD","THE FINAL FRAME"],detail:"Cinema changes scale without losing focus. Enter the combined film room to explore both feature and short-form storytelling.",room:"cinema",roomLabel:"ENTER THE CINEMA ROOM"}
];
function DirectorLens({onOpen}){
 const [active,setActive]=useState(0);
 const panelRef=useRef(null);
 const lens=DIRECTOR_LENSES[active];
 useEffect(()=>{
  if(!panelRef.current||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  const scope=createScope({root:panelRef.current}).add(()=>{
   animate(".director-lens-reveal",{opacity:[0,1],y:[18,0],duration:620,delay:stagger(75),ease:"out(3)"});
   animate(".director-lens-orbit",{rotate:[-18,0],scale:[.88,1],opacity:[0,1],duration:900,ease:"out(3)"});
  });
  return()=>scope.revert();
 },[active]);
 return <section className="director-lens-section" id="director-lens" aria-label="The Director's Lens">
  <div className="director-lens-top"><div><div className="section-index">02 <span>/ FOUR CREATIVE WORLDS</span></div><p className="micro-label">THE DIRECTOR'S LENS / CHOOSE YOUR CREATIVE WORLD</p><h2>Change the angle.<br/><em>Enter the story.</em></h2></div><p className="director-lens-aside">Four creative worlds. Four distinct ways to investigate, interpret, persuade and imagine.</p></div>
  <div className="director-lens-console" ref={panelRef}>
   <div className="director-lens-selector" role="tablist" aria-label="Choose an archive room">
    {DIRECTOR_LENSES.map((item,i)=><button key={item.id} role="tab" aria-selected={active===i} className={active===i?"is-active":""} onClick={()=>setActive(i)}><span>{item.number}</span><strong>{item.tab}</strong><b>↗</b></button>)}
   </div>
   <div className={"director-lens-stage lens-"+lens.id} key={lens.id} data-lens={lens.id}>
    <div className="director-lens-orbit" aria-hidden="true"><span className="director-orbit-ring ring-one"/><span className="director-orbit-ring ring-two"/><span className="director-orbit-core"><span>{lens.word}</span></span><i className="director-orbit-dot dot-one"/><i className="director-orbit-dot dot-two"/></div>
    <div className="director-lens-copy">
     <div className="director-lens-meta director-lens-reveal"><span>SELECTED WORLD / {lens.number}</span><span>SR · DIRECTOR'S STUDY</span></div>
     <h3 className="director-lens-reveal">{lens.name}</h3>
     <p className="director-lens-statement director-lens-reveal">{lens.statement}</p>
     <div className="director-sequence director-lens-reveal">{lens.steps.map((step,i)=><div className="director-sequence-step" key={step}><span>0{i+1}</span><strong>{step}</strong></div>)}</div>
     <p className="director-lens-detail director-lens-reveal">{lens.detail}</p>
     <button className="director-lens-cta director-lens-reveal" onClick={()=>onOpen(lens.room)}>{lens.roomLabel} <span>↗</span></button>
    </div>
   </div>
   <div className="director-lens-footer"><span>ONE ARCHIVE / FOUR CREATIVE WORLDS</span><span>SELECT A WORLD TO ENTER <b>↓</b></span></div>
  </div>
 </section>
}
function BatGuide({items,onOpen}){const [expanded,setExpanded]=useState(false);const [draft,setDraft]=useState("");const [messages,setMessages]=useState([{from:"guide",text:"Evening. I'm the Archive Guide. Tell me what you're looking for. I can search the files, find a department, or point you towards a story."}]);const [busy,setBusy]=useState(false);const messagesEnd=React.useRef(null);const panelRef=React.useRef(null);
useEffect(()=>{messagesEnd.current?.scrollIntoView({behavior:"smooth",block:"end"})},[messages,busy]);
useEffect(()=>{if(!expanded||!panelRef.current)return;const panel=panelRef.current;const scope=createScope({root:panel}).add(()=>{animate(panel,{opacity:[0,1],y:[18,0],scale:[.985,1],duration:360,ease:"out(3)"});animate([panel.querySelector("header"),panel.querySelector(".bat-guide-messages"),panel.querySelector(".bat-quick"),panel.querySelector(".bat-guide-form")],{opacity:[0,1],y:[12,0],delay:stagger(65),duration:390,ease:"out(3)"});});return()=>scope.revert()},[expanded]);
useEffect(()=>{if(!messages.length)return;const last=panelRef.current?.querySelector(".bat-message:last-of-type");if(last)animate(last,{opacity:[0,1],y:[10,0],duration:280,ease:"out(3)"})},[messages.length]);
const respond=(q)=>{const lower=q.toLowerCase();const actions=[];let text="I couldn't identify an exact match. Try a title, a subject, a brand, or one of the archive rooms.";
const department=DEPARTMENTS.find(d=>[d.key,d.short.toLowerCase(),d.name.toLowerCase(),d.kind].some(k=>lower.includes(k))||(d.key==="documentary"&&/(documentar|youtube|intelligence|geopolitic|investigation|script)/.test(lower))||(d.key==="editorial"&&/(article|editorial|essay|opinion)/.test(lower))||(d.key==="brand"&&/(brand|advert|campaign|commercial|ad script)/.test(lower))||(d.key==="feature"&&/(feature film|feature screenplay|long film)/.test(lower))||(d.key==="short"&&/(short film|short screenplay)/.test(lower)));
if(/^(hi|hello|hey|good evening|good morning)\b/.test(lower)){text="Evening. The archive is open. What are we investigating?";}
else if(/who are you|your name|what can you do|help me|help$/.test(lower)){text="I'm the Archive Guide. I can locate manuscripts by title or subject, show you the five departments, explain the language collections, and take you to the contact desk. I work from the archive stored on this site.";actions.push({label:"Show me the departments",run:()=>{setExpanded(false);onOpen("")}});}
else if(/how many|count|total works|what is in the archive|what's in the archive|show all/.test(lower)){const counts=DEPARTMENTS.map(d=>({d,n:items.filter(x=>x.kind===d.kind).length}));text="The archive currently holds "+items.length+" works: "+counts.map(x=>x.n+" "+x.d.short.toLowerCase()).join(", ")+". Which collection should we open?";counts.forEach(({d,n})=>actions.push({label:d.short+" · "+n+" works",run:()=>onOpen(d.key)}));}
else if(/contact|hire|commission|email|collaborat/.test(lower)){text="For commissions and collaborations, the direct route is email. The contact section also contains the professional profile link.";actions.push({label:"Email Swayam",run:()=>window.location.href="mailto:swayamranpise.in31@gmail.com"},{label:"Go to contact section",run:()=>{setExpanded(false);location.hash="";setTimeout(()=>document.getElementById("contact")?.scrollIntoView({behavior:"smooth"}),120)}});}
else if(/language|hinglish|marathi|english/.test(lower)){text="Documentary: International English, Indian Hinglish and Indian Marathi. Editorial: English and Marathi. Brand concepts: International and Indian.";actions.push({label:"Documentary Room",run:()=>onOpen("documentary")},{label:"Editorial Room",run:()=>onOpen("editorial")},{label:"Brand Studio",run:()=>onOpen("brand")});}
else if(department){text="Understood. This is the right room. Open it to browse the collection and read every manuscript here.";actions.push({label:"Enter "+department.name,run:()=>onOpen(department.key)});}
else if(/surprise|random|pick something|recommend|recommendation/.test(lower)){const work=items[Math.floor(Math.random()*items.length)];if(work){text="One file from the archive. Start here: "+work.title;actions.push({label:"Open this manuscript",run:()=>onOpen("read/"+work.id)});}}
else{const terms=lower.split(/[^a-z0-9]+/).filter(w=>w.length>2&&!["the","and","for","with","from","find","show","about","want","need","work","that","this"].includes(w));const ranked=items.map(item=>{const title=item.title.toLowerCase(),body=String(item.body||"").toLowerCase(),section=String(item.section||"").toLowerCase(),market=String(item.market||"").toLowerCase();let score=0;terms.forEach(t=>{if(title.includes(t))score+=5;if(section.includes(t)||market.includes(t))score+=2;if(body.includes(t))score+=1});return {item,score}}).filter(x=>x.score>0).sort((a,b)=>b.score-a.score).slice(0,5);
if(ranked.length){text="I searched the archive and found "+ranked.length+" relevant file"+(ranked.length===1?"":"s")+". The strongest matches are below.";ranked.forEach(({item})=>actions.push({label:item.title,run:()=>onOpen("read/"+item.id)}));}
else if(terms.length){text="No close match in the manuscript index. Try a broader subject or open a room directly.";DEPARTMENTS.forEach(d=>actions.push({label:d.short,run:()=>onOpen(d.key)}));}}
return {text,actions};};
const send=(raw)=>{const q=String(raw||"").trim();if(!q||busy)return;setMessages(m=>[...m,{from:"you",text:q}]);setDraft("");setBusy(true);window.setTimeout(()=>{const reply=respond(q);setMessages(m=>[...m,{from:"guide",...reply}]);setBusy(false)},360);};
const quick=[{label:"Find a documentary",q:"documentary scripts"},{label:"Search the archive",q:"What is in the archive?"},{label:"Recommend a story",q:"Surprise me with a story"},{label:"Brand concepts",q:"brand studio"},{label:"Languages",q:"What languages are available?"},{label:"Contact",q:"contact Swayam"}];
return <div className={"bat-guide "+(expanded?"is-open":"")}><button className="bat-guide-launch" aria-label={expanded?"Close Archive Guide":"Open Archive Guide"} onClick={()=>setExpanded(v=>!v)}><span className="bat-guide-avatar"><svg viewBox="0 0 100 110" role="img" aria-label="Cinematic masked night guardian"><defs><linearGradient id="cowl" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#64717a"/><stop offset=".35" stopColor="#222b32"/><stop offset="1" stopColor="#050709"/></linearGradient><linearGradient id="jaw" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#d0a783"/><stop offset="1" stopColor="#765a49"/></linearGradient><linearGradient id="cape" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#35414a"/><stop offset="1" stopColor="#080b0e"/></linearGradient></defs><path d="M8 105 L17 72 L27 59 L73 59 L83 72 L92 105Z" fill="url(#cape)" stroke="#8d784e" strokeWidth="1.2"/><path d="M23 65 L28 56 L72 56 L77 65 L70 78 L30 78Z" fill="#202a31" stroke="#69747c"/><path d="M22 34 L14 3 L37 21 L63 21 L86 3 L78 37 L76 57 L66 75 L50 83 L34 75 L24 57Z" fill="url(#cowl)" stroke="#87919a" strokeWidth="1.4"/><path d="M23 34 L19 11 L35 25 M77 34 L81 11 L65 25" fill="none" stroke="#0a0d10" strokeWidth="4"/><path d="M23 43 Q36 35 49 43 Q63 35 77 43 L72 56 Q62 61 50 58 Q37 61 28 56Z" fill="#080b0e"/><path d="M28 45 L43 43 L39 49 L29 49Z M57 43 L72 45 L71 49 L61 49Z" fill="#d5c7a5"/><path d="M43 45 L50 42 L57 45 L54 51 L50 53 L46 51Z" fill="#11171b"/><path d="M29 58 Q50 64 71 58 L67 74 Q50 88 33 74Z" fill="url(#jaw)" stroke="#4d4037" strokeWidth="1"/><path d="M38 70 Q50 73 62 70" fill="none" stroke="#3d3029" strokeWidth="2"/><path d="M28 81 L50 89 L72 81 L82 104 L18 104Z" fill="#11171c" stroke="#5d6870"/><path d="M37 82 L50 91 L63 82" fill="none" stroke="#b18a4d" strokeWidth="2"/></svg></span><span className="bat-guide-launch-label">THE ARCHIVE GUIDE</span><span className="bat-guide-pulse"/></button>
{expanded&&<section ref={panelRef} className="bat-guide-panel sr-anime-panel" aria-label="Archive Guide chat"><header><div><span className="bat-guide-mini">SR / MANUSCRIPT ARCHIVE SYSTEM</span><strong>The Archive Guide</strong><small>ARCHIVE INTELLIGENCE · ONLINE</small></div><button onClick={()=>setExpanded(false)} aria-label="Close chat">×</button></header><div className="bat-guide-messages" aria-live="polite">{messages.map((m,i)=><div className={"bat-message "+m.from} key={i}><p>{m.text}</p>{m.actions?.length>0&&<div className="bat-actions">{m.actions.map((a,j)=><button key={j} onClick={a.run}>{a.label} ↗</button>)}</div>}</div>)}{busy&&<div className="bat-message guide bat-typing"><p>Searching the archive<span> · · ·</span></p></div>}<div ref={messagesEnd}/></div><div className="bat-quick">{quick.map(x=><button key={x.q} onClick={()=>send(x.q)}>{x.label}</button>)}</div><form className="bat-guide-form" onSubmit={e=>{e.preventDefault();send(draft)}}><input value={draft} onChange={e=>setDraft(e.target.value)} placeholder="Ask about a story, subject or department…" aria-label="Message the Archive Guide"/><button type="submit" aria-label="Send message" disabled={busy||!draft.trim()}>↗</button></form><p className="bat-guide-note">LOCAL ARCHIVE SEARCH · NO LIVE AI CONNECTION</p></section>}</div>}
/* From Uiverse.io by mRcOol7 - https://uiverse.io/mRcOol7/wet-bullfrog-66
MIT License, Copyright (c) vikas7754 (Vikas), mRcOol7 (Nehal Chauhan) */
function SRSocialIcon({type}){switch(type){
case "instagram":return <svg viewBox="0 0 40 40" aria-hidden="true"><rect x="5" y="5" width="30" height="30" rx="9" fill="none" stroke="currentColor" strokeWidth="3"/><circle cx="20" cy="20" r="7" fill="none" stroke="currentColor" strokeWidth="3"/><circle cx="29" cy="11" r="2" fill="currentColor"/></svg>;
case "x":return <svg viewBox="0 0 40 40" aria-hidden="true"><path d="M7 6h8.5l17.5 28h-8.5L7 6Zm0 28L31 6M7 6l17.5 28" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="square"/></svg>;
case "reddit":return <svg viewBox="0 0 40 40" aria-hidden="true"><path d="M13 15c-3 0-5 2-5 5v3c0 6 5 10 12 10s12-4 12-10v-3c0-3-2-5-5-5-3-3-7-4-11-3l2-7 7 2" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/><circle cx="15" cy="22" r="2" fill="currentColor"/><circle cx="25" cy="22" r="2" fill="currentColor"/><path d="M15 27c3 2 7 2 10 0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/><circle cx="31" cy="11" r="3" fill="none" stroke="currentColor" strokeWidth="2"/></svg>;
case "substack":return <svg viewBox="0 0 40 40" aria-hidden="true"><path d="M7 8h26M7 14h26M9 19h22v17L20 29 9 36V19Z" fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round"/></svg>;
case "wattpad":return <svg viewBox="0 0 40 40" aria-hidden="true"><path d="M5 8h7l5 16 5-12 5 12 6-16h7L29 34h-5l-5-12-5 12h-5L5 8Z" fill="currentColor"/></svg>;
case "linkedin":return <svg viewBox="0 0 40 40" aria-hidden="true"><path d="M8 15h6v18H8zM11 7a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7ZM19 15h6v2.5c1.2-2 3-3 5.5-3 4.5 0 6.5 3 6.5 8V33h-6v-9c0-2.5-.8-4-3-4s-3 1.5-3 4v9h-6V15Z" fill="currentColor"/></svg>;
default:return <svg viewBox="0 0 40 40" aria-hidden="true"><rect x="4" y="8" width="32" height="24" rx="3" fill="none" stroke="currentColor" strokeWidth="2.8"/><path d="m6 11 14 11 14-11" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinejoin="round"/></svg>;
}}
function SRSocialTooltip({type,label,handle,href,note}){return <a className={"sr-tip-container sr-tip-"+type} href={href} target={type==="email"?"_self":"_blank"} rel={type==="email"?undefined:"noopener noreferrer"} aria-label={label+" — "+handle}>
<div className="sr-tip-card"><div className="sr-tip-profile"><div className="sr-tip-user"><div className="sr-tip-avatar">{label.slice(0,2).toUpperCase()}</div><div className="sr-tip-details"><div className="sr-tip-name">{label}</div><div className="sr-tip-handle">{handle}</div></div></div><div className="sr-tip-about">{note}</div></div></div>
<div className="sr-tip-link"><div className="sr-tip-layer"><span/><span/><span/><span/><span className="sr-tip-brand"><SRSocialIcon type={type}/></span></div><span className="sr-tip-caption">{label}</span></div>
</a>}
function ContactCTA(){const socials=[
{type:"instagram",label:"Instagram",handle:"@SWAYAM_RANPISE_",href:"https://www.instagram.com/swayam_ranpise_/?hl=en",note:"CREATOR PROFILE"},
{type:"x",label:"X",handle:"@SWAYAMRANPISE31",href:"https://x.com/SWAYAMRANPISE31",note:"SOCIAL PROFILE"},
{type:"reddit",label:"Reddit",handle:"u/SXVIII",href:"https://www.reddit.com/user/SXVIII/",note:"COMMUNITY PROFILE"},
{type:"substack",label:"Substack",handle:"@SWAYAMWRITES",href:"https://substack.com/@swayamwrites",note:"WRITING & NEWSLETTER"},
{type:"wattpad",label:"Wattpad",handle:"RANPISESWAYAM",href:"https://www.wattpad.com/user/RanpiseSwayam",note:"STORYTELLING PROFILE"},
{type:"linkedin",label:"LinkedIn",handle:"/in/ranpise-swayam",href:"https://www.linkedin.com/in/ranpise-swayam-31872b219/",note:"PROFESSIONAL PROFILE"},
{type:"email",label:"Email",handle:"SWAYAMRANPISE.IN31@GMAIL.COM",href:"mailto:swayamranpise.in31@gmail.com",note:"DIRECT CONTACT"}
];return <section className="contact-cta" id="contact">
<div className="contact-cta-inner">
<div className="contact-cta-heading" data-sr-reveal><p className="micro-label">THE NEXT STORY STARTS HERE</p><div className="contact-circular-seal contact-circular-headline" aria-label="Have an idea? Let’s build its world."><CircularText text="HAVE AN IDEA? • LET’S BUILD ITS WORLD. •" onHover="speedUp" direction="clockwise" spinDuration={30} size={340} fontSize={13} fontWeight={700} color="#c4a15c" ring ringColor="#56616a" hoverTilt={6} draggable><span className="contact-seal-center">SR</span></CircularText></div></div>
<div className="contact-cta-details" data-sr-reveal><p>For documentary commissions, advertising projects, editorial assignments, screenwriting and creative collaborations.</p>
<div className="contact-socials" aria-label="Social profiles and direct contact">
<div className="contact-socials-label">ELSEWHERE ON THE INTERNET / DIRECT CONTACT</div>
<div className="contact-socials-grid">{socials.map(item=><SRSocialTooltip key={item.type} {...item}/>)}</div>
</div>
<p className="contact-cta-signoff">SWAYAM RANPISE / INDEPENDENT WRITER</p></div>
</div></section>}
function normalizeArchiveValue(value){return String(value??"").trim().toLocaleLowerCase().replace(/[–—]/g,"-").replace(/\s+/g," ")}
function worksForGroup(items,department,group){
 const kind=normalizeArchiveValue(department.kind),wanted=normalizeArchiveValue(group.value);
 let matches=items.filter(item=>normalizeArchiveValue(item.kind)===kind&&normalizeArchiveValue(item[group.field])===wanted);
 if(!matches.length&&(department.kind==="feature-film"||department.kind==="short-film"))matches=items.filter(item=>normalizeArchiveValue(item.kind)===kind);
 return matches;
}
function DepartmentHub({department,items,onBack,onOpen}){
 const groups=department.groups.map(group=>({...group,works:worksForGroup(items,department,group)}));
 return <main className={"department-page dept-"+department.key}><div className="dept-atmosphere"/><header className="subpage-nav" data-sr-reveal><button onClick={onBack}>← THE ARCHIVE</button><span>SWAYAM RANPISE <i>/</i> {department.short.toUpperCase()}</span><span>COLLECTION DIRECTORY / INDEX</span></header>
 <section className="dept-hero" data-sr-reveal><div className="dept-hero-meta"><span>{department.short.toUpperCase()} / COLLECTION</span><span>{items.length.toString().padStart(2,"0")} WORKS IN THE ARCHIVE</span></div><p className="micro-label">MISSION BRIEF / COLLECTION ACCESS</p><h1>{department.name}</h1><p className="dept-intro">{department.intro}</p><div className="dept-hero-bottom"><span>{department.descriptor}</span><span>SELECT A COLLECTION ↓</span></div></section>
 <section className="collection-list department-hub-list"><div className="collection-index"><div className="collection-index-heading"><p className="micro-label">CHOOSE A LANGUAGE COLLECTION</p><span>{groups.length.toString().padStart(2,"0")} COLLECTIONS / {items.length.toString().padStart(2,"0")} WORKS</span></div><div className="collection-index-grid">{groups.map((group,i)=><button type="button" className="collection-index-card" key={group.slug} onClick={()=>onOpen(department.key+"/"+group.slug)}><span>0{i+1} / {department.key==="brand"?"MARKET":"LANGUAGE"}</span><strong>{group.label}</strong><small>{group.works.length.toString().padStart(2,"0")} {department.key==="brand"?"CONCEPTS":"WORKS"} <b>↗</b></small></button>)}</div></div></section>
 <footer className="dept-footer"><button onClick={onBack}>← RETURN TO CHOOSE YOUR ENTRANCE</button><span>END OF DIRECTORY / THE ARCHIVE</span></footer></main>
}
function DepartmentCollection({department,group,items,onBack,onRead}){
 const [filter,setFilter]=useState("");
 const works=worksForGroup(items,department,group).filter(item=>item.title.toLowerCase().includes(filter.toLowerCase()));
 const noun=department.key==="brand"?"CAMPAIGN CONCEPTS":department.key==="editorial"?"ARTICLES":"SCRIPTS";
 return <main className={"department-page dept-"+department.key}><div className="dept-atmosphere"/><header className="subpage-nav" data-sr-reveal><button onClick={onBack}>← {department.short.toUpperCase()}</button><span>SWAYAM RANPISE <i>/</i> {department.short.toUpperCase()}</span><span>{group.field==="market"?"MARKET":"LANGUAGE"} COLLECTION / INDEX</span></header>
 <section className="dept-hero" data-sr-reveal><div className="dept-hero-meta"><span>{department.short.toUpperCase()} / {group.field==="market"?"MARKET":"LANGUAGE"} COLLECTION</span><span>{works.length.toString().padStart(2,"0")} {noun}</span></div><p className="micro-label">COLLECTION ACCESS / ORIGINAL WORKS</p><h1>{group.label}</h1><p className="dept-intro">{department.intro}</p><div className="dept-hero-bottom"><span>{department.name}</span><span>SCROLL TO EXPLORE ↓</span></div></section>
 <section className="collection-list"><div className="collection-tools"><div><p className="micro-label">{group.field==="market"?"CAMPAIGN FILES":"MANUSCRIPT INDEX"}</p><h2>Browse the <em>work.</em></h2></div><label className="archive-search"><span>SEARCH THIS COLLECTION</span><input value={filter} onChange={e=>setFilter(e.target.value)} placeholder="Find a title..."/></label></div>
 <section className="language-group" data-sr-reveal><div className="language-heading"><span>01 / {group.field==="market"?"CAMPAIGNS":"COLLECTION"}</span><h3>{group.label}</h3><span>{works.length.toString().padStart(2,"0")} ENTRIES</span></div>{works.length?<div className="work-list">{works.map((work,i)=><button className="work-row" key={work.id} data-sr-reveal onClick={()=>onRead(work.id)}><span className="work-number">{String(i+1).padStart(2,"0")}</span><span className="work-title">{work.title}</span><span className="work-type">{department.short.toUpperCase()}</span><span className="work-arrow">↗</span></button>)}</div>:<p className="empty-group">No matching titles in this collection.</p>}</section></section>
 <footer className="dept-footer"><button onClick={onBack}>← BACK TO {department.short.toUpperCase()} COLLECTIONS</button><span>END OF COLLECTION / THE ARCHIVE</span></footer></main>
}
function CinemaHub({items,onOpen}){
 const films=[{key:"feature",number:"01",name:"Feature Film Vault",description:"Feature-length story worlds, screenplays and development projects.",kind:"feature-film",mark:"FEATURE"},{key:"short",number:"02",name:"Short Film Room",description:"Contained stories, visual experiments and independent film treatments.",kind:"short-film",mark:"SHORT FORM"}];
 return <main className="cinema-hub"><div className="dept-atmosphere"/><header className="subpage-nav" data-sr-reveal><button onClick={()=>onOpen("")}>← THE ARCHIVE</button><span>SWAYAM RANPISE <i>/</i> CINEMA</span><span>FEATURE & SHORT FILMS / INDEX</span></header>
 <section className="cinema-hub-hero" data-sr-reveal><p className="micro-label">THE CINEMA ROOM / TWO FORMATS · ONE STORYTELLING PRACTICE</p><h1>Stories built<br/><em>for the frame.</em></h1><p>From contained short-form experiments to expansive feature-length worlds. Choose a format and enter the work.</p><div className="cinema-hub-meta"><span>01 / CHARACTER</span><span>02 / CONFLICT</span><span>03 / CONSEQUENCE</span></div></section>
 <section className="cinema-format-grid">{films.map((film,i)=><button className={"cinema-format-card cinema-"+film.key} key={film.key} onClick={()=>onOpen(film.key)} data-sr-reveal><span className="cinema-format-index">{film.number} / {film.mark}</span><span className="cinema-format-glyph" aria-hidden="true">{i===0?"▰":"◌"}</span><strong>{film.name}</strong><p>{film.description}</p><span className="cinema-format-count">{String(items.filter(x=>x.kind===film.kind).length).padStart(2,"0")} PROJECTS <b>↗</b></span></button>)}</section>
 <footer className="dept-footer"><button onClick={()=>onOpen("")}>← RETURN TO THE ARCHIVE</button><span>END OF CINEMA DIRECTORY / SR</span></footer></main>
}
function Reader({work,allItems,onBack,onNavigate,collectionRoute}){
 const [progress,setProgress]=useState(0);
 useEffect(()=>{const update=()=>{const max=document.documentElement.scrollHeight-window.innerHeight;setProgress(max>0?Math.min(100,Math.max(0,window.scrollY/max*100)):0)};window.addEventListener("scroll",update,{passive:true});update();return()=>window.removeEventListener("scroll",update)},[work.id]);
 const collection=allItems.filter(item=>item.kind===work.kind&&(!collectionRoute||item[collectionRoute.field]===collectionRoute.value));
 const index=collection.findIndex(item=>item.id===work.id),prev=collection[index-1],next=collection[index+1],department=DEPARTMENTS.find(d=>d.kind===work.kind),label={"documentary":"DOCUMENTARY SCRIPT","editorial":"EDITORIAL ARTICLE","brand":"BRAND CAMPAIGN","feature-film":"FEATURE FILM","short-film":"SHORT FILM"}[work.kind];
 const storyboard=STORYBOARD_ASSETS[work.id];
 return <main className={"reader-page reader-"+work.kind}><div className="reading-progress"><span style={{width:progress+"%"}}/></div><header className="reader-nav"><button onClick={onBack}>← BACK TO {department?.short.toUpperCase()}</button><span>SR / BATMAN-INSPIRED ARCHIVE</span><span>{label}</span></header>
 <section className="reader-title-scene" data-sr-reveal><div className="reader-title-watermark">{work.kind==="documentary"?"RECORD / EVIDENCE":work.kind==="editorial"?"IDEAS / CULTURE":work.kind==="brand"?"CAMPAIGN / CONCEPT":"CINEMA / STORY"}</div><div className="reader-title-meta"><span>{work.section} / {work.market}</span><span>MANUSCRIPT NO. {String(index+1).padStart(2,"0")}</span></div><p className="micro-label">{label} · ORIGINAL MANUSCRIPT</p><h1>{work.title}</h1><div className="reader-title-foot"><span>SWAYAM RANPISE</span><span>READ THE FULL WORK ↓</span></div></section>
 {storyboard&&<section className="reader-storyboard" data-sr-reveal><div className="reader-storyboard-heading"><span>VISUAL DEVELOPMENT / STORYBOARD</span><span>PRODUCTION REFERENCE</span></div><figure><img src={BASE+storyboard.src} alt={"Storyboard for "+work.title} loading="lazy"/><figcaption><span>STORYBOARD / {label}</span><span>{work.title}</span></figcaption></figure></section>
 }<section className="reader-body-wrap" data-sr-reveal><aside className="reader-side-note"><span>CASE FILE / {String(index+1).padStart(2,"0")}</span><b>SR.</b><span>{work.kind.toUpperCase()}</span></aside><article className="reader-body" dangerouslySetInnerHTML={{__html:safeMarkup(work.body)}}/></section>
 <nav className="reader-pagination" data-sr-reveal><button disabled={!prev} onClick={()=>prev&&onNavigate(prev.id)}><span>PREVIOUS WORK</span><b>{prev?.title||"—"}</b></button><button disabled={!next} onClick={()=>next&&onNavigate(next.id)}><span>NEXT WORK</span><b>{next?.title||"—"}</b></button></nav>
 <footer className="reader-footer"><button onClick={onBack}>← RETURN TO THE COLLECTION</button><span>END OF FILE / SR ARCHIVE</span></footer></main>
}
export default function App(){const [items,setItems]=useState([]),[loading,setLoading]=useState(true),[error,setError]=useState(""),[route,setRoute]=useState(location.hash.replace(/^#\/?/,""));
useEffect(()=>{let active=true;
 const loadJson=async(paths,label)=>{let lastError;for(const path of paths){try{const response=await fetch(path,{cache:"no-cache"});if(!response.ok)throw Error(label+" unavailable ("+response.status+")");return await response.json()}catch(error){lastError=error}}throw lastError||Error(label+" unavailable")};
 const loadArchive=async()=>{const manifest=await loadJson([BASE+"data/manifest.json","/swayam-ranpise-portfolio/data/manifest.json","./data/manifest.json"],"Archive manifest");if(!Array.isArray(manifest.chunks)||!manifest.chunks.length)throw Error("Archive manifest contains no manuscript collections");const chunks=await Promise.all(manifest.chunks.map(chunk=>{const name=String(chunk.path||"").split("/").pop();return loadJson([BASE+chunk.path,"/swayam-ranpise-portfolio/data/"+name,"./data/"+name],"Manuscript collection "+name)}));const all=chunks.flat();if(all.length!==manifest.total)throw Error("Archive integrity check failed: expected "+manifest.total+" records but loaded "+all.length);const counts=all.reduce((acc,item)=>(acc[item.kind]=(acc[item.kind]||0)+1,acc),{});for(const [kind,count] of Object.entries(manifest.counts||{})){if((counts[kind]||0)!==count)throw Error("Archive integrity check failed for "+kind+": expected "+count+", loaded "+(counts[kind]||0))}return all};
 loadArchive().then(all=>{if(active){setItems(all);setLoading(false)}}).catch(e=>{if(active){setError(e.message||"The archive could not be loaded.");setLoading(false)}});
 const change=()=>setRoute(location.hash.startsWith("#/")?location.hash.slice(2):location.hash.startsWith("#")?location.hash.slice(1):location.hash);window.addEventListener("hashchange",change);return()=>{active=false;window.removeEventListener("hashchange",change)}},[]);
useEffect(()=>{window.scrollTo({top:0,behavior:"instant"})},[route]);
const parts=route.split("/"),selected=parts[0]==="read"?items.find(x=>x.id===parts[1]):null,department=DEPARTMENTS.find(d=>d.key===(selected?DEPARTMENTS.find(d=>d.kind===selected.kind)?.key:parts[0])),deptItems=useMemo(()=>department?items.filter(x=>x.kind===department.kind):[],[items,department]),group=department?.groups.find(g=>g.slug===(selected?parts[2]:parts[1]))||(selected?department?.groups.find(g=>selected[g.field]===g.value):null),open=p=>{location.hash=p},readWork=id=>open("read/"+id+"/"+(group?.slug||""));
if(loading)return <div className="loading-screen"><div className="loading-mark"><SRMark className="loading-emblem"/> <span>.</span></div><p>RETRIEVING THE ARCHIVE</p><div className="loading-line"/></div>;
if(error)return <div className="loading-screen"><div className="loading-mark">SR<span>.</span></div><p>{error}</p><button onClick={()=>location.reload()}>RETRY</button></div>;
if(selected)return <RevealPage key={route}><Reader work={selected} allItems={items} collectionRoute={group} onBack={()=>open(department?.key+(group?"/"+group.slug:""))} onNavigate={id=>open("read/"+id+"/"+(group?.slug||""))}/></RevealPage>;
if(parts[0]==="cinema")return <RevealPage key={route}><CinemaHub items={items} onOpen={open}/></RevealPage>;
if(department)return <RevealPage key={route}>{group?<DepartmentCollection department={department} group={group} items={deptItems} onBack={()=>open(department.key)} onRead={readWork}/>:<DepartmentHub department={department} items={deptItems} onBack={()=>open("")} onOpen={open}/>}</RevealPage>;
return <RevealPage key="home"><div className="site-shell"><div className="film-grain" aria-hidden="true"/><Intro/><Manifesto/><DirectorLens onOpen={open}/><ContactCTA/><BatGuide items={items} onOpen={open}/><footer className="home-footer" data-sr-reveal><span>SWAYAM RANPISE © 2026</span><span>AN INDEPENDENT CREATIVE ARCHIVE</span><a href="#director-lens">BACK TO THE DIRECTOR’S LENS ↑</a></footer></div></RevealPage>}