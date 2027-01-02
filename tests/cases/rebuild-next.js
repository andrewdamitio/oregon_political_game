// After the Big One, what comes next: each region opens for a plan once it is
// nearly rebuilt, one of two plans runs at a pace with a price, what it does
// grows with it and holds once finished, each brings one question, people
// move with the two that move them, and the board, map, marks and record all
// say where the plans stand.
window.addEventListener("error",function(e){ window.__terr=(window.__terr||[]).concat(e.message+" @"+e.lineno); });
setTimeout(function(){ var out=[], bad=0, n=0;
 var ok=function(x,why){ n++; if(!x){ bad++; out.push("BAD "+why); } };
 var $=function(s){ return document.querySelector(s); };
 var near=function(a,b,e){ return Math.abs(a-b)<(e||0.011); };
 var badText=/NaN|undefined|Infinity|  \S/;
 var shut=function(){ document.querySelectorAll(".modal").forEach(function(m){ if(m.id!=="titleModal")m.classList.add("hidden"); }); };
 var quiet=function(){ GAME.lastDilemmaResult=null; GAME.splashNext=null; GAME.splashLater=null; GAME.pendingDilemma=null; shut(); };
 var grudge=function(t,l){ var g=GAME.grudges.find(function(x){ return x.target===t&&x.label===l; }); return g?g.value:0; };
 try{
  shut(); localStorage.setItem("sc_scenario","bigOne"); bootWorld("liberal"); GAME.tutorial=null; quiet(); document.documentElement.classList.remove("resume-first");
  GAME.turn=0; rollEvents(); if(!GAME.rebuild){ GAME.quakeTurn=0; startSituation("cascadiaQuake"); } quiet(); var R=GAME.rebuild; ok(!!R,"no rebuild to test");
  // ---- nothing new on the ballot after the quake: the legislature amends the constitution itself
  var amend=function(id){ var k=CATALOG[id], l=GAME.leg, sb=window.SANDBOX, M=Math.random; window.SANDBOX=true; Math.random=function(){ return 0.0001; }; GAME.capital=500; (GAME.lawVotedTurn=GAME.lawVotedTurn||{}); var r=passBill(id,"enact",1,0); window.SANDBOX=sb; Math.random=M; shut(); return r; };
  ok(ballotsShut()&&!floorLockWord("p_kickerReform","enact")&&campHQBodyHTML().indexOf('data-camptab="ballot"')<0,"an amendment is locked after the quake, or the ballot page is open with nothing on it");
  ok(!isReferral(CATALOG.kickerReform)&&!billNeedsSuper(CATALOG.kickerReform)&&billNeedsSuper(CATALOG.salesTax),"the kicker needs three-fifths, or the sales tax does not");
  ok(CATALOG.kickerReform.name===KICKER_NAME,"the kicker's name has changed");
  GAME.variantDraft={legTermLimits:Object.keys(LTL_VARIANTS)[1]}; amend("legTermLimits"); amend("kickerReform");
  ok(POLICIES.kickerReform&&!pendingMeasure("kickerReform"),"the legislature cannot pass an amendment itself");
  ok(POLICIES.legTermLimits&&POLICIES.legTermLimits.variant===Object.keys(LTL_VARIANTS)[1],"an amendment did not pass in the form chosen");
  GAME.pendingFloor={id:"salesTax",dir:"enact",narrowed:1,cushion:0}; drawFloor(); var fc=$("#floorCard").textContent; ok(/Changes to the constitution/.test(fc)&&/three-fifths/.test(fc)&&!/joint resolution/.test(fc),"the floor does not say how an amendment passes: "+fc.slice(0,400)); GAME.pendingFloor=null; shut();
  // ---- recalls: a drive ends with the quake, a vote already qualified goes ahead
  ok(!recallOn()&&/cannot be recalled/.test(recallWatchHTML()),"you can be recalled after the quake");
  var RS=recallState(), grp=Object.keys(SIMULANTS)[0], sparkR={kind:"law",id:"hostFund",name:"a law"}; GAME.pendingRecallNews=[]; RS.drive={group:grp,spark:sparkR,sigs:1200}; recallTick();
  ok(!RS.drive&&RS.past[RS.past.length-1].kind==="quake"&&GAME.pendingRecallNews.length===1&&GAME.pendingRecallNews[0].kind==="quake","a signature drive outlived the quake"); GAME.pendingRecallNews=[];
  RS.vote={group:grp,spark:sparkR}; ok(recallOn(),"a recall vote that had qualified was called off"); RS.vote=null; RS.past.pop();
  // ---- a regular game: what had qualified stays on the ballot, and both return with the rebuild
  GAME.scenario=null; ok(ballotsShut(),"a regular game opens the ballot mid-rebuild");
  GAME.ballot.pending=[{id:"nuclearRepeal",dir:"enact",name:"Repeal Nuclear Moratorium",icon:"atom",kind:"midterm",energy:0}]; GAME.campTab="ballot"; ok(campHQBodyHTML().indexOf('data-camptab="ballot"')>0&&/Nothing new goes on the ballot/.test(initiativeRulesLine()),"a measure that had qualified has no page");
  var SM=window.SANDBOX; window.SANDBOX=true; var rb=resolveBallot("midterm"); window.SANDBOX=SM; ok(rb.length===1&&rb[0].passed&&!!POLICIES.nuclearRepeal,"a measure that had qualified was not decided"); GAME.campTab=null;
  var h0=[R.homes,R.bridges,R.hospitals]; R.homes=R.bridges=R.hospitals=100; ok(!ballotsShut()&&isReferral(CATALOG.revenueMajority)&&recallOn(),"ballots and recalls do not return once the rebuild is finished"); R.homes=h0[0]; R.bridges=h0[1]; R.hospitals=h0[2]; GAME.scenario="bigOne";
  ["nuclearRepeal","kickerReform","legTermLimits"].forEach(function(id){ if(POLICIES[id])_applyRepeal(id,{}); }); shut();
  var rc=$("#reportCard"), rep=function(){ GAME.rbRep=null; showQuarterReport(false); var e=rc.querySelector("[data-rbrep]"); shut(); return e; };
  GAME.turn=GAME.quakeTurn+1; var r0=rep(); ok(r0&&/The damage/.test(r0.textContent)&&!r0.querySelector(".rq-bar")&&!/NaN|undefined/.test(r0.innerHTML),"the first report does not map the damage: "+(r0&&r0.textContent.slice(0,200)));
  rbQuarterMark(); rbTick(); GAME.turn++; var r1=rep(); ok(r1&&r1.querySelectorAll(".rq-row").length===3&&r1.querySelectorAll(".rq-map path").length===OR_COUNTIES.length&&/went from/.test(r1.textContent)&&!/NaN|undefined/.test(r1.innerHTML),"the report does not map the quarter: "+(r1&&r1.textContent.slice(0,300)));
  ok(GAME.lastReportBody.length<12000&&!/<path/.test(GAME.lastReportBody),"the map is in the save"); var tx=r1.textContent; R.homes=50; reopenQuarterReport(); ok(rc.querySelector("[data-rbrep]").textContent===tx,"a reopened report has changed"); shut();
  rbQuarterMark(); for(var kk in RB_TRACKS)R[kk]=Math.max(0,R[kk]-5); GAME.turn++; var r2=rep(); ok(r2.querySelector(".rq-bar .dn")&&/Lost ground/.test(r2.textContent),"lost ground is not in the report"); R.qWas=null; GAME.rbRep=null; quiet();
  GAME.turn=6; var rs=Object.keys(RB_NEXT), setAll=function(v){ R.homes=R.bridges=R.hospitals=v; R.reg=null; };
  ok(rs.join()==="metro,valley,coast,east"&&rs.every(function(r){ return Object.keys(RB_NEXT[r].plans).length===2; }),"each region does not have two plans");
  // nothing opens early, and nothing can be started
  setAll(50); R.emergEnd=null; ok(!rbNextOpens(R).length&&!rbNextStart("metro","jobs")&&!R.next&&rbNextCost()===0&&rbNextBackX(R)===1,"a plan can start in a half-rebuilt region");
  RB_VIEW.lens="next"; ok(rbLens()==="rebuilt"&&rbLensBtnsHTML().indexOf("What comes next")<0,"the plans' map shading shows before there is a plan to choose"); RB_VIEW.lens=null;
  ok(!/What comes next/.test(rbNextWaitHTML(R))&&rbNextHTML("metro",R).indexOf("data-rbnext")<0,"a plan is offered too early");
  // the east opens with the end of the emergency, the others at 90
  R.emergEnd=6; ok(rbNextOpens(R).join()==="east","the east does not open when the emergency ends: "+rbNextOpens(R)); setAll(RB_NEXT_AT); ok(rbNextOpens(R).length===4,"a region at 90% does not open");
  quiet(); rbNextTick(); ok(Object.keys(R.nextOpen).length===4&&JSON.stringify([GAME.lastDilemmaResult,GAME.splashNext,GAME.splashLater]).indexOf("What Comes Next")>0,"the plans open without a word");
  quiet(); rbNextTick(); ok(!GAME.lastDilemmaResult&&!GAME.splashNext,"the plans are announced twice");
  setAll(100); R.done=6; R.left=60000; R.leftCoast=15000; R.perm=11000; R.eastStay=3000; R.lost=[RB_LOST_TOWNS[0][1],RB_LOST_TOWNS[1][1]]; R.towns=null;
  ok(rbLens()==="next"&&/are ready for a plan/.test(rbNextWaitHTML(R)),"a finished board does not ask for plans");
  // every plan: priced, described, and finished when it says
  rs.forEach(function(r){ Object.keys(RB_NEXT[r].plans).forEach(function(k){
    R.next=null; var P=RB_NEXT[r].plans[k]; ok(P.marks.length&&P.say&&P.title&&P.desc.length>120&&!badText.test(P.desc),k+" is half written");
    ok(rbNextStart(r,k)&&rbNextPlan(r)===k&&rbNextOn(r)===k,k+" does not start"); var h=rbNextHTML(r,R); ok(h.indexOf('data-rbnext="'+r+":"+k+'" aria-pressed="true"')>0&&!badText.test(h.replace(/<[^>]*>/g,"|")),k+" reads badly: "+h.replace(/<[^>]*>/g,"|").match(badText));
    [1,2,3].forEach(function(p){ rbNextPaceSet(r,p); ok(near(rbNextCost(),RB_NEXT_PACE[p].cost*RB_NEXT[r].cost)&&near((spendingByArea().rebuild||0)-rbSpend(),rbNextCost(),0.05),k+" is not on the budget at pace "+p+": "+(spendingByArea().rebuild||0)); });
    rbNextPaceSet(r,0); ok(rbNextCost()===0&&rbNextBy(r,k,0)===null,k+" costs money while it waits"); rbNextPaceSet(r,2);
    for(var m in P.m)ok(METRICS[m],k+" moves no such statistic: "+m); for(m in P.i)ok(INDICATORS[m],k+" moves no such gauge: "+m); for(m in P.v)ok(SIMULANTS[m],k+" moves no such voters: "+m);
  }); });
  var tot=[1,2,3].map(function(p){ return 100/RB_NEXT_PACE[p].rate*RB_NEXT_PACE[p].cost/4; }); ok(tot[0]<tot[1]&&tot[1]<tot[2],"a faster pace is cheaper in all: "+tot);
  // the quarter it says is the quarter it finishes, and what it does holds
  GAME.turn=16; R.next=null; GAME.grudges=[]; rbNextStart("metro","homes"); rbNextPaceSet("metro",3); var by=rbNextBy("metro","homes",3), md=GAME.mandateShock||0, guard=0;
  ok(!GAME.grudges.length,"choosing a plan moves voters before any work is done"); rbNextStart("metro","jobs"); rbNextStart("metro","homes"); ok(!GAME.grudges.length&&rbNextCost()>0,"changing your mind in the same quarter does something");
  rbNextTick(); ok(grudge("v_renters","Build more homes than it lost")===3&&near(grudge("m_homelessness","Build more homes than it lost"),-0.5),"the first quarter's work does not land: "+grudge("m_homelessness","Build more homes than it lost"));
  GAME.turn++; while(rbNextOn("metro")&&guard++<40){ rbNextTick(); if(rbNextOn("metro"))GAME.turn++; }
  ok(GAME.turn===by&&R.next.metro.done.homes===by,"the plan finishes in "+GAME.turn+", not "+by); ok(near((GAME.mandateShock||0)-md,RB_NEXT_MANDATE),"a finished plan does not pay: "+((GAME.mandateShock||0)-md));
  quiet(); GAME.turn++; rbNextTick(); ok(near(grudge("m_homelessness","Build more homes than it lost"),-5)&&near(grudge("i_housingAffordability","Build more homes than it lost"),1.5)&&rbNextCost()===0&&near((GAME.mandateShock||0)-md,RB_NEXT_MANDATE),"a finished plan fades, costs, or pays twice");
  ok(near(rbNextBackX(R),1.25)&&/Finished/.test(rbNextHTML("metro",R)),"a finished plan does not bring people home");
  // the other plan can follow it, free; a plan dropped midway costs, and keeps what is built
  GAME.capital=20; ok(rbNextStart("metro","jobs")&&GAME.capital===20,"following a finished plan costs capital"); rbNextTick(); ok(rbNextPts("metro","homes")===100&&rbNextPts("metro","jobs")===10,"the second plan undoes the first"); ok(!rbNextStart("metro","homes"),"a finished plan can be started again");
  rbNextStart("valley","care"); rbNextTick(); ok(rbNextStart("valley","makers")&&GAME.capital===20-RB_NEXT_SWITCH&&rbNextPts("valley","care")===7&&rbNextPts("valley","makers")===0,"changing course midway is priced or kept wrong");
  rbNextTick(); GAME.capital=1; ok(!rbNextStart("valley","care")&&/disabled/.test(rbNextHTML("valley",R)),"a plan can be changed with no capital");
  GAME.capital=40;
  // people move: the coast's come back and its towns reopen, the east's go west
  quiet(); R.next=null; R.perm=10000; R.left=60000; R.retreat="rebuild"; ok(near(rbNextRate("coast","home",2),7*RB_NEXT_HEAD)&&near(rbNextRate("coast","uphill",2),7),"the coast's old decision gives no head start"); R.retreat=null;
  rbNextStart("coast","home"); rbNextPaceSet("coast",3); var px=rbPermX(R); for(var q=0;q<10;q++){ rbNextTick(); quiet(); }
  ok(R.perm===5000&&R.left===55000&&!R.lost.length&&R.towns.length===2,"bringing the towns back brings back the wrong number: "+[R.perm,R.left,R.lost,R.towns]); ok(near(rbPermX(R),px*(1-RB_NEXT_STAY)),"as many settle away for good after it");
  R.perm=40000; rbLostTowns(); ok(R.lost.indexOf(RB_LOST_TOWNS[0][1])<0&&R.lost.indexOf(RB_LOST_TOWNS[1][1])<0,"a town that came back empties again"); quiet(); R.perm=5000;
  R.eastStay=3000; rbNextStart("east","west"); rbNextPaceSet("east",1); for(q=0;q<25;q++){ rbNextTick(); quiet(); } ok(R.eastStay===900&&rbNextPts("east","west")===100,"the newcomers do not go home: "+R.eastStay);
  // the questions: one a region, while its plan is under way, each priced and written
  GAME.dilemmaDone={}; ok(RB_NEXT_CARDS.length===8&&RB_NEXT_CARDS.every(function(C){ return RB_NEXT[C.r].plans[C.k]&&DILEMMAS[C.id]&&DILEMMAS[C.id].once&&DILEMMAS[C.id].influence()<0&&C.o.length===3; }),"the plans' questions are not all there");
  RB_NEXT_CARDS.forEach(function(C){ var g=RB_CARDS.find(function(c){ return c[0]===C.id; }); GAME.dilemmaDone={}; R.next={}; R.next[C.r]={plan:C.k,pace:2,pts:{},was:{}}; R.next[C.r].pts[C.k]=RB_NEXT_MID-5; ok(g&&g[3]&&!g[2](),C.id+" comes too early"); R.next[C.r].pts[C.k]=RB_NEXT_MID; ok(g[2](),C.id+" never comes");
    GAME.dilemmaDone[RB_NEXT_CARDS.find(function(x){ return x.r===C.r&&x.id!==C.id; }).id]=3; ok(!g[2](),"a region asks twice"); ok(C.text.length>120&&!badText.test(C.text.replace(/\n\n/g," ")),C.id+" reads badly");
    C.o.forEach(function(o,i){ var D=DILEMMAS[C.id].options[i], tx=D.text(); R.next={}; R.next[C.r]={plan:C.k,pace:2,pts:{},was:{}}; R.next[C.r].pts[C.k]=50; GAME.capital=40; GAME.structuralDebt=1; GAME.grudges=[]; D.apply();
      ok(tx.length>70&&!badText.test(tx)&&!/\.\./.test(tx),C.id+" "+i+" reads badly: "+tx); for(var v in o.v)ok(SIMULANTS[v]&&grudge("v_"+v,C.title)===o.v[v],C.id+" "+i+" does not move "+v);
      ok(GAME.capital===40-(o.cap||0)&&near(GAME.structuralDebt,1+(o.debt||0))&&rbNextPts(C.r,C.k)===50+(o.pts||0)&&near(rbNextX(C.r,C.k),o.x||1),C.id+" "+i+" does not do what it says"); quiet(); }); });
  GAME.dilemmaDone={}; R.next={metro:{plan:"jobs",pace:2,pts:{jobs:40},was:{jobs:0}}}; GAME.turn=20; GAME.pendingDilemma=null; maybeFireDilemma(); ok(GAME.pendingDilemma==="rbNxMetroJobs","the question waits behind the schedule: "+GAME.pendingDilemma); quiet(); GAME.dilemmaDone={};
  // a card that finishes a plan finishes it properly
  R.next={metro:{plan:"jobs",pace:2,pts:{jobs:90},was:{jobs:0}}}; DILEMMAS.rbNxMetroJobs.options[0].apply(); ok(rbNextPts("metro","jobs")===100&&R.next.metro.done.jobs===20,"a card that finishes a plan does not finish it"); quiet();
  // the board: the section on each card, the state's list, the marks, the map and clicks
  R.next=null; R.emergEnd=8; RB_VIEW.reg="all"; RB_VIEW.sec=null; RB_VIEW.lens=null; currentView="board"; detailKey=null; render();
  ok(document.querySelectorAll("[data-rbnext]").length===8&&!!$('#rbp_next')&&document.querySelectorAll('#rbp_next [data-rbreg]').length===4,"the board does not offer eight plans: "+document.querySelectorAll("[data-rbnext]").length);
  ok(/Would help/.test(rbBackRowsHTML(R,true))&&!/Would help/.test(rbBackRowsHTML(R)),"the marks do not name the plans that help"); $('#rbMap path[data-rbreg="metro"]').dispatchEvent(new MouseEvent("click",{bubbles:true})); $('[data-rbnext="metro:homes"]').click();
  ok(rbNextPlan("metro")==="homes"&&!$('[data-rbpanel="metro"]').hidden&&$('[data-rbnext="metro:homes"]').getAttribute("aria-pressed")==="true","a click does not choose a plan"); $('[data-rbnextp="metro:3"]').click(); ok(R.next.metro.pace===3&&$('[data-rbnextp="metro:3"]').classList.contains("on"),"a click does not set the pace");
  ok(/plans for what comes next cost \$0\.65B a year/.test($("#rbBoard").textContent)&&/Working on it/.test(rbBackRowsHTML(R,true)),"the board does not say what the plans cost");
  var f0=$('#rbMap path[data-rbreg="metro"]').getAttribute("fill"); R.next.metro.pts={homes:80}; render(); ok($('#rbMap path[data-rbreg="metro"]').getAttribute("fill")!==f0&&document.querySelectorAll("#rbMap .rb-pin").length===0,"the map does not follow the plans");
  // the record, the verdict and the save
  R.next.metro.pts={homes:100}; R.next.metro.done={homes:18}; R.next.valley={plan:"care",pace:2,pts:{care:42},was:{care:0}}; var rec=rbRecordHTML("end"); ok(/Build more homes than it lost, finished/.test(rec)&&/everyone, 42% built/.test(rec)&&!/NaN|undefined/.test(rec),"the record leaves the plans out: "+rec.replace(/<[^>]*>/g,"|").slice(-400));
  ok(/One region's plan for what comes next was finished/.test(rbVerdict()),"the verdict leaves the plans out: "+rbVerdict()); GAME.saveSlot=1; saveGame(); var sv=saveSlotRead(1); ok(sv&&sv.game.rebuild.next.valley.pts.care===42,"a save does not keep the plans");
  // a regular game's quake has them too, with no end date, and a game without one has nothing
  GAME.scenario=null; ok(rbNextEnd()===null&&!badText.test(rbNextHTML("valley",R).replace(/<[^>]*>/g,"|")),"a regular game's plans read badly");
  { var ks=[R.left,R.done,R.emergEnd]; R.done=20; R.emergEnd=null; R.left=20000; ok(rbVerdictText().good,"a good rebuild is not praised"); R.left=250000; ok(!rbVerdictText().good&&/too late/.test(rbVerdictText().head),"a rebuild that lost a quarter of a million people is praised"); R.left=ks[0]; R.done=ks[1]; R.emergEnd=ks[2]; }
  // ---- the chart ends on last quarter's figures once, and not on a flat copy of them
  { var hs=R.hist, gt=GAME.turn, hm=R.homes; R.hist=[{t:0,h:0,b:0,p:0},{t:1,h:5,b:5,p:5},{t:2,h:10,b:10,p:10}]; GAME.turn=3; var H1=rbHistory(R); ok(H1.length===3&&H1[2].t===2&&H1[2].h===R.homes&&R.hist[2].h===10,"the chart repeats the last quarter: "+JSON.stringify(H1)); GAME.turn=5; ok(rbHistory(R).length===4&&rbHistory(R)[3].t===4,"a quarter the election skipped is left off the chart"); R.hist=hs; GAME.turn=gt; }
  // ---- the marks in the report: holding, slipping, lost and reached, and the log when one is lost
  { var U=METRICS.unemployment, u0=U.value, Mj=RB_MARKS[1], eE=R.emergEnd, gd=GAME.grudges, bk=R.back, rp=GAME.rbRep, hd=R.held, mt=metricTarget, lg=GAME.log; R.emergEnd=R.emergEnd==null?1:R.emergEnd; GAME.grudges=[]; var g=Mj.goal();
    var say=function(was,now,to){ U.value=was; rbQuarterMark(); U.value=now; metricTarget=function(k){ return k==="unemployment"?to:mt(k); }; GAME.rbRep=null; rbRepBuild(); var d=document.createElement("div"); d.innerHTML=rbRepHTML(); metricTarget=mt; return [].filter.call(d.querySelectorAll(".rq-m"),function(x){ return /Unemployment/.test(x.textContent); }).map(function(x){ return x.textContent; })[0]||"none"; };
    var s1=say(g-1,g-1,g-1), s2=say(g-1,g-1,g+2), s3=say(g-1,g+1,g+1), s4=say(g+1,g-1,g-1), s5=say(g+2,g+1,g+1);
    ok(/Holding/.test(s1)&&/Slipping: heading for/.test(s2)&&/Lost this quarter/.test(s3)&&/Reached this quarter/.test(s4)&&/The mark is .* or lower/.test(s5),"the report does not follow the marks: "+[s1,s2,s3,s4,s5].join(" | "));
    R.back={jobs:1}; R.held={jobs:true}; U.value=g+1; GAME.log=[]; rbBackTick(); var l1=GAME.log.join(" "); U.value=g-1; GAME.log=[]; rbBackTick(); ok(/unemployment has slipped past its mark/.test(l1)&&/unemployment is back at its mark/.test(GAME.log.join(" ")),"losing a mark is not news: "+l1);
    U.value=u0; R.emergEnd=eE; GAME.grudges=gd; R.back=bk; R.held=hd; GAME.rbRep=rp; GAME.log=lg; GAME.lastDilemmaResult=null; GAME.splashNext=null; shut(); }
  // ---- a second term that cannot run again is not told about a re-election
  { var gt=GAME.turn, gm=GAME.term, en=GAME.enforceTermLimit; GAME.enforceTermLimit=true; GAME.term=2; GAME.turn=GAME.termLengthTurns+GAME.midtermTurn+2; var l2=nextBallotInfo().label; GAME.term=1; GAME.turn=GAME.midtermTurn+2; var l1=nextBallotInfo().label; GAME.term=gm; GAME.turn=gt; GAME.enforceTermLimit=en; ok(!/re-election/.test(l2)&&/re-election/.test(l1),"the next ballot is misnamed: "+l1+" / "+l2); }
  // ---- a crisis that starts once the quake has hit is the quake's, in its name, its story and its place on the board
  { var as=JSON.stringify(GAME.activeSituations), sa=JSON.stringify(GAME.situationAge), qs=GAME.quakeSits, sc=GAME.scenario, gt=GAME.turn, eE=R.emergEnd, qt=GAME.quakeTurn, sf=GAME.sitAfter, lg=GAME.log, rb0=GAME.rebuild, hv=[R.homes,R.bridges,R.hospitals];
    GAME.activeSituations={}; GAME.situationAge={}; GAME.quakeSits=null; GAME.sitAfter={}; GAME.scenario=null; GAME.rebuild=null;
    var plain={}, K=Object.keys(QUAKE_SITS); K.forEach(function(k){ plain[k]=[SITUATIONS[k].name,SITUATIONS[k].desc,sitRules(SITUATIONS[k])]; });
    ok(plain.healthEmergency[0]==="Public Health Emergency"&&!/quake/i.test(K.filter(function(k){ return k!=="infraCrunch"; }).map(function(k){ return plain[k][0]; }).join()),"a crisis is the quake's with no quake: "+plain.healthEmergency[0]);
    GAME.scenario="bigOne"; GAME.rebuild=rb0; GAME.quakeTurn=0; GAME.turn=12;
    var hq=R.homes; R.homes=99; var bad1=K.filter(function(k){ var S=SITUATIONS[k], d=S.desc; return !/quake|recovery|rebuil/i.test(d)||!/quake|recovery|rebuil/i.test(sitCardLine(k))||/undefined|NaN/.test(d+S.name)||d===plain[k][1]||(k!=="adminStrain"&&sitRules(S)!==plain[k][2])||(d.match(/\u2014/g)||[]).length>(plain[k][1].match(/\u2014/g)||[]).length; });
    ok(!bad1.length,"crises with no disaster version, or that lost the way out: "+bad1.join()); R.homes=hq;
    GAME.activeSituations.crimeWave=true; GAME.situationAge.crimeWave=20; GAME.activeSituations.homelessEmergency=true; GAME.situationAge.homelessEmergency=12; GAME.activeSituations.transportCliff=true; GAME.situationAge.transportCliff=2; sitQuakeFix();
    ok(SITUATIONS.crimeWave.name==="Crime Wave"&&!rbSitOurs("crimeWave")&&SITUATIONS.homelessEmergency.name==="Camps After the Quake"&&SITUATIONS.transportCliff.name==="The Road Money Runs Out"&&rbSitOurs("transportCliff"),"an older save does not sort its crises: "+JSON.stringify(GAME.quakeSits));
    ok(/The Road Money Runs Out/.test(rbCrisesHTML())&&!/Crime Wave/.test(rbCrisesHTML())&&/The Road Money Runs Out/.test(rbPageHTML())&&!/Road Money/.test(rbNowHTML()),"the quake's crises are not on its board");
    GAME.activeSituations={}; GAME.situationAge={}; GAME.quakeSits={}; GAME.log=[]; startSituation("propertySpike"); R.emergEnd=2; startSituation("adminStrain"); ok(GAME.quakeSits.adminStrain&&/Recovery/.test(SITUATIONS.adminStrain.name)&&/Recovery/.test(GAME.log.join()),"a new crisis does not start as the quake's: "+GAME.log.join());
    // a crisis the quake is feeding says what the rebuild does for it, by the amount the game uses; one it is not feeding does not
    { var k0=[GAME.activeSituations,GAME.situationAge,GAME.quakeSits,R.emergEnd]; GAME.scenario="bigOne"; GAME.turn=6; R.emergEnd=null; R.homes=20; R.bridges=30; R.hospitals=25; GAME.activeSituations={cascadiaQuake:true,homelessEmergency:true,crimeWave:true,businessExodus:true}; GAME.situationAge={cascadiaQuake:6,homelessEmergency:3}; GAME.quakeSits={homelessEmergency:true,crimeWave:true,businessExodus:true};
      var X1=sitRebuild("homelessEmergency"), t1=metricTarget("homelessness"); delete GAME.activeSituations.cascadiaQuake; var t0=metricTarget("homelessness"), none=sitRebuild("homelessEmergency"); GAME.activeSituations.cascadiaQuake=true;
      var h1=situationProgressHTML("homelessEmergency"); R.homes=60; var X2=sitRebuild("homelessEmergency"); R.homes=20;
      ok(X1&&Math.abs(X1.pull-(t1-t0))<0.05&&X2.pull<X1.pull&&none===null&&!sitRebuild("crimeWave")&&sitRebuild("businessExodus").by==="avg","the rebuild's help is not what the quake does: "+JSON.stringify([X1,X2,t1-t0]));
      ok(/How the rebuild helps/.test(h1)&&/as homes are rebuilt/.test(h1)&&/data-detail="rebuild"/.test(h1)&&!/is not touching this|NaN|undefined/.test(h1)&&!/How the rebuild helps/.test(situationProgressHTML("crimeWave")),"the crisis page does not say how the rebuild helps");
      GAME.quakeSits={}; ok(!sitRebuild("homelessEmergency"),"a crisis that is not the quake's points to the rebuild"); GAME.activeSituations=k0[0]; GAME.situationAge=k0[1]; GAME.quakeSits=k0[2]; R.emergEnd=k0[3]; }
    GAME.scenario=null; R.homes=R.bridges=R.hospitals=100; GAME.turn=30; ok(/Recovery/.test(SITUATIONS.adminStrain.name)&&SITUATIONS.healthEmergency.name==="Public Health Emergency","in a regular game years later a new crisis is still the quake's");
    // on the horizon: nothing held back or out of reach
    GAME.scenario="bigOne"; GAME.activeSituations={cascadiaQuake:true}; R.emergEnd=null; ok(sitNotYet("healthEmergency")&&sitNotYet("transportCliff")&&!sitNotYet("homelessEmergency"),"a crisis held back is on the horizon");
    GAME.activeSituations={}; R.emergEnd=20; GAME.turn=22; var n1=sitNotYet("healthEmergency"); GAME.turn=23; ok(n1&&!sitNotYet("healthEmergency"),"a held crisis does not return to the horizon");
    GAME.activeSituations=JSON.parse(as); GAME.situationAge=JSON.parse(sa); GAME.quakeSits=qs; GAME.scenario=sc; GAME.turn=gt; R.emergEnd=eE; GAME.quakeTurn=qt; GAME.sitAfter=sf; GAME.log=lg; R.homes=hv[0]; R.bridges=hv[1]; R.hospitals=hv[2]; GAME.lastDilemmaResult=null; GAME.splashNext=null; shut(); }
  // ---- the rebuild played back, and After the Big One's last screen
  GAME.scenario="bigOne"; var fr=function(t,v,l,s){ return {t:t,r:[v,v,v],v:v,d:1000*(100-v),a:500,s:s||0,l:l||[]}; };
  R.film=[fr(0,0),fr(2,20,["Waldport"],1),fr(9,60,["Waldport"],1),fr(18,100,[],1)]; R.hist=[{t:0,h:0,b:0,p:0},{t:5,h:10,b:10,p:10}];
  ok(rbFilm(R).length===4&&/Waldport empties/.test(JSON.stringify(rbFilmEvents(R.film,1,R)))&&/Waldport comes back/.test(JSON.stringify(rbFilmEvents(R.film,3,R)))&&/second term begins/.test(JSON.stringify(rbFilmEvents(R.film,3,R)))&&/Finished: Build more homes/.test(JSON.stringify(rbFilmEvents(R.film,3,R))),"the playback leaves out what happened: "+JSON.stringify(rbFilmEvents(R.film,3,R)));
  var box=document.createElement("div"); box.innerHTML=rbFilmHTML(R); document.body.appendChild(box); var el=box.querySelector("[data-rbfilm]"), p0=el.querySelector('[data-rfc="Multnomah"]').getAttribute("fill"), sl=el.querySelector("[data-rfpos]"); sl.value=1; sl.dispatchEvent(new Event("input",{bubbles:true}));
  ok(el.querySelector('[data-rfc="Multnomah"]').getAttribute("fill")!==p0&&/20%/.test(el.querySelector("[data-rfside]").textContent)&&el.querySelector('[data-rfr="0"]').textContent==="20%","the slider does not move the map");
  el.querySelector("[data-rfplay]").click(); ok(!!el._rf&&/Stop/.test(el.querySelector("[data-rfplay]").textContent),"the playback does not start"); el.querySelector("[data-rfplay]").click(); ok(!el._rf,"the playback does not stop"); box.remove();
  var ff=R.film; R.film=null; ok(rbFilm(R).length===2&&rbFilm(R)[1].v===10&&!/NaN|undefined/.test(rbFilmHTML(R)),"an older save cannot be played back"); R.film=[fr(4,8),fr(6,12)]; ok(rbFilm(R).length===3,"an older save's first quarters are lost or doubled"); R.film=ff;
  GAME.turn=19; rbFilmMark(R); rbFilmMark(R); ok(R.film.length===5&&R.film[4].t===19,"a quarter leaves two frames");
  ok(/data-rbfilm/.test(rbRecordHTML("now"))&&!/data-rbfilm/.test(rbRecordHTML("mid"))&&!/rb-verdict/.test(rbRecordHTML("ended")),"the record has the wrong parts");
  { var be=R.emergEnd, hu=GAME.history.m_unemployment; R.emergEnd=8; GAME.history.m_unemployment=[2,6,12].map(function(x){ return {turn:x,value:x}; }); var wy=rbWayHTML(R); ok((wy.match(/class="rw"/g)||[]).length>=2&&/Q3 2026: 6\.0%/.test(wy)&&!/NaN|undefined|Infinity/.test(wy),"the charts of the marks are wrong: "+wy.slice(0,300)); ok(!/rb-back/.test(rbBackHTML(R)),"the marks are styled as a back button"); R.emergEnd=null; ok(rbWayHTML(R)==="","the marks are drawn before the emergency ends"); R.emergEnd=be; GAME.history.m_unemployment=hu; }
  // ---- what the quake has cost: a quarter of the year's costs each time the budget settles, and who paid
  { var B0=R.bill, h9=[R.homes,R.bridges,R.hospitals], dn=R.done, sd0=GAME.structuralDebt, rd0=GAME.rainyDay, tn0=GAME.turn, aS=GAME.activeSituations, pk=R.pkg, dd0=GAME.dilemmaDone, pd0=GAME.pendingDilemma, rc0=GAME.rbChoices, lo=R.loan, gr0=GAME.grudges.slice(), cp0=GAME.capital, mo0=GAME.opposition.momentum;
    ok(B0&&B0.first>0,"the first weekend is not on the bill: "+JSON.stringify(B0));
    R.bill=null; ok(rbLedger()===null&&rbBillHTML(R)==="","a save with no account does not read"); R.homes=R.bridges=R.hospitals=40; R.done=null; R.pkg=null; GAME.activeSituations=Object.assign({},aS,{cascadiaQuake:true,fedDisasterAid:true});
    var want={em:quakeBudgetCost()/4, work:rbSpend()/4, tax:rbTaxGap()/4, fed:(fedEmergRevenue()+rbFedMatch()+rbMedRevenue())/4}; rbBillTick();
    ok(R.bill.t===GAME.turn&&Object.keys(want).every(function(k){ return near(R.bill[k],want[k]); })&&want.em>0&&want.work>0,"a quarter on the bill is not a quarter of the year's: "+JSON.stringify([R.bill,want]));
    var X=rbLedger(); ok(near(X.total,X.fed+X.state)&&near(X.total,X.rows.reduce(function(a,r){ return a+r.v; },0))&&X.since===GAME.turn,"the bill does not add up: "+JSON.stringify(X));
    GAME.structuralDebt=X.state+10; ok(/explains at most/.test(rbBillDebtText(rbLedger()))&&/began counting/.test(rbBillHTML(R))&&!badText.test(rbBillHTML(R).replace(/\n\s*/g,"").replace(/<[^>]*>/g,"|")),"the bill reads badly: "+rbBillHTML(R).replace(/<[^>]*>/g,"|")); GAME.structuralDebt=0; ok(/owes nothing/.test(rbBillDebtText(rbLedger())),"a paid bill is still owed");
    // ---- room to borrow: the quake's share and a flat sum on top, for the mark and for the crisis
    { var d9=R.debt0, sc9=GAME.scenario, ds9=GAME.deficitStreak, sa9=GAME.situationAge.fiscalCrisis, qt9=GAME.quakeTurn, S0=rbLedger().state, rm=rbBooksRoom(R), FC=SITUATIONS.fiscalCrisis; R.debt0=2;
      ok(near(rbDebtMark(R),2+S0+rm)&&near(fiscalCrisisThreshold(),fiscalCrisisBase()+S0+rm,0.02),"the room is not the quake's share and a flat sum: "+[rbDebtMark(R),fiscalCrisisThreshold(),S0,rm]);
      GAME.deficitStreak=6; GAME.structuralDebt=S0+rm-1; ok(!FC.trigger(),"borrowing for the quake is a crisis"); GAME.structuralDebt=S0+rm+5; ok(FC.trigger(),"borrowing without end is not a crisis");
      GAME.quakeTurn=0; GAME.situationAge.fiscalCrisis=1; GAME.structuralDebt=(S0+rm)*0.8; ok(FC.clear()&&!badText.test(JSON.stringify(FC.feeds())),"the crisis does not end inside the room"); GAME.situationAge.fiscalCrisis=GAME.turn+5; ok(!FC.clear(),"the quake forgives a crisis from before it");
      GAME.scenario=null; R.done=GAME.turn-RB_ROOM_FADE; var rd9=[R.homes,R.bridges,R.hospitals]; ok(fiscalQuakeRoom()===0&&near(fiscalCrisisThreshold(),fiscalCrisisBase(),0.01),"the room never closes in a regular game"); R.done=null; GAME.scenario=sc9;
      var Bk=RB_MARKS.filter(function(M){ return M.k==="books"; })[0]; GAME.structuralDebt=rbDebtMark(R)-0.1; ok(rbBooksDrift(R)>0?rbBackState(Bk,R)==="slip":rbBackState(Bk,R)==="ok","the books do not slip with a deficit: "+rbBooksDrift(R)); [-0.1,-20,8].forEach(function(x){ GAME.structuralDebt=Math.max(0,rbDebtMark(R)+x); var w=rbBackWhy(Bk,R); ok(/The budget/.test(w)&&!badText.test(w),"the books read badly: "+w); });
      R.debt0=null; GAME.structuralDebt=40; R.bill.t=GAME.turn; ok(near(rbDebt0(R),40-rbLedger().state),"an older save is charged for debt from before the count");
      R.debt0=d9; GAME.scenario=sc9; GAME.deficitStreak=ds9; GAME.situationAge.fiscalCrisis=sa9; if(sa9==null)delete GAME.situationAge.fiscalCrisis; GAME.quakeTurn=qt9; GAME.structuralDebt=0; }
    // ---- why the budget is short: the parts add up to it, and what would close it is on offer
    { var txt=function(h){ return h.replace(/\n\s*/g,"").replace(/<[^>]*>/g,"|"); }, st9=R.stat0, so9=JSON.stringify(GAME.scenLawOpen||{}), ly9=R.loanY, en9=JSON.stringify(GAME.enactedAt||{}), rb9=GAME.rainyDay; GAME.structuralDebt=20; GAME.rainyDay=0; R.loanY=1;
      var P=rbShortParts(R); ok(near(-P.b,P.quake+P.int+P.rest-P.lent,0.001)&&P.lent>=1&&near(P.int,20*creditDebtRate(),0.001),"the parts of the shortfall do not add up: "+JSON.stringify(P));
      var q9=rbStat0(), eb=budgetBalance().balance; ok(q9.b&&near(q9.b.bal-eb,quakeBudgetCost()-fedEmergRevenue(),0.02)&&GAME.activeSituations.cascadiaQuake===true&&q9.b.a.ohp<ohpFiscal().total,"the budget before the quake has the emergency in it: "+[q9.b&&q9.b.bal,eb,quakeBudgetCost()]);
      var qk9=GAME.quakeTurn; GAME.quakeTurn=GAME.turn-3; var H=rbShortSecHTML(R); GAME.quakeTurn=qk9; ok(/Interest on the debt/.test(H)&&/loans against lost taxes stop/.test(H)&&/Covered by borrowing/.test(H)&&!badText.test(txt(H)),"the page on the shortfall reads badly: "+txt(H)); R.stat0=Object.assign({},st9); delete R.stat0.b; ok(!badText.test(txt(rbShortSecHTML(R))),"an older save's shortfall reads badly"); R.stat0=st9;
      GAME.scenLawOpen={}; delete CATALOG.recoverySurcharge; delete CATALOG.recoveryBudget; GAME.structuralDebt=RB_LAW_DEBT-1; scenLaws(); ok(!CATALOG.recoverySurcharge&&!CATALOG.recoveryBudget,"the two laws for the debt come before the debt"); GAME.structuralDebt=RB_LAW_DEBT; scenLaws(); ok(CATALOG.recoverySurcharge&&CATALOG.recoveryBudget,"the two laws for the debt never come");
      ok(billNeedsSuper(CATALOG.recoverySurcharge)&&!billNeedsSuper(CATALOG.recoveryBudget)&&coalRaises(CATALOG.recoverySurcharge)&&!coalRaises(CATALOG.recoveryBudget),"spending less is taken for a tax rise, or the surcharge is not"); ok(!/Recovery First/.test(untappedRevenueHTML())&&/Recovery Surcharge/.test(untappedRevenueHTML()),"the savings are listed as a tax");
      var b9=budgetBalance().balance; _applyEnact("recoverySurcharge"); _applyEnact("recoveryBudget"); ok(near(budgetBalance().balance-b9,2.3,0.05)&&/Surcharge expires/.test(rbShortAheadHTML(R))&&!/np_recovery/.test(rbShortWaysHTML(R,"np_")),"the two laws do not close what they say: "+(budgetBalance().balance-b9));
      GAME.turn+=12; scenLaws(); ok(!POLICIES.recoverySurcharge&&!POLICIES.recoveryBudget&&!CATALOG.recoverySurcharge&&scenLawSpent("recoveryBudget"),"the two laws outlast their three years"); GAME.turn-=12;
      ok(/The quake in the budget/.test(rbShortBudgetHTML())&&/data-rbsec="short"/.test(rbPageHTML()),"the shortfall is not on the budget page or the board");
      delete GAME.scenLawSpent.recoverySurcharge; delete GAME.scenLawSpent.recoveryBudget; GAME.scenLawOpen=JSON.parse(so9); GAME.enactedAt=JSON.parse(en9); R.loanY=ly9; GAME.structuralDebt=0; GAME.rainyDay=rb9; scenLaws(); }
    // ---- the recovery's laws end with it, on their own
    { var SP=JSON.stringify(GAME.scenLawSpent||{}), OP=JSON.stringify(GAME.scenLawOpen||{}), EA=JSON.stringify(GAME.enactedAt||{}), LR=GAME.lawsRun, tr9=GAME.turn, w9=[R.homes,R.bridges,R.hospitals,R.done,R.homeAt,R.left,R.perm], gg9=GAME.grudges.slice(), add=SCENARIOS.bigOne.laws.add, had=add.filter(function(i){ return POLICIES[i]; }).map(function(i){ return [i,POLICIES[i]]; }), rc9=GAME.repealCount||0;
      var on=function(i){ return !!POLICIES[i]; }, END=add.filter(function(i){ return SCEN_LAWS[i].ends; }), by=function(e){ return END.filter(function(i){ return SCEN_LAWS[i].ends===e; }); };
      add.forEach(function(i){ var D=SCEN_LAWS[i]; ok(i==="seismicCode"?!scenLawEndSay(D,i)&&/stays law after the rebuild/.test(D.desc):!!scenLawEndSay(D,i)&&/expires/.test(D.desc),"a recovery law needs repealing, or does not say when it ends: "+i); });
      R.done=null; R.homeAt=null; R.homes=R.bridges=R.hospitals=60; GAME.scenLawSpent={}; GAME.scenLawOpen={}; add.forEach(function(i){ GAME.scenLawOpen[i]=1; delete POLICIES[i]; }); scenLaws(); END.concat(["seismicCode"]).forEach(function(i){ _applyEnact(i); POLICIES[i].eff=1; }); scenLaws(); ok(END.every(on),"a recovery law ends before the recovery does");
      var pj9=rbProjNow; rbProjNow=function(){ return {done:GAME.turn+1}; }; var sh9=rbShortAheadHTML(R); rbProjNow=pj9; ok(/7 recovery laws end with it/.test(sh9),"the page on the budget does not see the laws ending: "+sh9.replace(/<[^>]*>/g,"|"));
      R.homes=R.bridges=R.hospitals=100; R.done=GAME.turn; R.left=60000; R.perm=5000; GAME.grudges=[]; scenLaws(); ok(!by("rebuild").some(on)&&!by("rebuild").some(function(i){ return CATALOG[i]; })&&by("home").every(on)&&on("retrofitProgram")&&on("seismicCode"),"the laws for the rebuild outlast it, or the others end with it");
      ok((GAME.repealCount||0)===rc9&&!GAME.grudges.some(function(g){ return /^v_/.test(g.target); })&&GAME.grudges.some(function(g){ return g.target==="m_homelessness"&&/winding down/.test(g.label)&&g.value<0; }),"a law that ends is treated as a repeal, or its work stops at once"); ok(/ expire now that the rebuild is finished/.test(GAME.log.join(" ")),"the log does not say the laws expired");
      var LT=rbLawsLeftText(); ok(/4 recovery laws are still at work/.test(LT)&&/expires in Q\d \d{4}/.test(LT)&&/home, or in Q\d/.test(LT)&&!/repeal/.test(LT)&&!badText.test(LT),"the board does not say when the last laws end: "+LT);
      GAME.turn=R.done+RB_LAW_HOME_MIN-1; R.left=20000; ok(!rbHomeNow(R),"the laws for the people away end within a year of the rebuild"); GAME.turn++; ok(rbHomeNow(R),"they never end"); R.left=90000; ok(!rbHomeNow(R),"they end with the people still away"); R.homeAt=GAME.turn; scenLaws(); ok(!by("home").some(on)&&on("retrofitProgram"),"the laws for the people away do not end once they are home");
      // the building code is permanent, and an ordinary law to look at once the rebuild is finished
      { var dn9=R.done, v9=currentView, dk9=detailKey, ring=function(i){ currentView="board"; detailKey=null; render(); var e=document.querySelector('#boardSvg [data-node="p_'+i+'"] .bn-ring'); return e?e.getAttribute("fill")+e.getAttribute("stroke"):"none"; };
        ok(!lawShade(POLICIES.seismicCode)&&lawShade(POLICIES.retrofitProgram)&&!fwInfo("p_seismicCode").scen&&fwInfo("p_retrofitProgram").scen,"the building code is still shaded after the rebuild, or the other laws are not"); var r1=ring("seismicCode"); ok(!/scen/.test(r1),"the building code is purple on the web after the rebuild: "+r1);
        var cs9=POLICIES.seismicCode; delete POLICIES.seismicCode; CATALOG.seismicCode=JSON.parse(JSON.stringify(SCEN_LAWS.seismicCode)); CATALOG.seismicCode._id="seismicCode"; ok(!polScenSets(["seismicCode"]).bigOne,"the building code is listed with the quake's laws after the rebuild"); R.done=null; ok(polScenSets(["seismicCode"]).bigOne===1&&lawShade(cs9)==="bigOne","the building code is not shaded during the rebuild"); R.done=dn9; delete CATALOG.seismicCode; POLICIES.seismicCode=cs9; currentView=v9; detailKey=dk9; }
      GAME.turn=R.done+RB_LAW_AFTER; ok(rbHomeNow(R),"they have no last day"); scenLaws(); ok(!on("retrofitProgram")&&on("seismicCode")&&!/recovery law/.test(rbLawsLeftText()),"the retrofits never finish, or the building code goes");
      ok(GAME.lawsRun.hostFund&&recordTimeline().some(function(e){ return /Passed: Host Counties Fund \(ended Q\d \d{4}\)/.test(e.text); }),"a law that ran its course is not on the record");
      add.forEach(function(i){ delete POLICIES[i]; }); had.forEach(function(h){ POLICIES[h[0]]=h[1]; }); GAME.scenLawSpent=JSON.parse(SP); GAME.scenLawOpen=JSON.parse(OP); GAME.enactedAt=JSON.parse(EA); GAME.lawsRun=LR; GAME.turn=tr9; R.homes=w9[0]; R.bridges=w9[1]; R.hospitals=w9[2]; R.done=w9[3]; R.homeAt=w9[4]; R.left=w9[5]; R.perm=w9[6]; GAME.grudges=gg9; scenLaws(); }
    R.loan=1; var f0=R.bill.fed; rbLoanSettle(0.6); ok(near(R.bill.fed-f0,0.6),"a forgiven loan is not Washington's share"); R.loan=lo;
    // the last cards: each comes due, every answer reads, and what it says it pays is what is paid
    setAll(100); R.done=10; GAME.activeSituations=Object.assign({},aS); delete GAME.activeSituations.cascadiaQuake; GAME.term=2; R.emergEnd=8; R.bill.work=20; GAME.structuralDebt=12; GAME.rainyDay=0;
    var due=function(id){ var c=RB_CARDS.find(function(c){ return c[0]===id; }); return !!(c&&(!c[2]||c[2]())); }; ok(due("rbTheirTurn")&&due("rbBillDue")&&due("rbLetter"),"a card of the last two years is not due"); GAME.term=1; ok(!due("rbLetter"),"the letter comes before the last term"); GAME.term=2;
    [["rbTheirTurn",3],["rbBillDue",4],["rbLetter",4]].forEach(function(c){ var D=DILEMMAS[c[0]]; ok(D.options.length===c[1]&&!badText.test(D.text()),c[0]+" reads badly: "+D.text());
      D.options.forEach(function(o,i){ var tx=typeof o.text==="function"?o.text():o.text, debt=GAME.structuralDebt, cap=GAME.capital=50, once=R.bill.once||0; ok(!badText.test(tx),c[0]+" "+i+" reads badly: "+tx);
        GAME.pendingDilemma=c[0]; resolveDilemma(i); var m=tx.match(/\$([\d.]+)B/), d=m?+m[1]:0, cm=tx.match(/\u25c8 (\d+)/), off=/off the debt/.test(tx);
        ok(near(GAME.structuralDebt-debt,off?-d:d)&&near(cap-GAME.capital,cm?+cm[1]:0)&&near((R.bill.once||0)-once,off?0:d),c[0]+" "+i+" does not do what it says: "+tx+" "+JSON.stringify([debt,GAME.structuralDebt,cap,GAME.capital,once,R.bill.once])); ok(GAME.rbChoices[c[0]]===o.label,c[0]+" is not in the record"); quiet(); }); });
    ok(R.letter===3&&RB_LETTERS.length===4,"the letter is not kept");
    // ---- a crisis whose numbers are back where they were goes on under its own name
    var hv=METRICS.homelessness.value, q0=GAME.quakeSits; GAME.activeSituations.homelessEmergency=true; GAME.quakeSits={homelessEmergency:true}; METRICS.homelessness.value=rbBefore("homelessness")+4; sitQuakeSettle(); ok(SITUATIONS.homelessEmergency.name==="Camps After the Quake","the quake lets go too early");
    METRICS.homelessness.value=rbBefore("homelessness")-1; R.homes=99; sitQuakeSettle(); ok(sitQuake("homelessEmergency"),"the quake lets go before the rebuild is finished"); R.homes=100; sitQuakeSettle(); ok(!sitQuake("homelessEmergency")&&SITUATIONS.homelessEmergency.name!=="Camps After the Quake"&&!rbSitOurs("homelessEmergency")&&/no longer the quake's doing/.test(GAME.log[GAME.log.length-1]),"a crisis back to normal is still the quake's");
    METRICS.homelessness.value=hv; GAME.quakeSits=q0; R.bill=B0; B0.t=0; R.homes=h9[0]; R.bridges=h9[1]; R.hospitals=h9[2]; R.done=dn; R.pkg=pk; GAME.structuralDebt=sd0; GAME.rainyDay=rd0; GAME.turn=tn0; GAME.activeSituations=aS; GAME.dilemmaDone=dd0; GAME.pendingDilemma=pd0; GAME.rbChoices=rc0; GAME.grudges=gr0; GAME.capital=cp0; GAME.opposition.momentum=mo0; R.letter=1; quiet(); }
  GAME.term=2; GAME.turn=30; document.documentElement.dataset.motion="reduce"; GAME._openDilemma=true; GAME.pendingDilemma=Object.keys(DILEMMAS)[0]; doTermLimitEnd(); ok(!GAME._openDilemma&&$("#dilemmaModal").classList.contains("hidden"),"a card opens over the last screen"); GAME.pendingDilemma=null; var ec=$("#electionCard"), tx=ec.textContent, hd=ec.querySelector(".re-head");
  ok(hd&&hd.textContent===rbVerdictText().head&&ec.querySelectorAll(".re-reg").length===4&&ec.querySelectorAll(".re-marks .rb-t").length===5&&ec.querySelectorAll("[data-rbfilm]").length===1&&hd.compareDocumentPosition(ec.querySelector(".eg-result"))&4,"the last screen does not open on Oregon");
  ok(!/NaN|undefined/.test(tx)&&!ec.querySelector(".rb-verdict")&&/verdict is above/.test(tx),"the last screen reads badly"); ok(ec.querySelectorAll(".re-bill .rb-t").length===4&&tx.indexOf(RB_LETTERS[1])>0,"the last screen does not say what it cost"); shut(); GAME.gameOver=false;
  if(window._elecKey){ document.removeEventListener("keydown",window._elecKey,true); window._elecKey=null; }
  localStorage.setItem("sc_scenario",""); bootWorld("liberal"); ok(rbNextCost()===0&&!rbNextOpens().length&&rbNextStart("metro","jobs")===false,"a game with no quake has plans"); localStorage.removeItem("sc_scenario");
 }catch(e){ out.push("ERR "+e.message+" "+(e.stack||"").split("\n")[1]); bad++; }
 out.push("rebuild-next checks: "+n+", problems: "+bad);
 out.push("errors: "+JSON.stringify(window.__terr||[]));
 var t=document.createElement("textarea"); t.id="__dom"; t.textContent=out.join("\n"); document.body.appendChild(t);
},3000);
