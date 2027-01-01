// Severe Recession: its goal (unemployment below 6.5% and a budget that
// balances without federal money) pays once and is tracked on the Governing
// Board, its four cards come on a schedule and each once, the stimulus goes
// where the player sends it and ends on a cliff, its two laws expire after
// their years, the voters can repeal the surcharge and bring automatic cuts,
// the forecast calls special sessions, and both it and After the Big One end
// with the second term on a screen that judges them.
window.addEventListener("error",function(e){ window.__terr=(window.__terr||[]).concat(e.message+" @"+e.lineno); });
setTimeout(function(){ var out=[], bad=0, n=0;
 var ok=function(x,why){ n++; if(!x){ bad++; out.push("BAD "+why); } };
 var $=function(s){ return document.querySelector(s); };
 var near=function(a,b,e){ return Math.abs(a-b)<(e||0.011); };
 var shut=function(){ document.querySelectorAll(".modal").forEach(function(m){ if(m.id!=="titleModal")m.classList.add("hidden"); }); };
 var start=function(k){ shut(); titleScreen("home"); $('[data-title="scen"]').click(); $('#titlePage [data-tscen="'+k+'"]').click();
   $('#titlePage [data-spart="liberal"]').click(); $('#titlePage [data-smand="majority"]').click(); $('#titlePage [data-tsplay]').click(); shut(); };
 var answer=function(i){ resolveDilemma(i); GAME.pendingDilemma=null; GAME.lastDilemmaResult=null; GAME.splashNext=null; };
 var grudge=function(t,why){ return GAME.grudges.some(function(g){ return g.target===t&&g.label===why; }); };
 try{
  SCENARIOS.deficit.locked=false;   // closed to players for now, and still kept working
  start("deficit"); window.SANDBOX=true;
  var R=GAME.sr;
  ok(GAME.scenario==="deficit"&&R&&near(R.u0,METRICS.unemployment.value,0.05)&&R.met==null&&R.sessions===0&&/Your goal: unemployment below 6.5% for a full year/.test(GAME.log.join(" ")),"Severe Recession does not open with its goal");
  ok(CATALOG.srSurcharge&&CATALOG.srPublicWorks&&!CATALOG.termLimitRepeal&&CATALOG.srSurcharge.sunsetAfter===12&&CATALOG.srPublicWorks.sunsetAfter===8,"Severe Recession's two laws are not on offer, or the term-limit repeal is");
  ok(billNeedsSuper(CATALOG.srSurcharge)&&!billNeedsSuper(CATALOG.srPublicWorks),"the surcharge does not need three-fifths, or the public works do");
  // the board card
  currentView="board"; detailKey=null; render(); var bd=$("#main").textContent;
  ok($(".srdesk")&&/Bring Oregon back/.test(bd)&&/budget without federal money/.test(bd)&&/Special sessions/.test(bd)&&/The scenario ends as Q4 /.test(bd),"the Governing Board has no goal card for the recession");
  // ---- the recession: one, ending six months to about a year before the vote, as the board forecasts
  var vote=GAME.termLengthTurns-1;
  ok(SR_REC_MIN-1>=vote-5&&SR_REC_MAX-1<=vote-3&&eventLength(SITUATIONS.recession)===R.recLen&&bd.indexOf("Recession forecast to end in "+turnLabel(R.recLen-1))>=0,"the recession does not end before the re-election vote, or the board does not say when: "+R.recLen);
  var ev=EVENT_POOL.find(function(e){ return e.id==="recession"; }), nc=GAME.natCycle; GAME.natCycle=-0.9; var g1=ev.gate(); GAME.scenario=""; var g2=ev.gate(); GAME.scenario="deficit"; GAME.natCycle=nc; ok(!g1&&g2,"a second national recession can come in Severe Recession, or none in any other game");
  // ---- the scenario ends with the second term, whatever the switch or the amendment
  var t0=GAME.term, e0=GAME.enforceTermLimit;
  GAME.enforceTermLimit=false; GAME.term=1; var a1=termLimited(); GAME.term=2; var a2=termLimited();
  GAME.scenario="bigOne"; var b2=termLimited(); GAME.scenario="propOregon"; var p2=termLimited(); GAME.scenario="deficit";
  GAME.term=t0; GAME.enforceTermLimit=e0;
  ok(!a1&&a2&&b2&&!p2,"the scenarios do not end with the second term: "+[a1,a2,b2,p2]);
  ok(SCENARIOS.bigOne.laws.off.termLimitRepeal&&SCENARIOS.deficit.laws.off.termLimitRepeal,"the term-limit repeal is not off in both scenarios");
  // ---- the cards: the unemployment office as the first quarter ends, once
  GAME.pendingDilemma=null; GAME.turn=0; maybeFireDilemma();
  ok(GAME.pendingDilemma==="srProtect","the reserves' card does not come as the first quarter ends: "+GAME.pendingDilemma);
  ok(DILEMMAS.srProtect.options.every(function(o){ return o.text().length>100&&!/NaN|undefined|  /.test(o.text()); })&&/one thing/.test(DILEMMAS.srProtect.text()),"the reserves' card reads badly");
  window.SANDBOX=false; GAME.capital=50; answer(1); window.SANDBOX=true; ok(R.protect==="health"&&GAME.capital===50&&srProtectOn()==="health","the reserves' card does not protect what was chosen");
  GAME.pendingDilemma=null; GAME.turn=1; maybeFireDilemma();
  ok(GAME.pendingDilemma==="srClaims","the unemployment office card does not come as the second quarter ends: "+GAME.pendingDilemma);
  answer(2); ok(GAME.activeSituations.unemploymentSystemFailure&&GAME.srChoices&&GAME.srChoices.srClaims==="Let the backlog grow","letting the backlog grow does not start the meltdown");
  maybeFireDilemma(); ok(GAME.pendingDilemma!=="srClaims","the unemployment office card comes twice");
  delete GAME.activeSituations.unemploymentSystemFailure; GAME.pendingDilemma=null;
  window.SANDBOX=false; GAME.capital=50; var c0=GAME.capital; GAME.dilemmaDone.srClaims=null; GAME.turn=1; maybeFireDilemma(); answer(0); window.SANDBOX=true;
  ok(!GAME.activeSituations.unemploymentSystemFailure&&near(c0-GAME.capital,2,0.6),"hiring claims staff does not cost capital, or the meltdown starts anyway");
  // the stimulus as the third quarter ends: where it goes is the choice
  GAME.turn=2; GAME.lastDilemmaTurn=-9; maybeFireDilemma(); ok(GAME.pendingDilemma==="srStimulus","the stimulus card does not come as the third quarter ends: "+GAME.pendingDilemma);
  answer(1);
  ok(GAME.activeSituations.fedStimulus&&GAME.activeSituations.srProjects&&R.stim==="build"&&fedStimulusRevenue()===0&&!(revenueBySource().fedStimulus>0),"building projects does not keep the stimulus out of the budget");
  ok(SITUATIONS.srProjects.indicatorEffect.businessClimate===6&&sitSeverity("srProjects")>0.9&&SITUATIONS.srProjects.metricEffect.unemployment<0,"the projects do not lift the business climate");
  R.stim="bank"; ok(near(fedStimulusRevenue(),FED_STIMULUS/2),"a banked stimulus does not pay half into the budget");
  var rd=GAME.rainyDay||0; srTick(); ok(near((GAME.rainyDay||0)-rd,FED_STIMULUS/8-SR_PROTECT_COST/4,0.002),"a banked stimulus does not put half in the Rainy Day Fund");
  R.stim="fill"; ok(near(fedStimulusRevenue(),FED_STIMULUS)&&near(srOwnBalance(),GAME.lastBalance-FED_STIMULUS),"the goal counts the federal money");
  // the cliff, and what the projects leave
  GAME.lastDilemmaResult=null; GAME.splashNext=null; endSituation("fedStimulus");
  ok(GAME.lastDilemmaResult&&GAME.lastDilemmaResult.title==="The Stimulus Runs Out"&&/stimulus has run out/.test(GAME.log.join(" ")),"the stimulus does not end on a cliff");
  GAME.lastDilemmaResult=null; endSituation("srProjects");
  ok(grudge("i_businessClimate","Stimulus projects finished")&&GAME.sitAfter&&GAME.sitAfter.srProjects,"the projects leave nothing behind");
  // ---- the laws with a fixed life
  _applyEnact("srPublicWorks"); var debt=GAME.structuralDebt||0; GAME.turn=4; GAME.enactedAt.srPublicWorks=GAME.turn-2; POLICIES.srPublicWorks.eff=1; srTick();
  ok(POLICIES.srPublicWorks&&GAME.structuralDebt>debt+0.05,"Accelerated Public Works is not borrowed");
  GAME.enactedAt.srPublicWorks=GAME.turn-8; scenLawSitSync();
  ok(!POLICIES.srPublicWorks&&scenLawSpent("srPublicWorks")&&!CATALOG.srPublicWorks&&/Accelerated Public Works expires/.test(GAME.log.join(" "))&&grudge("i_businessClimate","Two years of public works finished")&&grudge("i_businessClimate","Accelerated Public Works winding down"),"Accelerated Public Works does not end after two years and wind down");
  scenLaws(); ok(!CATALOG.srPublicWorks,"a law that has run its years comes back on offer");
  // ---- the surcharge goes to the voters, and a no brings automatic cuts
  _applyEnact("srSurcharge"); GAME.enactedAt.srSurcharge=1; GAME.turn=3; GAME.pendingDilemma=null; GAME.lastDilemmaTurn=-9; maybeFireDilemma();
  ok(GAME.pendingDilemma==="srReferral","the surcharge is not referred to the voters: "+GAME.pendingDilemma);
  answer(1); ok(R.refVote&&R.refVote.t===GAME.turn&&srLaw("srSurcharge"),"the referral is not held as the quarter ends");
  var oa=overallApproval; overallApproval=function(){ return 5; };
  var fund={}; AUSTERITY_LINES.forEach(function(L){ if(L.kind==="agency"&&AGENCIES[L.id])fund[L.id]=AGENCIES[L.id].funding; });
  GAME.lastDilemmaResult=null; srTick(); overallApproval=oa;
  var cutSome=Object.keys(fund).some(function(id){ return AGENCIES[id].funding<fund[id]-0.001; });
  ok(R.referral&&R.referral.pass===false&&!srLaw("srSurcharge")&&scenLawSpent("srSurcharge")&&cutSome&&/automatic cuts/.test(GAME.log.join(" "))&&GAME.lastDilemmaResult&&/Repeal the Surcharge/.test(GAME.lastDilemmaResult.title),"a failed referral does not repeal the surcharge and cut the agencies");
  // once the referral has come the schools card does not; without the surcharge it comes as the fourth quarter ends
  GAME.pendingDilemma=null; GAME.lastDilemmaTurn=-9; GAME.turn=3; maybeFireDilemma(); ok(GAME.pendingDilemma!=="srSchools","the schools card comes after the referral");
  GAME.dilemmaDone.srReferral=null; GAME.pendingDilemma=null; GAME.lastDilemmaTurn=-9; GAME.turn=3; maybeFireDilemma(); ok(GAME.pendingDilemma!=="srSchools","the schools card comes before any session has cut anything");
  R.sessions=1; GAME.dilemmaDone.srReferral=null; GAME.pendingDilemma=null; GAME.lastDilemmaTurn=-9; GAME.turn=3; maybeFireDilemma();
  ok(GAME.pendingDilemma==="srSchools","the schools card does not come without a surcharge: "+GAME.pendingDilemma);
  var esf=GAME.eduStability||0; answer(0); ok((GAME.eduStability||0)<esf||esf<0.01,"backfilling the schools does not draw on the Education Stability Fund");
  // the recovery card once the recession is over
  GAME.pendingDilemma=null; GAME.lastDilemmaTurn=-9; GAME.turn=6; delete GAME.activeSituations.recession; srTick();
  ok(R.recEnd===6&&/The recession is over/.test(GAME.log.join(" ")),"the end of the recession is not noted"); ok(GAME.activeSituations.srRebound&&SITUATIONS.srRebound.metricEffect.unemployment<0&&/./.test(SITUATIONS.srRebound.card),"no recovery follows the recession");
  maybeFireDilemma(); ok(GAME.pendingDilemma==="srRecovery","the recovery card does not come when the recession ends: "+GAME.pendingDilemma);
  answer(1); ok(grudge("i_ruralAlienation","Salem sent the recovery money our way")&&GAME.srChoices.srRecovery==="Rural Oregon and the east","the recovery money does not go where it was sent");
  // ---- what the reserves protect: paid from the fund, holds its statistics up, and ends with it
  GAME.grudges=[]; GAME.capital=20; GAME.turn=6; R.protect=null; R.protectT=null; GAME.rainyDay=3; ok(srProtectSet("jobs")&&GAME.capital===20&&srProtectSet("schools")&&GAME.capital===20,"the first choice, or changing it the same quarter, costs capital");
  GAME.turn=7; window.SANDBOX=false; ok(srProtectSet("jobs")&&GAME.capital===20-SR_PROTECT_SWITCH,"changing what the reserves protect is free"); GAME.turn=8; GAME.capital=1; ok(!srProtectSet("health")&&R.protect==="jobs","it can be changed with no capital"); GAME.capital=50;
  srProtectTick(); ok(near(GAME.rainyDay,3-SR_PROTECT_COST/4)&&grudge("m_unemployment","The reserves protect jobs")&&grudge("v_blueCollar","The reserves protect jobs"),"protecting jobs does not cost the fund or help jobs");
  GAME.activeSituations.recession=true; GAME.grudges=[]; var j1=srJobsLost(1,0); R.protect="schools"; ok(near(srJobsLost(1,0),SR_CUT_JOBS)&&near(j1,SR_CUT_JOBS/2)&&srJobsLost(0,1)<srJobsLost(1,0),"protecting jobs does not halve what cuts cost"); delete GAME.activeSituations.recession; ok(srJobsLost(1,0)===0,"cuts cost jobs after the recession"); GAME.activeSituations.recession=true;
  ok(!srSessionList().some(function(m){ return m.id==="schools"; }),"the schools are on the table while the reserves protect them"); GAME.rainyDay=0; srProtectTick(); ok(!srProtectOn()&&R.spent===8&&srSessionList().some(function(m){ return m.id==="schools"; }),"the protection outlives the fund");
  // ---- the sessions: none while the reserves last, one when they run low, and one you call
  GAME.pendingAusterity=null; GAME.consolidation=null; GAME.lastAusterity=-99; R.lastSession=null; R.sessions=0; R.recEnd=null; R.used=null; R.late=null; R.log=[]; GAME.lastBalance=-4; GAME.rainyDay=3;
  ok(near(srReservesLast(),3/((4+SR_PROTECT_COST)/4))&&!srReservesLow()&&!srSessionDue()&&srCanCall(),"the legislature comes back while the reserves last");
  currentView="board"; detailKey=null; render(); ok(document.querySelectorAll("[data-srprot]").length===3&&$("[data-srcall]")&&/The reserves last about/.test($(".srdesk").textContent)&&!/NaN|undefined/.test($(".srdesk").innerHTML),"the board does not say how long the reserves last, or offer the call");
  $('[data-srprot="health"]').click(); ok(R.protect==="health"&&currentView==="board"&&!detailKey,"a click on the board does not change what the reserves protect");
  $("[data-srcall]").click(); var A=GAME.pendingAusterity; ok(A&&A.sr&&A.called&&!$("#austerityModal").classList.contains("hidden")&&$("#srNot")&&$("#srGo").disabled&&!detailKey,"calling the legislature does not open a session");
  $("#srNot").click(); ok(!GAME.pendingAusterity&&$("#austerityModal").classList.contains("hidden")&&!(R.sessions>0),"sending them home does not close the session");
  GAME.rainyDay=0.9; ok(srReservesLow()&&srSessionDue(),"the legislature does not come back when the reserves run low"); GAME.turn=9; GAME.lastAusterity=9; ok(!srSessionDue(),"two sessions in a row"); GAME.turn=10; ok(srSessionDue(),"no second session two quarters on");
  R.recEnd=2; ok(!srSessionDue(),"sessions keep coming every two quarters long after the recession"); GAME.turn=12; ok(srSessionDue(),"no yearly session after the recession"); R.recEnd=null;
  srSessionOpen(); A=GAME.pendingAusterity; ok(A&&!A.called&&near(A.target,clamp(4*SR_ASK,SR_ASK_MIN,SR_ASK_MAX))&&/called into special session/.test(GAME.log.join(" ")),"the session asks for the wrong amount: "+(A&&A.target)); drawAusterity();
  var ms0=document.querySelectorAll("[data-srm]").length; ok(ms0>=7&&!$("#srNot")&&$("#srGo").disabled&&!$('[data-srm="health"]')&&!/NaN|undefined|s voters/.test($("#austerityCard").textContent),"the session's list is wrong: "+ms0+" "+$("#austerityCard").textContent.slice(0,600));
  $('[data-srm="sin"]').click(); ok($("#srGo").disabled,"a session passes short of what it needs"); ["schools","top"].forEach(function(k){ $('[data-srm="'+k+'"]').click(); }); ok(!$("#srGo").disabled&&A.pick.length===3,"enough measures do not pass: "+srSessionSum(A.pick).all+" of "+A.target);
  $('[data-srm="late"]').click(); var sum=srSessionSum(A.pick), b0=budgetBalance().balance, ssf=POLICIES.stateSchoolFund, k0=ssf.mechanic==="intensity"?"intensity":"value", v0=ssf[k0], md0=GAME.mandateShock||0; GAME.grudges=[]; $("#srGo").click();
  ok(near(budgetBalance().balance-b0,sum.all,0.06)&&near(ssf[k0],v0*0.91,0.004),"a session does not find what it says: "+(budgetBalance().balance-b0)+" of "+sum.all); ok(R.sessions===1&&R.lastSession===12&&!GAME.pendingAusterity&&!GAME.consolidation&&R.log[0].ids.length===4&&near((GAME.mandateShock||0)-md0,-1),"a session is not recorded");
  ok(grudge("m_unemployment","Cuts and taxes during the recession")&&GAME.grudges.some(function(g){ return g.target==="v_parents"; }),"a session's cuts cost no jobs or tempers"); ok(!srSessionList().some(function(m){ return m.id==="sin"||m.id==="late"; }),"a tax that can rise once is offered again, or bills are put off twice");
  // the bills put off come due, and waiting makes the hole bigger
  var bf=GAME.budgetFwd; GAME.turn=15; GAME.lastBalance=-4; srBudgetTick(); ok(!R.late&&near(bf-GAME.budgetFwd,SR_LATE_BACK),"the bills put off do not come due: "+(GAME.budgetFwd-bf)); bf=GAME.budgetFwd; GAME.turn=16; srBudgetTick(); ok(near(bf-GAME.budgetFwd,SR_WAIT),"waiting costs nothing"); R.lastSession=15; bf=GAME.budgetFwd; srBudgetTick(); ok(near(GAME.budgetFwd,bf),"the hole grows after a session");
  ok(/What the reserves protected/.test(srRecordHTML("end"))&&/Cut the State School Fund/.test(srRecordHTML("end")),"the record leaves out the sessions"); GAME.turn=8; shut(); window.SANDBOX=true;
  // ---- the goal pays once
  GAME.activeSituations.fedStimulus=false; delete GAME.activeSituations.fedStimulus;
  METRICS.unemployment.value=8; GAME.lastBalance=0.4; srTick(); ok(R.met==null,"the goal is met with unemployment at 8%");
  METRICS.unemployment.value=5.9; GAME.lastBalance=-0.2; srTick(); ok(R.met==null,"the goal is met with the budget short");
  var ms=GAME.mandateShock||0; GAME.capital=50; GAME.lastBalance=0.3; GAME.lastDilemmaResult=null; R.run=SR_GOAL_RUN-2; srTick(); ok(R.met==null&&R.run===SR_GOAL_RUN-1,"the goal is met before unemployment has been down for a year");
  METRICS.unemployment.value=7; srTick(); ok(R.run===0,"a quarter above the goal does not start the year again"); METRICS.unemployment.value=5.9; R.run=SR_GOAL_RUN-1; GAME.mandateShock=ms; GAME.capital=50; GAME.lastDilemmaResult=null; srTick();
  ok(R.met===GAME.turn&&near((GAME.mandateShock||0)-ms,SR_GOAL_MANDATE)&&GAME.capital===50+SR_GOAL_CAPITAL&&GAME.lastDilemmaResult&&GAME.lastDilemmaResult.title==="Oregon Is Back","meeting the goal does not pay");
  srTick(); ok(GAME.capital===50+SR_GOAL_CAPITAL,"the goal pays twice");
  render(); ok(/Goal met in/.test($("#main").textContent),"the board does not say the goal was met");
  ok(/The governor who brought Oregon back/.test(srVerdict())&&/Oregon was brought back/.test(srElectionHTML())&&/Bring Oregon back/.test(srRecordHTML("end"))&&/The choices you made/.test(srRecordHTML("end")),"the record does not judge the recession");
  METRICS.unemployment.value=7.5; ok(/A recovery that slipped away/.test(srVerdict()),"a recovery that slipped is not called one");
  currentView="record"; render(); ok(/Bring Oregon back/.test($("#main").textContent),"Your Record has no recession section"); currentView="board";
  // ---- the end of the second term is the end of the scenario
  GAME.term=2; GAME.turn=2*GAME.termLengthTurns-2; window.SANDBOX=false; shut();
  R.hist=[]; for(var q=0;q<=30;q++)R.hist.push({t:q,u:q<12?7+q*0.35:Math.max(5.5,11-(q-12)*0.4),b:-5+q*0.15}); R.recEnd=11; GAME.turn=2*GAME.termLengthTurns-2;
  doTermLimitEnd(); var ec=$("#electionCard")||$("#electionModal"); var et=ec?ec.textContent:"";
  var hd=ec.querySelector(".re-head"), TL=[].map.call(ec.querySelectorAll(".sr-turns li"),function(x){ return x.textContent; }).join("|");
  ok(hd&&hd.textContent===srVerdictText().head&&et.indexOf(hd.textContent)<et.indexOf("The vote for your successor")&&et.indexOf("The vote for your successor")<et.indexOf("OPEN-SEAT")&&/verdict is above/.test(et)&&et.split(srVerdictText().head).length===2&&!/NaN|undefined/.test(ec.innerHTML),"the ending does not put Oregon before the vote, or says its verdict twice: "+et.slice(0,300));
  ok(ec.querySelectorAll(".sr-two .rw svg").length===2&&ec.querySelectorAll(".srw-rec").length===2&&ec.querySelectorAll(".srw-v").length===2&&/You were re-elected/.test(TL)&&/The recession ended/.test(TL)&&/worst, 10.\d%|worst, 11.0%/.test(TL)&&ec.querySelectorAll(".re-reg").length===4,"the ending's charts or turning points are missing: "+TL);
  GAME.gameOver=true; ok(/Severe Recession: /.test(runSummaryText(ec)),"the shared summary leaves out the verdict"); GAME.gameOver=false; ok(/<svg/.test(srRecordHTML("now"))&&!/<svg viewBox/.test(srRecordHTML("ended")),"Your Record has no charts, or the ending repeats them");
  ok(/Severe Recession ends with your second term/.test(et)&&/Bring Oregon back/.test(et)&&/New Game/.test(et)&&!/Begin Next Term/.test(et),"the last night does not end the scenario with its verdict: "+et.slice(0,200));
  shut();
  // ---- After the Big One says it too
  start("bigOne");
  ok(!CATALOG.termLimitRepeal&&/ends with your second term/.test(SCENARIOS.bigOne.blurb)&&scenEnds()&&!srOn()&&srDeskHTML()===""&&srRecordHTML("end")==="","After the Big One does not end with its second term, or shows the recession's record");
  // ---- the regular game is untouched
  shut(); titleScreen("home"); $('[data-title="new"]').click(); shut();
  ok(GAME.scenario===""&&!scenEnds()&&!GAME.sr&&srDeskHTML()==="","the regular game ends with its second term or has a recession goal");
 }catch(e){ out.push("ERR "+e.message+" "+(e.stack||"").split("\n")[1]); bad++; }
 out.push("recession checks: "+n+", problems: "+bad);
 out.push("errors: "+JSON.stringify(window.__terr||[]));
 var t=document.createElement("textarea"); t.id="__dom"; t.textContent=out.join("\n"); document.body.appendChild(t);
},3000);
