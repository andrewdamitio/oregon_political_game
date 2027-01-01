// Scenarios from the title screen: each scenario's page holds its choices
// and starts the game itself, Greater Idaho is played as a Democrat holding
// both chambers, New Game goes back to today's Oregon, a PR game forms its
// government before the platform and can lock pledges onto it, and a PR
// game keeps its one Senate when resumed.
window.addEventListener("error",function(e){ window.__terr=(window.__terr||[]).concat(e.message+" @"+e.lineno); });
setTimeout(function(){ var out=[], bad=0, n=0;
 var ok=function(x,why){ n++; if(!x){ bad++; out.push("BAD "+why); } };
 var $=function(s){ return document.querySelector(s); };
 var titleUp=function(){ return !$("#titleModal").classList.contains("hidden"); };
 var shut=function(){ document.querySelectorAll(".modal").forEach(function(m){ if(m.id!=="titleModal")m.classList.add("hidden"); }); };
 var home=function(){ shut(); titleScreen("home"); };
 // a scenario from its own page: the party and the legislature chosen there, then Play
 var scen=function(k,start,mand){ home(); $('[data-title="scen"]').click(); var c=$('#titlePage [data-tscen="'+k+'"]'); if(c)c.click(); else titleScreen("scenOne",{scen:k});
   if(start)$('#titlePage [data-spart="'+start+'"]').click(); if(mand)$('#titlePage [data-smand="'+mand+'"]').click(); $('#titlePage [data-tsplay]').click(); };
 var today=function(){ home(); $('[data-title="new"]').click(); };
 var vis=function(id){ return !$("#"+id).classList.contains("hidden"); };
 try{
  var base={bal:budgetBalance().balance, ra:INDICATORS.ruralAlienation.derive(), rainy:GAME.rainyDay};
  ok(GAME.scenario===""&&base.rainy>1.5&&base.bal>-1.8,"today's Oregon is not the default: "+GAME.scenario+" "+base.bal.toFixed(2));
  ok(titleUp(),"the page does not open on the title screen");
  $('[data-title="scen"]').click(); ok(document.querySelectorAll("#titlePage [data-tscen]").length===scenVisible().length&&scenVisible().length===4&&!$('#titlePage [data-tscen="idaho"]')&&!$('#titlePage [data-tscen="downturn"]')&&!$('#titlePage [data-tscen="blackout"]')&&$(".title-screen").classList.contains("paged"),"Play Scenario does not open a page of the four scenarios on view");
  // the two being worked on are stamped, and Severe Recession can be seen and not played
  { var cd=function(k){ return $('#titlePage [data-tscen="'+k+'"]'); }, st=[].map.call(document.querySelectorAll("#titlePage .ts-stamp"),function(x){ return x.closest("[data-tscen]").dataset.tscen; }).join(); cd("deficit").click();
    ok(st==="deficit,bigOne"&&cd("deficit")&&cd("deficit").disabled&&!cd("bigOne").disabled&&!/Where it starts/.test(cd("deficit").textContent)&&!/Work in progress/i.test($('[data-title="scen"]').textContent),"the stamps are wrong, or Severe Recession opens: "+st);
    titleScreen("scenOne",{scen:"deficit"}); ok(!!cd("deficit")&&!$("#titlePage [data-tsplay]"),"Severe Recession's page can still be reached"); scenPick("deficit"); scenGo(1); ok(titleUp()&&GAME.scenario!=="deficit","Severe Recession can still be started"); window._scenPick=null;
    SCENARIOS.deficit.locked=false; titleScreen("scen"); }   // opened for the checks below
  ok(SCENARIOS.deficit.name==="Severe Recession"&&/Severe Recession/.test($("#titlePage").textContent)&&!/Deficit Session/.test($("#titlePage").textContent),"the deficit scenario is not called Severe Recession");
  // the cards carry the drawings, and every card keeps the same space for one
  ok(document.querySelectorAll("#titlePage .ts-scen .ts-thumb").length===4&&$('#titlePage [data-tscen="bigOne"] .ts-thumb svg.quake-map')&&$('#titlePage [data-tscen="deficit"] .ts-thumb img[src*="revenue"]')&&$('#titlePage [data-tscen="propOregon"] .ts-thumb img[src*="hemicycle"]')&&$('#titlePage [data-tscen="legisChooses"] .ts-thumb img[src*="chamber"]'),"the scenario cards do not show their drawings");
  // each scenario has its own page: the legislature, where it starts against today's Oregon, its drawing, and its choices
  var page=function(k){ $('#titlePage [data-tsback="scen"]')&&$('#titlePage [data-tsback="scen"]').click(); var c=$('#titlePage [data-tscen="'+k+'"]'); if(c)c.click(); else titleScreen("scenOne",{scen:k}); return $("#titlePage"); };
  var pd=page("deficit"), diff=function(p){ return [].map.call(p.querySelectorAll(".ts-stats tr.diff td:first-child"),function(x){ return x.textContent; }).join("|"); };
  ok(pd.querySelectorAll(".ts-stats tbody tr").length===7&&/Budget balance/.test(diff(pd))&&/Rainy Day/.test(diff(pd))&&pd.querySelector(".ts-art img")&&pd.querySelector('[data-tsplay="deficit"]'),"the Deficit Session page: "+diff(pd));
  ok(pd.querySelector("details.ts-startsd #tsStarts")&&!pd.querySelector("details.ts-startsd").open&&pd.querySelector("#tsChoose").compareDocumentPosition(pd.querySelector("details.ts-startsd"))&Node.DOCUMENT_POSITION_FOLLOWING,"a scenario page does not put its choices first and fold where it starts below them");
  var play=function(){ return $('#titlePage [data-tsplay]'); };
  ok(pd.querySelectorAll("[data-spart]").length===2&&pd.querySelectorAll("[data-smand]").length===3&&!play().disabled&&$('#titlePage [data-spart="liberal"]').classList.contains("selected")&&$('#titlePage [data-smand="supermajority"]').classList.contains("selected"),"the Severe Recession page does not open with the realistic result chosen");
  $('#titlePage [data-spart="conservative"]').click();
  ok(GAME.startId==="conservative"&&$('#titlePage [data-spart="conservative"]').classList.contains("selected")&&!$('#titlePage [data-smand="minority"]').disabled&&!play().disabled,"choosing a party on the page does not take");
  $('#titlePage [data-smand="minority"]').click();
  ok(!play().disabled&&/Take office/.test(play().textContent)&&/27 House seats and 13/.test($("#tsStarts").textContent)&&GAME.legis.house===27,"choosing the legislature on the page does not ready Play: "+$("#tsStarts").textContent.slice(0,200));
  $('#titlePage [data-spart="liberal"]').click(); ok(GAME.startId==="liberal"&&$('#titlePage [data-smand="minority"]').classList.contains("selected"),"changing party drops the legislature chosen");
  // a scenario that ends with the second term has no term-limit switch, only the tutorial, and says when it ends
  var tst=$("#tsTutorial"); ok(!$("#tsTermLimit")&&tst&&tst.classList.contains("tutbtn")&&/ends with your second term/.test($("#titlePage").textContent)&&SCENARIOS.deficit.endsAfter===2&&SCENARIOS.bigOne.endsAfter===2,"Severe Recession's page offers a term-limit switch or does not say it ends with the second term");
  tst.click(); ok($("#tsTutorial").classList.contains("selected")&&window._scenPick.tut===true,"the tutorial switch does not turn on"); $("#tsTutorial").click();
  // Escape goes back a step
  document.body.dispatchEvent(new KeyboardEvent("keydown",{key:"Escape",bubbles:true})); ok(window._tsView==="scen"&&$("#titlePage [data-tscen]"),"Escape on a scenario's page does not go back to the list: "+window._tsView);
  pd=page("deficit");
  var pb=page("bigOne"); ok(pb.querySelector(".ts-art svg.quake-map")&&/House of 60/.test(pb.textContent),"After the Big One has no Cascadia drawing or no districts");
  ok(/The Cascadia quake/.test(diff(pb))&&/without a home/.test(diff(pb))&&/As your first quarter ends/.test(pb.textContent),"the Big One page does not say what will be different: "+diff(pb));
  // Greater Idaho is a Democratic Salem: the party is fixed, and the Republicans are the minority
  var pi=page("idaho"); ok(pi.querySelector('.ts-art img[src*="convoy"]')&&/Rural alienation/.test(diff(pi)),"Greater Idaho has no convoy drawing, or its alienation does not differ: "+diff(pi));
  ok($('#titlePage [data-spart="liberal"]').classList.contains("selected")&&$('#titlePage [data-spart="conservative"]').disabled&&$('#titlePage [data-smand="minority"]').disabled&&!$('#titlePage [data-smand="supermajority"]').disabled&&/govern as a Democrat/.test(pi.textContent),"Greater Idaho is not fixed as a Democrat with both chambers");
  $('#titlePage [data-spart="conservative"]').click(); ok(GAME.startId==="liberal","Greater Idaho can be played as a Republican");
  // the PR scenarios have no legislature to choose: the seats come from the vote
  var pp=page("propOregon"); ok(/One Senate of 100/.test(pp.textContent)&&pp.querySelector(".ts-art img")&&!pp.querySelector("[data-smand]")&&/no majority to choose/.test(pp.textContent),"Proportional Oregon offers a legislature to choose");
  // the term limit and the tutorial are the same two switches on any other scenario's page
  var tsl=$("#tsTermLimit"), tst2=$("#tsTutorial"); ok(tsl&&tst2&&tsl.classList.contains("tutbtn")&&tst2.classList.contains("tutbtn")&&tsl.closest("details.ts-set")&&!tst2.closest("details")&&!/ends with your second term/.test(pp.textContent),"the scenario page's term limit is not in the settings, or its tutorial switch is not on the page");
  $('#titlePage [data-spart="liberal"]').click(); ok(!play().disabled,"Proportional Oregon does not start once the party is chosen");
  var pl=page("legisChooses"); ok(/chooses the governor/.test(pl.textContent)&&!pl.querySelector("[data-smand]"),"The Legislature Chooses does not say who chooses the governor");
  var same="Oregon elects one Senate of 100 by party vote share, no party wins a majority of it, and you form a coalition before you can govern.";
  same="coalition"; ok(SCENARIOS.propOregon.blurb.indexOf(same)>0&&/^Like Proportional Oregon/.test(SCENARIOS.legisChooses.blurb)&&SCENARIOS.legisChooses.blurb.indexOf(same)>0,"the two PR scenarios are not described alike");
  $('#titlePage [data-tsback="scen"]').click(); $('#titlePage [data-tsback="home"]').click(); ok(!$(".title-screen").classList.contains("paged"),"the scenario pages do not go back to the title screen");

  // --- The Deficit Session, started from its page: no opening screen between
  home(); $('[data-title="scen"]').click(); $('#titlePage [data-tscen="deficit"]').click(); $('#titlePage [data-spart="liberal"]').click(); $('#titlePage [data-smand="majority"]').click();
  $('#titlePage [data-tsplay]').click();
  ok(GAME.scenario==="deficit"&&localStorage.getItem("sc_scenario")==="deficit"&&!titleUp()&&!vis("welcomeModal")&&vis("platformModal"),"the Deficit Session does not go straight to the platform");
  ok(GAME.startId==="liberal"&&GAME.startMandate==="majority"&&GAME.legis.house===33&&scenEnds()&&!CATALOG.termLimitRepeal&&(function(){ var t=GAME.term, e=GAME.enforceTermLimit; GAME.term=2; GAME.enforceTermLimit=false; var r=termLimited(); GAME.term=1; var r1=termLimited(); GAME.term=t; GAME.enforceTermLimit=e; return r&&!r1; })(),"the page's choices did not carry into the game: "+GAME.startMandate+" "+GAME.enforceTermLimit);
  ok(budgetBalance().balance<-2&&Math.abs(GAME.rainyDay-SEVERE_RD)<0.01&&Math.abs(GAME.eduStability-SEVERE_ESF)<0.01&&!GAME.activeSituations.fiscalCrisis&&!(GAME.structuralDebt>0.01),"Severe Recession does not open on thin reserves and no debt: balance "+budgetBalance().balance.toFixed(2)+", reserves "+GAME.rainyDay+"/"+GAME.eduStability);
  ok(GAME.activeSituations.recession&&METRICS.unemployment.value>=7&&eventLength(SITUATIONS.recession)===GAME.sr.recLen&&GAME.sr.recLen>=SR_REC_MIN&&GAME.sr.recLen<=SR_REC_MAX&&/severe recession/.test(GAME.log.join(" ")),"Severe Recession does not open in a long recession: "+[!!GAME.activeSituations.recession,METRICS.unemployment.value,eventLength(SITUATIONS.recession)].join(" "));
  ok(creditState().r===2&&creditState().outlook==="negative"&&creditImplied()>=2,"the Deficit Session does not open at AA on negative outlook: "+CREDIT_LADDER[creditState().r]+" "+creditState().outlook+", score points to "+CREDIT_LADDER[creditImplied()]);
  // the reserves carry the first quarters: no budget board on the second screen
  shut(); ok(GAME.turn===0&&!GAME.pendingAusterity,"Severe Recession opens on the board already"); doEndTurn();
  ok(GAME.turn===1&&!GAME.pendingAusterity,"Severe Recession opens the budget board on the second screen");
  ok(GAME.rainyDay<SEVERE_RD-0.5&&GAME.rainyDay>SEVERE_RD/2,"the recession does not eat into the Rainy Day Fund in the first quarter, or eats it whole: "+GAME.rainyDay);
  ok(/negative|watch/.test(creditState().outlook)&&creditState().r===2,"Severe Recession's rating loses its negative outlook, or was cut before a review: "+CREDIT_LADDER[creditState().r]+" "+creditState().outlook);
  shut(); GAME.pendingAusterity=null;
  today();
  ok(GAME.scenario===""&&GAME.rainyDay>1.5&&!GAME.activeSituations.fiscalCrisis&&!$(".wm-scen")&&vis("welcomeModal"),"New Game does not go back to today's Oregon");

  // --- the PR scenarios: the government is formed before the platform
  scen("propOregon","liberal");
  // PR was settled before you took office, so it adds no rural alienation here
  ok(POLICIES.propRep&&!("ruralAlienation" in POLICIES.propRep.indicatorEffects)&&Math.abs(INDICATORS.ruralAlienation.derive()-base.ra)<0.5&&/adds no rural alienation/.test(POLICIES.propRep.desc),"Proportional Oregon starts with extra rural alienation: "+INDICATORS.ruralAlienation.derive().toFixed(1)+" against "+base.ra.toFixed(1));
  ok(GAME.prMode&&GAME.prGovMode==="independent"&&LEGIS.house===100,"Proportional Oregon does not open under PR");
  { var pm=eoMembersOfMine(), sp=eoPartySpread("eoDetainers"); ok(pm.length>10&&pm.every(function(m){ return m.party===prMyParty()&&m.v&&m.v.immigration; })&&sp.hurt>0&&sp.n===pm.length,"under PR your list members do not react to an order by their views: "+pm.length+" members, "+sp.hurt+" resent"); }
  ok(vis("coalitionModal")&&!vis("platformModal")&&GAME._coalPlatform,"the platform comes before forming a government");
  // a partner can ask for pledges to run on, and they go on the platform locked
  ok(coalMenu("left").some(function(d){ return d.id==="pledge_buildHousing"&&d.kind==="pledge"; })&&/pledge to run on/.test($("#coalitionCard").textContent),"the talks offer no pledges to run on");
  formCoalition(["left"],{left:coalDefaultOffer("left").concat(["pledge_buildHousing"])});
  ok(lockedPromises().buildHousing==="left","the agreed pledge is not locked: "+JSON.stringify(GAME.lockedPromises));
  GAME._coalPlatform=false; shut(); showPlatformModal();
  var lc=$('#platformCard .promcard.promlock[data-prom="buildHousing"]');
  ok(lc&&/Agreed with Working Families/.test(lc.textContent)&&/already put one pledge/.test($("#platformCard").textContent),"the platform does not show the coalition's pledge");
  lc.click(); ok($('#platformCard .promcard.promon[data-prom="buildHousing"]'),"the coalition's pledge can be taken off the platform");
  $("#platformCard [data-commit]").click();
  ok((GAME.activePromises||[]).some(function(a){ return a.id==="buildHousing"; }),"the coalition's pledge did not go on the platform");
  abandonPromise("buildHousing"); ok(!GAME.activePromises.find(function(a){ return a.id==="buildHousing"; }).abandoned&&!/data-abandon="buildHousing"/.test(platformProgressHTML()),"the coalition's pledge can be abandoned");
  GAME.reviseWindow={term:GAME.term, until:GAME.turn+1}; showPlatformModal({revise:true});
  $('#platformCard .promcard[data-prom="buildHousing"]').click(); $("#platformCard [data-commit]").click();
  ok(GAME.activePromises.find(function(a){ return a.id==="buildHousing"; }).revised==null,"the coalition's pledge can be dropped at the midterm");
  // a reshuffle mid-term comes after the platform: nothing to pledge
  coalReshuffle(function(){}); ok(!coalMenu("centre").some(function(d){ return d.kind==="pledge"; }),"a mid-term reshuffle offers pledges");
  GAME._coalReshuffle=null; GAME.coalPick=null; GAME.coalOffer=null; shut();
  scen("legisChooses","conservative"); ok(GAME.prMode&&GAME.prGovMode==="parliament"&&prMyParty()==="gop"&&vis("coalitionModal"),"The Legislature Chooses is not a parliament");
  // the talks say whose seats count, and reading about a party does not invite or uninvite it
  var cc=$("#coalitionCard"); GAME.coalPick=[]; drawCoalition(); cc.querySelector("[data-coal=\"centre\"]").click(); cc.querySelector("[data-coal=\"centre\"] [data-pprof]").click(); shut(); $("#coalitionModal").classList.remove("hidden");
  ok(GAME.coalPick.indexOf("centre")>=0,"the about link uninvites the party");
  var agreed=coalSupport("centre",coalOfferIds("centre"),GAME.coalPick).agree;
  ok(/Oregon Forward/.test(cc.querySelector(".coal-break").textContent)&&(agreed?!cc.querySelector(".coal-hold"):/Oregon Forward.*has not agreed/.test(cc.querySelector(".coal-hold").textContent)),"the talks do not say whose seats count");
  // over the talks, a party's members are listed in its popup, and the way back leads to its profile
  { var pc=$("#partyCard"), cv=currentView; openPartyProfile("centre"); pc.querySelector("[data-pfmembers]").click(); var nm=GAME.legis.prCounts.centre;
    ok(vis("partyModal")&&vis("coalitionModal")&&currentView===cv&&pc.querySelectorAll(".crow").length===nm&&!/NaN|undefined/.test(pc.innerHTML),"See their members does not work in the talks: "+pc.querySelectorAll(".crow").length+" of "+nm);
    pc.querySelector("[data-pfback]").click(); ok(!!pc.querySelector("[data-pfmembers]"),"no way back to the party"); pc.querySelector("[data-pfclose]").click();
    $("#coalitionModal").classList.add("hidden"); var hid=[].filter.call(document.querySelectorAll(".modal:not(.hidden)"),function(x){ x.classList.add("hidden"); return true; }); openPartyProfile("centre"); pc.querySelector("[data-pfmembers]").click(); ok(!vis("partyModal")&&currentView==="caucus","outside the talks it does not go to the Legislators page"); hid.forEach(function(x){ x.classList.remove("hidden"); }); currentView=cv; $("#coalitionModal").classList.remove("hidden"); }
  // a promise that is not true today: what it costs, and that one does not end the deal; the forecast is what the game then does
  { var AO=INDICATORS.adminOverhead, av=AO.value, pk=GAME.coalPick, of=GAME.coalOffer, co=GAME.coalition; AO.value=75; GAME.coalPick=["centre"]; GAME.coalOffer={centre:["post","balance","overhead","biz"]}; drawCoalition();
    var li=cc.querySelector('[data-coalitem="centre|overhead"]'), lk=cc.querySelector(".coal-look"), S1=coalSupport("centre",GAME.coalOffer.centre,["centre"]), O1=coalOfferOutlook("centre",GAME.coalOffer.centre,S1.total);
    ok(/not true today \(it is 75\)/.test(li.textContent)&&/You have 3 quarters/.test(li.textContent)&&/about 18 points lower/.test(li.textContent)&&!/first quarter|✗/.test(li.textContent)&&lk&&/You have 3 quarters/.test(lk.textContent)&&/they would stay/.test(lk.textContent)&&O1.walk===null,"a promise not true today is not explained: "+li.textContent+" / "+(lk&&lk.textContent));
    var run=function(ids){ var sp=coalSupport("centre",ids,["centre"]).total, o=coalOfferOutlook("centre",ids,sp), tm={}; tm.centre=ids; var C=GAME.coalition={partners:["centre"],walked:[],terms:tm,posts:{},mood:{centre:coalitionStartMood("centre",sp)},snap:{},formedTurn:GAME.turn}; coalBaseline("centre"); var t0=GAME.turn, o2=coalitionOutlook("centre");
      var gone=null; for(var q=1;q<=12&&gone===null;q++){ tickCoalition(); GAME.turn++; if(C.partners.length===0)gone=q; } GAME.turn=t0; GAME.pendingCoalExit=null; return [o.walk,gone,o2.walk]; };
    var g0=GAME.grudges.length, bal=GAME.structuralDebt, bz=PR_DEMANDS, r1=run(["post","overhead","biz"]), r2; GAME.structuralDebt=5; AO.value=75; r2=(function(){ var A=GAME.coalition, w=partyTrust; partyTrust=function(){ return 38; }; var r=run(["balance","overhead"]); partyTrust=w; return r; })(); GAME.structuralDebt=bal; GAME.grudges.length=g0; ok(r1[0]===null&&r1[1]===null&&r2[0]!==null&&r2[0]>3&&r2[0]===r2[1]&&r2[0]===r2[2]&&r1[2]===null,"the forecast of an offer is not what happens: "+JSON.stringify([r1,r2]));
    { var w0=partyTrust; partyTrust=function(){ return 38; }; GAME.structuralDebt=5; GAME.coalPick=["centre"]; GAME.coalOffer={centre:["balance","overhead"]}; drawCoalition(); var cb=cc.querySelector(".coal-look.bad"); ok(cb&&/they would leave about \d+ quarters after signing/.test(cb.textContent),"an offer that ends in a walkout does not say so"); GAME.structuralDebt=bal; partyTrust=w0; }
    // what trust is made of: distance, a fixed bite a promise, and the laws you pass
    { var pl3=GAME.partyLog, mp=prMyParty; prMyParty=function(){ return "dem"; }; GAME.partyLog={}; var mk=function(n,red){ var R=[]; for(var i=0;i<4;i++)R.push({ok:i>=n, d:{weight:1, red:red&&i===0}}); return R; }, tg=function(p,n,red){ return coalitionTarget(p,mk(n,red)); };
      var near=tg("centre",0), far=tg("gop",0); ok(near>far+10&&tg("right",0)<COAL_GOOD&&far>=COAL_GOOD-4,"distance does not lower a partner's trust: "+[near,far,tg("right",0)]);
      ok(Math.abs(far-tg("gop",1)-COAL_BREAK)<0.01&&Math.abs(far-tg("gop",1,true)-COAL_BREAK-COAL_BREAK_MUST)<0.01&&tg("gop",1)<COAL_GOOD&&tg("gop",2,true)<COAL_WALK&&tg("centre",1)>COAL_WALK+12&&tg("centre",3)<COAL_WALK,"broken promises cost the wrong amount");
      var b0=tg("gop",0); partyNote("gop","Passed a law they hate",-3,"law"); var b1=tg("gop",0); partyNote("gop","Passed a law they like",3,"law"); var b2=tg("gop",0); ok(Math.abs(b0-b1-3*COAL_LAW_BAD)<0.01&&b2>b1&&b2<b0,"a partner does not judge the laws you pass: "+[b0,b1,b2]);
      var t9=GAME.turn; GAME.turn+=12; ok(Math.abs(tg("gop",0)-b0)<Math.abs(b2-b0),"a law never fades"); GAME.turn=t9;
      var pt=coalTargetParts("gop",mk(2)).reduce(function(a,x){ return a+x[1]; },0); ok(Math.abs(pt-tg("gop",2))<0.01&&coalStep(60,10)===60-COAL_FALL&&coalStep(40,90)===40+COAL_RISE,"the parts do not add up to where trust is heading"); GAME.partyLog=pl3; prMyParty=mp; }
    // three quarters in which it does not count, then it does; true in time and it never did
    { var t1=GAME.turn, g1=GAME.grudges.length, pl=GAME.partyLog; GAME.partyLog={}; var ids3=["post","balance","overhead","biz"]; GAME.coalition={partners:["centre"],walked:[],terms:{centre:ids3},posts:{},mood:{centre:50},snap:{},formedTurn:t1}; coalBaseline("centre");
      var row=function(){ return coalitionCheck("centre").filter(function(r){ return r.d.id==="overhead"; })[0]; }, seen=[];
      for(var q=0;q<4;q++){ var r=row(); seen.push(r.ok+":"+r.grace); if(q===0){ var h=coalitionTrustHTML()+coalitionStatusHTML()+coalitionBriefHTML(); ok(/not true yet: it is 75; it counts from Q/.test(h)&&/, 1 not true yet/.test(h)&&/is not true within 3 quarters/.test(h)&&/1 to make true by Q/.test(h)&&!/NaN|undefined/.test(h),"a promise not true yet does not say when it counts: "+h.replace(/<[^>]*>/g," ").slice(0,500)); } tickCoalition(); GAME.turn++; }
      ok(seen.join()==="true:3,true:2,true:1,false:0"&&(GAME.partyLog.centre||[]).some(function(x){ return /^Not made true in time/.test(x.txt); }),"the three quarters are wrong: "+seen);
      AO.value=60; ok(row().ok&&!row().grace,"a promise made true still reads as waiting");
      AO.value=60; GAME.turn=t1; coalBaseline("centre"); AO.value=75; ok(!row().ok,"a promise that was true at the signing was given three quarters");
      GAME.turn=t1; GAME.grudges.length=g1; GAME.partyLog=pl; }
    // an opposition party's quarrel with its own members is not a popup; a partner's is, and says why it matters
    { var rg=caucusRng, t2=GAME.turn, pn=GAME.pendingCaucusNews, sv=JSON.stringify(GAME.pr), md=JSON.stringify(GAME.coalition), g2=GAME.grudges.length, res=[];
      var who=PR_ORDER.filter(function(p){ return p!==prMyParty()&&(GAME.legis.prCounts||{})[p]>=4; })[0];
      [[],[who]].forEach(function(ps){ GAME.pr=JSON.parse(sv); GAME.turn=6; GAME.pendingCaucusNews=null; GAME.coalition={partners:ps,walked:[],terms:{},posts:{},mood:{},snap:{},formedTurn:6}; ps.forEach(function(p){ GAME.coalition.mood[p]=70; GAME.coalition.terms[p]=[]; });
        var ln=GAME.log.length; caucusRng=function(k){ return /^prflash/.test(k)?function(){ return 0; }:rg(k); }; prTick(); caucusRng=rg;
        res.push([GAME.log.slice(ln).filter(function(x){ return /ordered its senators/.test(typeof x==="string"?x:JSON.stringify(x)); }).length, ((GAME.pendingCaucusNews||{}).lines||[])]); });
      var loud=function(L){ return L.filter(function(x){ return !/ordered its senators/.test(x); }).length; };
      ok(res[0][0]===1&&(res[0][1].length===0||loud(res[0][1])>0)&&res[1][0]===1&&res[1][1].some(function(x){ return /ordered its senators to vote the party line.*They are your partners/.test(x); }),"the leaderships' own quarrels are reported wrongly: "+JSON.stringify(res).slice(0,600));
      GAME.pr=JSON.parse(sv); GAME.turn=t2; GAME.pendingCaucusNews=pn; GAME.grudges.length=g2; }
    // a law only a weaker version of which can pass: the card says so, and the floor opens on that version
    { var cp=GAME.capital, fc=$("#floorCard"), wk=0, badF=[]; GAME.capital=100; _minCostCache={turn:-1,map:{}};
      Object.keys(CATALOG).forEach(function(id){ if(!goesToFloor(CATALOG[id],"enact")||floorShutFor("p_"+id,"enact"))return; var mn=minFloorCost(id,"enact"), full=whipCount(id,"enact",1,0,true); if((mn!==null&&!full.possible)!==floorOnlyWeaker(id))badF.push(id+" card");
        if(!floorOnlyWeaker(id)||wk>=3)return; wk++; showFloor(id,"enact"); var F=GAME.pendingFloor; if(!(F.narrowed<1)||!whipCount(id,"enact",F.narrowed,0,true).possible||!/A weaker version can pass/.test(fc.textContent)||/NaN|undefined/.test(fc.textContent))badF.push(id+" opens at "+F.narrowed);
        fc.querySelector('[data-conc="1"]').click(); if(!/The votes are not there at this strength/.test($("#floorGo").textContent)||!$("#floorGo").disabled||/Beyond any whip/.test(fc.textContent))badF.push(id+" full: "+$("#floorGo").textContent); $("#floorNo").click(); });
      ok(wk>0&&!badF.length,"the floor opens on a version that cannot pass: "+wk+" "+badF.join("; ")); GAME.capital=cp; $("#coalitionModal").classList.remove("hidden"); }
    AO.value=av; GAME.coalition=co; GAME.coalPick=pk; GAME.coalOffer=of; drawCoalition(); }
  // promises that contradict each other: the first holds, and what it rules out is not on offer
  ok(coalContradicts("pass_carbonTax","pledge_noNewTaxes")&&coalContradicts("pass_carbonTax","block_carbonTax")&&coalContradicts("pass_taxCut","noTaxCut")&&coalContradicts("cutTax","noTaxCut")&&coalContradicts("noNew","pass_childcareSubsidy")&&coalContradicts("taxCap","pass_propTaxReform")
    &&!coalContradicts("pass_tortReform","noNew")&&!coalContradicts("gavel_revenue","gavel_revenue")&&!coalContradicts("schools","schools")&&!coalContradicts("post","post")&&!coalContradicts("pass_kickerReform","taxCap")&&!coalContradicts("pass_kickerReform","pledge_noNewTaxes"),"the contradictions are wrong");
  var wt0=coalitionWillTalk; coalitionWillTalk=function(){ return true; };
  GAME.coalPick=["right","left"]; GAME.coalOffer=null; drawCoalition();
  var lp=cc.querySelector("[data-coal=\"left\"]").closest(".coal-p");
  ok(coalOfferIds("right").indexOf("cutTax")>=0&&coalRuledOutBy("left","pass_carbonTax")==="right"&&coalRuledOutBy("left","pass_childcareSubsidy")==="right"&&!lp.querySelector("[data-coalitem=\"left|pass_carbonTax\"]")&&!/Carbon Tax/.test(lp.textContent)&&lp.querySelector("[data-coalitem=\"left|post\"]"),"a tax rise is still on offer beside a promise of none: "+coalOfferIds("right").join(","));
  GAME.coalPick=["left"]; drawCoalition(); lp=cc.querySelector("[data-coal=\"left\"]").closest(".coal-p");
  ok(lp.querySelector("[data-coalitem=\"left|pass_carbonTax\"]"),"the tax rise does not come back when the other party leaves the table");
  lp.querySelector("[data-coalitem=\"left|pass_carbonTax\"]").click(); GAME.coalPick=["left","right"]; drawCoalition();
  ok(coalOfferIds("right").indexOf("cutTax")<0&&/contradicts what you have promised/.test(cc.querySelector("[data-coal=\"right\"]").closest(".coal-p").textContent),"a must-have the first promise rules out is not explained");
  // short is amber and says so; the suggested terms close it; signed says no more is needed and folds the rest
  GAME.coalPick=["centre"]; GAME.coalOffer=null; drawCoalition(); var cp=function(){ return cc.querySelector("[data-coal=\"centre\"]").closest(".coal-p"); };
  if(coalSupport("centre",coalOfferIds("centre"),GAME.coalPick).agree){ coalOfferIds("centre").splice(1); drawCoalition(); }
  ok(cp().classList.contains("short")&&/Short by \d+/.test(cp().querySelector(".coal-btn").textContent)&&cp().querySelector(".coal-sug")&&cp().querySelector("[data-coalsug]")&&!/and we sign/.test(cp().textContent),"a party short of signing does not look it: "+cp().textContent.slice(0,200));
  cp().querySelector("[data-coalsug]").click();
  ok(coalSupport("centre",coalOfferIds("centre"),GAME.coalPick).agree&&cp().classList.contains("agreed")&&!cp().classList.contains("short")&&/Signed ✓/.test(cp().querySelector(".coal-btn").textContent)&&/You do not need to offer more/.test(cp().textContent)&&cp().querySelector("details.coal-more")&&cc.querySelector("details.coal-how"),"signing does not show, or the rest does not fold: "+cp().textContent.slice(0,200));
  coalitionWillTalk=wt0;
  GAME.coalPick=null; GAME.coalOffer=null; shut();
  today(); document.querySelectorAll("[data-start]")[0].click(); document.querySelectorAll("[data-mandate]")[0].click(); ok(!GAME.prMode&&LEGIS.house===60&&!$(".mandrow").classList.contains("locked")&&!$("#welcomeGo").disabled,"leaving PR does not give the districts back");
  ok(CATALOG.propRep&&CATALOG.propRep.indicatorEffects.ruralAlienation===8&&/rural alienation rises and stays up/.test(CATALOG.propRep.desc),"passing PR in today's Oregon no longer costs rural alienation");

  // --- Greater Idaho
  scen("idaho",null,"supermajority");
  ok(GAME.scenario==="idaho"&&GAME.startId==="liberal"&&GAME.startMandate==="supermajority"&&!titleUp(),"Greater Idaho did not start as a Democrat");
  ok(INDICATORS.ruralAlienation.value>base.ra+12&&Math.abs(scenIndShift("ruralAlienation")-IDAHO_ALIENATION)<0.01,"Greater Idaho alienation "+INDICATORS.ruralAlienation.value.toFixed(1)+" against "+base.ra.toFixed(1));
  ok(groupGrudge("rural")<0&&GAME.grudges.some(function(g){ return g.target==="c_Harney"; }),"Greater Idaho does not sour rural voters and the eastern counties");
  var wp=walkoutPressure(); ok(wp.side==="right"&&wp.heat>=WALK_IDAHO_HEAT,"the Republican caucus is no warmer to a walkout: "+JSON.stringify(wp.heat));
  // and it starts high: the eastern counties alone put it past the line, from the second quarter
  var wb=walkoutBreakdown(); ok(wp.heat>=0.34&&wp.heat>=WALK_HEAT_MIN&&wb.parts.some(function(p){ return p.id==="idaho"&&p.pts>=33; })&&Math.abs(wb.parts.reduce(function(a,p){ return a+p.pts; },0)-wb.pressure)<0.5,"Greater Idaho does not open with high walkout pressure: "+wp.heat.toFixed(2));
  var t1=GAME.turn; GAME.turn=2; ok(!walkoutEarly(),"a Greater Idaho walkout waits past the second quarter"); GAME.turn=12; ok(walkoutIdahoHeat()<WALK_IDAHO_HEAT*0.75&&walkoutIdahoHeat()>WALK_IDAHO_HEAT*0.6,"the eastern heat does not ease: "+walkoutIdahoHeat().toFixed(3)); GAME.turn=t1;
  var t0=GAME.turn; GAME.turn=2; var inf=DILEMMAS.greaterIdaho.influence(); GAME.turn=t0; ok(inf>0,"the border question cannot come early: "+inf);
  // the convoys come once, between the third and sixth quarter, whatever you have signed
  var at=idahoConvoyAt(), CB=SITUATIONS.convoyBlockade; GAME.convoyFired={};
  ok(at>=3&&at<=6,"the Greater Idaho convoy is due in quarter "+at);
  GAME.turn=at-1; ok(!CB.trigger(),"the Greater Idaho convoy comes early");
  GAME.turn=at; ok(convoyCauses().border&&CB.trigger(),"the Greater Idaho convoy does not come");
  CB.onStart(); GAME.situationAge.convoyBlockade=0; ok(GAME._convoyBorder&&!CB.clear()&&!CB.trigger(),"the border convoy ends at once, or comes twice");
  GAME.situationAge.convoyBlockade=1; ok(CB.clear(),"the border convoy does not go home after a quarter");
  delete GAME.situationAge.convoyBlockade; GAME.convoyFired={}; GAME._convoyBorder=false; GAME.turn=t0;
  // a county vote each May primary: it passes while alienation is at the line, and two failures end the movement
  var near=function(a,b){ return Math.abs(a-b)<0.002; };
  var RA=INDICATORS.ruralAlienation, shOf=function(){ return scenIndShift("ruralAlienation"); };
  GAME.turn=2; RA.value=80; rollScenarioBeats(); ok(!GAME.idahoVotes,"a county votes outside the May primary");
  GAME.turn=1; var s1=shOf(), cm=countyGrudge("Umatilla"), rg=groupGrudge("rural"); rollScenarioBeats();
  ok(GAME.idahoVotes&&GAME.idahoVotes.passed[0]==="Umatilla"&&Math.abs(shOf()-s1-3)<0.02&&countyGrudge("Umatilla")<cm-5&&groupGrudge("rural")<rg-2.5&&/Umatilla County votes to make its commissioners meet on joining Idaho/.test(GAME.log.join(" ")),"a county vote over the line does not pass and deepen the anger: "+(shOf()-s1).toFixed(2));
  GAME.turn=5; RA.value=IDAHO_VOTE_LINE-1; var s5=shOf(); rollScenarioBeats();
  ok(GAME.idahoVotes.fails===1&&!GAME.idahoVotes.over&&Math.abs(shOf()-s5*0.6)<0.02&&/Gilliam County votes down a measure to make its commissioners meet/.test(GAME.log.join(" ")),"a county vote under the line does not fail: "+shOf().toFixed(2)+" from "+s5.toFixed(2));
  GAME.turn=9; rollScenarioBeats(); GAME.turn=13; RA.value=80; rollScenarioBeats();
  ok(GAME.idahoVotes.over&&GAME.idahoVotes.i===3&&GAME.idahoVotes.passed.length===1&&/movement is over/.test(GAME.log.join(" ")),"two failed votes do not end the movement: "+JSON.stringify(GAME.idahoVotes));
  GAME.turn=t0;

  // --- After the Big One: take office and the quake comes as the second quarter ends
  scen("bigOne","liberal","majority"); shut();
  ok(GAME.scenario==="bigOne"&&/Big One/.test(GAME.log.join(" ")),"After the Big One does not say so");
  // events roll as a quarter ends, before the turn advances: turn 0 is the first quarter ending
  // the Preparedness Act: the quick part counts at once, the retrofits build over two years, a cut lands at once
  ok(GAME.prepBuilt===0&&!POLICIES.cascadiaPrep&&near(sitMitigation("cascadiaQuake")/QUAKE_X,1),"a new game starts with Cascadia protection: "+GAME.prepBuilt);
  ok(!CATALOG.cascadiaPrep&&_scenLawStash.cascadiaPrep,"the Preparedness Act is on offer in After the Big One");
  CATALOG.cascadiaPrep=_scenLawStash.cascadiaPrep; delete _scenLawStash.cascadiaPrep;   // (borrowed back to test how it builds)
  _applyEnact("cascadiaPrep"); POLICIES.cascadiaPrep.value=1;
  var m0=(sitMitigation("cascadiaQuake")/QUAKE_X); tickCascadiaPrep(); var m1=(sitMitigation("cascadiaQuake")/QUAKE_X);
  for(var q=0;q<8;q++)tickCascadiaPrep(); var m9=(sitMitigation("cascadiaQuake")/QUAKE_X);
  ok(near(m0,1-PREP_QUICK*CASCADIA_PREP_MITIGATION)&&near(m1,1-(PREP_QUICK+(1-PREP_QUICK)*PREP_BUILD_RATE)*CASCADIA_PREP_MITIGATION)&&near(m9,1-CASCADIA_PREP_MITIGATION)&&GAME.prepBuilt===1&&/retrofits are finished/.test(GAME.log.join(" ")),"the Preparedness Act does not build up: "+[m0,m1,m9].join(" "));
  POLICIES.cascadiaPrep.value=0.5; tickCascadiaPrep(); ok(GAME.prepBuilt===0.5&&near((sitMitigation("cascadiaQuake")/QUAKE_X),1-0.5*CASCADIA_PREP_MITIGATION),"a cut to the Preparedness Act does not land at once");
  GAME.prepBuilt=null; ok(near((sitMitigation("cascadiaQuake")/QUAKE_X),0.9),"an older save does not count its Preparedness Act as built");
  GAME.prepBuilt=0.5;
  GAME.turn=0; rollEvents(); ok(GAME.activeSituations.cascadiaQuake,"Cascadia did not strike as the first quarter ended");
  // the protection is what was built on the day: funding it afterward does not shrink the quake
  var qm=sitMitigation("cascadiaQuake"); POLICIES.cascadiaPrep.value=1; GAME.prepBuilt=1;
  ok(GAME.quakeTurn===0&&near(qm/QUAKE_X,0.9)&&sitMitigation("cascadiaQuake")===qm,"the quake's protection moves after it strikes: "+qm+" then "+sitMitigation("cascadiaQuake"));
  // the disaster declaration comes the quarter after, and pays 55% of what the quake costs the budget
  ok(!GAME.activeSituations.fedDisasterAid&&!(revenueBySource().fedDisasterAid>0),"federal aid arrives with the quake");
  GAME.turn=1; rollScenarioBeats(); var aid=revenueBySource().fedDisasterAid, qc=quakeBudgetCost();
  ok(GAME.activeSituations.fedDisasterAid&&qc>1&&near(aid,FED_AID_SHARE*qc*clamp(GAME.fedIndex,0.6,1.1)+RB_FED_SHARE*rbSpend())&&rbFedMatch()>0.5&&eventLength(SITUATIONS.fedDisasterAid)===9,"federal disaster aid does not follow the quake: aid "+aid+" of "+qc);
  renderBudget(); ok(/Federal Disaster Aid/.test((document.querySelector(".budget-ledger")||{}).textContent||""),"the ledger does not show the disaster aid");
  // the quake gets cheaper as it is rebuilt, and the aid shrinks with it (After the Big One: as the rebuild climbs)
  var rb0=JSON.stringify(GAME.rebuild); GAME.rebuild.homes=GAME.rebuild.bridges=GAME.rebuild.hospitals=50; var qc8=quakeBudgetCost(), aid8=revenueBySource().fedDisasterAid-rbFedMatch(); GAME.rebuild=JSON.parse(rb0); aid-=rbFedMatch();
  ok(qc8<qc*0.75&&qc8>qc*SITUATIONS.cascadiaQuake.decays.floor&&near(aid8/aid,qc8/qc),"the quake does not get cheaper as it is rebuilt: "+qc.toFixed(2)+" then "+qc8.toFixed(2));
  GAME.turn=0;

  // --- The Downturn: a recession on day one that runs six quarters, the unemployment system buckling as the first quarter ends
  scen("downturn","liberal","majority"); shut();
  ok(GAME.scenario==="downturn"&&GAME.activeSituations.recession&&METRICS.unemployment.value>=7&&GAME.natCycle<-0.4&&budgetBalance().balance<-2.5&&(GAME.rainyDay||0)>1.5,"The Downturn does not open in a recession with full reserves: "+budgetBalance().balance.toFixed(2));
  ok(eventLength(SITUATIONS.recession)===DOWNTURN_REC_LEN,"the Downturn recession is not six quarters");
  GAME.turn=0; rollEvents(); ok(GAME.activeSituations.unemploymentSystemFailure,"the unemployment system does not buckle as the first quarter ends");
  delete GAME.activeSituations.unemploymentSystemFailure; GAME.pendingNotice=null; shut();
  // Washington's stimulus as the second quarter ends: its own revenue line for six quarters, then the cliff
  ok(!(revenueBySource().fedStimulus>0),"the stimulus is paid before it is passed");
  GAME.turn=1; rollScenarioBeats(); var st=revenueBySource().fedStimulus;
  ok(GAME.activeSituations.fedStimulus&&Math.abs(st-FED_STIMULUS)<0.001&&eventLength(SITUATIONS.fedStimulus)===6,"the Downturn stimulus does not arrive as the second quarter ends: "+st);
  renderBudget(); var led=(document.querySelector(".budget-ledger")||{}).textContent||"";
  ok(/Federal Stimulus/.test(led)&&!/Federal Disaster Aid/.test(led),"the ledger does not show the stimulus alone");
  GAME.situationAge.fedStimulus=5; tickSituations();
  ok(!GAME.activeSituations.fedStimulus&&!(revenueBySource().fedStimulus>0)&&/stimulus has run out/.test(GAME.log.join(" ")),"the stimulus does not stop after six quarters");
  GAME.turn=0;
  // --- Blackout Winter: blackouts and an oil shock on day one, ransomware as the first quarter ends, and winters that bring the blackouts back
  scen("blackout","liberal","majority"); shut();
  ok(GAME.scenario==="blackout"&&GAME.activeSituations.gridEmergency&&GAME.activeSituations.oilShock&&INDICATORS.infraStrain.value>=BLACKOUT_STRAIN_LINE&&scenIndShift("infraStrain")===BLACKOUT_STRAIN,"Blackout Winter does not open in blackouts on a strained grid: "+Math.round(INDICATORS.infraStrain.value));
  ok(INDICATORS.infraStrain.drivers().some(function(d){ return /Blackout Winter/.test(d.name); }),"the grid strain does not say where it came from");
  GAME.turn=0; rollEvents(); ok(GAME.activeSituations.cyberattack,"ransomware does not hit as the first quarter ends");
  var rnd=Math.random; Math.random=function(){ return 0.01; }; delete GAME.activeSituations.gridEmergency;
  (GAME.eventCooldown=GAME.eventCooldown||{}).heatDome=99;   // the winter roll alone: the heat dome is checked below
  GAME.turn=2; rollEvents(); var midYear=!!GAME.activeSituations.gridEmergency; delete GAME.activeSituations.gridEmergency;
  GAME.turn=3; rollEvents(); var winter=!!GAME.activeSituations.gridEmergency; Math.random=rnd;
  ok(winter&&!midYear,"the blackouts do not come back as winter opens: winter "+winter+", summer "+midYear);
  // a summer heat dome brings them back while the strain is over the line, and not once it is under
  delete GAME.activeSituations.gridEmergency; delete GAME.activeSituations.heatDome; GAME.turn=2;
  INDICATORS.infraStrain.value=BLACKOUT_STRAIN_LINE+5; startSituation("heatDome"); var hot=!!GAME.activeSituations.gridEmergency;
  delete GAME.activeSituations.gridEmergency; delete GAME.activeSituations.heatDome;
  INDICATORS.infraStrain.value=BLACKOUT_STRAIN_LINE-5; startSituation("heatDome"); var cool=!!GAME.activeSituations.gridEmergency;
  delete GAME.activeSituations.heatDome; GAME.eventCooldown.heatDome=0;
  ok(hot&&!cool&&/blackouts are back in summer/.test(GAME.log.join(" ")),"a heat dome on a strained grid does not bring the blackouts back: over the line "+hot+", under "+cool);
  // --- the credit rating, in today's Oregon: AA+ to start, and it follows its score slowly
  today(); var CR=creditState(), lastLog=function(){ return GAME.log.slice(-3).join(" "); };
  ok(CR.r===CREDIT_START&&CREDIT_LADDER[CR.r]==="AA+"&&creditImplied()===CREDIT_START&&CR.outlook==="stable","today's Oregon does not open at a stable AA+: score "+creditScore().toFixed(1));
  // its own tab on the budget page, opened from the tab or the rating tile
  window._budgetTab="budget"; currentView="budget"; detailKey=null; render(); ok(!document.querySelector(".cr-panel")&&document.querySelectorAll('[data-btab="credit"]').length===2,"the credit rating is not a tab of its own, with a tile that opens it");
  document.querySelector('.mcard.cr-tile').click(); var cc=document.querySelector(".cr-panel");
  ok(window._budgetTab==="credit"&&cc&&/AA\+/.test(cc.querySelector(".cr-badge-v").textContent)&&cc.querySelectorAll(".cr-f").length===6&&cc.querySelectorAll(".cr-rung").length===10&&cc.querySelector(".cr-rung.cr-on")&&/Next review/.test(cc.textContent),"the Credit Rating tab does not show the rating, the ladder and the six factors");
  window._budgetTab="budget";
  // a rating above its score: negative outlook first, and the cut waits for a review two quarters on
  GAME.turn=1; CR.r=0; creditTick(); ok(CR.outlook==="negative"&&CR.r===0&&/negative outlook/.test(lastLog()),"a score below the rating does not bring a negative outlook");
  GAME.turn=2; creditTick(); ok(CR.r===0,"the rating was cut outside a review");
  GAME.turn=3; creditTick(); ok(CR.r===1&&CR.outlook==="stable"&&/from AAA to AA\+/.test(lastLog()),"the fall review does not cut the rating: "+CREDIT_LADDER[CR.r]+" "+CR.outlook);
  // the cut is news at the start of the next quarter, on its own screen with the factors
  var cn=briefCollect().filter(function(i){ return i.kind==="credit"; });
  ok(cn.length===1&&/cut to AA\+/.test(cn[0].title)&&cn[0].ev.f.length===6&&!(GAME.pendingCreditNews||[]).length,"a downgrade is not news at the start of the quarter");
  if(cn.length){ var went=false; showCreditNews(cn[0].ev,function(){ went=true; }); var ec=$("#eoEventCard");
    ok(vis("eoEventModal")&&/Credit Rating Cut to AA\+/.test(ec.textContent)&&/six factors at the review/.test(ec.textContent),"the downgrade news screen does not say what happened");
    $("#eoEventOk").click(); ok(went&&!vis("eoEventModal"),"the downgrade news screen does not move on"); }
  ok(CR.bal.length<=CREDIT_BAL_Q,"the budget balance looks back more than a year: "+CR.bal.length);
  // below its score: a positive outlook, and a rung back after a year
  GAME.turn=4; CR.r=3; creditTick(); ok(CR.outlook==="positive","a score above the rating does not bring a positive outlook");
  GAME.turn=7; creditTick(); ok(CR.r===3,"the rating was raised before the outlook stood a year");
  GAME.turn=11; creditTick(); ok(CR.r===2&&/raises Oregon's credit rating/.test(lastLog())&&briefCollect().some(function(i){ return i.kind==="credit"&&/raised to AA$/.test(i.title); }),"a year of positive outlook does not raise the rating, or it is not news: "+CREDIT_LADDER[CR.r]);
  // borrowing takes the rate of the day, and old debt keeps its own
  CR.r=4; CR.lastDebt=0; GAME.structuralDebt=2; creditTick(); var r1=CR.debtRate;
  CR.r=1; GAME.structuralDebt=4; creditTick(); var r2=CR.debtRate, dsv=spendingByArea().debtAdmin; GAME.structuralDebt=0; var dsv0=spendingByArea().debtAdmin;
  ok(near(r1,CREDIT_RATES[4])&&near(r2,(2*CREDIT_RATES[4]+2*CREDIT_RATES[1])/4)&&near(dsv-dsv0,4*r2),"debt is not charged at the rate it was borrowed at: "+r1+" "+r2+" "+(dsv-dsv0).toFixed(3));
  // a recession: the fund's market losses do not count against pensions while it runs, and a one-rung dip costs nothing
  var ual0=GAME.persUAL, pens0=CR.pens, pv0=creditFactors()[3].v;
  GAME.activeSituations.recession=true; GAME.persUAL=ual0+10; GAME.turn=12; creditTick();
  ok(CR.pens===pens0&&creditFactors()[3].v===pv0,"a recession's market losses count against pensions at once: "+CR.pens+" from "+pens0);
  CR.r=0; CR.outlook="negative"; CR.since=10; GAME.turn=15; var rr=CR.r; creditTick();
  ok(CR.r===rr&&CR.outlook==="negative","a recession that leaves the score one rung down still cut the rating: "+CREDIT_LADDER[CR.r]);
  delete GAME.activeSituations.recession; GAME.turn=16; var before=CR.pens; creditTick(); var fnow=(130-GAME.persUAL)/130;
  ok(CR.pens<before&&near(CR.pens,before+(fnow-before)/8),"after the recession a pension loss is not spread over two years: "+before+" to "+CR.pens);
  GAME.persUAL=ual0-6; creditTick(); ok(near(CR.pens,(130-GAME.persUAL)/130),"a gain in pension funding does not count at once");
  GAME.persUAL=ual0;
  GAME.turn=0; GAME.credit=null;
  GAME.turn=0; scen("bigOne","liberal","majority"); shut();

  // --- the save names the scenario, and a PR game resumed keeps its Senate of 100
  saveGame(); var sv=saveSlotRead(GAME.saveSlot||1);
  ok(sv&&sv.scen==="After the Big One"&&/After the Big One/.test(saveHomeHTML()),"the save slot does not name the scenario");
  localStorage.setItem("sc_scenario","propOregon"); bootWorld("liberal"); GAME.turn=3; saveGame(); var pv=saveSlotRead(GAME.saveSlot||1);
  localStorage.setItem("sc_scenario",""); bootWorld("liberal"); ok(LEGIS.house===60,"the districts did not come back");
  resumeSave(pv); ok(GAME.prMode&&LEGIS.house===100&&LEGIS.majH===51,"a resumed PR game has the wrong chamber: "+LEGIS.house+"/"+LEGIS.majH);
  var go=function(v){ currentView=v; detailKey=null; render(); };
  // --- Severe Recession's own laws: on offer only there, two of them only while the recession runs, shaded on New Policies and the map
  localStorage.setItem("sc_scenario","deficit"); bootWorld("liberal"); var SR=["evictionMoratorium","uiExtension","workShare","bridgeLoans","stateFurloughs"];
  ok(SR.every(function(i){ return CATALOG[i]&&CATALOG[i].scen==="deficit"&&SCENARIOS.deficit.laws.add.indexOf(i)>=0; })&&GAME.activeSituations.recession,"Severe Recession does not offer its laws: "+SR.map(function(i){ return !!CATALOG[i]; }).join(" "));
  // closed to new games, a saved one still opens with its laws
  { SCENARIOS.deficit.locked=true; GAME.turn=3; saveGame(); var dv=saveSlotRead(GAME.saveSlot||1); localStorage.setItem("sc_scenario",""); bootWorld("liberal"); var n0=SR.filter(function(i){ return CATALOG[i]; }).length; resumeSave(dv); ok(n0===0&&srOn()&&GAME.turn===3&&SR.every(function(i){ return CATALOG[i]; }),"a saved Severe Recession game does not resume: "+GAME.scenario+" "+GAME.turn);
    SCENARIOS.deficit.locked=false; localStorage.setItem("sc_scenario","deficit"); bootWorld("liberal"); }
  SR.forEach(function(i){ var p=CATALOG[i]; ok(p.desc.length>200&&p.blurb&&!/  |NaN|undefined/.test(p.desc)&&/approve/.test(p.desc),i+" reads badly"); });
  GAME.polSearch="Eviction Moratorium"; go("policies"); var cc=document.querySelector(".catcard.scen");
  ok(cc&&/Eviction Moratorium/.test(cc.textContent)&&/Only in Severe Recession/.test(cc.textContent)&&document.querySelector(".scen-key"),"a scenario law is not shaded on New Policies");
  GAME.polSearch="Universal School Meals"; go("policies"); ok(!document.querySelector(".catcard.scen")&&document.querySelectorAll(".catcard").length>0,"a regular law is shaded as a scenario law"); GAME.polSearch="";
  var fb=budgetBalance().balance; SR.forEach(function(i){ _applyEnact(i); POLICIES[i].eff=1; });
  ok(near(policyNetCost(POLICIES.stateFurloughs),-0.35,0.001)&&near(policyNetCost(POLICIES.uiExtension),0.5,0.001)&&sectionFor("evictionMoratorium")==="welfare"&&sectionFor("stateFurloughs")==="pubservices","the recession laws cost the wrong amounts or sit in the wrong sections");
  go("board"); var wn=document.querySelector('.boardnode[data-node="p_workShare"] .bn-ring'), rn=document.querySelector('.boardnode[data-node="p_incomeTax"] .bn-ring')||document.querySelector('.boardnode.policy:not([data-node="p_workShare"]) .bn-ring');
  ok(wn&&/fill-scen/.test(wn.getAttribute("fill"))&&/--scen/.test(wn.getAttribute("stroke"))&&rn&&!/scen/.test(rn.getAttribute("fill")+rn.getAttribute("stroke"))&&/A law only in Severe Recession/.test(document.querySelector(".boardlegend").textContent),"a scenario law is not shaded on the map");
  endSituation("recession");
  ok(!POLICIES.evictionMoratorium&&!POLICIES.uiExtension&&!CATALOG.evictionMoratorium&&POLICIES.workShare&&POLICIES.stateFurloughs&&GAME.log.some(function(l){ return /Eviction Moratorium expires now that the recession is over/.test(l); }),"the temporary laws do not expire with the recession");
  startSituation("recession"); ok(CATALOG.evictionMoratorium&&CATALOG.uiExtension,"a new recession does not offer the temporary laws again");
  localStorage.setItem("sc_scenario","bigOne"); bootWorld("liberal"); ok(!SR.some(function(i){ return CATALOG[i]||POLICIES[i]; })&&!CATALOG.tempHousing&&!CATALOG.seismicCode&&!CATALOG.quakeRentFreeze,"the Big One has the wrong laws before the quake");
  GAME.quakeTurn=GAME.turn; startSituation("cascadiaQuake"); ok(CATALOG.tempHousing&&CATALOG.seismicCode&&CATALOG.quakeRentFreeze&&!CATALOG.hostFund&&!CATALOG.retrofitProgram,"the quake does not put its laws on the table, or puts the later ones on too");
  localStorage.setItem("sc_scenario",""); bootWorld("liberal"); ok(!["quakeRentFreeze","tempHousing","seismicCode"].concat(SR).some(function(i){ return CATALOG[i]||POLICIES[i]; }),"a regular game has a scenario's laws");
  localStorage.removeItem("sc_scenario");
 }catch(e){ out.push("ERR "+e.message+" "+(e.stack||"").split("\n")[1]); bad++; }
 out.push("scenario checks: "+n+", problems: "+bad);
 out.push("errors: "+JSON.stringify(window.__terr||[]));
 var t=document.createElement("textarea"); t.id="__dom"; t.textContent=out.join("\n"); document.body.appendChild(t);
},3000);
