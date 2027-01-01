// Every vote is dated by the November it is held in: 2026, 2028, 2030, 2032 on
// the primaries, the midterms, the generals, the seats' and counties' last
// election, the share card and Your Record; and a save that kept them a year
// late is put right once.
window.addEventListener("error",function(e){ window.__terr=(window.__terr||[]).concat(e.message+" @"+e.lineno); });
setTimeout(function(){ var out=[], bad=0, n=0;
 var ok=function(x,why){ n++; if(!x){ bad++; out.push("BAD "+why); } };
 var shut=function(){ document.querySelectorAll(".modal").forEach(function(m){ m.classList.add("hidden"); }); };
 try{
  document.documentElement.dataset.motion="reduce"; localStorage.setItem("sc_scenario",""); localStorage.setItem("sc_start","liberal"); localStorage.setItem("sc_mandate","majority"); bootWorld("liberal"); GAME.tutorial=null; window.saveGame=saveGame=function(){};
  var K={}, want={midterm:{1:2026,2:2030},election:{1:2028,2:2032}};
  var txt=function(id){ var e=document.getElementById(id); return e?e.textContent:""; };
  var quiet=function(){ GAME.pendingDilemma=null; GAME.lastDilemmaResult=null; GAME.briefing=null; GAME._briefPending=null; GAME.pendingAusterity=null; GAME.recall&&(GAME.recall.vote=null,GAME.recall.drive=null); shut(); };
  // the midterm and the primaries come up in the quarter's own sequence
  var M=null, sm=showMidterm; showMidterm=function(m,next){ M=m; return sm(m,next); };
  for(var z=0;z<40&&GAME.turn<32;z++){ quiet(); var into=(GAME.turn+1)-(GAME.term-1)*GAME.termLengthTurns, term=GAME.term;
   if(into>=GAME.termLengthTurns-1){
    if(term===2){ doTermLimitEnd(); } else { window.SANDBOX=true; doElectionTurn(); }
    var kick=(document.querySelector("#electionCard .eg-kicker")||{}).textContent||"", y=want.election[term];
    ok(new RegExp("ELECTION \\u00b7 "+y+" ").test(kick),"term "+term+"'s election night says: "+kick);
    ok(window._shareElection.yr===y,"the share card for term "+term+" says "+window._shareElection.yr);
    if(term===1)ok(GAME.lastGovRace&&GAME.lastGovRace.year===2028,"the county map's last election is "+(GAME.lastGovRace||{}).year);
    var S=Object.keys(GAME.seatHist)[0], H=GAME.seatHist[S]; ok(H[H.length-1].yr===y&&H[H.length-1].kind==="general","a seat's last election is "+H[H.length-1].yr);
    if(term===1){ document.getElementById("electionContinue").click(); window.SANDBOX=false; }
    else break;
   } else { M=null; doEndTurn();
    var it=((GAME.briefing||{}).items||[]).filter(function(x){ return x.kind==="primaries"; })[0], P=GAME.pendingPrimaries||(it&&it.pp); if(P&&!K[GAME.turn]){ K[GAME.turn]=1; var y2=want[P.kind][GAME.term]; try{ showPrimaryNight(P,function(){}); }catch(e){ out.push("primary "+e.message); }
      var pk=(document.querySelector("#primaryCard .eg-kicker")||{}).textContent||""; ok(new RegExp("PRIMARY NIGHT \\u00b7 "+y2+" \\u00b7 FOR THE "+y2+" ").test(pk),"the primary says: "+pk); }
    if(M){ var y3=want.midterm[GAME.term]; K["m"+GAME.term]=1; ok(M.year===y3&&txt("midtermCard").indexOf("MIDTERM ELECTIONS \u00b7 "+y3)>=0,"term "+GAME.term+"'s midterm is "+M.year); }
   } }
  ok(K.m1&&K.m2,"the game did not reach both midterms"); ok(Object.keys(K).length>=4,"too few primaries seen: "+Object.keys(K));
  // Your Record lists each vote under its own quarter, and leaves what was stored alone
  var tl=recordTimeline(), at=function(k){ return tl.filter(function(e){ return e.kind===k; }).map(function(e){ return turnLabel(e.t); }).filter(function(q,i,a){ return a.indexOf(q)===i; }).join(","); };
  ok(at("midterm")==="Q4 2026,Q4 2030"&&at("election")==="Q4 2028,Q4 2032","Your Record dates the votes: "+at("midterm")+" and "+at("election"));
  ok(!/Q1/.test(at("measure")),"Your Record dates ballot measures: "+at("measure")); ok(GAME.termRecord.some(function(e){ return e.kind==="midterm"&&e.t===8; }),"listing the record changed what it stored");
  // an older save, a year late
  GAME.lastGovRace={year:2029,counties:[]}; GAME.pendingMidterm={year:2027}; GAME.seatHist={h1:[{yr:2027,kind:"midterm"},{yr:2029,kind:"general"}]}; elecYearsFix(); elecYearsFix();
  ok(GAME.lastGovRace.year===2028&&GAME.pendingMidterm.year===2026&&GAME.seatHist.h1[0].yr===2026&&GAME.seatHist.h1[1].yr===2028,"an older save's election years are not put right, or are moved twice");
 }catch(e){ out.push("ERR "+e.message+" "+(e.stack||"").split("\n")[1]); bad++; }
 out.push("election year checks: "+n+", problems: "+bad);
 out.push("errors: "+JSON.stringify(window.__terr||[]));
 var t=document.createElement("textarea"); t.id="__dom"; t.textContent=out.join("\n"); document.body.appendChild(t);
},3000);
