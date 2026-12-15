const JSON_HEADERS={"content-type":"application/json; charset=utf-8","cache-control":"no-store","x-content-type-options":"nosniff","referrer-policy":"no-referrer","x-frame-options":"DENY"};
const json=(data,status=200)=>new Response(JSON.stringify(data),{status,headers:JSON_HEADERS});
const CHUNKS=Array.from({length:7},(_,i)=>`/data/manuscripts-${String(i+1).padStart(2,"0")}.json`);
async function seedIfEmpty(env){
 const row=await env.DB.prepare("SELECT COUNT(*) AS total FROM works").first();
 if(Number(row?.total||0)>0)return Number(row.total);
 const all=[];
 for(const path of CHUNKS){
  const response=await env.ASSETS.fetch(new Request(new URL(path,"https://portfolio.internal")));
  if(!response.ok)throw new Error("Could not load archive seed "+path);
  const chunk=await response.json();all.push(...chunk);
 }
 const statements=all.map(w=>env.DB.prepare("INSERT OR IGNORE INTO works (id,kind,title,section,market,body,source_url,created_at,updated_at) VALUES (?,?,?,?,?,?,?,?,?)").bind(
  String(w.id),String(w.kind||""),String(w.title||""),String(w.section||""),String(w.market||""),String(w.body||""),String(w.sourceUrl||""),new Date().toISOString(),new Date().toISOString()
 ));
 for(let i=0;i<statements.length;i+=50)await env.DB.batch(statements.slice(i,i+50));
 return all.length;
}
function safePath(path){return String(path||"/").slice(0,500)}
export default {
 async fetch(request,env){
  const url=new URL(request.url),path=url.pathname;
  if(!path.startsWith("/api/"))return env.ASSETS.fetch(request);
  if(request.method==="OPTIONS")return new Response(null,{status:204,headers:{"access-control-allow-origin":url.origin,"access-control-allow-methods":"GET,POST,OPTIONS","access-control-allow-headers":"content-type","access-control-max-age":"86400"}});
  try{
   if(path==="/api/health"&&request.method==="GET"){
    const result=await env.DB.prepare("SELECT COUNT(*) AS works FROM works").first();
    return json({ok:true,service:"swayam-portfolio-api",database:"connected",works:Number(result?.works||0),version:"1.0.0"});
   }
   if(path==="/api/works"&&request.method==="GET"){
    await seedIfEmpty(env);
    const q=(url.searchParams.get("q")||"").trim().slice(0,120),kind=(url.searchParams.get("kind")||"").trim().slice(0,40);
    const rows=await env.DB.prepare("SELECT id,kind,title,section,market,body,source_url AS sourceUrl FROM works WHERE (?='' OR kind=?) AND (?='' OR title LIKE '%'||?||'%' OR body LIKE '%'||?||'%') ORDER BY kind,title").bind(kind,kind,q,q,q).all();
    return json({data:rows.results||[],total:rows.results?.length||0,source:"d1"});
   }
   const workMatch=path.match(/^\/api\/works\/([a-zA-Z0-9-]+)$/);
   if(workMatch&&request.method==="GET"){
    await seedIfEmpty(env);
    const work=await env.DB.prepare("SELECT id,kind,title,section,market,body,source_url AS sourceUrl FROM works WHERE id=?").bind(workMatch[1]).first();
    return work?json({data:work}):json({error:"Work not found"},404);
   }
   if(path==="/api/analytics/summary"&&request.method==="GET"){
    const token=request.headers.get("authorization")||"";
    if(!env.ADMIN_TOKEN||token!=="Bearer "+env.ADMIN_TOKEN)return json({error:"Unauthorized"},401);
    const totals=await env.DB.prepare("SELECT COUNT(*) AS views,COUNT(DISTINCT NULLIF(session_id,'')) AS visitors FROM analytics_events WHERE event='page_view'").first();
    const daily=await env.DB.prepare("SELECT substr(created_at,1,10) AS date,COUNT(*) AS views,COUNT(DISTINCT NULLIF(session_id,'')) AS visitors FROM analytics_events WHERE event='page_view' AND created_at>=datetime('now','-30 days') GROUP BY substr(created_at,1,10) ORDER BY date").all();
    const popular=await env.DB.prepare("SELECT page_path,MAX(page_title) AS page_title,COUNT(*) AS views FROM analytics_events WHERE event='page_view' GROUP BY page_path ORDER BY views DESC LIMIT 10").all();
    return json({totalViews:Number(totals?.views||0),uniqueVisitors:Number(totals?.visitors||0),daily:daily.results||[],popular:popular.results||[]});
   }
   if(path==="/api/events"&&request.method==="POST"){
    const length=Number(request.headers.get("content-length")||0);
    if(length>4096)return json({error:"Request too large"},413);
    const payload=await request.json();
    if(!payload||typeof payload!=="object"||Array.isArray(payload))return json({error:"Invalid event payload"},400);
    const event=String(payload.event||"page_view").slice(0,40),pagePath=safePath(payload.page_path),title=String(payload.page_title||"").slice(0,200),session=String(payload.session_id||"").slice(0,80);
    if(event!=="page_view"||!pagePath.startsWith("/")||pagePath.startsWith("//"))return json({error:"Invalid event or page path"},400);
    await env.DB.prepare("INSERT INTO analytics_events (event,page_path,page_title,session_id,created_at) VALUES (?,?,?,?,?)").bind(event,pagePath,title,session,new Date().toISOString()).run();
    return json({ok:true});
   }
   if(path==="/api/admin/messages"&&request.method==="GET"){
    const token=request.headers.get("authorization")||"";
    if(!env.ADMIN_TOKEN||token!=="Bearer "+env.ADMIN_TOKEN)return json({error:"Unauthorized"},401);
    const rows=await env.DB.prepare("SELECT id,name,email,message,status,created_at AS createdAt FROM contact_messages ORDER BY id DESC LIMIT 100").all();
    return json({data:rows.results||[]});
   }
   if(path==="/api/contact"&&request.method==="POST"){
    const length=Number(request.headers.get("content-length")||0);
    if(length>8192)return json({error:"Request too large"},413);
    const p=await request.json();
    if(!p||typeof p!=="object"||Array.isArray(p))return json({error:"Invalid contact payload"},400);
    if(p.website)return json({ok:true});
    const name=String(p.name||"").trim().slice(0,120),email=String(p.email||"").trim().slice(0,254),message=String(p.message||"").trim().slice(0,5000);
    if(!name||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||message.length<10)return json({error:"Please provide a name, valid email and message (at least 10 characters)."},400);
    await env.DB.prepare("INSERT INTO contact_messages (name,email,message,status,created_at) VALUES (?,?,?,'new',?)").bind(name,email,message,new Date().toISOString()).run();
    return json({ok:true,message:"Message received."},201);
   }
   return json({error:"API route not found"},404);
  }catch(error){return json({error:"Internal API error",detail:env.ENVIRONMENT==="development"?String(error):undefined},500)}
 }
};