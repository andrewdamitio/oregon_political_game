// Committees: the gavels in each chamber, the roles next to members' names,
// a bill held or buried in committee and what it costs to move, asking the
// passing gavels from the committees panel, a chamber changing hands, and
// the PR chamber, where a coalition agreement can give a partner gavels.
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
  ok(document.querySelectorAll(".cmb .cmb-row").length===9&&document.querySelectorAll(".cmb [data-cmpass]").length===8,"the committees panel under the map is not nine gavels with eight to pass");
  ok(document.querySelector(".cmap-row .cmb")&&!document.querySelector(".cpk"),"the committees panel is not under the map, or a picker is open");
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

  // --- passing a gavel from the panel: the new chair +10 at once, the old one -12, their factions +/-2, once a quarter
  var M=GAME.caucus.m, cand=Object.keys(M).filter(function(k){ return k[0]==="h"&&M[k].p==="mine"&&!M[k].ind&&!cmteRoles("house")[k]; })[0];
  var was=T.ch.education.k, rest=Object.keys(M).filter(function(k){ return k!==cand&&k!==was&&M[k].p==="mine"&&!M[k].ind; });
  Object.keys(M).forEach(function(k){ M[k].f=null; });
  M[cand].f=M[rest[0]].f="h:guns:0"; M[was].f=M[rest[1]].f="h:taxes:1";
  var L0=M[cand].L=60, W0=M[was].L=80, F1=M[rest[0]].L=70, F2=M[rest[1]].L=70, c2=GAME.capital;
  window._cmPick=null; go("caucus");
  // chair ambitions: the new chair wants Education (+CMTE_WANT_GAIN), the chair they replace wanted it too (-CMTE_WANT_LOSS)
  var wk=function(k){ return k+"|"+M[k].n+"|"+(window.RUN_SEED||""); }, wc=wk(cand), ww=wk(was), wc0=cmteWants(cand).slice(), ww0=cmteWants(was).slice();
  _cmteWantMemo.set(wc,["education"]); _cmteWantMemo.set(ww,["education","revenue"]);
  // the spread of ambitions across both chambers: most want none, some one, a few two
  var cnt=[0,0,0,0]; Object.keys(M).forEach(function(k){ if(!M[k].ind)cnt[cmteWants(k).length]++; });
  var tot=cnt[0]+cnt[1]+cnt[2];
  ok(cnt[3]===0&&cnt[0]/tot>0.4&&cnt[0]/tot<0.72&&cnt[1]/tot>0.2&&cnt[2]>0&&cnt[2]/tot<0.2,"ambitions: none "+cnt[0]+", one "+cnt[1]+", two "+cnt[2]);
  ok(JSON.stringify(cmteWants(rest[3]))===JSON.stringify(cmteWants(rest[3])),"a member's ambitions change between calls");
  // the member's file offers the gavel they want
  ok(/data-cmmake="house\|education\|/.test(caucusMemberCard(cand))&&/Make chair of Education/.test(caucusMemberCard(cand)),"the file of a member who wants Education does not offer it");
  document.querySelector('[data-cmpass="house|education"]').click();
  var pk=document.querySelector(".cpk"), mk=function(k){ return document.querySelector('[data-cmmake="house|education|'+k+'"]'); };
  ok(pk&&mk(cand),"the list does not offer a member who wants the gavel");
  if(pk&&mk(cand)){
    // it opens on the members who want it, each tagged, with views on the committee's issues and what the gavel does
    var rows=[].slice.call(pk.querySelectorAll(".cpk-row"));
    ok(document.querySelector('.cpk-tab.on[data-cmfilt="want"]')&&rows.every(function(r){ return /Wants this gavel/.test(r.textContent)&&cmteWantsIt(r.querySelector("[data-cmmake]").dataset.cmmake.split("|")[2],"education"); }),"the list does not open on the members who want the gavel");
    var cr=mk(cand).closest(".cpk-row");
    ok(/Gains 14 loyalty/.test(cr.textContent)&&/loyalty 60/.test(cr.textContent)&&cr.querySelector('[data-cseat="'+cand+'"]'),"a candidate's row: "+cr.textContent.replace(/\s+/g," "));
    ok(/School|schools|Party line|party line/i.test(cr.querySelector(".cpk-v").textContent),"no views on the committee's issues: "+cr.querySelector(".cpk-v").textContent);
    // and everywhere else: every break with the party outside the committee, and where their loyalty is heading
    var vs=cr.querySelectorAll(".cpk-v"), ob=caucusBreaks(M[cand]).filter(function(i){ return COMMITTEES.education.issues.indexOf(i)<0; });
    ok(vs.length===2&&/Elsewhere/i.test(vs[1].textContent)&&(ob.length?ob.every(function(i){ return vs[1].textContent.indexOf(ISSUES[i].name)>=0; }):/Party line on everything else/.test(vs[1].textContent)),"the elsewhere line: "+(vs[1]&&vs[1].textContent)+" for breaks "+ob.join(","));
    var tg=Math.round(caucusTarget(M[cand],cand)); ok(Math.abs(tg-60)>=2?new RegExp("toward "+tg).test(cr.textContent):!/toward/.test(cr.textContent),"the loyalty trend: heading to "+tg+", row says "+cr.querySelector(".cpk-l").textContent);
    ok(/would lose 15 loyalty, having wanted it/.test(pk.textContent),"the list does not say what the sitting chair loses: "+pk.querySelector(".cpk-h").textContent);
    ok(/wanted this gavel/.test(document.querySelector(".cmb").textContent),"the sitting chair's row does not say they wanted the gavel");
    // the other views: the most loyal few, and everyone
    document.querySelector('[data-cmfilt="loyal"]').click(); var lr=document.querySelectorAll(".cpk-row");
    ok(lr.length>0&&lr.length<=CMTE_LOYAL_SHOWN,"most loyal shows "+lr.length);
    document.querySelector('[data-cmfilt="all"]').click(); var ar=document.querySelectorAll(".cpk-row");
    ok(ar.length>lr.length&&/All /.test(document.querySelector('.cpk-tab.on').textContent),"all shows "+ar.length);
    mk(cand).click();
    T=cmteSeats("house");
    ok(T.ch.education.k===cand&&T.ch.education.you!=null&&GAME.capital===c2-CMTE_NAME_COST,"the gavel did not change hands as asked");
    var lg=GAME.log[GAME.log.length-1]||"";
    ok(/especially grateful/.test(lg)&&/who wanted it/.test(lg),"the log does not tell the ambitions: "+lg);
    ok(Math.abs(M[cand].L-(L0+CMTE_NAME_GAIN+CMTE_WANT_GAIN))<0.01&&Math.abs(M[was].L-(W0-CMTE_NAME_LOSS-CMTE_WANT_LOSS))<0.01,"new chair "+L0+" to "+M[cand].L+", old chair "+W0+" to "+M[was].L);
    var fl=caucusMemberCard(cand); ok(/Wants to chair: Education/.test(fl),"the member file does not list their ambitions");
    _cmteWantMemo.set(wc,wc0); _cmteWantMemo.set(ww,ww0);
    var none=Object.keys(M).filter(function(k){ return !M[k].ind&&!cmteWants(k).length; })[0]; ok(!none||/No committee ambitions/.test(cmteWantLine(none)),"a member with no ambitions: "+(none&&cmteWantLine(none)));
    ok(Math.abs(M[rest[0]].L-(F1+CMTE_FAC_RIPPLE))<0.01&&Math.abs(M[rest[1]].L-(F2-CMTE_FAC_RIPPLE))<0.01,"the factions did not feel it: "+M[rest[0]].L+" "+M[rest[1]].L);
    ok(/Chair, Education/.test(document.querySelector('.crow[data-cseat="'+cand+'"] .cr-who b').textContent)&&/appointed by you/.test(document.querySelector(".cmb").textContent),"the new chair's row does not say so");
    ok(document.querySelector('[data-cmpass="house|revenue"]').disabled&&/next quarter/.test(document.querySelector(".cmb-warn").textContent),"a second gavel can change hands this quarter");
    var c4=GAME.capital; cmteNameChair(rest[2],"revenue"); ok(GAME.capital===c4&&cmteSeats("house").ch.revenue.k!==rest[2],"a second pass went through");
    // a chair you appointed hears your bills while wavering; one you did not sits on them
    var at2=caucusAngryAt(); M[cand].L=at2+5; var other=T.ch.revenue.k; M[other].L=at2+5;
    ok(cmteStance(M[cand],"mine",T.ch.education).st==="hear"&&cmteStance(M[other],"mine",T.ch.revenue).st==="hold","a wavering appointee: "+cmteStance(M[cand],"mine",T.ch.education).st+", another: "+cmteStance(M[other],"mine",T.ch.revenue).st);
    M[cand].L=at2-5; ok(cmteStance(M[cand],"mine",T.ch.education).st==="bury","an angry appointee still hears your bills");
    Object.keys(M).forEach(function(k){ if(M[k].p==="mine")M[k].L=80; M[k].f=null; });
    GAME.turn++; ok(!document.querySelector('[data-cmpass="house|revenue"]')||cmteSeats("house").moved!==GAME.turn,"the quarter did not open a new pass"); GAME.turn--; }
  // the file says what they chair, and no longer asks for gavels
  window._caucusSel=rest[3]; go("caucus"); ok(/use Replace chair in Committees/.test(document.getElementById("cmemFile").innerText)&&!document.querySelector("[data-cmname]"),"a member's file still asks for gavels");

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
  ok(!document.querySelector("[data-cmpass]")&&/hold the House gavels/.test(document.getElementById("main").innerText)&&/cannot change who chairs/.test(document.getElementById("main").innerText),"the minority can still pass gavels, or the panel does not say who holds them");

  // --- sandbox skips committees
  window.SANDBOX=true; ok(cmteStatus("salesTax","enact",whipCount("salesTax","enact",1,0)).length===0,"sandbox still goes to committee"); window.SANDBOX=false;

  // --- the PR chamber: one presiding officer, gavels from the government or the largest party
  enterPRMode(); runLegislativeElection(); prEnsure();
  var P=cmteSeats("house"); ok(P&&P.lead&&GAME.pr.m[P.lead.k]&&CMTE_IDS.every(function(c){ return P.ch[c]&&GAME.pr.m[P.ch[c].k]; }),"the PR chamber has no gavels");
  // governing as a minority: the gavels are shared out by seats, and you fill only your share
  var mp0=prMyParty(), share=CMTE_IDS.filter(function(c){ return P.alloc&&P.alloc[c]==="gov"; });
  ok(P.alloc&&share.length>0&&share.length<8,"a minority government's share of the gavels: "+share.length);
  ok(CMTE_IDS.every(function(c){ var x=GAME.pr.m[P.ch[c].k]; return P.alloc[c]==="gov"?x.party===mp0:x.party===P.alloc[c]; }),"a gavel went to a party that did not win it");
  var outC=CMTE_IDS.filter(function(c){ return P.alloc[c]!=="gov"; })[0], free0=prSeated().filter(function(m){ return m.party===mp0&&!cmteRoles("house")[m.id]; })[0], was0=P.ch[outC].k;
  GAME.capital=60; cmteNameChair(free0.id,outC); ok(cmteSeats("house").ch[outC].k===was0&&GAME.capital===60,"you passed a gavel outside your share");
  window._prTab="gov"; window._prParty=null; window._prSel=null; window._cmPick=null; go("caucus");
  ok(document.querySelectorAll(".cmb [data-cmpass]").length===share.length&&/shared out by seats/.test(document.querySelector(".cmb").parentNode.textContent),"the panel does not offer just your share: "+document.querySelectorAll(".cmb [data-cmpass]").length+" of "+share.length);
  ok(/Disloyal chairs/.test(document.getElementById("main").textContent),"the panel does not explain disloyal chairs");
  window._prTab=null; window._prParty=null; window._prSel=null; go("caucus");
  ok(document.querySelectorAll(".cmb .cmb-row").length===9&&/Senate President/.test(document.querySelector(".cmb").textContent),"the PR committees panel is not one chamber on the government tab");
  var sh=cmteStatus("salesTax","enact",whipCount("salesTax","enact",1,0)); ok(sh.length===1&&sh[0].ch==="house","a PR bill does not go to one committee: "+sh.length);

  // --- a coalition agreement gives a partner gavels; their chairs go by the partner's trust; taking one back costs it
  var mp=prMyParty(), cnt=GAME.legis.prCounts, others=PR_PARTIES.map(function(p){ return p.id; }).filter(function(p){ return p!==mp&&cnt[p]>0&&COAL_GAVELS[p]; });
  var pid=others.slice().sort(function(a,b){ return cnt[b]-cnt[a]; })[0], gc=COAL_GAVELS[pid][0];
  ok(coalMenu(pid).filter(function(d){ return d.kind==="gavel"; }).length===3&&coalMenu(pid).some(function(d){ return d.id==="gavel_"+gc&&/^Committee chair: the /.test(d.label); }),"the coalition menu offers no gavels");
  var offers={}; others.forEach(function(p){ offers[p]=coalDefaultOffer(p); }); offers[pid]=offers[pid].concat(["gavel_"+gc]);
  formCoalition(others,offers,[]);
  var G=cmteSeats("house"), gm=G.ch[gc]&&GAME.pr.m[G.ch[gc].k];
  ok(G.hold==="gov"&&gm&&gm.party===pid,"the promised "+gc+" gavel did not go to "+pid+": "+(gm&&gm.party));
  ok(CMTE_IDS.filter(function(c){ return c!==gc; }).every(function(c){ var x=G.ch[c]&&GAME.pr.m[G.ch[c].k]; return x&&x.party===mp; })&&GAME.pr.m[G.lead.k].party===mp,"the other gavels are not your party's");
  GAME.coalition.mood[pid]=80; ok(cmteStance(gm,"ally",G.ch[gc]).st==="hear","a content partner's chair does not hear your bills");
  GAME.coalition.mood[pid]=45; ok(cmteStance(gm,"ally",G.ch[gc]).st==="hold","an uneasy partner's chair does not sit on them");
  GAME.coalition.mood[pid]=10; ok(cmteStance(gm,"ally",G.ch[gc]).st==="bury","an angry partner's chair does not bury them");
  window._prTab="gov"; window._prSel=null; window._prParty=null; window._cmPick=null; go("caucus");
  var prow=document.querySelector(".cmb-row.promised"); ok(prow&&prow.querySelector(".cmb-promise")&&new RegExp("Promised to "+prPartyFull(pid)).test(prow.textContent)&&/trust/.test(prow.textContent)&&document.querySelectorAll(".cmb-row.promised").length===1,"the panel does not mark the partner's gavel as promised");
  GAME.coalition.mood[pid]=70; GAME.capital=60;
  // giving it to one of your own asks first, and keeping the chair changes nothing
  var gmod=function(){ var x=document.getElementById("gavelModal"); return x&&!x.classList.contains("hidden")?x:null; };
  var chair0=G.ch[gc].k; prow.querySelector("[data-cmpass]").click();
  var bb=document.querySelector(".cpk .cpk-brkbtn"); ok(bb&&/breaking the promise/.test(bb.textContent),"the picker does not say giving the gavel to your own breaks the promise");
  var mine1={id:bb.dataset.cmmake.split("|")[2]};
  bb.click(); ok(gmod()&&/Break a coalition promise/.test(gmod().textContent)&&new RegExp(prPartyFull(pid)).test(gmod().textContent)&&cmteSeats("house").ch[gc].k===chair0,"replacing a promised chair with your own does not ask first");
  document.getElementById("gavelNo").click(); ok(!gmod()&&cmteSeats("house").ch[gc].k===chair0&&GAME.coalition.mood[pid]===70,"keeping the chair did not leave it alone");
  document.querySelector('.cpk .cpk-brkbtn[data-cmmake$="|'+mine1.id+'"]').click(); document.getElementById("gavelYes").click(); G=cmteSeats("house");
  ok(G.ch[gc].k===mine1.id&&GAME.coalition.gavelTaken[gc]===pid&&Math.abs(GAME.coalition.mood[pid]-(70-COAL_GAVEL_TAKE))<0.01,"taking the gavel back: chair "+G.ch[gc].k+", trust "+GAME.coalition.mood[pid]);
  ok(coalitionCheck(pid).some(function(r){ return r.d.id==="gavel_"+gc&&!r.ok; }),"taking the gavel back does not break the agreement");
  GAME.turn++; var back=prSeated().filter(function(m){ return m.party===pid&&!cmteRoles("house")[m.id]; })[0];
  cmteNameChair(back.id,gc); G=cmteSeats("house");
  ok(G.ch[gc].k===back.id&&!GAME.coalition.gavelTaken[gc]&&coalitionCheck(pid).every(function(r){ return r.d.id!=="gavel_"+gc||r.ok; }),"giving the gavel back does not keep the promise again");
  GAME.turn--;
 }catch(e){ out.push("ERR "+e.message+" "+(e.stack||"").split("\n")[1]); bad++; }
 out.push("committee checks: "+n+", problems: "+bad);
 out.push("errors: "+JSON.stringify(window.__terr||[]));
 var t=document.createElement("textarea"); t.id="__dom"; t.textContent=out.join("\n"); document.body.appendChild(t);
},3000);
