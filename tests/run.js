#!/usr/bin/env node
/* Statecraft: Oregon checks. Builds a copy of index.html with a test script
   injected, opens it in headless Chrome, reads the result the script writes
   into <textarea id="__dom">, and says pass or fail.

     node tests/run.js                 every check
     node tests/run.js --quick         one playthrough seed instead of three
     node tests/run.js audit phone     only the named checks
     node tests/run.js --verbose       also print what each check saw

   Needs Node and Google Chrome. The duplicate-key check also needs
   `npm install` run once inside tests/. Set CHROME to Chrome's path if it is
   not in the usual place. Built pages go to tests/out/, which git ignores. */
const fs=require("fs"), path=require("path"), http=require("http"), os=require("os"), {spawn,spawnSync}=require("child_process");
const TESTS=__dirname, REPO=path.join(TESTS,".."), OUT=path.join(TESTS,"out"), GAME=path.join(REPO,"index.html");
const args=process.argv.slice(2), quick=args.includes("--quick"), verbose=args.includes("--verbose"), only=args.filter(a=>!a.startsWith("--"));

function findChrome(){
  const c=[process.env.CHROME, "C:/Program Files/Google/Chrome/Application/chrome.exe", "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "/usr/bin/google-chrome", "/usr/bin/chromium", "/usr/bin/chromium-browser"];
  return c.find(p=>p&&fs.existsSync(p));
}
const CHROME=findChrome();
if(!CHROME){ console.error("Chrome not found. Set CHROME to its path."); process.exit(2); }
fs.mkdirSync(OUT,{recursive:true});

/* The game with a case's script appended, saved in tests/out/ with a <base>
   so its images still load from the repository root. */
function build(caseFile,name){
  let s=fs.readFileSync(GAME,"utf8");
  s=s.replace(/<head>/i,'<head><base href="../../">');
  const i=s.lastIndexOf("</body>");
  s=s.slice(0,i)+"<script>\n"+fs.readFileSync(path.join(TESTS,"cases",caseFile),"utf8")+"\n</script>\n</body>"+s.slice(i+7);
  fs.writeFileSync(path.join(OUT,name),s); return "tests/out/"+name;
}
/* A plain file server on the repository, so pages run over http as they do
   on GitHub Pages (a canvas holding the seal can then be exported). */
function serve(){
  const types={".html":"text/html",".js":"text/javascript",".webp":"image/webp",".png":"image/png",".jpg":"image/jpeg",".svg":"image/svg+xml",".css":"text/css"};
  const srv=http.createServer((req,res)=>{ const p=path.join(REPO,decodeURIComponent(req.url.split("?")[0]));
    if(!p.startsWith(REPO)){ res.writeHead(403); res.end(); return; }
    fs.readFile(p,(e,d)=>{ if(e){ res.writeHead(404); res.end(); return; } res.writeHead(200,{"Content-Type":types[path.extname(p)]||"application/octet-stream"}); res.end(d); }); });
  return new Promise(r=>srv.listen(0,"127.0.0.1",()=>r(srv)));
}
function chrome(url,{w=1300,h=900,budget=30000,logs=false}={}){
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),"sc-chrome-"));
  const a=["--headless=new","--disable-gpu","--no-sandbox","--user-data-dir="+dir,"--window-size="+w+","+h,"--virtual-time-budget="+budget];
  if(logs)a.push("--enable-logging=stderr","--v=0");
  a.push("--dump-dom",url);
  return new Promise(res=>{ const p=spawn(CHROME,a); let out="",err="";
    p.stdout.on("data",d=>out+=d); p.stderr.on("data",d=>err+=d);
    p.on("close",()=>{ try{ fs.rmSync(dir,{recursive:true,force:true}); }catch(e){} res({out,err}); }); });
}
let lastRaw=null;
const result=dom=>{ const m=dom.match(/<textarea id="__dom">([\s\S]*?)<\/textarea>/);
  return lastRaw=m?m[1].replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&amp;/g,"&"):null; };

