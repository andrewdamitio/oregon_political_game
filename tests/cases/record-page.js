window.addEventListener("error",function(e){ window.__terr=(window.__terr||[]).concat(e.message+" @"+e.lineno); });
document.documentElement.dataset.motion="reduce";
setTimeout(function(){ var _dn=Date.now.bind(Date); window.__skew=0; Date.now=function(){ return _dn()+window.__skew; };
 var out=[], hide=function(){ document.querySelectorAll(".modal").forEach(function(m){m.classList.add("hidden")}); };
 var mode=(location.search.match(/m=(\w+)/)||[])[1];
 hide();
 var laws=Object.keys(CATALOG).filter(function(k){return CATALOG[k].mechanic==="law"&&!CATALOG[k].reform;}).slice(0,3);
 var q=0; var step=function(){
   if(q===1){ laws.forEach(function(id){ _applyEnact(id,1,"floor"); }); }
   if(q===2){ var eo=Object.keys(EXEC_ORDERS)[0]; try{ signExecOrder?signExecOrder(eo):null; }catch(e){} if(!GAME.execOrders[eo])GAME.execOrders[eo]={state:"active",term:1,signed:GAME.turn}; }
   if(q===3){ var rp=Object.keys(POLICIES).find(function(k){return POLICIES[k].mechanic==="law"&&!POLICIES[k].noRepeal&&!POLICIES[k].reform;}); if(rp)_applyRepeal(rp,{}); startSituation("cyberattack"); }
   if(q>=8){ hide(); document.querySelectorAll("body > *").forEach(function(e){ if(getComputedStyle(e).position==="fixed"&&/START OF/.test(e.innerText||""))e.style.display="none"; });
     document.querySelector('nav.rail button[data-view="record"]').click();
     var m=document.getElementById("main");
     out.push("page: "+(m.querySelector(".sectionhdr")||{}).innerText+" | tallies: "+[].map.call(m.querySelectorAll(".rp-tally"),function(t){return t.innerText.replace(/\s+/g," ")}).join(" · "));
     out.push("rows with trend: "+m.querySelectorAll(".rec-row .rec-t svg").length+" / "+m.querySelectorAll(".rec-row").length+", clickable "+m.querySelectorAll(".rec-row[data-detail]").length);
     out.push("timeline:\n  "+[].map.call(m.querySelectorAll(".rp-ev"),function(e){return e.innerText.replace(/\s+/g," ").trim()}).slice(0,14).join("\n  "));
     out.push("promises: "+[].map.call(m.querySelectorAll(".rp-prom"),function(e){return e.innerText.replace(/\s+/g," ")}).join(" | ")||"none");
     if(mode==="top"||mode==="mid"){ setTimeout(function(){ if(mode==="mid"){ var t=m.querySelector(".rp-tl"); if(t)t.scrollIntoView({block:"start"}); window.scrollBy(0,-120); } else window.scrollTo(0,0); },2500); return; }
     setTimeout(function(){ out.push("share card drawn: "+!!m.querySelector(".lg-cardimg"));
       var r=m.querySelector(".rec-row[data-detail]"); var dk=r&&r.dataset.detail; if(r)r.click(); out.push("row click opens: "+currentView+" "+detailKey+" (expected "+dk+")");
       // end of game: share from a defeat
       hide(); currentView="board"; render(); GAME.turn=14; doElectionTurn();
       setTimeout(function(){ var b=document.querySelector("#electionCard [data-share-run]"); if(b){ b.click(); }
         var sm=document.getElementById("shareModal");
         out.push("end-of-game share: "+(b?"button found":"no button (won?)")+", popup open "+!sm.classList.contains("hidden")+", title "+((sm.querySelector(".sectionhdr")||{}).innerText||"-"));
         setTimeout(function(){ out.push("popup card drawn: "+!!sm.querySelector(".lg-cardimg"));
           out.push("errors: "+JSON.stringify(window.__terr||[])); var t=document.createElement("textarea"); t.id="__dom"; t.textContent=out.join("\n"); document.body.appendChild(t); },3000); },3000); },3000); return; }
   hide(); GAME.pendingDilemma=null; window.__skew+=3000; try{ doEndTurn(); }catch(e){ out.push("endturn "+e.message); } q++; setTimeout(step,500); };
 setTimeout(step,300);
},3000);
