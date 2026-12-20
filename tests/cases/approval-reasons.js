// The list under "What's driving their approval" must add up to the approval
// the game is moving each group toward. Plays some quarters, then for every
// group compares the listed reasons, plus what its page lists separately
// (cynicism, complacency, remembered choices), with approvalTarget.
window.addEventListener("error",function(e){ window.__terr=(window.__terr||[]).concat(e.message+" @"+e.lineno); });
setTimeout(function(){ var out=[], bad=0, checked=0, worst=0;
 var dn=Date.now.bind(Date), skew=0; Date.now=function(){ return dn()+skew; };
 var clear=function(){ for(var i=0;i<60;i++){ var m=[].filter.call(document.querySelectorAll(".modal"),function(x){return !x.classList.contains("hidden");})[0]; if(!m)return;
   var b=[].filter.call(m.querySelectorAll("button"),function(x){return x.offsetParent!==null&&!x.disabled&&!/retry|new game/i.test(x.innerText);}); skew+=1000; if(b.length)b[b.length-1].click(); else m.classList.add("hidden"); } };
 var check=function(){ for(var sid in SIMULANTS){ var S=SIMULANTS[sid]; if(S.static)continue; checked++;
   var hm=Math.max(0,4-GAME.turn)*1.2, sum=30+(S.calib||0)+groupGrudge(sid)-(S.cynicism||0)-(S.complacency||0)-hm;
   blocMoodContributors(sid).forEach(function(c){ sum+=c.v; });
   var gap=Math.abs(sum-approvalTarget(sid,true)); if(gap>worst)worst=gap;
   if(gap>1){ bad++; out.push("GAP "+S.name+" at quarter "+GAME.turn+": reasons add to "+sum.toFixed(1)+", target "+approvalTarget(sid,true).toFixed(1)); } } };
 try{
  document.querySelectorAll("[data-start]")[0].click(); document.querySelectorAll("[data-mandate]")[0].click(); skew+=3000; document.getElementById("welcomeGo").click();
  clear(); check();
  GAME.capital=100; signExecOrder("eoFentanyl");
  for(var q=0;q<9&&!GAME.gameOver;q++){ clear(); skew+=3000; doEndTurn(); clear(); check(); }
  // a page for a statistic that moves groups says which (poverty well clear of the level nobody minds)
  METRICS.povertyRate.value=17;
  ["povertyRate","electricRate","evAdoption","localAutonomy"].forEach(function(k){ if(!/Effect on voter blocs/.test(blocImpactHTML(k)))out.push("no group effects listed for "+k); });
 }catch(e){ out.push("ERR "+e.message); bad++; }
 out.push("groups checked: "+checked+", off: "+bad+", worst gap "+worst.toFixed(2)+" pts");
 out.push("errors: "+JSON.stringify(window.__terr||[]));
 var t=document.createElement("textarea"); t.id="__dom"; t.textContent=out.join("\n"); document.body.appendChild(t);
},3000);
