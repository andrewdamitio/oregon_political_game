// The interface pass of v15.7: the "This quarter" strip on the Governing
// Board, the rail's one-line crises, the seed controls in the Menu, voter
// groups that share a figure folded into one row, the budget's forces
// folded to their figures, no "New" tag on the opening quarter, an intro
// that folds after the first visit, and text colors that read at 4.5:1.
window.addEventListener("error",function(e){ window.__terr=(window.__terr||[]).concat(e.message+" @"+e.lineno); });
setTimeout(function(){ var out=[], bad=0, n=0;
 var ok=function(x,why){ n++; if(!x){ bad++; out.push("BAD "+why); } };
 var $=function(s){ return document.querySelector(s); };
 var $$=function(s){ return Array.from(document.querySelectorAll(s)); };
 var shut=function(){ document.querySelectorAll(".modal").forEach(function(m){ if(m.id!=="titleModal")m.classList.add("hidden"); }); };
 var go=function(v,d){ shut(); currentView=v; detailKey=d||null; render(); };
 // contrast of a color against a background, both as computed rgb() strings
 var lum=function(s){ var p=s.match(/[\d.]+/g).map(Number).slice(0,3).map(function(v){ v/=255; return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4); }); return 0.2126*p[0]+0.7152*p[1]+0.0722*p[2]; };
 var cr=function(a,b){ var x=lum(a), y=lum(b); return (Math.max(x,y)+0.05)/(Math.min(x,y)+0.05); };
 var probe=function(css,bg){ var d=document.createElement("div"); d.style.cssText="background:"+bg; var s=document.createElement("span"); s.style.cssText=css; s.textContent="x"; d.appendChild(s); document.body.appendChild(d);
   var r=cr(getComputedStyle(s).color,getComputedStyle(d).backgroundColor); d.remove(); return r; };
 try{
  try{ localStorage.removeItem("sc_introSeen"); }catch(e){}
  shut(); titleScreen("home"); $('[data-title="new"]').click(); shut();
  // ---- the strip, on the opening quarter
  go("board"); var ag=$("#main .agenda");
  ok(ag&&/This quarter/.test(ag.textContent),"the Governing Board has no This quarter strip");
  ok(ag&&ag.compareDocumentPosition($("#main .board-climate"))&Node.DOCUMENT_POSITION_FOLLOWING,"the strip is not above the mood and climate readouts");
  var q=budgetBalance().balance/4;
  ok(q>=0||/Budget short/.test(ag.textContent),"a quarter in the red does not say the budget is short");
  ok(/capital/.test(ag.textContent)&&$('#main .agenda [data-agview="policies"]'),"the capital to spend does not link to New Policies");
  ok($$("#main .agenda .ag-item").length<=AGENDA_MAX,"the strip shows more than its five items");
  // a click goes where it says
  $('#main .agenda [data-agview="budget"]')&&$('#main .agenda [data-agview="budget"]').click();
  ok(q>=0||currentView==="budget","the budget item does not open the budget");
  // ---- empty chairs, a lapsing order, a near vote, capital near the cap
  var post=Object.keys(APPT_POSTS)[0]; apptOpenVacancy(post);
  var cap0=GAME.capital; GAME.capital=CAPITAL_MAX-2;
  var T0=GAME.turn; GAME.turn=GAME.midtermTurn-1;
  var items=agendaItems().map(function(x){ return x.text.replace(/<[^>]*>/g,""); }).join(" / ");
  ok(/has no appointee|empty chairs/.test(items),"an empty chair is not on the strip: "+items);
  ok(/anything earned past 100 is lost/.test(items),"capital near the cap does not warn that the rest is lost: "+items);
  ok(/Midterm in 1 quarter\b/.test(items),"a midterm next quarter is not on the strip: "+items);
  ok(agendaItems().length<=AGENDA_MAX&&agendaItems().every(function(x,i,a){ return !i||a[i-1].pri<=x.pri; }),"the strip is not in order of priority");
  // a crisis that starts this quarter leads it
  var sid=crisesInOrder().find(function(s){ return SITUATIONS[s].kind!=="good"; }); var a0=GAME.situationAge[sid]; GAME.situationAge[sid]=0;
  var first=agendaItems()[0]; ok(first&&first.go.detail==="s_"+sid||/new crises/.test(first.text),"a crisis that began this quarter does not lead the strip");
  GAME.situationAge[sid]=a0; GAME.turn=T0; GAME.capital=cap0;
  // ---- no "New" anywhere on the opening quarter
  GAME.turn=0; go("board");
  ok(!$$("#main .crisis-age").some(function(e){ return /New/.test(e.textContent); })&&!$("#main .crisis-new"),"the opening quarter marks its crises New on the board");
  go("policies");
  ok(!$$("#sitList .sage").some(function(e){ return /new/i.test(e.textContent); }),"the opening quarter marks its crises new in the rail");
  // ---- the rail: one line each, the full line in the tooltip, no seed row
  var chips=$$("#sitList .sit-chip");
  ok(chips.length===crisesInOrder().length&&chips.every(function(c){ return !c.querySelector(".sdesc")&&c.title.length>10&&c.getBoundingClientRect().height<40; }),"the rail's crises are not one line each");
  ok(!$("#seedRow")&&!$("#aside .seed-row"),"the seed controls are still in the rail");
  GAME.turn=3; GAME.situationAge[sid]=0; renderSidebar();
  ok($$("#sitList .sage").some(function(e){ return e.textContent==="new"; }),"a crisis that began this quarter is not marked new in the rail");
  GAME.situationAge[sid]=a0; GAME.turn=0;
  // ---- the seed controls in the Menu
  ok($("#hudMenuList #seedPlay")&&$("#hudMenuList #seedNew")&&$("#hudMenuList #seedPlayInput"),"the Menu has no seed controls");
  $("#hudMenuBtn").click(); $("#seedPlay").click();
  ok(!$("#hudMenuList").hidden&&!$("#seedPlayBox").hidden,"opening Play a seed closes the Menu or shows no box");
  $("#hudMenuBtn").click();
  // ---- groups that share a figure are one row
  var rows=[]; for(var k in SIMULANTS)if(!SIMULANTS[k].static)rows.push({sid:k,name:SIMULANTS[k].name,v:-1.1});
  rows[0].v=-2.2; rows[1].v=0.4;
  var d=document.createElement("div"); d.innerHTML=blocRowsHTML(rows,3,function(v){ return (v>=0?"+":"")+v.toFixed(1); });
  ok(d.querySelectorAll(".ebrow").length===3&&/Every other group/.test(d.textContent)&&d.querySelectorAll(".eb-foldlist [data-detail]").length===rows.length-2,"a run of groups with one figure is not folded into one row");
  rows.forEach(function(r){ r.v=-1.1; }); d.innerHTML=blocRowsHTML(rows,3,function(v){ return v.toFixed(1); });
  ok(d.querySelectorAll(".ebrow").length===1&&/Every group/.test(d.textContent),"groups that all share one figure are not one row");
  d.innerHTML=blocRowsHTML(rows.slice(0,4).map(function(r,i){ return {sid:r.sid,name:r.name,v:-1}; }),3,function(v){ return v.toFixed(1); });
  ok(d.querySelectorAll(".ebrow").length===4,"four groups are folded; it takes five");
  go("detail","m_unemployment");
  ok($$("#main .ebrow").length>0,"the statistic page has no voter-group rows");
  // ---- the budget's forces: figure first, the rest a click away
  go("budget");
  setTimeout(function(){ try{
    var cards=$$("#main .fiscal-grid.forces .fcard"), more=$$("#main .fiscal-grid.forces .fmore");
    ok(cards.length>3&&more.length>0,"the forces on the budget have no More links");
    var c=more[0].closest(".fcard"), h0=c.querySelector(".fclamp").getBoundingClientRect().height;
    more[0].click(); var h1=c.querySelector(".fclamp").getBoundingClientRect().height;
    ok(c.classList.contains("fopen")&&h1>h0&&more[0].textContent==="Less","More does not open a force's explanation");
    go("budget");
    setTimeout(function(){ try{
      var c2=$$("#main .fiscal-grid.forces .fcard.fopen");
      ok(c2.length===1,"an opened force does not stay open when the page redraws");
      // ---- the intro: whole on the first visit, folded on the next
      // (the Voters page, which nothing above has opened)
      go("voters");
      setTimeout(function(){ try{
      var sub=$("#main .sectionsub");
      ok(sub&&sub.textContent.length>200&&!sub.querySelector(".prose-btn"),"a page's intro is folded on the first visit");
      go("policies");
      }catch(e){ out.push("ERR "+e.message); bad++; }
      setTimeout(function(){ go("voters"); setTimeout(function(){ try{
        var s2=$("#main .sectionsub"), b=s2&&s2.querySelector(".prose-btn");
        ok(b&&s2.querySelector(".prose-more").hidden,"a page's intro is not folded on a later visit");
        b&&b.click(); ok(b&&!s2.querySelector(".prose-more").hidden&&b.textContent==="Less","More does not open a folded intro");
        // ---- text colors on both papers, both themes
        var themes=["light","dark"], pairs=[["color:var(--warn-ink)","var(--paper-2)"],["color:var(--neutral-ink)","var(--paper-2)"],["color:var(--clay)","var(--paper-2)"],["color:var(--muted-3)","var(--paper-2)"],["color:var(--warn-ink)","var(--paper)"]];
        themes.forEach(function(th){ document.documentElement.dataset.theme=th;
          pairs.forEach(function(p){ var r=probe(p[0],p[1]); ok(r>=4.5,th+": "+p[0]+" on "+p[1]+" reads at "+r.toFixed(2)+":1"); }); });
        document.documentElement.dataset.theme="light";
        // inline amber text outside the header reads in the deeper ink
        var sp=document.createElement("b"); sp.setAttribute("style","color:var(--warn)"); $("#main").appendChild(sp);
        ok(probe("color:var(--warn-ink)","var(--paper)")>=4.5&&getComputedStyle(sp).color===getComputedStyle((function(){ var x=document.createElement("b"); x.style.color="var(--warn-ink)"; $("#main").appendChild(x); return x; })()).color,"inline amber text is not set in the deeper ink");
      }catch(e){ out.push("ERR "+e.message+" "+(e.stack||"").split("\n")[1]); bad++; } done(); },80); },80);
      },80);
    }catch(e){ out.push("ERR "+e.message); bad++; done(); } },80);
  }catch(e){ out.push("ERR "+e.message+" "+(e.stack||"").split("\n")[1]); bad++; done(); } },80);
 }catch(e){ out.push("ERR "+e.message+" "+(e.stack||"").split("\n")[1]); bad++; done(); }
 function done(){
  out.push("ui checks: "+n+", problems: "+bad);
  out.push("errors: "+JSON.stringify(window.__terr||[]));
  var t=document.createElement("textarea"); t.id="__dom"; t.textContent=out.join("\n"); document.body.appendChild(t);
 }
},3000);
