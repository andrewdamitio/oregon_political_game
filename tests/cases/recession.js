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
  start("deficit"); window.SANDBOX=true;
  var R=GAME.sr;
  ok(GAME.scenario==="deficit"&&R&&near(R.u0,METRICS.unemployment.value,0.05)&&R.met==null&&R.sessions===0&&/Your goal: unemployment below 6.5%/.test(GAME.log.join(" ")),"Severe Recession does not open with its goal");
  ok(CATALOG.srSurcharge&&CATALOG.srPublicWorks&&!CATALOG.termLimitRepeal&&CATALOG.srSurcharge.sunsetAfter===12&&CATALOG.srPublicWorks.sunsetAfter===8,"Severe Recession's two laws are not on offer, or the term-limit repeal is");
  ok(billNeedsSuper(CATALOG.srSurcharge)&&!billNeedsSuper(CATALOG.srPublicWorks),"the surcharge does not need three-fifths, or the public works do");
  // the board card
  currentView="board"; detailKey=null; render(); var bd=$("#main").textContent;
  ok($(".srdesk")&&/Bring Oregon back/.test(bd)&&/budget without federal money/.test(bd)&&/Special sessions/.test(bd)&&/The scenario ends as Q4 /.test(bd),"the Governing Board has no goal card for the recession");
  // ---- the scenario ends with the second term, whatever the switch or the amendment
  var t0=GAME.term, e0=GAME.enforceTermLimit;
  GAME.enforceTermLimit=false; GAME.term=1; var a1=termLimited(); GAME.term=2; var a2=termLimited();
  GAME.scenario="bigOne"; var b2=termLimited(); GAME.scenario="propOregon"; var p2=termLimited(); GAME.scenario="deficit";
  GAME.term=t0; GAME.enforceTermLimit=e0;
  ok(!a1&&a2&&b2&&!p2,"the scenarios do not end with the second term: "+[a1,a2,b2,p2]);
  ok(SCENARIOS.bigOne.laws.off.termLimitRepeal&&SCENARIOS.deficit.laws.off.termLimitRepeal,"the term-limit repeal is not off in both scenarios");
  // ---- the cards: the unemployment office as the first quarter ends, once
  GAME.pendingDilemma=null; GAME.turn=0; maybeFireDilemma();
  ok(GAME.pendingDilemma==="srClaims","the unemployment office card does not come as the first quarter ends: "+GAME.pendingDilemma);
  answer(2); ok(GAME.activeSituations.unemploymentSystemFailure&&GAME.srChoices&&GAME.srChoices.srClaims==="Let the backlog grow","letting the backlog grow does not start the meltdown");
  maybeFireDilemma(); ok(GAME.pendingDilemma!=="srClaims","the unemployment office card comes twice");
  delete GAME.activeSituations.unemploymentSystemFailure; GAME.pendingDilemma=null;
  window.SANDBOX=false; GAME.capital=50; var c0=GAME.capital; GAME.dilemmaDone.srClaims=null; GAME.turn=0; maybeFireDilemma(); answer(0); window.SANDBOX=true;
  ok(!GAME.activeSituations.unemploymentSystemFailure&&near(c0-GAME.capital,2,0.6),"hiring claims staff does not cost capital, or the meltdown starts anyway");
  // the stimulus as the second quarter ends: where it goes is the choice
  GAME.turn=1; GAME.lastDilemmaTurn=-9; maybeFireDilemma(); ok(GAME.pendingDilemma==="srStimulus","the stimulus card does not come as the second quarter ends: "+GAME.pendingDilemma);
  answer(1);
  ok(GAME.activeSituations.fedStimulus&&GAME.activeSituations.srProjects&&R.stim==="build"&&fedStimulusRevenue()===0&&!(revenueBySource().fedStimulus>0),"building projects does not keep the stimulus out of the budget");
  ok(SITUATIONS.srProjects.indicatorEffect.businessClimate===6&&sitSeverity("srProjects")>0.9&&SITUATIONS.srProjects.metricEffect.unemployment<0,"the projects do not lift the business climate");
  R.stim="bank"; ok(near(fedStimulusRevenue(),FED_STIMULUS/2),"a banked stimulus does not pay half into the budget");
  var rd=GAME.rainyDay||0; srTick(); ok(near((GAME.rainyDay||0)-rd,FED_STIMULUS/8,0.002),"a banked stimulus does not put half in the Rainy Day Fund");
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
  GAME.dilemmaDone.srReferral=null; GAME.pendingDilemma=null; GAME.lastDilemmaTurn=-9; GAME.turn=3; maybeFireDilemma();
  ok(GAME.pendingDilemma==="srSchools","the schools card does not come without a surcharge: "+GAME.pendingDilemma);
  var esf=GAME.eduStability||0; answer(0); ok((GAME.eduStability||0)<esf||esf<0.01,"backfilling the schools does not draw on the Education Stability Fund");
  // the recovery card once the recession is over
  GAME.pendingDilemma=null; GAME.lastDilemmaTurn=-9; GAME.turn=6; delete GAME.activeSituations.recession; srTick();
  ok(R.recEnd===6&&/The recession is over/.test(GAME.log.join(" ")),"the end of the recession is not noted");
  maybeFireDilemma(); ok(GAME.pendingDilemma==="srRecovery","the recovery card does not come when the recession ends: "+GAME.pendingDilemma);
  answer(1); ok(grudge("i_ruralAlienation","Salem sent the recovery money our way")&&GAME.srChoices.srRecovery==="Rural Oregon and the east","the recovery money does not go where it was sent");
  // ---- the forecast: a special session when the hole deepens by $1B, cooldown or not
  GAME.consolidation=null; GAME.pendingAusterity=null; GAME.lastAusterity=GAME.turn-1; R.landedFor=GAME.lastAusterity; R.landed=-1; GAME.lastBalance=-1.8;
  ok(!srForecastDue(),"the forecast calls a session before the hole has deepened by $1B");
  GAME.lastBalance=-2.3; ok(srForecastDue(),"the forecast does not call a session when the hole is $1.3B deeper");
  srForecastSession();
  ok(GAME.pendingAusterity&&GAME.pendingAusterity.special&&GAME.pendingAusterity.special.n===1&&R.sessions===1&&R.landed==null&&/special session 1/.test(GAME.log.join(" ")),"the forecast does not open a special session");
  drawAusterity(); ok(/Special session 1\./.test(($("#austerityCard")||{}).textContent||""),"the budget board does not say it is a special session");
  GAME.pendingAusterity=null; shut();
  GAME.consolidation={n:4,k:1}; srTick(); ok(R.landed==null,"the forecast is measured while a package is still landing"); GAME.consolidation=null;
  GAME.lastAusterity=GAME.turn; srTick(); ok(R.landed!=null&&R.landedFor===GAME.turn,"the forecast is not measured from where the last package landed");
  // ---- the goal pays once
  GAME.activeSituations.fedStimulus=false; delete GAME.activeSituations.fedStimulus;
  METRICS.unemployment.value=8; GAME.lastBalance=0.4; srTick(); ok(R.met==null,"the goal is met with unemployment at 8%");
  METRICS.unemployment.value=5.9; GAME.lastBalance=-0.2; srTick(); ok(R.met==null,"the goal is met with the budget short");
  var ms=GAME.mandateShock||0; GAME.capital=50; GAME.lastBalance=0.3; GAME.lastDilemmaResult=null; srTick();
  ok(R.met===GAME.turn&&near((GAME.mandateShock||0)-ms,SR_GOAL_MANDATE)&&GAME.capital===50+SR_GOAL_CAPITAL&&GAME.lastDilemmaResult&&GAME.lastDilemmaResult.title==="Oregon Is Back","meeting the goal does not pay");
  srTick(); ok(GAME.capital===50+SR_GOAL_CAPITAL,"the goal pays twice");
  render(); ok(/Goal met in/.test($("#main").textContent),"the board does not say the goal was met");
  ok(/The governor who brought Oregon back/.test(srVerdict())&&/Oregon was brought back/.test(srElectionHTML())&&/Bring Oregon back/.test(srRecordHTML("end"))&&/The choices you made/.test(srRecordHTML("end")),"the record does not judge the recession");
  METRICS.unemployment.value=7.5; ok(/A recovery that slipped away/.test(srVerdict()),"a recovery that slipped is not called one");
  currentView="record"; render(); ok(/Bring Oregon back/.test($("#main").textContent),"Your Record has no recession section"); currentView="board";
  // ---- the end of the second term is the end of the scenario
  GAME.term=2; GAME.turn=2*GAME.termLengthTurns-2; window.SANDBOX=false; shut();
  doTermLimitEnd(); var ec=$("#electionCard")||$("#electionModal"); var et=ec?ec.textContent:"";
  ok(/Severe Recession ends with your second term/.test(et)&&/Bring Oregon back/.test(et)&&/A recovery that slipped away/.test(et)&&/New Game/.test(et)&&!/Begin Next Term/.test(et),"the last night does not end the scenario with its verdict: "+et.slice(0,200));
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
