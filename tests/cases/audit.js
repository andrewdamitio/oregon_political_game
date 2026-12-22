window.addEventListener("error",function(e){ window.__terr=(window.__terr||[]).concat(e.message+" @"+e.lineno); });
setTimeout(function(){ var out=[], add=function(cat,msg){ out.push("["+cat+"] "+msg); };
 try{ document.querySelectorAll(".modal").forEach(function(m){m.classList.add("hidden")});
  var M=METRICS, I=INDICATORS, B=SIMULANTS;
  var isM=function(k){return !!M[k]}, isI=function(k){return !!I[k]}, isB=function(k){return !!B[k]};
  // ---- 1. data references
  var laws={}; for(var id in CATALOG)laws[id]=CATALOG[id]; for(var id2 in POLICIES)laws[id2]=POLICIES[id2];
  for(var id in laws){ var p=laws[id];
    for(var k in (p.effects||{})) if(!isM(k)) add("ref","law "+id+" effects."+k+" is not a statistic"+(isI(k)?" (it is a gauge)":""));
    for(var k in (p.indicatorEffects||{})) if(!isI(k)) add("ref","law "+id+" indicatorEffects."+k+" is not a gauge"+(isM(k)?" (it is a statistic)":""));
    for(var k in (p.blocEffect||{})) if(!isB(k)) add("ref","law "+id+" blocEffect."+k+" is not a voter group");
    for(var k in (p.ballotLean||{})) if(!isB(k)) add("ref","law "+id+" ballotLean."+k+" is not a voter group");
    if(p.mechanic==="tier"){ var n=(p.tiers||[]).length;
      ["tierEffects","tierIndicatorEffects","tierBlocEffects","tierIdeology","costByTier"].forEach(function(f){ if(p[f]&&p[f].length!==n)add("tier","law "+id+" has "+n+" stages but "+f+" has "+p[f].length); });
      (p.tierEffects||[]).forEach(function(row,i){ for(var k in (row||{})) if(!isM(k)) add("ref","law "+id+" tierEffects["+i+"]."+k+" is not a statistic"+(isI(k)?" (it is a gauge)":"")); });
      (p.tierIndicatorEffects||[]).forEach(function(row,i){ for(var k in (row||{})) if(!isI(k)) add("ref","law "+id+" tierIndicatorEffects["+i+"]."+k+" is not a gauge"+(isM(k)?" (it is a statistic)":"")); });
      (p.tierBlocEffects||[]).forEach(function(row,i){ for(var k in (row||{})) if(!isB(k)) add("ref","law "+id+" tierBlocEffects["+i+"]."+k+" is not a voter group"); });
      if(p.tierIndex!=null&&(p.tierIndex<0||p.tierIndex>=n))add("tier","law "+id+" starts on stage "+p.tierIndex+" of "+n);
    }
    if(!p.desc&&!Object.getOwnPropertyDescriptor(p,"desc"))add("text","law "+id+" has no description");
  }
  for(var aid in AGENCIES){ var a=AGENCIES[aid];
    for(var k in (a.effects||{})) if(!isM(k)) add("ref","agency "+aid+" effects."+k+" is not a statistic"+(isI(k)?" (it is a gauge)":""));
    for(var k in (a.indicatorEffects||{})) if(!isI(k)) add("ref","agency "+aid+" indicatorEffects."+k+" is not a gauge"); }
  for(var sid in SITUATIONS){ var s=SITUATIONS[sid];
    for(var k in (s.metricEffect||{})) if(!isM(k)) add("ref","situation "+sid+" metricEffect."+k+" is not a statistic"+(isI(k)?" (it is a gauge)":""));
    for(var k in (s.indicatorEffect||{})) if(!isI(k)) add("ref","situation "+sid+" indicatorEffect."+k+" is not a gauge"+(isM(k)?" (it is a statistic)":""));
    for(var k in (s.blocEffect||{})) if(!isB(k)) add("ref","situation "+sid+" blocEffect."+k+" is not a voter group"); }
  (EVENT_POOL||[]).forEach(function(e){ if(!SITUATIONS[e.id])add("ref","event pool entry "+e.id+" has no situation"); });
  for(var sid in SITUATIONS){ var s=SITUATIONS[sid]; if(s.category==="event"&&!s.scheduled&&!(EVENT_POOL||[]).some(function(e){return e.id===sid}))add("design","event "+sid+" is not in the event pool (can it ever start?)"); }
  // ---- 2. text checks over every description
  var descs=[]; for(var id in laws)descs.push(["law "+id,laws[id].desc]); for(var aid in AGENCIES)descs.push(["agency "+aid,AGENCIES[aid].desc]); for(var sid in SITUATIONS)descs.push(["situation "+sid,SITUATIONS[sid].desc]);
  for(var k in M)descs.push(["statistic "+k,M[k].desc]); for(var k in I)descs.push(["gauge "+k,I[k].desc]);
  descs.forEach(function(d){ var t=String(d[1]||""); if(!t)return;
    var dashes=(t.match(/—/g)||[]).length; if(dashes>1)add("style",d[0]+" has "+dashes+" em-dashes");
    var caps=t.replace(/<[^>]+>/g,"").match(/\b[A-Z]{4,}\b/g)||[]; caps=caps.filter(function(w){return !/^(OLCC|PERS|ODOT|ODFW|OHSU|OHCS|OPRD|TSPC|DEQ|IGRA|CHIPS|NIMBY|YIMBY|HB|SB|ORS|RGGI|BOLI|OSHA|FEMA|COVID|LGBTQ|EITC|PUC|ATV|DMV|BPA|CAFE|NFIP|USDA|EPA|AFSCME|SEIU|OEA|IRS|GDP|ZEV|STEM|SNAP|TANF|WIC|NOAA|HOPE|SUNY|DHS|ODHS|OHA|OYA|HECC|OSAA|NAACP|ACLU|MAGA|PAC|CEO|CEOS|LLC|DACA|ICE|CBP|HUD|FAFSA|PILOT|LEED|CTE|ESSER|OHP|CCO|CCOS|FTE|TNC|EV|RV|ADU|UGB|UGBS|LCDC|DLCD|EFSC|ODOE|ODA|OWEB|OSP|DOC|PPB|PSU|OSU|UO|EMS|NWS|PNW|TEXT|TABOR|IRA|ARPA|CARES|BIPOC|LIHTC|SROS|NEPA|ESA|CWA|CAA|FERC|NERC|WECC|PGE|NWNG|TRIMET|LTD|AMTRAK|BNSF|UPRR|OPEB|FICA|PERA|CALPERS|CEQA|PILOTS|DMVS|IGRAS)$/.test(w); });
    if(caps.length)add("style",d[0]+" has capitals: "+caps.slice(0,4).join(", "));
    if(/\b(currently|today)\b/i.test(t)&&/^law|^agency/.test(d[0]))add("text",d[0]+" says 'currently/today': "+(t.match(/[^.]*\b(currently|today)\b[^.]*/i)||[""])[0].slice(0,110));
    if(/undefined|NaN/.test(t))add("bug",d[0]+" description contains undefined/NaN");
  });
 }catch(e){ add("ERR",e.message+" "+e.stack); }
 // ---- 3. render every page
 var keys=["board","policies","caucus","execorders","appointments","voters","budget","camphq","compass","countymap"];
 var details=[]; for(var id in laws)details.push("p_"+id); for(var aid in AGENCIES)details.push("a_"+aid); for(var k in M)details.push("m_"+k); for(var k in I)details.push("i_"+k);
 for(var sid in SITUATIONS)details.push("s_"+sid); for(var b in B)details.push("v_"+b);
 var bad=function(label){ var t=document.getElementById("main").innerText; var m=t.match(/.{0,40}(NaN|undefined|\[object Object\]|Infinity).{0,40}/); if(m)add("render",label+": …"+m[0].replace(/\s+/g," ")+"…"); };
 keys.forEach(function(v){ try{ currentView=v; detailKey=null; render(); bad("view "+v); }catch(e){ add("crash","view "+v+": "+e.message); } });
 details.forEach(function(d){ try{ currentView="detail"; detailKey=d; render(); bad("page "+d); }catch(e){ add("crash","page "+d+": "+e.message); } });
 out.push("pages rendered: "+(keys.length+details.length));
 out.push("errors: "+JSON.stringify(window.__terr||[]));
 var ta=document.createElement("textarea"); ta.id="__dom"; ta.textContent=out.join("\n"); document.body.appendChild(ta); },3000);