const CASES=[
  {name:"crlf", about:"index.html keeps Windows line endings throughout", run:async()=>{
    const s=fs.readFileSync(GAME,"utf8"), n=(s.match(/[^\r]\n/g)||[]).length; return {ok:n===0, detail:n?n+" bare line endings":"all CRLF"}; }},
  {name:"versions", about:"the version history runs oldest to newest with no version twice, and ends on the current version", run:async()=>{
    const s=fs.readFileSync(GAME,"utf8"), i=s.indexOf("const VERSION_HISTORY=["), j=s.indexOf("\n];",i);
    const vs=[...s.slice(i,j).matchAll(/^\s*\["([0-9]+)\.([0-9]+)"/gm)].map(m=>[+m[1],+m[2]]), cur=(s.match(/const GAME_VERSION="([0-9.]+)"/)||[])[1];
    const bad=[]; for(let k=1;k<vs.length;k++){ const a=vs[k-1], b=vs[k]; if(a[0]>b[0]||(a[0]===b[0]&&a[1]>=b[1]))bad.push(a.join(".")+" before "+b.join(".")); }
    const last=vs.length?vs[vs.length-1].join("."):"none";
    if(last!==cur)bad.push("ends on "+last+", but the game is "+cur);
    return {ok:vs.length>0&&!bad.length, detail:bad.length?bad.slice(0,5).join("; "):vs.length+" entries in order, ending on "+cur}; }},
  {name:"load", about:"the page loads with no uncaught errors", run:async b=>{
    const {err}=await chrome(b+"/index.html",{budget:15000,logs:true}); const n=(err.match(/Uncaught/g)||[]).length;
    return {ok:n===0, detail:n?err.split("\n").filter(l=>/Uncaught/.test(l)).slice(0,3).join("\n"):"no uncaught errors"}; }},
  {name:"dupkeys", about:"no object literal names the same key twice", run:async()=>{
    try{ require.resolve("acorn",{paths:[TESTS]}); }catch(e){ return {ok:null, detail:"skipped: run `npm install` in tests/"}; }
    const r=spawnSync(process.execPath,[path.join(TESTS,"tools","dupkeys.js"),GAME],{encoding:"utf8"});
    const out=(r.stdout||"").trim(); return {ok:/^0 duplicate keys$/m.test(out), detail:out.split("\n").slice(-3).join("\n")}; }},
  {name:"audit", about:"every law, stage and reference is sound, and all 291 pages render", run:async b=>{
    const t=result((await chrome(b+"/"+build("audit.js","audit.html")+"?seed=MVY8TEST",{budget:120000})).out);
    if(t==null)return {ok:false, detail:"no result"};
    const bad=t.split("\n").filter(l=>l&&!/^\[style\]|^\[text\] law persReform|^pages rendered|^errors: \[\]$/.test(l));
    return {ok:!bad.length&&/errors: \[\]/.test(t), detail:bad.length?bad.slice(0,8).join("\n"):(t.match(/pages rendered: \d+/)||[""])[0]}; }},
  {name:"crisis-loops", about:"no crisis pushes the measure that ends it the wrong way", run:async b=>{
    const t=result((await chrome(b+"/"+build("crisis-loops.js","loops.html")+"?seed=MVY8TEST",{budget:20000})).out)||"";
    const loops=t.split("\n").filter(l=>/^LOOP /.test(l));
    return {ok:/loops: 0/.test(t)&&/errors: \[\]/.test(t), detail:loops.length?loops.join("\n"):(t.match(/measures checked.*/)||["no result"])[0]}; }},
  {name:"situation-pages", about:"every crisis and bright spot page has one ending box, ways out inside it", run:async b=>{
    const t=result((await chrome(b+"/"+build("situation-pages.js","sitpages.html")+"?seed=MVY8TEST",{budget:30000})).out)||"";
    const badl=t.split("\n").filter(l=>/^(BAD|ERR|ORDER|EXTRA) /.test(l));
    return {ok:/inconsistent: 0/.test(t)&&/errors: \[\]/.test(t), detail:badl.length?badl.join("\n"):(t.match(/pages checked.*/)||["no result"])[0]}; }},
  {name:"ballot-groups", about:"the groups on a ballot measure add up to its headline poll", run:async b=>{
    const t=result((await chrome(b+"/"+build("ballot-groups.js","ballotgroups.html")+"?seed=MVY8TEST",{budget:60000})).out)||"";
    const gaps=t.split("\n").filter(l=>/^(GAP|ERR) /.test(l));
    return {ok:/off: 0,/.test(t)&&/errors: \[\]/.test(t), detail:gaps.length?gaps.slice(0,8).join("\n"):(t.match(/group averages.*/)||["no result"])[0]}; }},
  {name:"approval-reasons", about:"the reasons listed for each group add up to its approval", run:async b=>{
    const t=result((await chrome(b+"/"+build("approval-reasons.js","reasons.html")+"?seed=MVY8TEST",{budget:90000})).out)||"";
    const gaps=t.split("\n").filter(l=>/^(GAP|ERR|no |the forecast|county|resuming|an older|complacency|revenue)/.test(l));
    return {ok:/off: 0,/.test(t)&&/errors: \[\]/.test(t)&&!gaps.length, detail:gaps.length?gaps.slice(0,8).join("\n"):(t.match(/.*off.*/)||["no result"])[0]}; }},
  {name:"forecast", about:"the vote forecast matches the election, and a resumed save keeps its history", run:async b=>{
    const t=result((await chrome(b+"/"+build("forecast.js","forecast.html")+"?seed=MVY8TEST",{budget:120000})).out)||"";
    const gaps=t.split("\n").filter(l=>/^(GAP|ERR|no |the forecast|county|resuming|an older|complacency|revenue)/.test(l));
    return {ok:/problems: 0,/.test(t)&&/errors: \[\]/.test(t)&&!gaps.length, detail:gaps.length?gaps.slice(0,8).join("\n"):(t.match(/.*problems.*/)||["no result"])[0]}; }},
  {name:"chamber-results", about:"flips, ties and supermajorities are named under the seat bars, and the three-fifths line goes with its rule", run:async b=>{
    const t=result((await chrome(b+"/"+build("chamber-results.js","chambers.html")+"?seed=MVY8TEST",{budget:30000})).out)||"";
    const badl=t.split("\n").filter(l=>/^(BAD|ERR) /.test(l));
    return {ok:/problems: 0$/m.test(t)&&/errors: \[\]/.test(t), detail:badl.length?badl.slice(0,8).join("\n"):(t.match(/chamber results.*/)||["no result"])[0]}; }},
  {name:"opposition", about:"the challenger is on Your Re-election and momentum has its gauge and page", run:async b=>{
    const t=result((await chrome(b+"/"+build("opposition.js","opposition.html")+"?seed=MVY8TEST",{budget:30000})).out)||"";
    const badl=t.split("\n").filter(l=>/^(BAD|ERR) /.test(l));
    return {ok:/problems: 0$/m.test(t)&&/errors: \[\]/.test(t), detail:badl.length?badl.slice(0,8).join("\n"):(t.match(/opposition checks.*/)||["no result"])[0]}; }},
  {name:"group-pages", about:"group pages show ten reasons and net program figures, Strain and Overload are one crisis, and surnames are spread out", run:async b=>{
    const t=result((await chrome(b+"/"+build("group-pages.js","grouppages.html")+"?seed=MVY8TEST",{budget:40000})).out)||"";
    const badl=t.split("\n").filter(l=>/^(BAD|ERR) /.test(l));
    return {ok:/problems: 0$/m.test(t)&&/errors: \[\]/.test(t), detail:badl.length?badl.slice(0,8).join("\n"):(t.match(/group page checks.*/)||["no result"])[0]}; }},
  {name:"save-slots", about:"the title screen and two save slots: the saves sit on the title screen with Continue on the most recent, New Game and a scenario page say which slot they take and let you pick, each game saves to its own, a save can be deleted, and How to play opens from the menu and from New Game", run:async b=>{
    const t=result((await chrome(b+"/"+build("save-slots.js","slots.html"),{budget:60000})).out)||"";
    const badl=t.split("\n").filter(l=>/^(BAD|ERR) /.test(l));
    return {ok:/problems: 0$/m.test(t)&&/errors: \[\]/.test(t), detail:badl.length?badl.slice(0,8).join("\n"):(t.match(/save slot checks.*/)||["no result"])[0]}; }},
  {name:"committees", about:"committee gavels in each chamber, the roles beside members' names, a bill held or buried in committee, passing gavels from the committees panel, and coalition gavels in the PR chamber", run:async b=>{
    const t=result((await chrome(b+"/"+build("committees.js","committees.html")+"?seed=MVY8TEST",{budget:60000})).out)||"";
    const badl=t.split("\n").filter(l=>/^(BAD|ERR) /.test(l));
    return {ok:/problems: 0$/m.test(t)&&/errors: \[\]/.test(t), detail:badl.length?badl.slice(0,8).join("\n"):(t.match(/committee checks.*/)||["no result"])[0]}; }},
  {name:"exec-orders", about:"your legislators react to a left or right executive order by their own views: resentment in full, agreement at a fifth, and the order page says how many", run:async b=>{
    const t=result((await chrome(b+"/"+build("exec-orders.js","execorders.html")+"?seed=MVY8TEST",{budget:30000})).out)||"";
    const badl=t.split("\n").filter(l=>/^(BAD|ERR) /.test(l));
    return {ok:/problems: 0$/m.test(t)&&/errors: \[\]/.test(t), detail:badl.length?badl.slice(0,8).join("\n"):(t.match(/executive order checks.*/)||["no result"])[0]}; }},
  {name:"appointees", about:"your legislators judge an appointee by their own views on what the post runs, at confirmation and harder when you remove one early",  run:async b=>{
    const t=result((await chrome(b+"/"+build("appointees.js","appointees.html")+"?seed=MVY8TEST",{budget:30000})).out)||"";
    const badl=t.split("\n").filter(l=>/^(BAD|ERR) /.test(l));
    return {ok:/problems: 0$/m.test(t)&&/errors: \[\]/.test(t), detail:badl.length?badl.slice(0,8).join("\n"):(t.match(/appointee checks.*/)||["no result"])[0]}; }},
  {name:"scenarios", about:"Play Scenario's four pages hold their choices and start the game, Severe Recession opens in a long slump with $5B in reserves, the set-aside Downturn and Blackout Winter open in their crises, Greater Idaho is a Democratic start, PR talks lock pledges onto the platform, Greater Idaho holds a county vote each May, federal aid follows the quake and the Downturn stimulus runs six quarters, the Preparedness Act builds up, a heat dome brings Blackout Winter's blackouts back, the PR scenarios add no rural alienation, the credit rating follows its score through outlooks and reviews, and a PR game resumes with its one Senate", run:async b=>{
    const t=result((await chrome(b+"/"+build("scenarios.js","scenarios.html")+"?seed=MVY8TEST",{budget:60000})).out)||"";
    const badl=t.split("\n").filter(l=>/^(BAD|ERR) /.test(l));
    return {ok:/problems: 0$/m.test(t)&&/errors: \[\]/.test(t), detail:badl.length?badl.slice(0,8).join("\n"):(t.match(/scenario checks.*/)||["no result"])[0]}; }},
  {name:"rebuild", about:"After the Big One: the rebuild starts with the quake, climbs at the pace set on its own page (a preset or dollars on a slider, with a projected toll for each), opened from a short board card, with a page per public service,, is half paid by Washington while the declaration lasts, eases and ends the quake, pays its goal once, and brings its scheduled cards, a choice of where repairs go first, a federal aid notice, recovery measures, people leaving the state, seasons, aftershocks and anniversaries", run:async b=>{
    const t=result((await chrome(b+"/"+build("rebuild.js","rebuild.html")+"?seed=MVY8TEST",{budget:30000})).out)||"";
    const badl=t.split("\n").filter(l=>/^(BAD|ERR) /.test(l));
    return {ok:/problems: 0$/m.test(t)&&/errors: \[\]/.test(t), detail:badl.length?badl.slice(0,8).join("\n"):(t.match(/rebuild checks.*/)||["no result"])[0]}; }},
  {name:"rebuild-next", about:"After the Big One, what comes next: each region opens for one of two plans once it is nearly rebuilt, priced by its pace, its effects growing and then holding, with one question each, and the board, map, marks, record and save all carry it; nothing new reaches the ballot after the quake, amendments pass the legislature, and recalls stop, and the quarterly report maps what each region gained or lost; the rebuild plays back from its frames, and the scenario's last screen opens on Oregon, not the vote", run:async b=>{
    const t=result((await chrome(b+"/"+build("rebuild-next.js","rebuild-next.html")+"?seed=MVY8TEST",{budget:20000})).out)||"";
    const badl=t.split("\n").filter(l=>/^(BAD|ERR) /.test(l));
    return {ok:/problems: 0$/m.test(t)&&/errors: \[\]/.test(t), detail:badl.length?badl.slice(0,8).join("\n"):(t.match(/rebuild-next checks.*/)||["no result"])[0]}; }},
  {name:"timing", about:"After the Big One's timing: laws go on the table when their problem appears, the emergency's own laws expire with it, at most two news screens a quarter, the held crises come back a year after the emergency and one a quarter, the world is calibrated with the crises that return, and investment comes back after the emergency", run:async b=>{
    const t=result((await chrome(b+"/"+build("timing.js","timing.html")+"?seed=MVY8TEST",{budget:30000})).out)||"";
    const badl=t.split("\n").filter(l=>/^(BAD|ERR) /.test(l));
    return {ok:/problems: 0$/m.test(t)&&/errors: \[\]/.test(t), detail:badl.length?badl.slice(0,8).join("\n"):(t.match(/timing checks.*/)||["no result"])[0]}; }},
  {name:"events", about:"random events: one of those that came up starts, at random, the one-off events come once a game, repeatable ones rest between repeats, and Administrative Overhead opens with room above it", run:async b=>{
    const t=result((await chrome(b+"/"+build("events.js","events.html")+"?seed=MVY8TEST",{budget:30000})).out)||"";
    const badl=t.split("\n").filter(l=>/^(BAD|ERR) /.test(l));
    return {ok:/problems: 0$/m.test(t)&&/errors: \[\]/.test(t), detail:badl.length?badl.slice(0,8).join("\n"):(t.match(/event checks.*/)||["no result"])[0]}; }},
  {name:"economy", about:"lost ground comes back: after a slump the economy grows faster than trend to make up the output it lost, once whatever held it down has lifted", run:async b=>{
    const t=result((await chrome(b+"/"+build("economy.js","economy.html")+"?seed=MVY8TEST",{budget:30000})).out)||"";
    const badl=t.split("\n").filter(l=>/^(BAD|ERR) /.test(l));
    return {ok:/problems: 0$/m.test(t)&&/errors: \[\]/.test(t), detail:badl.length?badl.slice(0,8).join("\n"):(t.match(/economy checks.*/)||["no result"])[0]}; }},
  {name:"recession", about:"Severe Recession: its goal needs a full year below the line, pays once and is on the Governing Board, its cards come on a schedule and each once, the reserves protect what the governor chose, the stimulus goes where it is sent and ends on a cliff, its laws expire, a failed referral brings automatic cuts, the legislature returns when the reserves run low or the governor calls it, each session asks for part of the hole, waiting deepens it and bills put off come back, and it and After the Big One end with the second term", run:async b=>{
    const t=result((await chrome(b+"/"+build("recession.js","recession.html")+"?seed=MVY8TEST",{budget:30000})).out)||"";
    const badl=t.split("\n").filter(l=>/^(BAD|ERR) /.test(l));
    return {ok:/problems: 0$/m.test(t)&&/errors: \[\]/.test(t), detail:badl.length?badl.slice(0,8).join("\n"):(t.match(/recession checks.*/)||["no result"])[0]}; }},
  {name:"election-years", about:"every vote is dated by the November it is held in, on the primaries, midterms, generals, last-election pages, share card and Your Record, and an older save's years are put right once", run:async b=>{
    const t=result((await chrome(b+"/"+build("election-years.js","election-years.html")+"?seed=MVY8TEST",{budget:30000})).out)||"";
    const badl=t.split("\n").filter(l=>/^(BAD|ERR) /.test(l));
    return {ok:/problems: 0$/m.test(t)&&/errors: \[\]/.test(t), detail:badl.length?badl.slice(0,8).join("\n"):(t.match(/election year checks.*/)||["no result"])[0]}; }},
  {name:"ui", about:"no This quarter strip, one-line crises in the rail, seed controls in the Menu, folded voter-group rows and budget forces, no New on the first quarter, intros that fold after a visit, and text that reads at 4.5:1", run:async b=>{
    const t=result((await chrome(b+"/"+build("ui.js","ui.html")+"?seed=MVY8TEST",{budget:30000})).out)||"";
    const badl=t.split("\n").filter(l=>/^(BAD|ERR) /.test(l));
    return {ok:/problems: 0$/m.test(t)&&/errors: \[\]/.test(t), detail:badl.length?badl.slice(0,8).join("\n"):(t.match(/ui checks.*/)||["no result"])[0]}; }},
  {name:"vote-screens", about:"vote screens describe the law, the change and every stage", run:async b=>{
    const t=result((await chrome(b+"/"+build("vote-screens.js","vote.html"),{budget:30000})).out)||"";
    return {ok:/note mismatches: none/.test(t)&&/errors: \[\]/.test(t), detail:(t.match(/staged laws.*/)||["no result"])[0]}; }},
  {name:"record-page", about:"Your Record: tallies, 19 measures with trends, the timeline", run:async b=>{
    const t=result((await chrome(b+"/"+build("record-page.js","record.html")+"?seed=MX0Z7SY2&m=test",{budget:150000})).out)||"";
    return {ok:/rows with trend: 19 \/ 19/.test(t)&&/errors: \[\]/.test(t), detail:(t.match(/page:.*/)||["no result"])[0]}; }},
  {name:"share", about:"the share popups save, copy and link correctly", run:async b=>{
    const t=result((await chrome(b+"/"+build("share.js","share.html")+"?seed=MWZZWBGV&m=test",{budget:120000})).out)||"";
    return {ok:/errors: \[\]/.test(t)&&/statecraft-oregon-election/.test(t), detail:(t.match(/election popup:.*/)||["no result"])[0].slice(0,140)}; }},
  {name:"phone", about:"no screen runs off the side of a 390px phone, and the buttons that start a game stay clear of the address bar", run:async b=>{
    const page=build("phone.js","phone.html");
    fs.writeFileSync(path.join(OUT,"phone-frame.html"),'<!doctype html><html><body style="margin:0"><iframe src="phone.html?seed=MVY8TEST" style="width:390px;height:844px;border:0"></iframe>'
      +'<script>addEventListener("message",function(e){ if(e.data&&e.data.result){ var t=document.createElement("textarea"); t.id="__dom"; t.textContent=e.data.result; document.body.appendChild(t); } });</script></body></html>');
    const t=result((await chrome(b+"/tests/out/phone-frame.html",{w:600,h:900,budget:40000})).out)||"";
    const over=t.split("\n").filter(l=>/OVERFLOWS/.test(l));
    return {ok:!!t&&!over.length&&/errors: \[\]/.test(t), detail:t?(over.join("\n")||"every screen fits"):"no result"}; }},
  ...(quick?["AUD1","CASCADIA"]:["AUD1","AUD2","AUD3","CASCADIA"]).map(seed=>({name:"play-"+seed, about:"a bot plays two years on seed "+seed+" with no errors or bad values"+(seed==="CASCADIA"?" (a regular game the quake strikes in its second quarter, with the rebuild)":""), run:async b=>{
    const t=result((await chrome(b+"/"+build("playthrough.js","play.html")+"?seed="+seed,{budget:400000})).out)||"";
    return {ok:/errors 0/.test(t)&&!/PROB/.test(t), detail:t.split("\n").slice(0,4).join("\n")||"no result"}; }}))
];

(async()=>{
  const srv=await serve(), base="http://127.0.0.1:"+srv.address().port;
  const list=CASES.filter(c=>!only.length||only.some(o=>c.name===o||c.name.startsWith(o+"-")));
  let fail=0, skip=0;
  for(const c of list){
    const t0=Date.now(); process.stdout.write(("  "+c.name).padEnd(18));
    lastRaw=null; let r; try{ r=await c.run(base); }catch(e){ r={ok:false, detail:e.message}; }
    const mark=r.ok===null?"SKIP":r.ok?"PASS":"FAIL"; if(r.ok===false)fail++; if(r.ok===null)skip++;
    console.log(mark+"  "+((Date.now()-t0)/1000).toFixed(0)+"s  "+c.about);
    const show=verbose&&lastRaw!=null?lastRaw:r.ok!==true?r.detail:null;
    if(show)console.log(show.split("\n").map(l=>"      "+l).join("\n"));
  }
  srv.close();
  console.log("\n"+(list.length-fail-skip)+" passed, "+fail+" failed"+(skip?", "+skip+" skipped":""));
  process.exit(fail?1:0);
})();
