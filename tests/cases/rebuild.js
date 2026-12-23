// After the Big One's rebuild: it starts with the quake, three tracks climb
// each quarter at the pace set on the Governing Board, the pace is a budget
// line Washington pays half of while the disaster declaration lasts, the
// quake bites less the more is rebuilt and ends when the rebuild averages
// three-quarters, the goal pays once, the four cards come on a schedule and
// never on a roll, and the regular game's quake is left as it was.
window.addEventListener("error",function(e){ window.__terr=(window.__terr||[]).concat(e.message+" @"+e.lineno); });
setTimeout(function(){ var out=[], bad=0, n=0;
 var ok=function(x,why){ n++; if(!x){ bad++; out.push("BAD "+why); } };
 var $=function(s){ return document.querySelector(s); };
 var near=function(a,b,e){ return Math.abs(a-b)<(e||0.011); };
 var shut=function(){ document.querySelectorAll(".modal").forEach(function(m){ if(m.id!=="titleModal")m.classList.add("hidden"); }); };
 try{
  shut(); titleScreen("home"); $('[data-title="scen"]').click(); $('#titlePage [data-tscen="bigOne"]').click();
  $('#titlePage [data-spart="liberal"]').click(); $('#titlePage [data-smand="majority"]').click(); $('#titlePage [data-tsplay]').click(); shut();
  ok(GAME.scenario==="bigOne"&&!GAME.rebuild&&!(spendingByArea().rebuild>0),"the rebuild starts before the quake");
  ok(/rebuild of homes, bridges and roads, and hospitals/.test(SCENARIOS.bigOne.blurb),"the scenario page does not describe the rebuild");
  // its own laws, and the laws it takes off the table
  ok(CATALOG.cascadiaAuthority&&CATALOG.rebuildBonds&&CATALOG.cascadiaAuthority.scen==="bigOne"&&!CATALOG.highSpeedRail&&!CATALOG.jordanCoveLNG,"After the Big One does not have its own laws: "+[!!CATALOG.cascadiaAuthority,!!CATALOG.rebuildBonds,!!CATALOG.highSpeedRail,!!CATALOG.jordanCoveLNG].join(" "));
  currentView="policies"; detailKey=null; GAME.polSearch=""; GAME.openPolSections={}; for(var sk in SECTIONS)GAME.openPolSections[sk]=true; render();
  var mt=document.getElementById("main").textContent;
  ok(/Only in After the Big One/.test(mt)&&/Cascadia Rebuilding Authority/.test(mt)&&!/High Speed Rail/.test(mt),"New Policies does not show the scenario laws, or shows the ones taken off: "+[/Only in After/.test(mt),/Cascadia Rebuilding Authority/.test(mt),/High Speed Rail/.test(mt),mt.length].join(" "));
  var sp=scenPageHTML("bigOne"); ok(/Laws only in this scenario/.test(sp)&&/Cascadia Recovery Bonds/.test(sp)&&/Laws not on offer/.test(sp)&&/High Speed Rail/.test(sp)&&/tsunami zone/.test(sp),"the scenario page does not list its laws");
  ok(scenLawsHTML("deficit")==="","a scenario without laws of its own lists some");
  ["cascadiaAuthority","rebuildBonds"].forEach(function(id){ detailKey="p_"+id; currentView="detail"; render(); ok(/Cascadia/.test(document.getElementById("main").textContent),"the page for "+id+" does not render"); });
  currentView="board"; detailKey=null; render();
  ok(!CATALOG.cascadiaPrep&&/Retrofits take years/.test(sp),"the Preparedness Act is still on offer after the Big One");
  // the quake is the crisis: the distractions are left out, and cannot begin
  ok(!GAME.activeSituations.nonprofitComplex&&!GAME.activeSituations.addictionCrisis&&!GAME.activeSituations.doomLoop&&!GAME.activeSituations.oregonBrand&&GAME.activeSituations.homelessEmergency&&GAME.activeSituations.housingShortage,"After the Big One starts with the crises it leaves out: "+Object.keys(GAME.activeSituations).join(","));
  startSituation("doomLoop"); startSituation("nonprofitComplex"); ok(!GAME.activeSituations.doomLoop&&!GAME.activeSituations.nonprofitComplex,"a crisis left out can still begin");
  ok(/Crises left out/.test(sp)&&/Nonprofit Industrial Complex/.test(sp)&&/calmer year/.test(sp),"the scenario page does not list the crises left out");
  // and the quake is worse, to make up for them
  ok(quakeScenX()===QUAKE_BIGONE_X&&QUAKE_BIGONE_X>1&&near(sitMitigation("cascadiaQuake"),QUAKE_BIGONE_X),"After the Big One's quake is no worse than the regular game's");
  var hm0=honeymoonLift(); ok(hm0>0,"a new governor has no honeymoon before the quake");
  GAME.capital=50; GAME.mandateShock=0;
  GAME.turn=0; rollEvents(); GAME.turn=1; rollEvents();
  var R=GAME.rebuild;
  // extraordinary politics: capital, a lift to the mandate, and an opposition ready to work with you
  ok(GAME.activeSituations.quakeRally&&eventLength(SITUATIONS.quakeRally)===RALLY_LEN&&rallyStrength()===1&&GAME.capital>50&&GAME.mandateShock>0,"the quake does not bring extraordinary politics: capital "+GAME.capital+" mandate "+GAME.mandateShock);
  // the honeymoon ends with the quake, and the voters' rally lift drains fast
  GAME.turn=2; ok(honeymoonLift()===0,"the honeymoon outlasts the quake"); GAME.turn=1;
  var lift=GAME.grudges.filter(function(g){ return g.target==="v_moderate"&&g.label===RALLY_LABEL; });
  ok(lift.length===1&&near(lift[0].value,RALLY_LIFT0)&&lift[0].decay===RALLY_LIFT_DECAY&&RALLY_LIFT_DECAY<=0.6,"the voters' rally lift is not a big lift that drains fast: "+JSON.stringify(lift));
  rallyTick(); ok(GAME.grudges.filter(function(g){ return g.target==="v_moderate"&&g.label===RALLY_LABEL; }).length===1&&near(lift[0].value,RALLY_LIFT0),"the voters' rally lift is topped up");
  ok(rallyCapital()===RALLY_CAP&&near(rallyEase("rebuildBonds"),RALLY_EASE)&&near(rallyEase("taxCut"),RALLY_EASE*RALLY_EASE_OTHER)&&rallyEase("taxCut")>0,"the rally does not pay capital or ease the floor");
  ok(walkoutTrigger("right")===false&&walkoutTrigger("left")===false,"a caucus can walk out during extraordinary politics");
  var oppIncl=function(id){ var w=whipCount(id,"enact",1,0,true), s=0; [w.house,w.senate].forEach(function(C){ C.members.forEach(function(m){ if(!m.mine)s+=m.incl; }); }); return s; };
  var withR=oppIncl("cascadiaAuthority"); GAME.activeSituations.quakeRally=false; var noR=oppIncl("cascadiaAuthority"); GAME.activeSituations.quakeRally=true;
  ok(withR>noR+10,"the opposition is no readier to vote for a rebuilding law: "+withR.toFixed(1)+" against "+noR.toFixed(1));
  var oq=GAME.situationAge.quakeRally; GAME.situationAge.quakeRally=4; ok(near(rallyStrength(),0.625,0.001),"the rally does not fade: "+rallyStrength()); GAME.situationAge.quakeRally=oq;
  ok(sitTag(SITUATIONS.quakeRally)==="Rally"&&/opposition votes with you/.test(sitCardLine("quakeRally")),"the rally is not labeled as one");
  GAME.rebuild.powers=true; ok(near(rbPowersX(),1.12),"emergency powers do not speed the rebuild"); GAME.rebuild.powers=false;
  ok(R&&R.homes===0&&R.bridges===0&&R.pace==="steady"&&rbDisplaced()===180000&&GAME.quakeTurn===1&&R.t0===1,"the rebuild does not start with the quake: "+JSON.stringify(R));
  rollScenarioBeats(); ok(R.homes===0,"the rebuild counts the quarter the quake struck");
  ok(near(spendingByArea().rebuild,1.5)&&rbFedMatch()===0,"the steady pace is not $1.5B a year before the declaration: "+spendingByArea().rebuild);
  // the quarter after: the declaration, and the first quarter of rebuilding
  GAME.turn=2; rollScenarioBeats();
  ok(GAME.activeSituations.fedDisasterAid&&near(R.homes,5)&&near(R.bridges,7.5)&&near(R.hospitals,8),"the first quarter of rebuilding: "+JSON.stringify(R));
  ok(near(rbFedMatch(),0.75)&&near(revenueBySource().fedDisasterAid,FED_AID_SHARE*quakeBudgetCost()*clamp(GAME.fedIndex,0.6,1.1)+0.75),"Washington does not pay half of the rebuild: "+rbFedMatch());
  rbSetPace("allOut"); ok(near(spendingByArea().rebuild,3,0.25)&&near(rbFedMatch(),1.5)&&near(rbStep("homes"),8),"the all-out pace is not $3B a year at 1.6 times the speed: "+[spendingByArea().rebuild,rbFedMatch(),rbStep("homes")].join(" "));
  // the quake bites less the more is rebuilt, and age no longer eases it
  var sv0=sitSeverity("cascadiaQuake"); GAME.situationAge.cascadiaQuake=8; var sv8=sitSeverity("cascadiaQuake");
  ok(near(sv0,0.42+0.58*(1-rbAvg()/75),0.002)&&sv8===sv0,"the quake does not follow the rebuild: "+sv0+" "+sv8);
  GAME.situationAge.cascadiaQuake=0;
  ok(eventLength(SITUATIONS.cascadiaQuake)===rbQuartersToEnd()&&rbQuartersToEnd()>=6,"the emergency's length is not the rebuild's: "+eventLength(SITUATIONS.cascadiaQuake));
  // the Governing Board card, and its pace buttons
  currentView="board"; detailKey=null; render(); var d=$(".rbdesk");
  ok(d&&d.querySelectorAll("[data-rbpace]").length===3&&d.querySelector('[data-rbpace="allOut"].on')&&/Oregonians still displaced/.test(d.textContent)&&/Goal for the term/.test(d.textContent)&&/half of the rebuild line/.test(d.textContent),"the Governing Board has no rebuild card: "+(d?d.textContent.slice(0,200):"none"));
  ok(d&&d.querySelectorAll(".rb-row").length===3&&d.querySelector(".rb-bar u"),"the card does not show three tracks against the goal");
  d.querySelector('[data-rbpace="steady"]').click();
  ok(GAME.rebuild.pace==="steady"&&$('.rbdesk [data-rbpace="steady"].on')&&currentView==="board"&&!detailKey,"a pace button does not set the pace, or opens the quake");
  // the budget ledger
  renderBudget(); ok(/Cascadia Rebuild/.test((document.querySelector(".budget-ledger")||{}).textContent||""),"the ledger does not show the rebuild line");
  // the emergency lasts until the rebuild averages 75%, at least six quarters, and the aid ends with it
  R.homes=70; R.bridges=80; R.hospitals=80; GAME.situationAge.cascadiaQuake=4; rbTick();
  ok(GAME.activeSituations.cascadiaQuake,"the emergency ends before six quarters");
  GAME.situationAge.cascadiaQuake=6; R.met=null; var m0=GAME.mandateShock||0, c0=GAME.capital; rbTick();
  ok(!GAME.activeSituations.cascadiaQuake&&!GAME.activeSituations.fedDisasterAid&&/The emergency is over/.test(GAME.log.join(" ")),"the emergency does not end with the rebuild, or the aid outlasts it");
  // the goal: every track at 75% and fewer than 20,000 displaced, paid once
  ok(R.homes>=75&&rbDisplaced()<20000&&R.met===GAME.turn&&near(GAME.mandateShock,m0+RB_GOAL_MANDATE)&&GAME.capital===Math.min(100,c0+RB_GOAL_CAPITAL),"the goal is not met or not paid: "+JSON.stringify(R)+" "+rbDisplaced());
  rbTick(); ok(near(GAME.mandateShock,m0+RB_GOAL_MANDATE),"the goal pays twice");
  ok(/goal was met/.test(rbElectionHTML()),"the election does not grade the rebuild");
  // finished: the line comes off the budget
  R.homes=R.bridges=R.hospitals=100; ok(rbSpend()===0&&!(spendingByArea().rebuild>0),"a finished rebuild still costs money");
  render(); ok(/rebuild is finished/.test(($(".rbdesk")||{}).textContent||""),"the card does not say the rebuild is finished");
  R.homes=30; R.bridges=40; R.hospitals=40; R.met=null;
  // the Rebuilding Authority speeds every track once it is running; the bonds borrow 60% of the state's share
  var st0=rbStep("homes"); _applyEnact("cascadiaAuthority"); POLICIES.cascadiaAuthority.eff=1;
  ok(near(rbStep("homes"),st0*1.15,0.001)&&spendingByArea().rebuild>rbSpend()+0.2,"the Rebuilding Authority does not speed the rebuild, or costs nothing: "+rbStep("homes"));
  GAME.activeSituations.fedDisasterAid=true; _applyEnact("rebuildBonds");
  var br=revenueBySource().rebuildBonds, d0=GAME.structuralDebt; rbTick();
  ok(br>0&&near(br,0.6*(rbSpend()-rbFedMatch()),0.001)&&near(GAME.structuralDebt-d0,br/4,0.01),"the recovery bonds do not borrow 60% of the state's share: "+br+" debt +"+(GAME.structuralDebt-d0));
  render(); var rt=($(".rbdesk")||{}).textContent||"";
  ok(/Rebuilding Authority has every track 15% faster/.test(rt)&&/Recovery bonds pay/.test(rt),"the rebuild card does not mention the laws");
  delete GAME.activeSituations.fedDisasterAid;
  // the four cards: on a schedule, in order, never on a roll
  ok(RB_CARDS.every(function(c){ return DILEMMAS[c[0]]&&DILEMMAS[c[0]].influence()<0&&DILEMMAS[c[0]].once; }),"a rebuild card can come up on a roll");
  GAME.dilemmaDone={}; GAME.pendingDilemma=null; GAME.lastDilemmaTurn=1;
  GAME.turn=2; maybeFireDilemma(); ok(GAME.pendingDilemma==="rbPowers"&&/powers no Oregon governor has held/.test(DILEMMAS.rbPowers.text()),"the emergency powers question does not come the quarter after the quake: "+GAME.pendingDilemma);
  var rl=eventLength(SITUATIONS.quakeRally); resolveDilemma(1); shut(); ok(eventLength(SITUATIONS.quakeRally)===rl+4&&!GAME.rebuild.powers,"a joint recovery committee does not lengthen extraordinary politics");
  GAME.pendingDilemma=null; maybeFireDilemma(); ok(!GAME.pendingDilemma,"a second card comes in the same quarter: "+GAME.pendingDilemma);
  GAME.turn=3; maybeFireDilemma(); ok(GAME.pendingDilemma==="rbShelter"&&/Oregonians lost their homes/.test(DILEMMAS.rbShelter.text()),"the shelter question does not come next: "+GAME.pendingDilemma);
  var h0=R.mods.homes; resolveDilemma(1); shut(); ok(near(GAME.rebuild.mods.homes,h0*1.15,0.001),"repairing homes in place does not speed homes");
  GAME.pendingDilemma=null; GAME.turn=4; maybeFireDilemma(); ok(GAME.pendingDilemma==="rbGouging","the price question does not come next: "+GAME.pendingDilemma);
  resolveDilemma(1); shut(); ok(near(rbCostX(),1.3)&&near(rbSpend(),1.95),"letting prices find their level does not raise the line: "+rbSpend());
  GAME.turn=9; ok(rbCostX()===1,"the price surcharge does not end after four quarters"); GAME.turn=4;
  GAME.pendingDilemma=null; GAME.turn=5; maybeFireDilemma(); ok(!GAME.pendingDilemma||!/^rb/.test(GAME.pendingDilemma),"the code question comes early");
  GAME.pendingDilemma=null; GAME.turn=6; maybeFireDilemma(); ok(GAME.pendingDilemma==="rbCode","the code question does not come five quarters on: "+GAME.pendingDilemma);
  var b0=GAME.rebuild.mods.bridges; resolveDilemma(1); shut(); ok(near(GAME.rebuild.mods.bridges,b0*1.1,0.001),"fast-tracking does not speed the bridges");
  GAME.pendingDilemma=null; GAME.turn=8; maybeFireDilemma(); ok(GAME.pendingDilemma==="rbRetreat","the coast question does not come seven quarters on: "+GAME.pendingDilemma);
  var cg=countyGrudge("Clatsop"); resolveDilemma(0); shut(); ok(countyGrudge("Clatsop")<cg-5,"buying out the tsunami zone does not anger the coast");
  GAME.pendingDilemma=null; GAME.turn=10; maybeFireDilemma(); ok(!GAME.pendingDilemma||!/^rb/.test(GAME.pendingDilemma),"a rebuild card comes twice");
  // taking the powers instead: faster while the emergency lasts, and the goodwill runs out sooner
  GAME.rallyLen=RALLY_LEN; GAME.situationAge.quakeRally=1; var rl2=eventLength(SITUATIONS.quakeRally); DILEMMAS.rbPowers.options[0].apply();
  ok(GAME.rebuild.powers===true&&eventLength(SITUATIONS.quakeRally)===rl2-3,"taking emergency powers does not shorten extraordinary politics");
  GAME.pendingDilemma=null;
  // a save keeps it
  saveGame(); var sv=saveSlotRead(GAME.saveSlot||1);
  ok(sv&&sv.game.rebuild&&sv.game.rebuild.homes===GAME.rebuild.homes&&sv.game.rebuild.surcharge.length===2,"a save does not keep the rebuild: "+(sv?Object.keys(sv).join(",")+" "+JSON.stringify(sv.game&&sv.game.rebuild):"no save "+GAME.saveSlot));
  // a regular game gets its laws back and loses the scenario's; an enacted one stays
  GAME.scenario=""; scenLaws();
  ok(CATALOG.highSpeedRail&&CATALOG.jordanCoveLNG&&!CATALOG.cascadiaAuthority&&POLICIES.cascadiaAuthority,"a regular game does not get its laws back: "+[!!CATALOG.highSpeedRail,!!CATALOG.jordanCoveLNG,!!CATALOG.cascadiaAuthority].join(" "));
  GAME.scenario="bigOne"; scenLaws(); ok(!CATALOG.highSpeedRail&&!CATALOG.cascadiaAuthority&&!CATALOG.rebuildBonds&&POLICIES.rebuildBonds,"going back to the scenario does not take them off again");
  // the regular game's quake is left as it was, with no rally
  
  GAME.scenario=""; GAME.rebuild=null; GAME.activeSituations={}; GAME.situationAge={}; GAME.turn=1;
  startSituation("cascadiaQuake");
  ok(!GAME.rebuild&&eventLength(SITUATIONS.cascadiaQuake)===10&&rbSpend()===0&&rbDeskHTML()===""&&rbElectionHTML()===""&&!DILEMMAS.rbShelter.text()&&!GAME.activeSituations.quakeRally&&rallyStrength()===0,"the regular game's quake has a rebuild or a rally");
  ok(quakeScenX()===1&&near(sitMitigation("cascadiaQuake"),1)&&honeymoonLift()===4.8-1.2&&startSituation.length>=0,"the regular game's quake is made harsher, or its honeymoon cut");
  startSituation("doomLoop"); ok(GAME.activeSituations.doomLoop,"a regular game cannot have the Portland Doom Loop"); endSituation("doomLoop");
  GAME.situationAge.cascadiaQuake=8; ok(near(sitSeverity("cascadiaQuake"),situationDecay("cascadiaQuake"),0.0001)&&sitSeverity("cascadiaQuake")<0.8,"the regular game's quake no longer eases with time");
  // a save resumed into a page that was built as a regular game settles its own laws
  localStorage.setItem("sc_scenario","bigOne"); bootWorld("liberal");
  ok(GAME.scenario==="bigOne"&&CATALOG.cascadiaAuthority&&!CATALOG.highSpeedRail,"a new After the Big One game does not have its laws");
  _applyEnact("cascadiaAuthority"); GAME.saveSlot=1; saveGame(); var svb=saveSlotRead(1);
  localStorage.setItem("sc_scenario",""); bootWorld("liberal");
  ok(GAME.scenario===""&&CATALOG.highSpeedRail&&!CATALOG.cascadiaAuthority&&!POLICIES.cascadiaAuthority&&!CATALOG.rebuildBonds,"a regular game keeps another scenario's laws");
  resumeSave(svb);
  ok(GAME.scenario==="bigOne"&&POLICIES.cascadiaAuthority&&POLICIES.cascadiaAuthority.enacted&&CATALOG.rebuildBonds&&!CATALOG.highSpeedRail&&!CATALOG.jordanCoveLNG,"a resumed After the Big One save does not have its laws: "+[GAME.scenario,!!POLICIES.cascadiaAuthority,!!CATALOG.rebuildBonds,!!CATALOG.highSpeedRail].join(" "));
  localStorage.removeItem("sc_scenario");
 }catch(e){ out.push("ERR "+e.message+" "+(e.stack||"").split("\n")[1]); bad++; }
 out.push("rebuild checks: "+n+", problems: "+bad);
 out.push("errors: "+JSON.stringify(window.__terr||[]));
 var t=document.createElement("textarea"); t.id="__dom"; t.textContent=out.join("\n"); document.body.appendChild(t);
},3000);
