// The governor's race forecast must agree with the election it forecasts, and
// looking at it must not touch the game's own random stream. Then: resuming a
// save keeps the histories as they were saved, one point a quarter.
window.addEventListener("error",function(e){ window.__terr=(window.__terr||[]).concat(e.message+" @"+e.lineno); });
setTimeout(function(){ var out=[], bad=0, checked=0, worst=0;
 var dn=Date.now.bind(Date), skew=0; Date.now=function(){ return dn()+skew; };
 var clear=function(){ for(var i=0;i<60;i++){ var m=[].filter.call(document.querySelectorAll(".modal"),function(x){return !x.classList.contains("hidden");})[0]; if(!m)return;
   var b=[].filter.call(m.querySelectorAll("button"),function(x){return x.offsetParent!==null&&!x.disabled&&!/retry|new game/i.test(x.innerText);}); skew+=1000; if(b.length)b[b.length-1].click(); else m.classList.add("hidden"); } };
 var compare=function(){ checked++;
   var n=60, mean=0, inside=0, ch=JSON.stringify(GAME.challenger||null), calls=0, R=Math.random;
   _voteFcKey=null; Math.random=function(){ calls++; return R(); }; var F=voteForecast(); Math.random=R;
   if(calls){ bad++; out.push("the forecast drew "+calls+" numbers from the game's random stream"); }
   for(var i=0;i<n;i++){ GAME._night=null; GAME.challenger=JSON.parse(ch); var r=runElection(); mean+=r.share*100/n; if(r.share*100>=F.lo&&r.share*100<=F.hi)inside++;
     r.counties.forEach(function(c){ if(["you","opp","left","right","centre"].indexOf(c.win)<0){ bad++; out.push("county won by "+c.win); } }); }
   GAME.challenger=JSON.parse(ch); GAME._night=null;
   var gap=Math.abs(mean-F.share*100); if(gap>worst)worst=gap;
   out.push("quarter "+GAME.turn+": forecast "+(F.share*100).toFixed(1)+"%, "+n+" elections average "+mean.toFixed(1)+"%, "+Math.round(inside/n*100)+"% inside the range");
   if(gap>2||inside/n<0.6){ bad++; out.push("GAP at quarter "+GAME.turn); } };
 try{
  document.querySelectorAll("[data-start]")[0].click(); document.querySelectorAll("[data-mandate]")[0].click(); skew+=3000; document.getElementById("welcomeGo").click();
  clear(); compare();
  for(var q=0;q<13&&!GAME.gameOver;q++){ clear(); skew+=3000; doEndTurn(); clear(); if(q===5||q===12)compare(); }
  SIMULANTS.liberal.complacency=1.5;
  saveGame(); var sv=JSON.parse(localStorage.getItem("sc_save")); localStorage.removeItem("sc_save");
  var n0=GAME.history.approval.length, d0=histDelta("approval"), why=JSON.stringify(GAME.blocWhyPrev);
  SIMULANTS.liberal.complacency=0; resumeSave(JSON.parse(JSON.stringify(sv)));
  if(GAME.history.approval.length!==n0||histDelta("approval")!==d0||JSON.stringify(GAME.blocWhyPrev)!==why){ bad++; out.push("resuming changed the history"); }
  if(SIMULANTS.liberal.complacency!==1.5){ bad++; out.push("complacency not saved"); }
  // an older save: each quarter written twice by the resume that made it
  sv.game.history.intention.forEach(function(p){ p.value+=5; });
  for(var k in sv.game.history){ var h=sv.game.history[k]; if(Array.isArray(h)&&h.length)h.push(JSON.parse(JSON.stringify(h[h.length-1]))); } delete sv.game.intentionScale;
  resumeSave(sv);
  if(GAME.history.approval.length!==n0||histDelta("approval")!==d0){ bad++; out.push("an older save keeps its doubled quarter"); }
  if(Math.abs(GAME.history.intention.slice(-1)[0].value-votingIntention())>0.01){ bad++; out.push("an older save's vote line does not meet today's forecast"); }
  // emergency taxes have a line, so the ledger adds up
  GAME.emergencyRevenue=1.2; window._budgetTab="budget"; currentView="budget"; detailKey=null; render();
  var col=document.querySelector(".budget-ledger > div"), sum=0; col.querySelectorAll(".lamt.good").forEach(function(x){ sum+=parseFloat(x.textContent.replace(/[^0-9.]/g,"")); });
  if(Math.abs(sum-budgetBalance().revenue-(GAME.surplusOut||0))>0.15){ bad++; out.push("revenue lines add to "+sum.toFixed(2)+", total "+budgetBalance().revenue.toFixed(2)); }
 }catch(e){ out.push("ERR "+e.message); bad++; }
 out.push("forecasts checked: "+checked+", problems: "+bad+", worst gap "+worst.toFixed(1)+" pts");
 out.push("errors: "+JSON.stringify(window.__terr||[]));
 var t=document.createElement("textarea"); t.id="__dom"; t.textContent=out.join("\n"); document.body.appendChild(t);
},3000);
