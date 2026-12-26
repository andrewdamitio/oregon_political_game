// Lost ground comes back: the economy remembers the path it was on, and once
// whatever held it down lifts it grows faster than trend to make up the
// ground. Nothing comes back while the drag is still there, the path gives up
// part of the gap each quarter, and the quake emergency has no catch-up.
window.addEventListener("error",function(e){ window.__terr=(window.__terr||[]).concat(e.message+" @"+e.lineno); });
setTimeout(function(){ var out=[], bad=0, n=0;
 var ok=function(x,why){ n++; if(!x){ bad++; out.push("BAD "+why); } };
 var near=function(a,b,e){ return Math.abs(a-b)<(e||0.011); };
 try{
  document.querySelectorAll(".modal").forEach(function(m){ m.classList.add("hidden"); });
  localStorage.setItem("sc_scenario",""); bootWorld("liberal");
  document.querySelectorAll(".modal").forEach(function(m){ m.classList.add("hidden"); });
  var G=METRICS.gspLevel;
  // the path starts where the economy is, and nothing is owed on day one
  ok(near(GAME.gspPath,G.value)&&gspGapPct()===0&&GAME.gdpLever0!=null&&near(GAME.gdpTrend,METRICS.gdp.baseline),"the path does not start at the economy as found: "+GAME.gspPath+" vs "+G.value);
  ok(gdpCatchUp(METRICS.gdp.baseline)===0,"catch-up with no gap");
  // 10% below the path: full catch-up with nothing holding it down, capped
  var g0=G.value, trend=GAME.gdpTrend;
  GAME.gspPath=g0*1.10;
  ok(near(gspGapPct(),10,0.01),"the gap is not measured against the path: "+gspGapPct());
  ok(near(gdpCatchUp(trend),Math.min(GDP_CATCHUP_MAX,10*GDP_CATCHUP)),"full catch-up at trend: "+gdpCatchUp(trend));
  GAME.gspPath=g0*1.02;
  ok(near(gdpCatchUp(trend),2*GDP_CATCHUP,0.02),"catch-up is not proportional to the gap: "+gdpCatchUp(trend));
  // held down: fades out, and nothing at all past the window
  var mid=trend-GDP_CATCHUP_SLACK-GDP_CATCHUP_HELD/2;
  ok(near(gdpCatchUp(mid),gdpCatchUp(trend)/2,0.02),"catch-up does not fade while the drag is still there: "+gdpCatchUp(mid));
  ok(gdpCatchUp(trend-GDP_CATCHUP_SLACK-GDP_CATCHUP_HELD-0.1)===0,"catch-up while the economy is still held down");
  // it lands in the growth target and on the GDP Growth page
  var withIt=metricTarget("gdp"); var keep=GAME.gspPath; GAME.gspPath=null; var without=metricTarget("gdp"); GAME.gspPath=keep;
  ok(withIt>without,"the growth target does not include catch-up: "+withIt+" vs "+without);
  var rows=metricContributors("gdp").filter(function(r){ return /Catching up/.test(r.name); });
  ok(rows.length===1&&rows[0].v>0,"the GDP Growth page has no catch-up row");
  // the tick: the path moves on at trend, gives up part of the gap, never sits below the economy
  GAME.gspPath=g0*1.05; var p0=GAME.gspPath;
  gspPathTick();
  var grown=p0*(1+GAME.gdpTrend/400), expect=grown-(grown-G.value)*GDP_SCAR;
  ok(near(GAME.gspPath,expect,0.01),"the path did not grow at trend and scar: "+GAME.gspPath+" vs "+expect);
  GAME.gspPath=g0*0.9; gspPathTick();
  ok(GAME.gspPath>=G.value,"the path sits below the economy");
  // the quake emergency: the path follows the economy and nothing is owed
  GAME.gspPath=g0*1.1; GAME.activeSituations.cascadiaQuake=true;
  ok(gdpCatchUp(trend)===0,"catch-up during the quake emergency");
  gspPathTick(); ok(near(GAME.gspPath,G.value),"the path does not follow the economy through the quake");
  delete GAME.activeSituations.cascadiaQuake;
  // a law that changes growth changes the trend with it
  var t0=gdpTrend(), lev=gdpLeverPush; gdpLeverPush=function(){ return lev()+0.5; };
  ok(near(gdpTrend(),t0+0.5),"a law's growth effect does not move the trend");
  gdpLeverPush=lev;
  // the GDP page says where it was headed
  GAME.gspPath=g0*1.06;
  go("detail","m_gspLevel"); var h=(document.getElementById("main")||document.body).innerHTML;
  ok(/Below its path/.test(h)&&new RegExp("\\$"+Math.round(GAME.gspPath)+"B").test(h),"the GDP page does not say where the economy was headed");
  GAME.gspPath=G.value;
  go("detail","m_gspLevel"); h=(document.getElementById("main")||document.body).innerHTML;
  ok(/On its path/.test(h),"the GDP page does not say the economy is on its path");
  // an old save without a path picks one up from where the economy is
  GAME.gspPath=null; GAME.gdpLever0=null; gspPathTick();
  ok(near(GAME.gspPath,G.value)&&GAME.gdpLever0!=null,"an old save does not start a path");
 }catch(e){ out.push("ERR "+e.message+" "+(e.stack||"").split("\n")[1]); bad++; }
 out.push("economy checks: "+n+", problems: "+bad);
 out.push("errors: "+JSON.stringify(window.__terr||[]));
 var t=document.createElement("textarea"); t.id="__dom"; t.textContent=out.join("\n"); document.body.appendChild(t);
 function go(v,d){ document.querySelectorAll(".modal").forEach(function(m){ m.classList.add("hidden"); }); currentView=v; detailKey=d||null; render(); }
},3000);
