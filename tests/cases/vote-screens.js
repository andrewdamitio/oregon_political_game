window.addEventListener("error",function(e){ window.__terr=(window.__terr||[]).concat(e.message+" @"+e.lineno); });
setTimeout(function(){ var out=[];
 var fin=function(){ out.push("errors: "+JSON.stringify(window.__terr||[])); var t=document.createElement("textarea"); t.id="__dom"; t.textContent=out.join("\n"); document.body.appendChild(t); };
 var hide=function(){ document.querySelectorAll(".modal").forEach(function(m){m.classList.add("hidden")}); GAME.pendingFloorChange=null; GAME.pendingFloor=null; };
 var top=function(){ var c=document.getElementById("floorCard"); var w=c.querySelector(".fl-what"), ch=c.querySelector(".fl-change"), st=c.querySelector(".fl-stage"), tb=c.querySelector(".fl-what .tut-skip");
   return "desc["+(w?w.querySelector("p").innerText.slice(0,70)+"…":"none")+"] toggle="+(tb?tb.innerText:"none")+" | "+(ch?ch.innerText.replace(/\s+/g," "):"no change line")+(st?" | "+st.innerText.replace(/\s+/g," ").slice(0,110):""); };
 try{
  hide(); GAME.capital=99;
  // coverage: every staged law, in force or in the catalog, has one note per stage
  var bad=[], all=[]; [POLICIES,CATALOG].forEach(function(T){ for(var id in T){ var p=T[id]; if(p&&p.mechanic==="tier"&&p.tiers){ all.push(id); var n=STAGE_NOTES[id]; if(!n||n.length!==p.tiers.length)bad.push(id+"("+(n?n.length:0)+"/"+p.tiers.length+")"); } } });
  out.push("staged laws: "+all.length+", note mismatches: "+(bad.join(", ")||"none")+"; land use "+(STAGE_NOTES.landuse.length===LANDUSE.presets.length?"ok":"MISMATCH")+"; unused note tables: "+Object.keys(STAGE_NOTES).filter(function(k){return k!=="landuse"&&all.indexOf(k)<0}).join(",") );
  // change floor: a staged law
  var chg=function(key,set){ hide(); var orig=snapshotFor(key); set(); showPendingFloor(key,orig,snapshotFor(key),function(){}); var r=top(); hide(); restoreFrom(key,orig); return r; };
  out.push("CHANGE prison: "+chg("p_prisonRegimen",function(){POLICIES.prisonRegimen.tierIndex=2;}));
  out.push("CHANGE charter: "+chg("p_charterSchools",function(){POLICIES.charterSchools.tierIndex=3;}));
  var sl=Object.keys(POLICIES).find(function(k){return POLICIES[k].mechanic==="slider"&&POLICIES[k].desc&&!POLICIES[k].noFloor;});
  out.push("CHANGE slider "+sl+": "+chg("p_"+sl,function(){POLICIES[sl].value=Math.min(1,POLICIES[sl].value+0.25);}));
  out.push("CHANGE land use: "+chg("landuse",function(){LANDUSE.index=2;}));
  var ag=Object.keys(AGENCIES)[0]; out.push("CHANGE agency "+ag+": "+chg("a_"+ag,function(){AGENCIES[ag].funding=Math.min(1,(AGENCIES[ag].funding||0.5)+0.2);}));
  // the dial moves the line live
  hide(); var o=snapshotFor("p_prisonRegimen"); POLICIES.prisonRegimen.tierIndex=2; showPendingFloor("p_prisonRegimen",o,snapshotFor("p_prisonRegimen"),function(){});
  var t3=document.querySelector('#floorCard [data-pftier="3"]'); if(t3)t3.click(); out.push("after clicking Nordic Model on the dial: "+top());
  // read more opens the rest
  var tb=document.querySelector("#floorCard .fl-what .tut-skip"); if(tb){ tb.click(); var d=document.querySelector("#floorCard .fl-desc"); out.push("read more: open="+d.classList.contains("open")+", paragraphs shown "+[].filter.call(d.querySelectorAll("p"),function(p){return p.offsetHeight>0}).length+"/"+d.querySelectorAll("p").length+", button now '"+tb.innerText+"'"); }
  hide(); restoreFrom("p_prisonRegimen",o);
  // new-law floor
  var nf=function(id,dir){ hide(); GAME.pendingFloor={id:id,dir:dir||"enact",narrowed:1,cushion:0}; try{ drawFloor(); document.getElementById("floorModal").classList.remove("hidden"); return top(); }catch(e){ return "ERR "+e.message; } };
  var catTier=Object.keys(CATALOG).find(function(k){return CATALOG[k].mechanic==="tier";});
  out.push("NEW tier "+catTier+": "+nf(catTier));
  var catLaw=Object.keys(CATALOG).find(function(k){return CATALOG[k].mechanic==="law"&&!CATALOG[k].reform;});
  out.push("NEW law "+catLaw+": "+nf(catLaw));
  out.push("NEW referral recallLimits: "+nf("recallLimits"));
  var rp=Object.keys(POLICIES).find(function(k){return POLICIES[k].mechanic==="law"&&!POLICIES[k].noRepeal&&!POLICIES[k].reform;});
  out.push("REPEAL "+rp+": "+nf(rp,"repeal"));
  hide();
 }catch(e){ out.push("ERR "+e.message+" "+e.stack); }
 fin(); },3000);
