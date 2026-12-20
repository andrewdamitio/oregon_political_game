// The opposition has no tab in Campaign HQ: the challenger is on Your
// Re-election, momentum has a gauge and a page of its own, and the links that
// used to open the tab open that page.
window.addEventListener("error",function(e){ window.__terr=(window.__terr||[]).concat(e.message+" @"+e.lineno); });
setTimeout(function(){ var out=[], bad=0, n=0;
 var ok=function(x,why){ n++; if(!x){ bad++; out.push("BAD "+why); } };
 var txt=function(){ return document.getElementById("main").innerText; };
 var go=function(v,d){ currentView=v; detailKey=d||null; render(); };
 try{
  document.querySelectorAll("[data-start]")[0].click(); document.querySelectorAll("[data-mandate]")[0].click(); document.getElementById("welcomeGo").click();
  document.querySelectorAll(".modal").forEach(function(m){ m.classList.add("hidden"); });
  GAME.campTab="opp"; go("camphq");   // an older save left on the tab
  ok(document.querySelectorAll("#main [data-camptab]").length===3,"Campaign HQ has "+document.querySelectorAll("#main [data-camptab]").length+" tabs");
  ok(document.querySelector('#main [data-camptab="reelect"].on'),"an older save on the old tab does not open Your Re-election");
  ok(/No opponent yet/.test(txt()),"no line about the opponent before the field forms");
  GAME.turn=CHAL_FIELD_AT; tickChallenger(); go("camphq"); ok(document.querySelectorAll("#main .chal").length===3,"the primary field is not on Your Re-election");
  GAME.turn=CHAL_PRIMARY_AT; tickChallenger(); go("camphq"); ok(document.querySelector("#main .chal.won")&&/your opponent/i.test(txt()),"the nominee is not on Your Re-election");
  // the gauge, its colours and its page, across the range
  [10,30,50,70,90].forEach(function(m){ GAME.opposition.momentum=m; go("voters"); var l=document.getElementById("oppLabel");
    ok(l.textContent===oppMomWord(m)+" ("+m+")"&&document.getElementById("oppFill").style.left===m+"%","gauge at "+m+" reads "+l.textContent); });
  document.getElementById("oppBlock").click(); ok(currentView==="detail"&&detailKey==="oppMomentum"&&/What it costs you/i.test(txt())&&/What is moving it/i.test(txt())&&/What they are running on/i.test(txt())&&!/undefined|NaN/.test(txt()),"the momentum page is incomplete");
  document.getElementById("backBtn").click(); ok(currentView==="voters","back from the momentum page goes to "+currentView);
  ["caucus","appointments","record"].forEach(function(v){ go(v); document.getElementById("oppLabel").click(); document.getElementById("backBtn").click(); ok(currentView===v,"back from a page opened on "+v+" goes to "+currentView); });
  go("board"); ok(/\(90\)/.test(document.getElementById("bOppLabel").textContent),"no gauge on the Governing Board"); document.getElementById("bOppBlock").click(); ok(detailKey==="oppMomentum","the board's gauge does not open the page");
  GAME.campTab="reelect"; go("camphq"); var a=document.querySelector('.gfc [data-detail="oppMomentum"]'); ok(a,"the forecast does not link to momentum"); if(a){ a.click(); ok(detailKey==="oppMomentum","the forecast's link does not open the page"); }
  // the sidebar entry is lit from the primaries to each election, and only then
  for(var q=0;q<GAME.termLengthTurns;q++){ GAME.turn=q; go("voters"); var hb=document.querySelector('nav.rail button[data-view="camphq"]'), lit=hb.classList.contains("camp-on"), away=nextBallotInfo().quartersAway;
    ok(lit===(away<=CAUCUS_PRIMARY_LEAD),"quarter "+q+": Campaign HQ "+(lit?"lit":"not lit")+", election in "+away); if(lit)ok(hb.dataset.tag===(away?away+"q":"Vote"),"quarter "+q+" tag "+hb.dataset.tag); }
  // a turnout push halves each quarter and does not vanish
  GAME.ground.turnout={students:0.05}; GAME.ground.perception={students:1}; var base=groupTurnout("students"); GAME.ground.turnout={}; ok(base>groupTurnout("students"),"a turnout push does not raise turnout");
  GAME.turn=1; GAME.ground.turnout={students:0.05}; var left=[]; for(var t0=0;t0<4;t0++){ tickGroundGame(); left.push(GAME.ground.turnout.students||0); }
  ok(Math.abs(left[0]-0.025)<1e-9&&Math.abs(left[3]-0.003125)<1e-9,"a five-point turnout push leaves "+left.join(", ")); ok(Math.abs(GAME.ground.perception.students-Math.pow(0.78,4))<1e-9,"persuasion fades differently now");
  GAME.campTab="reelect"; go("camphq"); ok(/\+0\.3 turnout/.test(txt())&&/wears off every quarter/.test(txt()),"Campaign HQ does not show what is left of the push");
  for(t0=0;t0<9;t0++)tickGroundGame(); ok(!("students" in GAME.ground.turnout),"a spent push is never cleared"); GAME.ground={perception:{},turnout:{},fatigue:{},fatigueAge:{}};
  // the real midterm and election are counted with the last quarter's pushes whole
  var seen={}, oldR=runElection, oldL=runLegislativeElection;
  runElection=function(o){ if(!(o&&o.forecast))seen.gov=GAME.ground.turnout.students; return oldR.apply(this,arguments); };
  runLegislativeElection=function(){ seen.leg=GAME.ground.turnout.students; return oldL.apply(this,arguments); };
  GAME.turn=GAME.midtermTurn-1; GAME.ground.turnout={students:0.05}; doEndTurn(); ok(seen.leg===0.05,"the midterm counts a last-quarter push as "+seen.leg); tickGroundGame(); ok(Math.abs(GAME.ground.turnout.students-0.025)<1e-9,"a push does not fade after the midterm");
  seen={}; GAME.turn=GAME.termLengthTurns-1; GAME.ground.turnout={students:0.05}; doElectionTurn(); ok(seen.gov===0.05&&seen.leg===0.05,"the election counts a last-quarter push as "+seen.gov+", "+seen.leg);
  runElection=oldR; runLegislativeElection=oldL; document.querySelectorAll(".modal").forEach(function(m){ m.classList.add("hidden"); }); GAME.gameOver=false; GAME.ground={perception:{},turnout:{},fatigue:{},fatigueAge:{}};
  // proportional representation: the party table is with the legislators
  enterPRMode(); runLegislativeElection(); window._prTab="opp"; go("caucus"); ok(document.querySelector("#main .opp-parties"),"no party table on Legislators");
  go("detail","oppMomentum"); ok(!/undefined|NaN/.test(txt()),"the momentum page breaks under proportional representation"); out.push(txt().split("\n").filter(function(l){return /pressing you/.test(l);})[0]||"");
 }catch(e){ out.push("ERR "+e.message); bad++; }
 out.push("opposition checks: "+n+", problems: "+bad);
 out.push("errors: "+JSON.stringify(window.__terr||[]));
 var t=document.createElement("textarea"); t.id="__dom"; t.textContent=out.join("\n"); document.body.appendChild(t);
},3000);
