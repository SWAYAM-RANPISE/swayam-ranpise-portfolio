import React,{useEffect,useMemo,useRef,useState} from "react";
import DOMPurify from "dompurify";
import {marked} from "marked";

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
const safeBody=s=>DOMPurify.sanitize(marked.parse(String(s||"").replace(/<callout\b[^>]*>/gi,"<blockquote>").replace(/<\/callout>/gi,"</blockquote>").replace(/<table-of-contents\s*\/?>/gi,"").replace(/<page url="[^"]+">([\s\S]*?)<\/page>/gi,"$1"),{gfm:true,breaks:true}),{USE_PROFILES:{html:true},ADD_ATTR:["target","rel","class"]});
const chapters=[
{n:"01",name:"THE BEGINNING",tag:"A PERSON, A POINT OF VIEW",title:"Every story starts with a question.",copy:"I am Swayam Ranpise — an independent writer and filmmaker drawn to the forces that shape people, systems and culture.",tone:0},
{n:"02",name:"THE WORLD",tag:"DOCUMENTARY / INVESTIGATION",title:"Look closer. The obvious is rarely the whole story.",copy:"Power, business, technology, history and human behaviour. Research-led documentary scripts built to make complicated subjects feel impossible to ignore.",tone:1},
{n:"03",name:"THE SIGNAL",tag:"BRANDS / COMMERCIAL STORYTELLING",title:"Make the message matter.",copy:"Campaign concepts and commercial scripts that find the human truth inside a product, a promise or a brand.",tone:2},
{n:"04",name:"OTHER WORLDS",tag:"FILM / SCREENWRITING",title:"Some ideas need a world of their own.",copy:"Original screen stories, psychological tension and visual narratives developed for the screen.",tone:3},
{n:"05",name:"THE ARCHIVE",tag:"EDITORIAL / SELECTED WORK",title:"A body of work, not a list of claims.",copy:"Forty-two original pieces across documentary, editorial, advertising and screenwriting. Open the archive. Read the actual work.",tone:4},
{n:"06",name:"THE NEXT THREAD",tag:"CONTACT / COMMISSIONS",title:"Let's make something that stays.",copy:"For documentary commissions, brand campaigns, editorial assignments and screenwriting collaborations.",tone:5}
];
function ThreadScene({progress,pointer}) {
 const canvas=useRef(null);
 useEffect(()=>{
  const el=canvas.current;if(!el)return;const gl=el.getContext("webgl",{alpha:false,antialias:true,powerPreference:"high-performance"});if(!gl){el.dataset.fallback="true";return}
  const vertex="attribute vec2 p; void main(){gl_Position=vec4(p,0.0,1.0);}";
  const fragment="precision highp float; uniform vec2 r; uniform float t; uniform float s; uniform vec2 m; float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);} float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),f.x),f.y);} void main(){vec2 uv=gl_FragCoord.xy/r; vec2 p=(uv-.5)*vec2(r.x/r.y,1.); float chapter=clamp(s,0.,1.); vec3 a=mix(vec3(.012,.018,.035),vec3(.018,.027,.035),smoothstep(.0,1.,chapter)); vec3 b=mix(vec3(.025,.055,.09),vec3(.12,.025,.035),smoothstep(.12,.82,chapter)); vec3 col=mix(a,b,uv.y*.75); float n=noise(uv*vec2(180.,100.)+t*.018); col+=vec3(.11,.17,.24)*pow(n,5.)*.18; float stars=step(.9975,noise(floor(uv*vec2(260.,150.)))); col+=stars*vec3(.6,.78,1.)*(.25+.5*noise(uv*90.+t*.1)); float bend=sin(p.x*2.0+t*.14+chapter*5.)*.22+sin(p.x*4.1-t*.08)*.065; float threadY=bend+sin(t*.12+p.x*1.2)*.04; float d=abs(p.y-threadY); float glow=exp(-d*24.); float core=exp(-d*190.); col+=vec3(1.,.015,.035)*glow*.42+vec3(1.,.22,.24)*core*1.8; vec2 q=p-m*.12; vec3 ro=vec3(q*1.35,-3.1); vec3 rd=normalize(vec3((uv-.5)*vec2(r.x/r.y,1.),1.65)); vec3 center=vec3(sin(t*.16+chapter*4.)*.72,cos(t*.13)*.32,0.); float travel=0.; float hit=0.; for(int i=0;i<48;i++){vec3 pos=ro+rd*travel; float sphere=length(pos-center)-(.34+.12*sin(t*.3+chapter)); if(sphere<.002){hit=1.;break;} travel+=max(sphere,.012); if(travel>7.)break;} if(hit>.5){vec3 pos=ro+rd*travel; vec3 normal=normalize(pos-center); vec3 light=normalize(vec3(-.5,.8,-1.)); float diffuse=max(dot(normal,light),0.); float spec=pow(max(dot(reflect(-light,normal),-rd),0.),26.); vec3 orbColor=mix(vec3(.10,.22,.32),vec3(.32,.045,.075),smoothstep(.1,.9,chapter)); col=mix(col,orbColor*(.22+diffuse*.85)+vec3(1.,.18,.22)*spec*.8,.96);} float vignette=1.-smoothstep(.35,1.15,length(p)); col*=vignette; col+=vec3(.025,.012,.018)*noise(uv*r*.5+t)*.18; gl_FragColor=vec4(col,1.);}";
  const compile=(type,src)=>{const sh=gl.createShader(type);gl.shaderSource(sh,src);gl.compileShader(sh);if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));return sh};
  let program,buffer,raf=0,start=performance.now(),observer=true;
  try{program=gl.createProgram();gl.attachShader(program,compile(gl.VERTEX_SHADER,vertex));gl.attachShader(program,compile(gl.FRAGMENT_SHADER,fragment));gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));gl.useProgram(program);buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);const loc=gl.getAttribLocation(program,"p");gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
  const draw=now=>{if(!observer)return;const dpr=Math.min(devicePixelRatio||1,1.6),w=Math.floor(el.clientWidth*dpr),h=Math.floor(el.clientHeight*dpr);if(el.width!==w||el.height!==h){el.width=w;el.height=h;gl.viewport(0,0,w,h)}gl.uniform2f(gl.getUniformLocation(program,"r"),w,h);gl.uniform1f(gl.getUniformLocation(program,"t"),(now-start)*.001);gl.uniform1f(gl.getUniformLocation(program,"s"),progressRef.current/5);gl.uniform2f(gl.getUniformLocation(program,"m"),pointerRef.current.x,pointerRef.current.y);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);raf=requestAnimationFrame(draw)};raf=requestAnimationFrame(draw);
  }catch(e){el.dataset.fallback="true"}
  const stop=()=>{observer=false;cancelAnimationFrame(raf)},startLoop=()=>{if(!observer){observer=true;raf=requestAnimationFrame(draw)}};
  const io=new IntersectionObserver(entries=>entries[0].isIntersecting?startLoop():stop());io.observe(el);
  return()=>{observer=false;cancelAnimationFrame(raf);io.disconnect();if(program)gl.deleteProgram(program);if(buffer)gl.deleteBuffer(buffer)};
 },[]);
 const progressRef=useRef(progress),pointerRef=useRef(pointer);
 useEffect(()=>{progressRef.current=progress;pointerRef.current=pointer},[progress,pointer]);
 return <canvas className="thread-canvas" ref={canvas} aria-hidden="true"/>;
}
function SoundControl({sound,setSound}){return <button className="sound-control" onClick={()=>setSound(!sound)} aria-label={sound?"Mute ambient sound":"Enable ambient sound"}><span className={sound?"sound-bars playing":"sound-bars"}><i/><i/><i/></span>{sound?"SOUND ON":"SOUND OFF"}</button>}
function ImmersiveHome({items,onOpen,onSearch}) {
 const docs=items.filter(w=>w.kind==="documentary"&&BOARDS[w.id]);
 const brands=items.filter(w=>w.kind==="brand"&&BOARDS[w.id]);
 const editorial=items.filter(w=>w.kind==="editorial");
 const cinema=items.filter(w=>w.kind==="feature-film"||w.kind==="short-film");
 const featured=[...docs.slice(0,3),...brands.slice(0,2),...editorial.slice(0,1),...cinema.slice(0,1)].filter((w,i,a)=>a.findIndex(x=>x.id===w.id)===i).slice(0,7);
 const lead=docs[0]||items.find(w=>BOARDS[w.id])||items[0];
 const count=kind=>items.filter(w=>kind.includes(w.kind)).length;
 const jump=id=>document.getElementById(id)?.scrollIntoView({behavior:"smooth",block:"start"});
 return <main className="atelier-home">
  <header className="atelier-header">
   <button className="atelier-brand" onClick={()=>scrollTo({top:0,behavior:"smooth"})}>SR<span>—</span></button>
   <nav aria-label="Main navigation"><button onClick={()=>jump("selected-work")}>SELECTED WORK</button><button onClick={()=>jump("disciplines")}>DISCIPLINES</button><button onClick={()=>jump("about")}>ABOUT</button></nav>
   <div className="atelier-header-actions"><button onClick={onSearch}>ARCHIVE <span>↗</span></button><button onClick={()=>jump("contact")}>LET'S TALK <span>↗</span></button></div>
  </header>
  <section className="atelier-hero">
   <div className="atelier-hero-copy">
    <p className="atelier-eyebrow"><span/> INDEPENDENT WRITER & FILMMAKER <i>—</i> PUNE, INDIA</p>
    <h1>Stories<br/>with a <em>point</em><br/>of view<span className="atelier-period">.</span></h1>
    <div className="atelier-hero-bottom"><p>I turn research, human behaviour and sharp ideas into stories people remember — across documentary, brands, editorial and film.</p><button onClick={()=>jump("selected-work")}>EXPLORE THE WORK <b>↓</b></button></div>
   </div>
   <div className="atelier-hero-art">
    {lead&&BOARDS[lead.id]?<button className="atelier-lead-image" onClick={()=>onOpen("read/"+lead.id)} aria-label={"Read "+lead.title}><img src={BASE+BOARDS[lead.id]} alt={"Storyboard for "+lead.title}/><span className="atelier-image-index">FEATURED STORY / 001</span><span className="atelier-image-open">OPEN STORY ↗</span></button>:<div className="atelier-art-placeholder"><span>THE<br/>STORY<br/>ROOM</span></div>}
    <div className="atelier-art-note"><span>RESEARCH</span><i>×</i><span>IMAGINATION</span><i>×</i><span>EXECUTION</span></div>
   </div>
   <div className="atelier-hero-meta"><span>WRITING / DIRECTION / IDEAS</span><span>SCROLL TO DISCOVER ↓</span><span>01 — 04</span></div>
  </section>
  <section className="atelier-intro">
   <span className="atelier-section-no">01 / THE PRACTICE</span>
   <p>Not just words on a page.<br/><em>A way of seeing the world.</em></p>
   <span className="atelier-intro-aside">I work at the intersection of<br/>research, culture and storytelling.</span>
  </section>
  <section className="atelier-work" id="selected-work">
   <div className="atelier-section-head"><div><span className="atelier-section-no">02 / SELECTED WORK</span><h2>Made to<br/><em>make you think.</em></h2></div><button onClick={onSearch}>VIEW ALL {items.length} WORKS <span>↗</span></button></div>
   <div className="atelier-project-grid">
    {featured.map((w,i)=><button key={w.id} className={"atelier-project project-"+i} onClick={()=>onOpen("read/"+w.id)}>
     <span className="atelier-project-image">{BOARDS[w.id]?<img src={BASE+BOARDS[w.id]} alt={"Visual development for "+w.title} loading="lazy"/>:<span className="atelier-project-type">{w.kind==="editorial"?"THE WRITTEN WORD":"ORIGINAL SCREEN STORY"}</span>}<i>↗</i></span>
     <span className="atelier-project-meta"><small>{String(i+1).padStart(2,"0")} / {w.kind.replace("-"," ").toUpperCase()}</small><small>{w.section||w.market||"ORIGINAL"}</small></span>
     <strong>{w.title}</strong><span className="atelier-project-link">READ THE WORK ↗</span>
    </button>)}
   </div>
   <div className="atelier-work-footer"><span>THE ARCHIVE CONTAINS THE FULL MANUSCRIPTS.</span><button onClick={onSearch}>ENTER THE ARCHIVE <b>↗</b></button></div>
  </section>
  <section className="atelier-disciplines" id="disciplines">
   <div className="atelier-section-head"><div><span className="atelier-section-no">03 / THE DISCIPLINES</span><h2>Different formats.<br/><em>One instinct.</em></h2></div><p>Every medium has its own grammar. The objective stays the same: find the idea worth telling, then give it the right form.</p></div>
   <div className="atelier-discipline-list">
    <button onClick={()=>{const w=docs[0];w?onOpen("read/"+w.id):onSearch()}}><span>01</span><div><h3>Documentary</h3><p>Investigations into power, business, technology, history and people.</p></div><b>{count(["documentary"])} <small>WORKS</small></b><i>↗</i></button>
    <button onClick={()=>{const w=editorial[0];w?onOpen("read/"+w.id):onSearch()}}><span>02</span><div><h3>Editorial</h3><p>Essays, arguments and observations with a distinct point of view.</p></div><b>{count(["editorial"])} <small>WORKS</small></b><i>↗</i></button>
    <button onClick={()=>{const w=brands[0];w?onOpen("read/"+w.id):onSearch()}}><span>03</span><div><h3>Brand storytelling</h3><p>Campaign concepts and scripts built around human insight.</p></div><b>{count(["brand"])} <small>WORKS</small></b><i>↗</i></button>
    <button onClick={()=>{const w=cinema[0];w?onOpen("read/"+w.id):onSearch()}}><span>04</span><div><h3>Film & screenwriting</h3><p>Original worlds, psychological tension and visual narratives.</p></div><b>{cinema.length} <small>WORKS</small></b><i>↗</i></button>
   </div>
  </section>
  <section className="atelier-statement" id="about">
   <span className="atelier-section-no">04 / A POINT OF VIEW</span>
   <p>“The best stories don't simply tell us what happened. They change <em>what we notice.</em>”</p>
   <div><span>SWAYAM RANPISE</span><span>WRITER · STORYTELLER · FILMMAKER</span></div>
  </section>
  <section className="atelier-contact" id="contact">
   <div><span className="atelier-section-no">05 / THE NEXT PROJECT</span><h2>Have a story<br/>worth <em>telling?</em></h2><p>Documentaries · Brand campaigns · Editorial projects · Original screen stories</p></div>
   <div className="atelier-contact-panel"><p>GOOD WORK STARTS WITH A GOOD CONVERSATION.</p><ContactForm/></div>
  </section>
  <footer className="atelier-footer"><button onClick={()=>scrollTo({top:0,behavior:"smooth"})}>SR<span>—</span></button><span>INDEPENDENT CREATIVE PRACTICE / PUNE, INDIA</span><span>© 2026 SWAYAM RANPISE</span><a href="mailto:swayamranpise.in31@gmail.com">EMAIL ↗</a></footer>
 </main>
}
function WorkReader({work,items,onBack,onNavigate}){const [zoom,setZoom]=useState(false);const board=BOARDS[work.id];const siblings=items.filter(w=>w.kind===work.kind);const index=siblings.findIndex(w=>w.id===work.id);const prev=siblings[index-1],next=siblings[index+1];useEffect(()=>{const fn=e=>{if(e.key==="Escape")setZoom(false)};addEventListener("keydown",fn);return()=>removeEventListener("keydown",fn)},[]);return <main className="thread-reader"><header><button onClick={onBack}>← RETURN TO THE THREAD</button><span>SR / ORIGINAL MANUSCRIPT</span></header><div className="reader-title"><span>{work.kind.toUpperCase()} / {work.section||work.market||"ORIGINAL"}</span><h1>{work.title}</h1><p>WRITTEN & DEVELOPED BY SWAYAM RANPISE</p></div>{board&&<figure className="reader-visual"><button onClick={()=>setZoom(true)}><img src={BASE+board} alt={"Storyboard for "+work.title}/><span>EXPAND VISUAL ↗</span></button><figcaption>VISUAL DEVELOPMENT / STORYBOARD</figcaption></figure>}{zoom&&<div className="reader-zoom" onClick={()=>setZoom(false)}><button onClick={()=>setZoom(false)}>CLOSE ×</button><img src={BASE+board} alt={"Expanded storyboard for "+work.title}/></div>}<article className="thread-manuscript" dangerouslySetInnerHTML={{__html:safeBody(work.body)}}/><nav className="reader-pagination"><button disabled={!prev} onClick={()=>prev&&onNavigate(prev.id)}><small>PREVIOUS</small><b>{prev?.title||"—"}</b></button><button disabled={!next} onClick={()=>next&&onNavigate(next.id)}><small>NEXT</small><b>{next?.title||"—"}</b></button></nav></main>}
function ContactForm(){
 const [form,setForm]=useState({name:"",email:"",message:""});
 const [status,setStatus]=useState("");
 const [busy,setBusy]=useState(false);
 const submit=async e=>{
  e.preventDefault();setBusy(true);setStatus("");
  try{
   const response=await fetch("/api/contact",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(form)});
   const payload=await response.json().catch(()=>({}));
   if(!response.ok)throw Error(payload.error||"The message could not be sent.");
   setStatus("MESSAGE RECEIVED. THANK YOU.");setForm({name:"",email:"",message:""});
  }catch(error){
   const subject=encodeURIComponent("Project enquiry — "+(form.name||"Website visitor"));
   const body=encodeURIComponent("Name: "+form.name+"\nEmail: "+form.email+"\n\n"+form.message);
   setStatus("The direct form is unavailable. Use the email link below to send your enquiry.");
   window.location.href="mailto:swayamranpise.in31@gmail.com?subject="+subject+"&body="+body;
  }finally{setBusy(false)}
 };
 return <div className="thread-contact"><form onSubmit={submit}>
  <div className="contact-fields"><label><span>YOUR NAME</span><input required maxLength="120" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Name"/></label><label><span>EMAIL ADDRESS</span><input required type="email" maxLength="254" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="you@example.com"/></label></div>
  <label className="contact-message"><span>WHAT ARE YOU THINKING?</span><textarea required minLength="10" maxLength="5000" rows="3" value={form.message} onChange={e=>setForm({...form,message:e.target.value})} placeholder="Tell me about the project…"/></label>
  <div className="contact-submit"><button type="submit" disabled={busy}>{busy?"SENDING…":"SEND AN ENQUIRY"} <b>↗</b></button><span role="status">{status}</span></div>
 </form><a className="contact-email" href="mailto:swayamranpise.in31@gmail.com">OR WRITE DIRECTLY · SWAYAMRANPISE.IN31@GMAIL.COM ↗</a></div>
}
function Search({items,onClose,onOpen}){
 const [q,setQ]=useState(""),[kind,setKind]=useState("all");
 useEffect(()=>{const key=e=>{if(e.key==="Escape")onClose()};addEventListener("keydown",key);return()=>removeEventListener("keydown",key)},[onClose]);
 useEffect(()=>{const old=document.body.style.overflow;document.body.style.overflow="hidden";return()=>{document.body.style.overflow=old}},[]);
 const kinds=[["all","ALL WORK"],["documentary","DOCUMENTARY"],["editorial","EDITORIAL"],["brand","BRAND"],["feature-film","FEATURE FILM"],["short-film","SHORT FILM"]];
 const matches=items.filter(w=>(kind==="all"||w.kind===kind)&&(!q||(w.title+" "+w.kind+" "+(w.section||"")+" "+(w.market||"")+" "+(w.body||"")).toLowerCase().includes(q.toLowerCase())));
 return <div className="thread-search" role="dialog" aria-modal="true" aria-label="Search the archive" onMouseDown={e=>e.target===e.currentTarget&&onClose()}><section>
  <button className="search-close" onClick={onClose}>CLOSE ×</button><label>THE COMPLETE ARCHIVE / {items.length} ORIGINAL WORKS</label>
  <input autoFocus value={q} onChange={e=>setQ(e.target.value)} placeholder="A title, a subject, an idea…"/>
  <div className="archive-filters">{kinds.map(([value,label])=><button key={value} className={kind===value?"active":""} onClick={()=>setKind(value)}>{label}</button>)}</div>
  <p className="archive-count">{matches.length} {matches.length===1?"WORK":"WORKS"} FOUND</p>
  <div className="archive-results">{matches.map((w,j)=><button key={w.id} onClick={()=>onOpen("read/"+w.id)}><span>{String(j+1).padStart(2,"0")} / {w.kind.toUpperCase()}</span><b>{w.title}</b><i>↗</i></button>)}{matches.length===0&&<p className="archive-empty">NO MATCHES. TRY ANOTHER TITLE OR SUBJECT.</p>}</div>
 </section></div>
}
export default function App(){const [items,setItems]=useState([]),[loading,setLoading]=useState(true),[error,setError]=useState(""),[route,setRoute]=useState(location.hash.replace(/^#\/?/,"")),[search,setSearch]=useState(false);
 useEffect(()=>{let active=true;const load=async()=>{try{const api=await fetch("/api/works",{headers:{accept:"application/json"}});if(api.ok){const p=await api.json();if(Array.isArray(p.data)&&p.data.length)return p.data}}catch(e){console.info("Using local portfolio archive.")}const r=await fetch(BASE+"data/manifest.json",{cache:"no-cache"});if(!r.ok)throw Error("Archive manifest unavailable.");const m=await r.json();const chunks=await Promise.all(m.chunks.map(async c=>{const x=await fetch(BASE+c.path,{cache:"no-cache"});if(!x.ok)throw Error("Unable to load "+c.path);return x.json()}));const all=chunks.flat();if(all.length!==m.total)throw Error("Archive integrity check failed.");return all};load().then(x=>{if(active){setItems(x);setLoading(false)}}).catch(e=>{if(active){setError(e.message);setLoading(false)}});const change=()=>setRoute(location.hash.replace(/^#\/?/,""));addEventListener("hashchange",change);return()=>{active=false;removeEventListener("hashchange",change)}},[]);
 useEffect(()=>{scrollTo({top:0,behavior:"instant"});if(typeof window.gtag==="function"){window.gtag("event","page_view",{page_path:location.pathname+location.hash,page_title:document.title,page_location:location.href});if(route.startsWith("read/"))window.gtag("event","script_open",{script_id:route.split("/")[1]})}},[route]);
 useEffect(()=>{document.title=(route.startsWith("read/")?items.find(w=>w.id===route.split("/")[1])?.title||"Manuscript":"Swayam Ranpise — One Thread")},[route,items]);
 const open=p=>{setSearch(false);location.hash=p},home=()=>{location.hash="";scrollTo({top:0,behavior:"smooth"})};if(loading)return <div className="thread-loading">SR <span>CONNECTING THE THREAD…</span></div>;if(error)return <div className="thread-loading">{error}<button onClick={()=>location.reload()}>RETRY ↻</button></div>;const parts=route.split("/"),work=parts[0]==="read"?items.find(w=>w.id===parts[1]):null;return <>{work?<WorkReader work={work} items={items} onBack={home} onNavigate={id=>open("read/"+id)}/>:<ImmersiveHome items={items} onOpen={open} onSearch={()=>setSearch(true)}/ >}{search&&<Search items={items} onClose={()=>setSearch(false)} onOpen={open}/>}</>}
