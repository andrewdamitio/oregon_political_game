// Committees: the gavels in each chamber, the roles next to members' names,
// a bill held or buried in committee and what it costs to move, asking the
// Speaker for a gavel, a chamber changing hands, and the PR chamber.
window.addEventListener("error",function(e){ window.__terr=(window.__terr||[]).concat(e.message+" @"+e.lineno); });
setTimeout(function(){ var out=[], bad=0, n=0;
 var ok=function(x,why){ n++; if(!x){ bad++; out.push("BAD "+why); } };
 var go=function(v){ currentView=v; detailKey=null; render(); };
 var hide=function(){ document.querySelectorAll(".modal").forEach(function(m){ m.classList.add("hidden"); }); };
 var bills=function(){ return Object.keys(CATALOG).filter(function(id){ return goesToFloor(CATALOG[id],"enact")&&!floorShutFor("p_"+id,"enact"); }); };
 // the first bill whose committee in this chamber is in this state
 var find=function(ch,state){ var ids=bills(); for(var i=0;i<ids.length;i++){ var w=whipCount(ids[i],"enact",1,0), e=cmteStatus(ids[i],"enact",w).filter(function(x){ return x.ch===ch; })[0]; if(e&&e.state===state)return {id:ids[i], e:e}; } return null; };
 var flip=function(h,s){ GAME.legis.house=h; GAME.legis.hHeld=[].concat(Array.from(legisSeatMap(OR_HOUSE_DISTRICTS,h).mine)); GAME.legis.senate=s; GAME.legis.sHeld=[].concat(Array.from(legisSeatMap(OR_SENATE_DISTRICTS,s).mine)); caucusSync(); };
 try{
  document.querySelectorAll("[data-start]")[0].click(); document.querySelectorAll("[data-mandate]")[0].click(); document.getElementById("welcomeGo").click(); hide();
  caucusSync(); GAME.capital=60;

  // --- the gavels: a presiding officer and eight chairs per chamber, all from the majority, none twice
  ["house","senate"].forEach(function(ch){ var T=cmteSeats(ch), ks=[T.lead&&T.lead.k].concat(CMTE_IDS.map(function(c){ return T.ch[c]&&T.ch[c].k; }));
    ok(ks.every(Boolean)&&new Set(ks).size===9,ch+": not nine distinct gavels");
    ok(ks.every(function(k){ return GAME.caucus.m[k].p==="mine"; }),ch+": a gavel went to the minority");
    ok(JSON.stringify(cmteSeats(ch))===JSON.stringify(T),ch+": the gavels change between calls"); });
  ok(billCommittee("salesTax")==="revenue"&&billCommittee("rankedChoice")==="rules"&&billCommittee("initiativeLimits")==="rules","bills go to the wrong committee: "+billCommittee("salesTax")+" "+billCommittee("rankedChoice"));

  // a chair who leaves is replaced; the rest keep their gavels
  var T=cmteSeats("house"), gone=T.ch.judiciary.k, keep=T.ch.revenue.k, old=GAME.caucus.m[gone];
  delete GAME.caucus.m[gone]; T=cmteSeats("house");
  ok(T.ch.judiciary&&T.ch.judiciary.k!==gone&&T.ch.revenue.k===keep,"a vacant gavel is not refilled, or the others moved");
  GAME.caucus.m[gone]=old; GAME.cmte={}; T=cmteSeats("house");

  // --- next to the name in the Legislators tab, and the committees table
  window._caucusTab="mine"; window._caucusCh="house"; go("caucus");
  var tags=[].slice.call(document.querySelectorAll(".croster .cr-role")).map(function(x){ return x.textContent; });
  ok(tags.length===9&&tags.indexOf("Speaker of the House")>=0&&tags.indexOf("Chair, Revenue")>=0,"roster roles: "+tags.join(", "));
  var row=document.querySelector('.crow[data-cseat="'+T.ch.revenue.k+'"] .cr-who b');
  ok(row&&/Chair, Revenue/.test(row.textContent),"the Revenue chair's row does not say so");
  ok(document.querySelectorAll(".cmt-tab tbody tr").length===9&&document.querySelectorAll(".cmt-tab thead th").length===3,"the committees table is not nine rows by two chambers");
  window._caucusSel=T.ch.revenue.k; go("caucus");
  ok(/Chair, Revenue/.test((document.querySelector(".cm-rolel")||{}).textContent||"")&&/Chairs the House Revenue Committee/.test(document.getElementById("cmemFile").innerText),"the chair's file does not name the post");

  // --- a wavering chair holds a bill: the vote cannot be called; ◈2 moves it, or the next quarter does
  var at=caucusAngryAt(); CMTE_IDS.forEach(function(c){ GAME.caucus.m[T.ch[c].k].L=at+5; });
  var f=find("house","hold");
  ok(f&&f.e.why==="waver","no bill is held by a wavering chair");
  if(f){ showFloor(f.id,"enact"); var go1=document.getElementById("floorGo");
    ok(go1.disabled&&/Held in committee/.test(go1.textContent)&&document.querySelector(".cmte-row.hold"),"a held bill can still be called: "+go1.textContent);
    var c0=GAME.capital; document.querySelector('[data-cmpay="house"]').click();
    ok(GAME.capital===c0-CMTE_HOLD_COST&&!document.querySelector(".cmte-row.hold"),"paying does not move the bill out of committee");
    hide(); GAME.pendingFloor=null;
    var f2=null, ids=bills(); for(var i=0;i<ids.length&&!f2;i++){ if(ids[i]===f.id)continue; var w2=whipCount(ids[i],"enact",1,0), e2=cmteStatus(ids[i],"enact",w2).filter(function(x){ return x.ch==="house"; })[0]; if(e2&&e2.state==="hold")f2=ids[i]; }
    if(f2){ GAME.turn++; var e3=cmteStatus(f2,"enact",whipCount(f2,"enact",1,0)).filter(function(x){ return x.ch==="house"; })[0]; ok(e3.state==="waited","a held bill does not come up the next quarter: "+e3.state); GAME.turn--; } }

  // --- an angry chair buries it; the Speaker pulls it out, and the chair resents it
  CMTE_IDS.forEach(function(c){ GAME.caucus.m[T.ch[c].k].L=at-10; });
  var b=find("house","bury");
  ok(b&&b.e.how==="pull"&&b.e.cost===CMTE_PULL_COST,"an angry chair does not bury a bill for the Speaker to pull");
  if(b){ showFloor(b.id,"enact"); ok(/Buried in committee/.test(document.getElementById("floorGo").textContent),"a buried bill is not labelled so");
    var cm=GAME.caucus.m[b.e.k], g0=cm.g||0, c1=GAME.capital; document.querySelector('[data-cmpay="house"]').click();
    ok(GAME.capital===c1-CMTE_PULL_COST&&(cm.g||0)<g0&&!document.querySelector(".cmte-row.bury"),"pulling the bill: capital "+(c1-GAME.capital)+", chair "+g0+" to "+cm.g); hide(); GAME.pendingFloor=null; }
  CMTE_IDS.forEach(function(c){ GAME.caucus.m[T.ch[c].k].L=80; });

  // --- asking the Speaker for a gavel
  var cand=Object.keys(GAME.caucus.m).filter(function(k){ return k[0]==="h"&&GAME.caucus.m[k].p==="mine"&&!cmteRoles("house")[k]; })[0];
  var was=T.ch.education.k, wg=GAME.caucus.m[was].g||0, c2=GAME.capital;
  window._caucusSel=cand; go("caucus");
  var sel=document.querySelector('[data-cmsel="'+cand+'"]'); ok(sel,"no gavel ask on a member's file");
  if(sel){ sel.value="education"; document.querySelector('[data-cmname="'+cand+'"]').click();
    T=cmteSeats("house");
    ok(T.ch.education.k===cand&&GAME.capital===c2-CMTE_NAME_COST&&(GAME.caucus.m[was].g||0)<wg,"the gavel did not change hands as asked");
    ok(/Chair, Education/.test(document.querySelector('.crow[data-cseat="'+cand+'"] .cr-who b').textContent),"the new chair's row does not say so"); }

  // --- the co-chair offer names a real committee
  ok(!/Committee/.test(ISSUES.guns.name)&&cmteName(issueCommittee("guns"))==="Judiciary","guns is not a Judiciary issue");

  // --- the other party takes both chambers: their gavels, deals, and holds start over
  GAME.cmteHeld={"b:enact:x|house":GAME.turn}; flip(24,12);
  T=cmteSeats("house"); ok(T.hold==="opp"&&GAME.caucus.m[T.lead.k].p==="opp"&&!GAME.cmteHeld["b:enact:x|house"],"the gavels or holds did not change with the House");
  var d=find("senate","bury")||find("house","bury");
  ok(d&&d.e.how==="deal"&&d.e.cost>=4&&d.e.cost<=9,"no buried bill to deal for under an opposition majority");
  if(d){ showFloor(d.id,"enact"); var c3=GAME.capital; document.querySelector('[data-cmpay="'+d.e.ch+'"]').click();
    ok(GAME.capital===c3-d.e.cost,"dealing with the chair did not cost ◈"+d.e.cost); hide(); GAME.pendingFloor=null;
    var e4=cmteStatus(d.id,"enact",whipCount(d.id,"enact",1,0)).filter(function(x){ return x.ch===d.e.ch; })[0]; ok(e4.state==="paid","a paid bill is not cleared: "+e4.state); }
  window._caucusTab="mine"; window._caucusSel=null; go("caucus");
  ok(!document.querySelector("[data-cmsel]")&&/hold the House gavels/.test(document.getElementById("main").innerText),"the minority can still hand out gavels, or the table does not say who holds them");

  // --- sandbox skips committees
  window.SANDBOX=true; ok(cmteStatus("salesTax","enact",whipCount("salesTax","enact",1,0)).length===0,"sandbox still goes to committee"); window.SANDBOX=false;

  // --- the PR chamber: one presiding officer, gavels from the government or the largest party
  enterPRMode(); runLegislativeElection(); prEnsure();
  var P=cmteSeats("house"); ok(P&&P.lead&&GAME.pr.m[P.lead.k]&&CMTE_IDS.every(function(c){ return P.ch[c]&&GAME.pr.m[P.ch[c].k]; }),"the PR chamber has no gavels");
  window._prTab=null; window._prParty=null; window._prSel=null; go("caucus");
  ok(document.querySelectorAll(".cmt-tab thead th").length===2&&/Senate President/.test(document.getElementById("main").innerText),"the PR committees table is not one chamber");
  var sh=cmteStatus("salesTax","enact",whipCount("salesTax","enact",1,0)); ok(sh.length===1&&sh[0].ch==="house","a PR bill does not go to one committee: "+sh.length);
 }catch(e){ out.push("ERR "+e.message+" "+(e.stack||"").split("\n")[1]); bad++; }
 out.push("committee checks: "+n+", problems: "+bad);
 out.push("errors: "+JSON.stringify(window.__terr||[]));
 var t=document.createElement("textarea"); t.id="__dom"; t.textContent=out.join("\n"); document.body.appendChild(t);
},3000);
