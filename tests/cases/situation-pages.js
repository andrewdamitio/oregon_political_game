// Every lasting crisis and bright spot page has exactly one Are You Ending
// It? / Are You Keeping It? box, and its ways out sit inside that box rather
// than in a section of their own. Events end on a clock and have no box.
window.addEventListener("error",function(e){ window.__terr=(window.__terr||[]).concat(e.message+" @"+e.lineno); });
document.documentElement.dataset.motion="reduce";
setTimeout(function(){ var out=[], bad=0, n=0;
 document.querySelectorAll(".modal").forEach(function(m){m.classList.add("hidden")});
 Object.keys(SITUATIONS).forEach(function(sid){
   var S=SITUATIONS[sid]; if(S.category==="event")return; n++;
   var was=GAME.activeSituations[sid];
   try{ if(!was){ GAME.activeSituations[sid]=true; GAME.situationAge[sid]=1; }
     openDetail("s_"+sid);
     var labels=[].map.call(document.querySelectorAll("#main .ebgroup-label"),function(x){return x.innerText.trim();});
     var box=labels.filter(function(l){return /^Are you (ending|keeping) it\?$/i.test(l);}).length;
     var sep=labels.filter(function(l){return /^(Ways out|What would end it)$/i.test(l);}).length;
     var undef=/undefined|NaN/.test(document.getElementById("main").querySelector(".sitprog")?document.getElementById("main").querySelector(".sitprog").innerText:"");
     if(box!==1||sep||undef){ bad++; out.push("BAD "+sid+": boxes "+box+", separate routes "+sep+(undef?", undefined or NaN in the box":"")); }
   }catch(e){ bad++; out.push("ERR "+sid+" "+e.message); }
   if(!was)delete GAME.activeSituations[sid];
 });
 out.push("pages checked: "+n+", inconsistent: "+bad);
 out.push("errors: "+JSON.stringify(window.__terr||[]));
 var t=document.createElement("textarea"); t.id="__dom"; t.textContent=out.join("\n"); document.body.appendChild(t);
},3000);
