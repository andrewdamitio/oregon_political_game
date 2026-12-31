window.__errs=[];
window.addEventListener("error",function(e){ window.__errs.push("JSERR "+e.message+" @"+e.lineno); });
var _ce=console.error; console.error=function(){ try{ window.__errs.push("CONSOLE "+[].map.call(arguments,String).join(" ").slice(0,160)); }catch(x){} return _ce.apply(console,arguments); };
setTimeout(function(){ var seed=(location.search.match(/seed=([^&]+)/)||[])[1]||"?", out=[], probs={};
 var note=function(k,v){ if(!probs[k])probs[k]=v; };
 var _dn=Date.now.bind(Date); window.__skew=0; Date.now=function(){ return _dn()+window.__skew; };
 var hide=function(){ document.querySelectorAll(".modal").forEach(function(m){m.classList.add("hidden")}); };
 var rnd=function(n){ return Math.floor(Math.random()*n); };
 var check=function(when){
   for(var k in METRICS){ var v=METRICS[k].value; if(!isFinite(v))note("NaN statistic "+k,when+" = "+v); }
   for(var k in INDICATORS){ var v=INDICATORS[k].value; if(!isFinite(v))note("NaN gauge "+k,when+" = "+v); else if(v<-0.01||v>200)note("gauge out of range "+k,when+" = "+v.toFixed(1)); }
   for(var k in SIMULANTS){ var v=SIMULANTS[k].approval; if(!isFinite(v))note("NaN approval "+k,when); else if(v<0||v>100)note("approval out of range "+k,when+" = "+v.toFixed(1)); }
   if(!isFinite(GAME.capital))note("NaN capital",when); else if(GAME.capital<0||GAME.capital>100)note("capital out of range",when+" = "+GAME.capital);
   for(var id in POLICIES){ var p=POLICIES[id]; if(p.eff!==undefined&&!isFinite(p.eff))note("NaN in-effect "+id,when); if(p.mechanic==="tier"&&(p.tierIndex<0||p.tierIndex>=p.tiers.length))note("stage out of range "+id,when); }
   try{ var b=budgetBalance(); if(!isFinite(b.balance))note("NaN budget balance",when); }catch(e){ note("budgetBalance throws",e.message); }
   try{ var a=overallApproval(); if(!isFinite(a))note("NaN overall approval",when); }catch(e){}
 };
 try{
  var wm=document.getElementById("welcomeModal"); if(wm&&wm.classList.contains("hidden"))showWelcome(function(){});
  var st=document.querySelectorAll('[data-start]'); st[rnd(st.length)].click(); var md=document.querySelectorAll('[data-mandate]'); md[rnd(md.length)].click();
  window.__skew+=3000; var go=document.getElementById("welcomeGo"); if(go)go.click();
  var q=0, last=-1, stuck=0;
  var act=function(){
    // try a law or two from the catalog
    var ids=Object.keys(CATALOG).filter(function(k){return !CATALOG[k].reform;});
    for(var t=0;t<2&&ids.length;t++){ var id=ids[rnd(ids.length)]; try{ if(typeof startFloor==="function")startFloor(id,"enact"); else if(typeof proposeFloor==="function")proposeFloor(id); }catch(e){ note("propose throws "+id,e.message); } hide(); GAME.pendingFloor=null; }
    // nudge a staged law and a dial
    var tiers=Object.keys(POLICIES).filter(function(k){return POLICIES[k].mechanic==="tier";}); var tid=tiers[rnd(tiers.length)], tp=POLICIES[tid];
    try{ tp.tierIndex=Math.max(tp.tierMin||0,Math.min(tp.tiers.length-1,tp.tierIndex+(Math.random()<0.5?-1:1))); }catch(e){}
    var sl=Object.keys(POLICIES).filter(function(k){return POLICIES[k].mechanic==="slider";}); var sp=POLICIES[sl[rnd(sl.length)]]; if(sp)sp.value=Math.max(0,Math.min(1,sp.value+(Math.random()-0.5)*0.3));
    var ag=Object.keys(AGENCIES); var aa=AGENCIES[ag[rnd(ag.length)]]; if(aa)aa.funding=Math.max(0,Math.min(1,(aa.funding??0.5)+(Math.random()-0.5)*0.3));
  };
  var drain=function(n){ for(var i=0;i<n;i++){ var open=[].filter.call(document.querySelectorAll(".modal"),function(m){return !m.classList.contains("hidden")}); if(!open.length)return;
      var m=open[open.length-1]; var btns=[].filter.call(m.querySelectorAll("button"),function(b){return b.offsetParent!==null&&!b.disabled&&!/retry|new game/i.test(b.innerText)});
      var opt=[].filter.call(btns,function(b){return b.hasAttribute("data-opt")}); var b=opt.length?opt[rnd(opt.length)]:btns[btns.length?btns.length-1:0];
      window.__skew+=1000; if(b)try{ b.click(); }catch(e){ note("click throws",e.message); } else m.classList.add("hidden"); } };
  var step=function(){
    if(GAME.gameOver||q>=17){ finish(); return; }
    drain(40); act(); check("Q"+q+" T"+GAME.turn);
    try{ ["board","policies","budget","voters","camphq"].forEach(function(v){ currentView=v; detailKey=null; render(); var t=document.getElementById("main").innerText; var mm=t.match(/.{0,30}(NaN|undefined|Infinity).{0,30}/); if(mm)note("render "+v,mm[0].replace(/\s+/g," ")); }); }catch(e){ note("render throws",e.message); }
    window.__skew+=3000; try{ doEndTurn(); }catch(e){ note("doEndTurn throws",e.message); }
    q++; if(GAME.turn===last){ if(++stuck>3){ note("stuck","turn "+GAME.turn); finish(); return; } } else { stuck=0; last=GAME.turn; }
    setTimeout(step,250);
  };
  var finish=function(){
    var u=[]; window.__errs.forEach(function(x){ if(u.indexOf(x)<0)u.push(x); });
    out.push("SEED "+seed+" reached turn "+GAME.turn+(GAME.gameOver?" (game over)":"")+" | errors "+u.length+(u.length?" :: "+u.slice(0,4).join(" || "):""));
    if(seed==="CASCADIA"){ var R=GAME.rebuild; if(!R||GAME.scenario)note("the quake did not start the rebuild in a regular game","scenario "+GAME.scenario);
      else { out.push("REBUILD homes "+R.homes+" bridges "+R.bridges+" hospitals "+R.hospitals+" | displaced "+rbDisplaced()+" | left "+(R.left||0)+" | cards "+Object.keys(GAME.dilemmaDone||{}).filter(function(k){ return /^rb/.test(k); }).length+" | quake laws on the table "+Object.keys(SCEN_LAWS).filter(function(i){ return SCEN_LAWS[i].scen==="bigOne"&&(CATALOG[i]||POLICIES[i]); }).length);
        if(!(R.homes>10))note("the rebuild did not climb","homes "+R.homes);
        if(!Object.keys(GAME.dilemmaDone||{}).some(function(k){ return /^rb/.test(k); }))note("no rebuild card came","");
        if(!Object.keys(SCEN_LAWS).some(function(i){ return SCEN_LAWS[i].scen==="bigOne"&&(CATALOG[i]||POLICIES[i]); }))note("the quake laws are not on the table",""); } }
    for(var k in probs)out.push("  PROB "+k+": "+probs[k]);
    var ta=document.createElement("textarea"); ta.id="__dom"; ta.textContent=out.join("\n"); document.body.appendChild(ta); };
  setTimeout(step,500);
 }catch(e){ out.push("FATAL "+e.message+" "+e.stack); var ta=document.createElement("textarea"); ta.id="__dom"; ta.textContent=out.join("\n"); document.body.appendChild(ta); }
},3000);
