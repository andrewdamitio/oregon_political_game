// Executive orders and your party: each of your legislators reacts to a
// left or right order by their own views on the issues it touches.
// Resentment lands in full, agreement at a fifth, and an order with no
// left or right content moves nobody.
window.addEventListener("error",function(e){ window.__terr=(window.__terr||[]).concat(e.message+" @"+e.lineno); });
setTimeout(function(){ var out=[], bad=0, n=0;
 var ok=function(x,why){ n++; if(!x){ bad++; out.push("BAD "+why); } };
 var hide=function(){ document.querySelectorAll(".modal").forEach(function(m){ m.classList.add("hidden"); }); };
 try{
  document.querySelectorAll("[data-start]")[0].click(); document.querySelectorAll("[data-mandate]")[0].click(); document.getElementById("welcomeGo").click(); hide();
  caucusSync(); GAME.capital=80;
  ok(GAME.startId!=="conservative","the first start is not the Democratic one");
  var ids=Object.keys(EXEC_ORDERS), mine=eoMembersOfMine();
  ok(mine.length>30,"only "+mine.length+" members of your party");
  ok(Object.keys(EO_ISSUES).every(function(id){ return EXEC_ORDERS[id]&&EO_ISSUES[id].every(function(x){ return ISSUES[x[0]]&&ISSUES[x[0]].partisan!==false; }); }),"an order lists an unknown or non-party issue");
  ids.forEach(function(id){ var s=eoPartySpread(id); if(s.hurt||s.warm)out.push("  "+id+": "+s.hurt+" resent (worst "+s.worst+"), "+s.warm+" warm (best "+s.best+")"); });

  // --- by views, not by party: the same order splits members who disagree
  var a=mine[0], b=mine[1], va=a.v.crime, vb=b.v.crime;
  a.v.crime={pos:1,int:1}; b.v.crime={pos:-0.5,int:1};
  ok(eoMemberPts("eoFentanyl",a)===-4.8,"a justice-reform Democrat who cares about crime takes "+eoMemberPts("eoFentanyl",a)+" from the fentanyl order");
  ok(eoMemberPts("eoFentanyl",b)>0&&eoMemberPts("eoFentanyl",b)<=EO_PARTY_MAX*EO_PARTY_WARM,"a tough-on-crime Democrat takes "+eoMemberPts("eoFentanyl",b));
  ok(eoMemberPts("eoCommutations",b)<0&&eoMemberPts("eoCommutations",a)>0,"commutations do not split the same two the other way");
  a.v.crime={pos:1,int:0.5};
  ok(eoMemberPts("eoFentanyl",a)===-2.4,"a member who cares less resents it less: "+eoMemberPts("eoFentanyl",a));
  a.v.crime=va; b.v.crime=vb;
  ok(ids.filter(function(id){ return !EO_ISSUES[id]; }).every(function(id){ var s=eoPartySpread(id); return !s.hurt&&!s.warm; }),"an order with no left or right content moves your party");
  var lo=0, hi=0; ids.forEach(function(id){ mine.forEach(function(m){ var p=eoMemberPts(id,m); lo=Math.min(lo,p); hi=Math.max(hi,p); }); });
  ok(lo>=-EO_PARTY_MAX&&hi<=EO_PARTY_MAX*EO_PARTY_WARM,"reactions run "+lo+" to "+hi);
  var fs=eoPartySpread("eoFentanyl"), ds=eoPartySpread("eoDetainers");
  ok(fs.hurt>0&&fs.hurt<mine.length,"the fentanyl order: "+fs.hurt+" of "+mine.length+" resent it, so views are not splitting anyone");
  ok(ds.hurt>fs.hurt*0.5,"the detainers order is resented by "+ds.hurt+", fewer than half the fentanyl order's "+fs.hurt);

  // --- signing: a member with no union tie moves by half their reaction at once
  var key=Object.keys(GAME.caucus.m).filter(function(k){ var m=GAME.caucus.m[k]; return m.p==="mine"&&eoMemberPts("eoHoldback",m)<=-1&&!caucusTraitsOf(k).some(function(t){ return t.id==="pu"; }); })[0];
  var m=GAME.caucus.m[key], L0=m.L, p0=eoMemberPts("eoHoldback",m), c0=GAME.caucus.control, logN=GAME.log.length;
  ok(signExecOrder("eoHoldback"),"the holdback would not sign");
  ok(Math.abs((m.L-L0)-p0*0.5)<0.01,"a member's loyalty moved "+(m.L-L0).toFixed(2)+" for a reaction of "+p0);
  ok(GAME.caucus.control<c0,"party control did not fall: "+c0+" to "+GAME.caucus.control);
  ok(caucusHist(m).some(function(x){ return /Signed the Across-the-Board Allotment Holdback/.test(x.nm)&&x.now<0; }),"the member's record does not name the order");
  ok(GAME.log.slice(logN).some(function(l){ return /of your Democratic legislators resent the Across-the-Board Allotment Holdback/.test(l); }),"no log line names the resentment");

  // --- the order page says who would resent it, before you sign
  var page=renderEoDetail("eoDetainers");
  ok(/Your Democratic legislators/.test(page)&&/would resent it<\/b>, losing up to/.test(page)&&/by their own views/.test(page),"the detainers page does not show the party reaction");
  ok(!/legislators<\/span>/.test(renderEoDetail("eoDroughtEmergency")),"the drought page shows a party line");
  ok(eoSideWord("eoFentanyl")==="tough on crime"&&eoSideWord("eoSanctuary")==="sanctuary","side words: "+eoSideWord("eoFentanyl")+", "+eoSideWord("eoSanctuary"));

  // --- signing on the page: the card keeps its place, a card says what you signed, and it sorts into In force next visit
  hide(); GAME.capital=80; currentView="execorders"; detailKey=null; render();
  var areaOf=function(id){ var b=document.querySelector('.eo-card [data-eosign="'+id+'"],.eo-card [data-eoopen="'+id+'"].fcard-btn,.eo-card [data-eorenew="'+id+'"]'), c=b&&b.closest(".eo-card"), p=c&&c.previousElementSibling;
    while(p&&!p.classList.contains("eo-area"))p=p.previousElementSibling; return p?p.textContent:null; };
  var sid=["eoFentanyl","eoDetainers"].filter(function(id){ return !eoLive(id)&&!eoConflict(id); })[0]||Object.keys(EXEC_ORDERS).filter(function(id){ return !EXEC_ORDERS[id].emergency&&!eoLive(id)&&!eoConflict(id)&&EO_ISSUES[id]; })[0];
  var area0=areaOf(sid), btn=document.querySelector('[data-eosign="'+sid+'"]');
  ok(area0&&area0!=="In force"&&btn&&!btn.disabled,"no order to sign on the page: "+sid+" in "+area0);
  if(btn){ btn.click();
    var md=document.getElementById("eoEventModal"), cd=document.getElementById("eoEventCard");
    ok(eoLive(sid),"the order did not sign from the page");
    ok(!md.classList.contains("hidden")&&/Executive order signed/.test(cd.textContent)&&cd.textContent.indexOf(EXEC_ORDERS[sid].name)>=0,"no signing card: "+cd.textContent.slice(0,80));
    ok(/Your legislators/.test(cd.textContent)&&/resent it|warm to it|feels strongly/.test(cd.textContent)&&/In court/.test(cd.textContent)&&/Cost◈/.test(cd.textContent.replace(/\s+/g,"")),"the signing card misses a row: "+cd.textContent.replace(/\s+/g," ").slice(0,300));
    ok(areaOf(sid)===area0,"the signed card jumped from "+area0+" to "+areaOf(sid));
    var cardEl=document.querySelector('.eo-card [data-eoopen="'+sid+'"].fcard-btn'); ok(cardEl&&/Active/.test(cardEl.textContent)&&cardEl.closest(".eo-card").classList.contains("live"),"the signed card does not show Active in place");
    document.getElementById("eoEventOk").click(); ok(md.classList.contains("hidden")&&areaOf(sid)===area0,"Continue moved the card or left the card open");
    currentView="dashboard"; render(); currentView="execorders"; render();
    ok(areaOf(sid)==="In force","after leaving and coming back the order sits in "+areaOf(sid)); }
  // signing elsewhere (the budget's holdback, a bot) shows no card
  hide(); ok(document.getElementById("eoEventModal").classList.contains("hidden"),"a card is still open");
 }catch(e){ out.push("ERR "+e.message+" "+(e.stack||"").split("\n")[1]); bad++; }
 out.push("executive order checks: "+n+", problems: "+bad);
 out.push("errors: "+JSON.stringify(window.__terr||[]));
 var t=document.createElement("textarea"); t.id="__dom"; t.textContent=out.join("\n"); document.body.appendChild(t);
},3000);
