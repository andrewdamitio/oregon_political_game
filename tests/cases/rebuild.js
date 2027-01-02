// After the Big One's rebuild: it starts with the quake, three tracks climb
// each quarter at the pace set on the rebuild's page, the pace is a budget
// line Washington pays 75% of from the disaster declaration on, the
// quake bites less the more is rebuilt and ends when the rebuild averages
// three-quarters, the goal pays once, the four cards come on a schedule and
// never on a roll, and the regular game's rare quake brings the rebuild too.
window.addEventListener("error",function(e){ window.__terr=(window.__terr||[]).concat(e.message+" @"+e.lineno); });
setTimeout(function(){ var out=[], bad=0, n=0;
 var ok=function(x,why){ n++; if(!x){ bad++; out.push("BAD "+why); } };
 var $=function(s){ return document.querySelector(s); };
 var near=function(a,b,e){ return Math.abs(a-b)<(e||0.011); };
 var shut=function(){ document.querySelectorAll(".modal").forEach(function(m){ if(m.id!=="titleModal")m.classList.add("hidden"); }); };
 try{
  shut(); titleScreen("home"); $('[data-title="scen"]').click(); $('#titlePage [data-tscen="bigOne"]').click();
  $('#titlePage [data-spart="liberal"]').click(); $('#titlePage [data-smand="majority"]').click(); $('#titlePage [data-tsplay]').click();
  var vis=function(id){ var e=document.getElementById(id); return !!e&&!e.classList.contains("hidden"); };
  var pmUp=vis("platformModal"), seqUp=[].some.call(document.querySelectorAll("body > *"),function(e){ return /START OF/i.test(e.innerText||"")&&getComputedStyle(e).display!=="none"; })||vis("dilemmaModal")||vis("reportModal");
  shut();
  // no platform in the Big One: no pledges as you take office, and nothing waits before the quake
  ok(!pmUp&&promisesOff()&&!(GAME.activePromises||[]).length,"the Big One asks for a platform");
  ok(!GAME.pendingDilemma&&!DILEMMAS.rbReady,"a card waits before the quake: "+GAME.pendingDilemma);
  GAME.reviseWindow={term:GAME.term, until:GAME.turn+1}; ok(!platformReviseOpen(),"the midterm offers to amend a platform the Big One does not have"); GAME.reviseWindow=null;
  ok(promiseScorecardHTML()==="","the ballot scorecard shows pledges in the Big One");
  currentView="camphq"; detailKey=null; render(); var hq=document.getElementById("main").textContent;
  ok(/No platform this term/.test(hq)&&/judge you on the rebuild/.test(hq)&&!/Platform this term/.test(hq)&&!document.getElementById("campRevise"),"Campaign HQ shows a platform in the Big One");
  currentView="record"; render(); ok(!/Your promises/.test(document.getElementById("main").textContent),"the record page lists promises in the Big One");
  currentView="board"; render();
  ok(GAME.scenario==="bigOne"&&!GAME.rebuild&&!(spendingByArea().rebuild>0),"the rebuild starts before the quake");
  ok(/Rebuild homes, bridges and hospitals/.test(SCENARIOS.bigOne.blurb)&&/first quarter ends/.test(SCENARIOS.bigOne.blurb),"the scenario page does not describe the rebuild");
  // its own laws, and the laws it takes off the table
  ok(!CATALOG.cascadiaAuthority&&!CATALOG.rebuildBonds&&!CATALOG.tempHousing&&!CATALOG.highSpeedRail&&!CATALOG.jordanCoveLNG,"the Big One's laws are on the table before the quake, or the ones it takes off are not off");
  GAME.quakeTurn=GAME.turn; scenLawSitSync();
  ok(CATALOG.cascadiaAuthority&&CATALOG.rebuildBonds&&CATALOG.cascadiaAuthority.scen==="bigOne"&&!CATALOG.hostFund&&!CATALOG.rightToReturn&&!CATALOG.coastComeback&&!CATALOG.retrofitProgram&&!CATALOG.highSpeedRail&&!CATALOG.jordanCoveLNG,"After the Big One does not have its own laws: "+[!!CATALOG.cascadiaAuthority,!!CATALOG.rebuildBonds,!!CATALOG.highSpeedRail,!!CATALOG.jordanCoveLNG].join(" "));
  currentView="policies"; detailKey=null; GAME.polSearch=""; GAME.openPolSections={}; for(var sk in SECTIONS)GAME.openPolSections[sk]=true; render();
  var mt=document.getElementById("main").textContent;
  ok(/Only in After the Big One/.test(mt)&&/Cascadia Rebuilding Authority/.test(mt)&&!/High Speed Rail/.test(mt),"New Policies does not show the scenario laws, or shows the ones taken off: "+[/Only in After/.test(mt),/Cascadia Rebuilding Authority/.test(mt),/High Speed Rail/.test(mt),mt.length].join(" "));
  var sp=scenPageHTML("bigOne"); ok(!/Laws only in this scenario/.test(sp)&&!/Crises left out/.test(sp)&&/people leave the state/.test(sp),"the scenario page lists what it adds and leaves out, or does not describe the scenario");
  GAME.quakeTurn=GAME.turn; scenLawSitSync();   // the scenario page above rebuilt the world
  ["cascadiaAuthority","rebuildBonds"].forEach(function(id){ detailKey="p_"+id; currentView="detail"; render(); ok(/Cascadia/.test(document.getElementById("main").textContent),"the page for "+id+" does not render"); });
  GAME.quakeTurn=null; GAME.scenLawOpen={}; GAME.scenLawOpenSaid=null; scenLawSitSync(); ok(!CATALOG.cascadiaAuthority,"a law on the table before its time stays");
  currentView="board"; detailKey=null; render();
  ok(!CATALOG.cascadiaPrep,"the Preparedness Act is still on offer after the Big One");
  // the quake is the crisis: the distractions are left out, and cannot begin
  ok(!GAME.activeSituations.nonprofitComplex&&!GAME.activeSituations.addictionCrisis&&!GAME.activeSituations.doomLoop&&!GAME.activeSituations.oregonBrand&&GAME.activeSituations.homelessEmergency&&GAME.activeSituations.housingShortage,"After the Big One starts with the crises it leaves out: "+Object.keys(GAME.activeSituations).join(","));
  startSituation("federalShock"); startSituation("timberCounties"); ok(!GAME.activeSituations.federalShock&&!GAME.activeSituations.timberCounties,"the tax law shock or the timber counties crisis can begin in the Big One");
  GAME.srsActive=false; GAME.srsRolled=null; GAME.turn=4; rollSecureRuralSchools(); ok(GAME.srsActive===true,"Secure Rural Schools can lapse in the Big One"); GAME.turn=0;
  startSituation("doomLoop"); startSituation("nonprofitComplex"); ok(!GAME.activeSituations.doomLoop&&!GAME.activeSituations.nonprofitComplex,"a crisis left out can still begin");
  // how hard the quake hits
  ok(QUAKE_X>1&&near(sitMitigation("cascadiaQuake"),QUAKE_X),"After the Big One's quake does not hit at full strength");
  var hm0=honeymoonLift(); ok(hm0>0,"a new governor has no honeymoon before the quake");
  GAME.capital=50; GAME.mandateShock=0;
  GAME.pendingDilemma=null; GAME.turn=0; rollEvents(); ok(GAME.quakeTurn===0,"the quake does not strike as the first quarter ends: "+GAME.quakeTurn);
  var R=GAME.rebuild;
  // extraordinary politics: capital, a lift to the mandate, and an opposition ready to work with you
  ok(GAME.activeSituations.quakeRally&&eventLength(SITUATIONS.quakeRally)===RALLY_LEN&&rallyStrength()===1&&GAME.capital>50&&GAME.mandateShock>0,"the quake does not bring extraordinary politics: capital "+GAME.capital+" mandate "+GAME.mandateShock);
  // voters lay part of the quake's damage to the quake: more when the rebuild is ahead, less behind, none in the end
  ok(R.stat0&&R.stat0.m.gdp>METRICS.gdp.value&&rbBefore("gdp")===R.stat0.m.gdp,"the statistics before the quake are not kept");
  var xp=rbExcusePts("moderate"), xs=JSON.stringify([METRICS.gdp.value,INDICATORS.downtown.value]);
  ok(xp>0&&near(xp,RB_EXCUSE*(function(){ var n=metricMood(SIMULANTS.moderate,"moderate"), k={}, i={}; for(var a in R.stat0.m){ k[a]=METRICS[a].value; METRICS[a].value=R.stat0.m[a]; } for(var b in R.stat0.i){ i[b]=INDICATORS[b].value; INDICATORS[b].value=R.stat0.i[b]; } var w=metricMood(SIMULANTS.moderate,"moderate"); for(a in k)METRICS[a].value=k[a]; for(b in i)INDICATORS[b].value=i[b]; return w-n; })(),0.02),"the excuse is not its share of the loss: "+xp);
  ok(xs===JSON.stringify([METRICS.gdp.value,INDICATORS.downtown.value]),"working out the excuse moves the statistics");
  ok(rbExcuseAt(6,-20)===RB_EXCUSE_HI&&near(rbExcuseAt(6,0),RB_EXCUSE)&&rbExcuseAt(6,10)<rbExcuseAt(6,0)&&rbExcuseAt(6,60)===RB_EXCUSE_LO&&rbExcuseAt(RB_EXCUSE_Q+RB_EXCUSE_FADE,-20)===0,"the excuse does not follow the rebuild's pace, or never wears out");
  ok(blocMoodContributors("moderate").some(function(c){ return c.lbl.indexOf(RB_EXCUSE_LABEL)>=0; })&&/Who voters blame/.test(rbPageHTML()),"the excuse is not among a group's reasons or on the board");
  { var keep=R.stat0; delete R.stat0; pushHistory(); ok(rbStat0Of(R)&&R.stat0.m.gdp!=null,"an older save does not find the statistics before the quake"); R.stat0=keep; }
  // the honeymoon ends with the quake, and the voters' rally lift drains fast
  GAME.turn=1; ok(honeymoonLift()===0,"the honeymoon outlasts the quake"); GAME.turn=0;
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
  ok(R&&R.homes===0&&R.bridges===0&&R.pace==="steady"&&rbDisplaced()===180000&&GAME.quakeTurn===0&&R.t0===0,"the rebuild does not start with the quake: "+JSON.stringify(R));
  rollScenarioBeats(); ok(R.homes===0,"the rebuild counts the quarter the quake struck");
  // the fuel shortage: it starts with the quake and slows the first three quarters of the rebuild
  ok(GAME.activeSituations.rbFuel&&eventLength(SITUATIONS.rbFuel)===RB_FUEL_LEN+1&&rbFuelX(1)===RB_FUEL_X&&rbFuelX(3)===RB_FUEL_X&&rbFuelX(4)===1&&/tank farms/.test(SITUATIONS.rbFuel.desc),"no fuel shortage after the quake: "+[!!GAME.activeSituations.rbFuel,rbFuelX(1),rbFuelX(4)].join(" "));
  ok(SITUATIONS.rbRents.trigger()&&near(sitMitigation("rbRents"),1)&&/rents/.test(SITUATIONS.rbRents.desc),"rents do not spike with 180,000 displaced");
  POLICIES.rentStabilization.tierIndex=3; ok(near(rbRentX(),0.5),"strict rent control does not soften the spike"); POLICIES.rentStabilization.tierIndex=1;
  ok(near(spendingByArea().rebuild,1.5)&&rbFedMatch()===0,"the steady pace is not $1.5B a year before the declaration: "+spendingByArea().rebuild);
  // the quarter after: the declaration, and the first quarter of rebuilding
  GAME.turn=1; rollScenarioBeats();
  ok(GAME.activeSituations.fedDisasterAid&&near(R.homes,RB_TRACKS.homes.rate*rbSeasonX(2)*RB_FUEL_X*RB_LINK_STEP,0.06)&&near(R.bridges,RB_TRACKS.bridges.rate*rbSeasonX(2)*RB_FUEL_X*rbRoadsX(),0.06)&&near(R.hospitals,RB_TRACKS.hospitals.rate*rbSeasonX(2)*RB_FUEL_X*RB_LINK_STEP,0.06),"the first quarter of rebuilding: "+JSON.stringify(R));
  var allS=function(){ return [GAME.lastDilemmaResult].concat(GAME.splashNext||[],GAME.splashLater||[]).filter(Boolean); };
  var aidS=allS().filter(function(r){ return r.title==="Federal Disaster Declaration"; })[0];
  ok(GAME.activeSituations.rbHelp&&R.help===1&&allS().some(function(r){ return r.title==="Help From Everywhere"&&r.choice==="No decision: good news"; }),"help from everywhere does not come the quarter after the quake, as good news");
  var aidB=aidS&&aidS.fx.filter(function(x){ return x.kind==="b"; });
  ok(aidS&&aidB.length===4&&near(aidB[0].val+aidB[1].val,fedAidRevenue(),0.02)&&near(aidB[2].val,rbMedRevenue(),0.01)&&near(aidB[3].val,rbLoanRevenue(),0.01)&&/<b>\$[0-9.]+B a year<\/b>/.test(aidS.desc)&&/75% of the \$1\.5B Cascadia Rebuild line/.test(aidS.desc)&&/(about \d+ quarters to run|outlasts it by about \d+ quarters?, and the state)/.test(aidS.desc),"the aid's splash does not give the money: "+JSON.stringify(aidS));
  GAME.lastDilemmaResult=aidS; GAME.splashNext=[{title:"Next one",icon:"warning",choice:"x",fx:[],noChoice:true}]; GAME.pendingDilemma=null; renderDilemma();
  var dc=document.getElementById("dilemmaCard").textContent;
  ok(/budget/.test(dc)&&/\+\$[0-9.]+B/.test(dc)&&/aid is on the budget/.test(dc),"the aid's splash does not show the money: "+dc.slice(0,300));
  document.getElementById("splashOk").click(); ok(GAME.lastDilemmaResult&&GAME.lastDilemmaResult.title==="Next one","a waiting splash does not come next");
  document.getElementById("splashOk").click(); ok(!GAME.lastDilemmaResult,"the splash queue does not empty"); shut();
  ok(near(rbFedMatch(),1.125)&&near(revenueBySource().fedDisasterAid,FED_AID_SHARE*quakeBudgetCost()*clamp(GAME.fedIndex,0.6,1.1)+1.125),"Washington does not pay 75% of the rebuild: "+rbFedMatch());
  // full crews: everything the building trades can take on, and nothing past it
  rbSetPace("allOut"); var capW=R.cap; R.cap=3+RB_CAP_LEFT*(R.left||0)/100000; ok(near(spendingByArea().rebuild,3,0.25)&&near(rbFedMatch(),2.25)&&near(rbStep("homes"),RB_TRACKS.homes.rate*1.6*rbSeasonX()*rbFuelX()*rbLinkStepX()),"full crews are not $3B a year at 1.6 times the speed when the limit is $3B: "+[spendingByArea().rebuild,rbFedMatch(),rbStep("homes")].join(" "));
  // the crews' limit is the most that can be spent, and full crews follow it
  R.cap=capW; var cp=rbCap(); ok(near(cp,rbCapBase()-RB_CAP_LEFT*(R.left||0)/100000,0.001)&&rbCapBase()>=RB_CAP0&&cp<3,"the crews do not start at their cap: "+cp);
  ok(near(rbSpendSet(R),cp)&&near(rbSpend(),cp*rbCostX())&&rbPreset()==="allOut"&&near(rbStep("homes"),RB_TRACKS.homes.rate*rbSpeedAt(cp)*rbSeasonX()*rbFuelX()*rbLinkStepX()),"full crews do not spend what the crews can take on: "+[rbSpendSet(R),cp]);
  rbSetSpend(9); ok(near(rbSpendSet(R),cp)&&rbPreset()==="allOut","more can be spent than the crews can take on"); R.spend=2.9; ok(near(rbSpendSet(R),cp)&&rbPreset()==="allOut","an older save's figure past the crews is not their limit"); delete R.spend;
  // out-of-state crews: a higher limit for four quarters, at a cost that does not follow the pace
  { var rk=JSON.stringify(R), g0=GAME.grudges.length, t0=GAME.turn, m0=rbFedMatch(); rbSetPace("steady"); rbHireGuests();
    ok(rbGuestOn()&&R.pace==="allOut"&&near(rbCap(),cp+RB_GUEST_CAP)&&near(rbSpend(),(cp+RB_GUEST_CAP)*rbCostX()+RB_GUEST_COST)&&near(rbFedMatch(),RB_FED_SHARE*rbSpend())&&rbSpeedAt(rbCap())>rbSpeedAt(cp),"out-of-state crews do not raise the limit, or cost nothing: "+[rbCap(),rbSpend()]);
    var un=R.guest; rbHireGuests(); ok(R.guest===un,"out-of-state crews can be hired twice at once"); rbGuestTick(R); ok(GAME.grudges.some(function(g){ return g.label===RB_GUEST_LABEL&&g.target==="i_housingAffordability"&&near(g.value,-RB_GUEST_RENT); }),"out-of-state crews take no housing");
    GAME.turn=un; rbGuestTick(R); ok(R.guest===null&&near(rbCap(),cp)&&near(rbSpendSet(R),cp)&&rbGuestCost()===0,"out-of-state crews do not go home after a year"); GAME.turn=t0;
    GAME.grudges=GAME.grudges.filter(function(g){ return g.label!==RB_GUEST_LABEL; }); GAME.rebuild=JSON.parse(rk); R=GAME.rebuild; }

  var cq=R.cap; rbCapTick(R); ok(near(R.cap,(cq==null?RB_CAP0:cq)+RB_CAP_GROW),"the crews do not grow on their own"); rbSetTrain(true); var sT=rbSpend(); rbCapTick(R); ok(R.train&&near(R.cap,(cq==null?RB_CAP0:cq)+2*RB_CAP_GROW+RB_TRAIN_GROW)&&near(rbTrainCost(),RB_TRAIN_COST)&&near(rbFedMatch(),RB_FED_SHARE*rbWorkCost()),"training does not grow the crews, or Washington pays for it");
  rbSetTrain(false); R.cap=cq; ok(!R.train&&rbTrainCost()===0,"training does not stop");
  var Lx=R.left; R.left=200000; ok(near(rbCap(),rbCapBase()-2*RB_CAP_LEFT),"leaving does not shrink the crews"); R.left=Lx;
  // the quake bites less the more is rebuilt, and age no longer eases it
  var sv0=sitSeverity("cascadiaQuake"); GAME.situationAge.cascadiaQuake=8; var sv8=sitSeverity("cascadiaQuake");
  ok(near(sv0,0.42+0.58*(1-rbAvg()/75),0.002)&&sv8===sv0,"the quake does not follow the rebuild: "+sv0+" "+sv8);
  GAME.situationAge.cascadiaQuake=0;
  ok(eventLength(SITUATIONS.cascadiaQuake)===rbQuartersToEnd()&&rbQuartersToEnd()>=6,"the emergency's length is not the rebuild's: "+eventLength(SITUATIONS.cascadiaQuake));
  // the whole rebuild sits on the Governing Board, above the crises
  currentView="board"; detailKey=null; render(); var bd=$("#rbBoard");
  ok(bd&&bd.classList.contains("rbpage")&&!bd.dataset.wlink&&bd.querySelector("[data-rbpace]")&&bd.querySelector(".rb-chart")&&bd.querySelector("#rbSpend")&&!$(".rbdesk[data-wlink=rebuild]"),"the board does not carry the whole rebuild: "+(bd?bd.textContent.slice(0,300):"none"));
  var cc=$(".crisis-card"); ok(!cc||(bd.compareDocumentPosition(cc)&Node.DOCUMENT_POSITION_FOLLOWING),"the rebuild does not sit above the crises");
  // the quake's own events are in the rebuild, under the map, and not among the crisis cards
  var evs=[].map.call(bd.querySelectorAll(".rb-ev"),function(e){return e.dataset.detail;});
  ok(evs[0]==="s_cascadiaQuake"&&evs.length===Object.keys(GAME.activeSituations).filter(rbSitOurs).length&&!document.querySelector('.crisis-card[data-detail="s_cascadiaQuake"]')&&!/NaN|undefined/.test(bd.querySelector(".rb-now").innerHTML),"the quake's events are not listed in the rebuild, or are still crisis cards: "+evs);
  ok(Object.values(RB_SIT_ICON).every(function(i){return document.getElementById("ic-"+_icoName(i));}),"an event in the rebuild has no icon");
  ok(bd.querySelectorAll(".rb-ml").length===4&&bd.querySelectorAll(".rb-chart .rbc-go").length===3,"the map does not name its regions, or the chart does not look ahead");
  ok(document.querySelectorAll("#railMap svg path")[OR_COUNTIES.findIndex(function(c){return c[0]==="Lincoln";})].style.fill!=="","the sidebar's map does not show the damage");
  // the card for the whole state lists its decisions, opens one in place with a way back, and your place survives a redraw
  var secs=function(){ return [].map.call(document.querySelectorAll("#rbBoard .rb-step[data-rbsec]"),function(x){ return x.dataset.rbsec; }).join(); }, open=function(){ return [].filter.call(document.querySelectorAll("#rbBoard [data-rbsecp]"),function(x){ return !x.hidden; }).map(function(x){ return x.dataset.rbsecp||"list"; }).join(); };
  ok(secs()==="pace,prio,crews,homes,fed,bill,short,goals,reports"&&open()==="list"&&!bd.querySelector('[role="tab"]')&&[].every.call(bd.querySelectorAll(".rb-step[data-rbsec] i"),function(x){ return x.textContent.length>4; }),"the state's decisions are wrong: "+secs()+" / "+open());
  $('#rbBoard .rb-step[data-rbsec="homes"]').click(); ok(open()==="homes","a decision does not open: "+open()); render(); ok(open()==="homes","an open decision does not stay open"); $("#rbp_homes .rb-back").click(); ok(open()==="list"&&RB_VIEW.sec===null,"there is no way back to the list: "+open());
  $('.rb-rb[data-rbreg="coast"]').click(); $('#rbBoard .rb-gl [data-rbsec="goals"]').click(); ok(open()==="goals"&&RB_VIEW.reg==="all"&&!$('[data-rbpanel="all"]').hidden,"the goal's line does not open the goals"); RB_VIEW.sec=null; render();
  var pan=function(){ return [].filter.call(document.querySelectorAll("#rbBoard [data-rbpanel]"),function(x){ return !x.hidden; }).map(function(x){ return x.dataset.rbpanel; }).filter(function(x,i,a){ return a.indexOf(x)===i; }).join(); }, hit=function(s){ $(s).dispatchEvent(new MouseEvent("click",{bubbles:true})); };
  ok(pan()==="all"&&document.querySelectorAll("#rbMap path[data-rbreg]").length===OR_COUNTIES.length&&document.querySelectorAll("#rbMap .rb-pin").length===0,"the damage map does not show every county with no pins on it");
  ok(["Douglas","Josephine","Jackson"].every(function(c){ return rbRegOf(c)==="valley"&&RB_EXPOSE[c]>0; })&&rbRegOf("Klamath")==="east"&&$('#rbMap path[data-rbreg="valley"] title')&&[].some.call(document.querySelectorAll('#rbMap path[data-rbreg="valley"]'),function(p){ return /Douglas County: The valleys/.test(p.textContent); }),"southwest Oregon is not in the quake zone");
  ok(new Set([].map.call(document.querySelectorAll("#rbMap path[data-rbreg]"),function(p){ return p.getAttribute("fill"); })).size>=6&&rbCtyDown("Lincoln",0)>rbCtyDown("Douglas",0)&&rbCtyDown("Douglas",0)>0.5&&rbCtyDown("Lincoln",100)===0,"the damage map is one color");
  ok(Object.keys(RB_TRACKS).every(function(k){ return document.getElementById("ic-"+RB_TRACKS[k].icon); })&&Object.keys(RB_SERVICES).every(function(k){ return document.getElementById("ic-"+RB_SERVICES[k].icon); }),"a track or service has no icon");
  hit('#rbMap path[data-rbreg="coast"]'); ok(pan()==="coast"&&$('.rb-rb.on').dataset.rbreg==="coast"&&/The hardest to reach/.test($('[data-rbpanel="coast"]').textContent)&&$('[data-rbpanel="coast"] [data-rbprio="coast"]'),"a region on the map does not open its panel: "+pan());
  hit('#rbMap path[data-rbreg="coast"]'); ok(pan()==="all","a second click does not go back to the state"); hit('.rb-rb[data-rbreg="east"]'); ok(pan()==="east"&&!$('[data-rbpanel="east"] [data-rbprio]'),"the rest of the state has no panel"); hit('.rb-rb[data-rbreg="all"]');
  // each region's card: how it is recovering, then what you can do there, with each law's line, cost and vote
  ["metro","valley","coast","east"].forEach(function(r){ hit('.rb-rb[data-rbreg="'+r+'"]'); var c=$('[data-rbpanel="'+r+'"]'), a=c.querySelectorAll(".rb-act"); ok(pan()===r&&/What you can do here/.test(c.textContent)&&/Your standing there/.test(c.textContent)&&a.length===RB_REG_LAWS[r].filter(rbLawRef).length&&[].every.call(a,function(x){ return /\$0\.\d+B a year/.test(x.textContent)&&(x.querySelector("[data-rbenact]")||x.querySelector("em")); })&&!/NaN|undefined/.test(c.innerHTML),"the "+r+" card reads badly: "+c.textContent); });
  hit('[data-rbpanel="east"] .rb-x'); ok(pan()==="all","a region's card does not close"); hit('.rb-rb[data-rbreg="metro"]'); $('[data-rbpanel="metro"] .rb-x').dispatchEvent(new KeyboardEvent("keydown",{key:"Escape",bubbles:true})); ok(pan()==="all","Escape does not close a region's card");
  Object.keys(RB_LAW_SAY).forEach(function(k){ ok(SCEN_LAWS[k],"no such law: "+k); });
  Object.keys(RB_LENSES).filter(function(k){ return k!=="next"; }).forEach(function(k){ hit('.rb-ln[data-rblens="'+k+'"]'); ok(RB_VIEW.lens===k&&$('.rb-ln.on').dataset.rblens===k&&!/NaN|undefined/.test($(".rb-board").innerHTML)&&$(".rb-regkey2").textContent.length>30,"the map's "+k+" shading is wrong"); });
  hit('.rb-ln[data-rblens="services"]'); ok(document.querySelectorAll("#rbMap .rb-pin").length===Object.keys(RB_SERVICES).length,"a service has no pin"); hit('#rbMap [data-rbsvc="rbs_courts"]'); ok(detailKey==="rbs_courts","a service's pin does not open its page"); $("#backBtn").click(); ok(currentView==="board"&&RB_VIEW.lens==="services","back from a pin loses the map"); RB_VIEW.lens=null; RB_VIEW.reg="all"; render(); ok(rbLens()==="rebuilt","the map does not start with the damage"); bd=$("#rbBoard");
  openDetail("rebuild"); ok(currentView==="board"&&!detailKey&&$("#rbBoard"),"a link to the rebuild does not land on the board");
  currentView="detail"; detailKey="rebuild"; render(); ok(currentView==="board"&&!detailKey,"an old link to the rebuild's page does not land on the board");
  window.rbPg=function(){ currentView="board"; detailKey=null; render(); return $(".rbpage"); };
  var d=rbPg();
  ok(d&&d.querySelectorAll("[data-rbpace]").length===3&&d.querySelector('[data-rbpace="allOut"].on')&&/Oregonians still displaced/.test(d.textContent)&&/Goal for the term/.test(d.textContent)&&/75% of the rebuild line until the work is finished/.test(d.textContent),"the rebuild's page is missing: "+(d?d.textContent.slice(0,300):"none"));
  ok(d.querySelectorAll('[data-rbpanel="all"] .rb-rows .rb-row').length===3&&d.querySelector(".rb-bar u"),"the page does not show three tracks against the goal");
  d.querySelector('[data-rbpace="steady"]').click();
  ok(GAME.rebuild.pace==="steady"&&$('.rbpage [data-rbpace="steady"].on')&&currentView==="board"&&!detailKey,"a pace button does not set the pace, or leaves the board");
  // where the repairs go first: a track faster, the region warmer, the others cooler
  ok(rbPrio()==="even"&&R.prio==="even"&&d.querySelectorAll(".rb-prio [data-rbprio]").length===4,"the rebuild does not start with the repairs spread evenly, or the card has no choice");
  var bs0=rbStep("bridges"), hs0=rbStep("homes"); $('.rbpage [data-rbprio="metro"]').click();
  ok(R.prio==="metro"&&$('.rbpage [data-rbprio="metro"].on')&&currentView==="board"&&!detailKey&&near(rbStep("bridges"),bs0*rbPrioM("bridges",R),0.001)&&rbPrioM("bridges",R)>1&&rbPrioM("homes",R)>1&&rbCrew("homes",R).metro>RB_REG_W.homes.metro*1.2,"putting the metro first does not send it more crews and speed the state: "+[R.prio,rbStep("bridges"),bs0,rbPrioM("bridges",R)].join(" "));
  var pm=countyGrudge("Multnomah"), pc=countyGrudge("Clatsop"), pr=countyGrudge("Harney"), pt=JSON.stringify(R);
  rbPrioTick(); rbPrioTick();
  var mg=GAME.grudges.filter(function(g){ return g.target==="c_Multnomah"&&/first$/.test(g.label); });
  ok(mg.length===1&&near(countyGrudge("Multnomah")-pm,2*RB_PRIO_UP,0.05)&&countyGrudge("Clatsop")<pc-1&&countyGrudge("Harney")===pr,"the metro first does not warm the metro and cool the coast, or reaches the east: "+[countyGrudge("Multnomah")-pm,countyGrudge("Clatsop")-pc,countyGrudge("Harney")-pr,mg.length].join(" "));
  rbSetPrio("coast"); ok(near(rbStep("hospitals"),RB_TRACKS.hospitals.rate*rbPrioM("hospitals",R)*rbSeasonX()*rbFuelX()*rbAuthorityX()*rbPowersX()*R.mods.hospitals*RB_PACE[R.pace].x*rbLinkStepX(),0.001)&&rbPrioSpeed("coast")<0.98&&rbPrioSpeed("metro")>1&&near(rbPrioSpeed("even"),1,0.0001),"the coast first does not cost the state speed, or the metro first gain it");
  // region by region: the coast first pulls the coast ahead of where it would be
  var Rc=JSON.parse(JSON.stringify(R)), Re=JSON.parse(JSON.stringify(R)); Re.prio="even";
  for(var qq=0;qq<4;qq++){ ["homes","bridges","hospitals"].forEach(function(k){ Rc[k]=rbRegStep(Rc,k,rbStep(k,Rc)); Re[k]=rbRegStep(Re,k,rbStep(k,Re)); }); }
  ok(rbRegAvg("coast",Rc)>rbRegAvg("coast",Re)+1.5&&rbRegAvg("metro",Rc)<rbRegAvg("metro",Re)&&near(rbRegAvg("coast",Re)-rbRegAvg("metro",Re),rbRegAvg("coast",R)-rbRegAvg("metro",R),0.6),"the coast first does not pull the coast ahead, or spreading evenly does not keep the regions level: "+[rbRegAvg("coast",Rc),rbRegAvg("coast",Re),rbRegAvg("metro",Rc),rbRegAvg("metro",Re)].join(" "));
  var wm=0; ["metro","valley","coast"].forEach(function(r){ wm+=RB_REG_W.homes[r]*rbRegVal(r,"homes",Re); }); ok(near(wm,Re.homes,0.2),"the regions do not average to the state: "+wm+" "+Re.homes);
  var Rx=JSON.parse(JSON.stringify(Re)); Rx.bridges=95; Rx.reg.metro.bridges=100; Rx.reg.valley.bridges=100; Rx.reg.coast.bridges=-233.33; var b0=Rx.bridges, nb=rbRegStep(Rx,"bridges",3); ok(near(nb,Math.min(100,b0+3),0.15),"crews that finish a region do not move on: "+nb);
  // what each region carries: businesses and taxes on the metro, connections and offices on the valley, and who stays away on the coast
  { var mk=function(p){ var o=JSON.parse(JSON.stringify(R)); o.homes=o.bridges=o.hospitals=10; o.reg={}; o.prio=p; for(var i=0;i<5;i++)["homes","bridges","hospitals"].forEach(function(k){ o[k]=rbRegStep(o,k,7*rbPrioM(k,o)); }); return o; };
    var M=mk("metro"), V=mk("valley"), C=mk("coast"), E=mk("even"), rk=GAME.rebuild;
    ok(rbBusiness(M)>rbBusiness(E)+2&&rbBusiness(M)>rbBusiness(V)+2&&rbBusiness(C)<rbBusiness(E),"the metro first does not reopen businesses sooner: "+[M,V,C,E].map(function(x){ return rbBusiness(x); }));
    ok(rbLink(V)>rbLink(E)+3&&rbLink(V)>rbLink(M)+3&&rbServiceOpen("universities",V)>rbServiceOpen("universities",M)&&rbServiceOpen("courts",V)>rbServiceOpen("courts",E),"the valley first does not reconnect the state sooner: "+[M,V,C,E].map(function(x){ return rbLink(x); }));
    ok(rbCoastLagX(C)<rbCoastLagX(E)*0.7&&rbCoastLagX(E)<rbCoastLagX(M)*0.8&&rbCoastLagX(E)<rbCoastLagX(V)*0.8,"the coast first does not keep the coast's people: "+[M,V,C,E].map(function(x){ return rbCoastLagX(x); }));
    GAME.rebuild=E; var te=revenueBySource().personalIncome, xe=rbMetroTaxX(); GAME.rebuild=M; var tm=revenueBySource().personalIncome, xm=rbMetroTaxX(); GAME.rebuild=rk;
    ok(near(xe,1,0.001)&&xm>1.01&&near(tm/te,xm/xe,0.002),"the metro ahead pays no more tax: "+[xe,xm,tm/te]);
    ok(["metro","valley","coast"].every(function(r){ return rbAvg(E)-rbRegAvg(r,E)<RB_LAG_AT/4; }),"spreading evenly leaves a region behind");
    var pV=rbProject(1.5,null,false,"valley"), pC=rbProject(1.5,null,false,"coast"); ok(pC.perm<pV.perm&&rbProject(1.5,null,false,"metro").bizYear>pV.bizYear&&R.prio!=="valley","the projection does not follow the region put first: "+[pC.perm,pV.perm]); }
  var dr=rbRegDisplaced(Re), ds=dr.metro+dr.valley+dr.coast; ok(Math.abs(ds-rbDisplaced(Re))<=200&&dr.coast>0,"the regions' displaced do not add up: "+JSON.stringify(dr));
  var lagR=JSON.parse(JSON.stringify(R)); GAME.rebuild=lagR; lagR.homes=lagR.bridges=lagR.hospitals=50; lagR.reg={coast:{homes:-60,bridges:-60,hospitals:-60}}; rbRegionTick(); GAME.rebuild=R;
  ok(GAME.grudges.some(function(g){ return g.target==="c_Clatsop"&&/left the coast behind/.test(g.label)&&g.value<0; })&&!GAME.grudges.some(function(g){ return g.target==="c_Multnomah"&&/left .* behind/.test(g.label); }),"a region left behind does not turn on you");
  GAME.grudges=GAME.grudges.filter(function(g){ return !/^The rebuild left/.test(g.label); });
  rbSetPrio("even"); ok(rbStep("bridges")===bs0,"spreading the repairs evenly does not restore the pace");
  var rg=rbPg(); ok(rg.querySelector(".rb-regsvg")&&rg.querySelectorAll(".rb-regsvg path").length===36&&rg.querySelectorAll('[data-rbpanel="valley"] .rb-rows .rb-row').length===3&&/state as a whole rebuilds [0-9]+% faster/.test(rg.textContent)&&rg.querySelectorAll('#rbp_prio .rb-fx').length===4&&/Reconnected Q/.test(rg.querySelector(".rb-prio").textContent)&&!/NaN|undefined/.test(rg.innerHTML),"the board has no region map, rows or honest priority: "+(rg.querySelector(".rb-prio")||{}).textContent);
  // the decisions in each region: what it fixes first, its units, its project
  (function(){ var keep=JSON.stringify(R), kt=GAME.turn, kg=JSON.stringify(GAME.grudges), kl=GAME.log.length, ksn=GAME.splashNext, kdr=GAME.lastDilemmaResult, ks=Object.assign({},GAME.activeSituations), R0=JSON.parse(keep), C=function(x){ return Object.assign(JSON.parse(keep),x||{}); }, tr=["homes","bridges","hospitals"];
    tr.forEach(function(k){ var A=C({first:{metro:k}}), B=C(); tr.forEach(function(x){ var sa=rbStep(x,A), sb=rbStep(x,B); ok(x===k?sa>sb:sa<sb,"fixing "+k+" first does not move "+x+" the right way"); A["_"+x]=sa; B["_"+x]=sb; });
      var c0=rbRegVal("coast",tr[0],B); tr.forEach(function(x){ A[x]=rbRegStep(A,x,A["_"+x]); B[x]=rbRegStep(B,x,B["_"+x]); }); ok(rbRegVal("metro",k,A)>rbRegVal("metro",k,B)+0.3&&Math.abs(rbRegVal("coast",k,A)-rbRegVal("coast",k,B))<0.25,"fixing "+k+" first in the metro moves the coast, or not the metro: "+[rbRegVal("metro",k,A),rbRegVal("metro",k,B),rbRegVal("coast",k,A),rbRegVal("coast",k,B)]); });
    ok(rbFirstM("homes",R)===1&&rbStep("homes",C({first:{metro:"nothing"}}))===rbStep("homes",C()),"no choice, or a bad one, changes the speed");
    var D9=C({first:{metro:"homes"}}); D9.homes=100; ok(rbFirstX("metro","bridges",D9)===1,"a finished track still slows the others");
    // units: each region's own, adding up to the state's, and only for the people there
    ok([0,1,2,3].every(function(i){ var n=0; for(var r in RB_UNIT_REG)n+=RB_UNIT_REG[r][i]; return n===RB_UNIT_LV[i]; }),"the regions' units do not add up to the state's");
    var U=C({unitLv:0,unitAt:{metro:0,valley:0,coast:3},unitCap:0}); for(var i=0;i<4;i++)rbUnitTick(U); var H=rbHousing(U), cc=rbUnitCaps(U); ok(cc.coast>0&&cc.metro===0&&cc.valley===0&&H.reg.coast.T>0&&H.reg.metro.T===0&&H.T+H.F+H.S===H.D,"units on the coast stand somewhere else: "+JSON.stringify([cc,H]));
    ok(rbCoastPoolX(U)<rbCoastPoolX(C())&&rbShelterGap(C({unitAt:{metro:3,valley:0,coast:0},unitCap:25000,unitReg:{metro:25000}}))<rbShelterGap(C({unitAt:{metro:0,valley:3,coast:0},unitCap:25000,unitReg:{valley:25000}})),"units on the coast do not keep its people, or the metro's do not weigh most on homelessness");
    var old=C({unitLv:2,unitCap:40000}); delete old.unitReg; delete old.unitAt; var oc=rbUnitCaps(old); ok(near(oc.metro+oc.valley+oc.coast,40000,1)&&oc.coast>0&&rbUnitAt("coast",old)===2,"an older save loses its units: "+JSON.stringify(oc));
    rbSetUnits(0); rbSetUnitAt("coast",2); ok(rbUnitAt("coast")===2&&rbUnitAt("metro")===0&&rbUnitTotal(R)===RB_UNIT_REG.coast[2],"one region's units move the others"); rbSetUnitAt("metro",2); rbSetUnitAt("valley",2); ok(!R.unitAt&&R.unitLv===2,"every region at one level is not the state's level"); rbSetUnitAt("valley",0); rbSetUnits(1); ok(!R.unitAt&&rbUnitAt("valley")===1,"setting the state's units leaves a region behind"); rbSetUnits(0);
    // the projects: money and crews while they run, one crew project at a time, and what each does when it is done
    R.homes=5; R.bridges=12; R.hospitals=8; delete R.reg; delete R.port; R.linked=null;
    for(var r in RB_SPECIAL){ var P=RB_SPECIAL[r]; ok(!rbSpecLock(r)&&!/NaN|undefined|  /.test(P.say+P.desc)&&P.desc.length>120,"the project for "+r+" cannot start, or reads badly: "+rbSpecLock(r)); }
    var s0=rbStep("homes"), c9=rbSpend(); rbSpecStart("valley"); ok(rbSpecOn("valley")&&near(rbSpend()-c9,RB_SPECIAL.valley.cost)&&near(rbStep("homes"),s0*(1-RB_SPEC_CREW),0.001)&&/crews are busy/.test(rbSpecLock("coast"))&&!rbSpecLock("east"),"a project costs nothing, takes no crews, or does not hold the next");
    rbSpecStart("coast"); ok(!rbSpecOn("coast"),"two crew projects run at once"); rbSpecStart("east"); var He=rbHousing(); ok(rbSpecOn("east")&&He.T>0&&near(rbHostX(),(1-RB_HOST_EASE*rbLawOn("hostFund"))*RB_SPEC_EASE),"the host towns take nobody in");
    var K=JSON.stringify(R); rbProject(rbSpendSet(),null,false,null,{spec:Object.assign({},R.spec,{metro:{t:GAME.turn}})}); rbPg(); ok(JSON.stringify(R)===K,"trying a project moves the real ones on");
    var lk=rbLink(); ok(!rbSpecTick(R,GAME.turn).length&&!rbSpecTick(R,GAME.turn+1).length&&rbSpecTick(R,GAME.turn+2).join()==="valley"&&near(rbLink(),lk+RB_SPEC_LINK,0.2)&&rbSpecOn("east"),"the crossing does not open after three quarters: "+[lk,rbLink()]);
    R.spec={}; var cb=rbRegVal("coast","bridges"), mb=rbRegVal("metro","bridges"); rbSpecStart("coast"); [0,1,2].forEach(function(q){ rbSpecTick(R,GAME.turn+q); }); ok(near(rbRegVal("coast","bridges"),cb+3*RB_SPEC_101,0.6)&&near(rbRegVal("metro","bridges"),mb,0.3),"Highway 101 does not lift the coast's bridges alone: "+[cb,rbRegVal("coast","bridges"),mb,rbRegVal("metro","bridges")]);
    R.spec={}; var bz=rbBusiness(); R.spec.metro={t:GAME.turn,done:GAME.turn}; ok(rbBusiness()>bz+5,"the port does not reopen businesses"); rbSpecDone("metro"); ok(R.port===GAME.turn&&RB_MILESTONES.find(function(m){ return m.k==="port"; }).test(R),"the port does not open");
    R.bridges=90; R.hospitals=60; delete R.reg; ok(["metro","valley","coast"].every(function(x){ return rbSpecLock(x)===RB_SPECIAL[x].past; }),"a project that is no longer needed is still on offer");
    // a finished region says what came back, the record lists the projects, and a new law's news leads to its region
    R.homes=R.bridges=R.hospitals=100; R.perm=12000; R.left=Math.max(R.left||0,20000); R.lost=["Rockaway Beach","Waldport"]; R.first={coast:"hospitals"}; var fc=rbRegPanelHTML("coast",R); ok(/Many of the people it was rebuilt for/.test(fc)&&/Rockaway Beach and Waldport have emptied/.test(fc)&&!/hardest to reach|rb-bar|What you can do/.test(fc),"a finished coast still reads as ruins: "+fc.slice(0,400));
    var rh=rbRecordHTML("now"); ok(/Reopen the Port of Portland early<\/span><b>Finished/.test(rh)&&/The coast<\/span><b>Hospitals and clinics first/.test(rh)&&!/NaN|undefined/.test(rh),"the record leaves out the regions' decisions");
    (function(){ var sl=scenLawSpec, nt=scenLawNewsText; scenLawSpec=function(){ return SCENARIOS.bigOne.laws; }; scenLawNewsText=function(){ return "New on the table: <b>"+SCEN_LAWS.coastComeback.name+"</b>, now that "+SCENARIOS.bigOne.laws.when.coastComeback[1]+". It is on New Policies."; }; var nh=rbLawNewsHTML(); scenLawSpec=sl; scenLawNewsText=nt;
      ok(/data-detail="np_coastComeback"/.test(nh)&&/data-rbreg="coast">See the coast</.test(nh)&&!/New Policies/.test(nh),"a new law's news does not lead to its region: "+nh); })();
    // no choice is best at everything
    R=GAME.rebuild=C(); R.homes=5; R.bridges=12; R.hospitals=8; delete R.reg; delete R.spec; var sp=rbSpendSet(), b0=rbProject(sp), T={}; tr.forEach(function(k){ T[k]=rbProject(sp,null,false,null,{first:{metro:k,valley:k,coast:k}}); });
    ok(T.homes.left<T.bridges.left&&T.homes.left<T.hospitals.left&&T.bridges.bizYear>T.homes.bizYear+2&&T.bridges.bizYear>T.hospitals.bizYear+2&&T.hospitals.pull.health>T.homes.pull.health&&T.hospitals.pull.health>T.bridges.pull.health,"one order is best at everything");
    // the card: each row says where it stands and opens in place, and the buttons do what they say
    rbPg(); hit('.rb-rb[data-rbreg="coast"]'); var cd=function(s){ return $('[data-rbpanel="coast"] '+s); }; ok([].map.call(document.querySelectorAll('[data-rbpanel="coast"] .rb-step'),function(x){ return x.dataset.rbact; }).join()==="prio,first,units,spec"&&cd('[data-rbactp="first"]').hidden,"the coast's decisions are wrong");
    cd('[data-rbact="first"]').click(); ok(!cd('[data-rbactp="first"]').hidden&&cd('[data-rbact="first"]').getAttribute("aria-expanded")==="true","a decision does not open in the card"); cd('[data-rbfirst="coast:hospitals"]').click(); ok(rbFirst("coast")==="hospitals"&&!cd('[data-rbactp="first"]').hidden&&/Hospitals/.test(cd('[data-rbact="first"] i').textContent),"choosing what to fix first does nothing, or closes the card");
    cd('[data-rbunitat="coast:1"]').click(); ok(rbUnitAt("coast")===1&&rbUnitAt("metro")===0,"the coast's units button does nothing"); cd("[data-rbspec]").click(); ok(rbSpecOn("coast")&&/Under way/.test(cd('[data-rbact="spec"] i').textContent)&&!cd("[data-rbspec]")&&!/NaN|undefined/.test($("#rbBoard").innerHTML),"the project's button does nothing");
    rbPrioTick(); ok(GAME.grudges.some(function(g){ return g.target==="c_Clatsop"&&/came first$/.test(g.label)&&g.value>0; }),"a region does not thank you for its hospitals");
    RB_VIEW.reg="all"; RB_VIEW.act=null; GAME.rebuild=JSON.parse(keep); R=GAME.rebuild; GAME.turn=kt; GAME.grudges=JSON.parse(kg); GAME.log.length=kl; GAME.splashNext=ksn; GAME.lastDilemmaResult=kdr; GAME.activeSituations=ks; render(); })();
  // where the displaced live: units, family, shelters
  var Hh=rbHousing(); ok(!R.unitLv&&Hh.T===0&&Hh.T+Hh.F+Hh.S===Hh.D&&Hh.F>0&&Hh.S>0&&near(Hh.F,Math.round(Hh.D*rbFamilyShare(R)/100)*100,1),"the displaced are not split between family and shelters: "+JSON.stringify(Hh));
  var lp0=rbLeavePool(R), sb0=rbShelterBase(R); ok(near(sb0,Hh.S,1),"with no units or stipends the shelters are not the base");
  rbSetUnits(2); ok(R.unitLv===2&&/50,000 places/.test(GAME.log[GAME.log.length-1])&&!(R.unitCap>0),"setting units builds them at once, or does not log");
  rbUnitTick(R); ok(R.unitCap===Math.min(RB_UNIT_BUILD,Math.ceil(rbDisplaced()/5000)*5000),"units are not built at their pace: "+R.unitCap);
  rbUnitTick(R); rbUnitTick(R); rbUnitTick(R); var Hu=rbHousing(); ok(R.unitCap<=RB_UNIT_LV[2]&&Hu.T>0&&Hu.S<Hh.S&&rbLeavePool(R)<lp0,"units do not take people out of the shelters, or keep them in Oregon: "+JSON.stringify(Hu));
  var aidOn=!!GAME.activeSituations.fedDisasterAid; ok(near(rbUnitCost(R,false),rbUnitCost(R,true)*RB_UNIT_NOAID)&&near(rbUnitCost(R,true),R.unitCap/10000*RB_UNIT_COST)&&near(rbSpend(),rbWorkCost()+rbTrainCost()+rbHousingCost()),"the units' cost is wrong, or not on the rebuild line");
  GAME.grudges=GAME.grudges.filter(function(g){ return g.label!=="Where the displaced are living"; }); rbHousingTick();
  var gh=GAME.grudges.find(function(g){ return g.target==="m_homelessness"&&g.label==="Where the displaced are living"; }), gp=GAME.grudges.find(function(g){ return g.target==="m_health"&&g.label==="Where the displaced are living"; });
  ok(gh&&gh.value<0&&gp&&gp.value>0,"fewer in shelters does not ease homelessness and health: "+JSON.stringify([gh,gp]));
  var Rq=JSON.parse(JSON.stringify(R)); Rq.homes=99; rbUnitTick(Rq); ok(Rq.unitCap<=Math.ceil(rbDisplaced(Rq)/5000)*5000,"units do not close as people move home");
  ok(rbFamilyShare(Object.assign({},R,{stipend:true}),6)>rbFamilyShare(Object.assign({},R,{stipend:false}),6)*1.5&&near(Math.log(0.5)/Math.log(RB_FAMILY_STIP)/(Math.log(0.5)/Math.log(RB_FAMILY_WEAR)),3,0.25),"stipends do not keep families hosting about three times as long");
  rbSetStipend(true); ok(R.stipend&&rbStipCost()>0&&near(rbStipCost(),rbHousing().F/10000*RB_STIP_COST),"the stipends cost nothing"); rbSetStipend(false);
  ok(RB_MILESTONES.some(function(M){ return M.k==="shelter"; })&&RB_MILESTONES.find(function(M){ return M.k==="shelter"; }).test(Object.assign({},R,{homes:100})),"there is no milestone for the last shelter");
  var p0=rbProject(1.5); R.unitLv=3; var p3=rbProject(1.5); ok(p3.shelter<=p0.shelter&&p3.cost>p0.cost&&p3.left<p0.left,"the projection does not follow the units: "+[p0.shelter,p3.shelter,p0.cost,p3.cost,p0.left,p3.left].join(" ")); R.unitLv=2;
  var hp=rbPg(); ok(hp.querySelector(".rb-hbar")&&hp.querySelectorAll("[data-rbunits]").length===4&&$('[data-rbunits="2"].on')&&/Everyone still out of their home/.test(hp.textContent)&&/In shelters, motels and cars at the term's end/.test(hp.textContent)&&hp.querySelectorAll("#rbp_homes .rb-units .rb-fx").length===4&&!/NaN|undefined/.test(hp.innerHTML),"the board does not show where the displaced live");
  $('[data-rbunits="0"]').click(); ok(R.unitLv===0&&$('[data-rbunits="0"].on'),"the units buttons do not set the level");
  $("[data-rbstip]").click(); ok(R.stipend&&$("[data-rbstip].on"),"the stipend button does not pay hosts"); $("[data-rbstip]").click(); ok(!R.stipend,"the stipend button does not stop");
  R.unitCap=0; GAME.grudges=GAME.grudges.filter(function(g){ return g.label!=="Where the displaced are living"; });
  ok(/25,000 places/.test(DILEMMAS.rbShelter.options[0].text)&&/15,000 of the displaced/.test(DILEMMAS.rbShelter.options[2].text),"the shelter card does not say what it builds");
  var gN=GAME.grudges.length; rbPrioTick(); ok(GAME.grudges.length===gN,"spreading the repairs evenly still moves the counties");
  // the pace as dollars: the slider, and what each pace costs and spares
  ok(near(rbSpeedAt(0.6),0.55)&&near(rbSpeedAt(1.5),1)&&near(rbSpeedAt(3),1.6)&&near(rbSpeedAt(2.25),1.3),"the pace's speed does not follow the presets' line");
  rbSetSpend(1.9); ok(R.spend===1.9&&near(rbSpend(),1.9*rbCostX())&&near(rbFraudPaceX(R),1.4,0.001)&&rbPreset()===null&&/\$1\.9B-a-year pace/.test(rbPaceText()),"the slider does not set the dollars: "+JSON.stringify([R.spend,R.pace,rbSpend()]));
  rbSetSpend(3); ok(R.spend==null&&R.pace==="allOut","a preset's figure is not that preset"); rbSetPace("steady"); ok(R.spend==null&&R.pace==="steady","a preset does not clear the slider");
  var Rp=JSON.stringify(R), tp=GAME.turn, gp=GAME.grudges.length, lp=GAME.log.length;
  var pS=rbProject(1.5), pA=rbProject(3), pM=rbProject(0.6);
  ok(JSON.stringify(R)===Rp&&GAME.turn===tp&&GAME.rebuild===R&&GAME.grudges.length===gp&&GAME.log.length===lp,"the projection changes the game");
  ok(near(pS.homes,rbAtTermEnd("homes"),1)&&near(pS.bridges,rbAtTermEnd("bridges"),1),"the projection does not match the tracks' own forecast: "+[pS.homes,rbAtTermEnd("homes")].join(" "));
  ok(pA.disp<pS.disp&&pS.disp<pM.disp&&pA.dispYears<pM.dispYears&&pA.left<pM.left&&pA.cost>pS.cost&&pS.cost>pM.cost&&pA.other<pM.other&&pA.pull.health>pM.pull.health&&pA.pull.gdp>pM.pull.gdp&&pA.boom.gdp>pM.boom.gdp&&pA.biz>=pM.biz&&pA.fraud>pS.fraud&&pA.mood>=pM.mood,"the projection does not trade money for the toll: "+JSON.stringify([pM.disp,pS.disp,pA.disp,pM.cost,pA.cost,pM.pull,pA.pull,pM.mood,pA.mood]));
  ok(pS.pull.gdp<0&&pS.pull.health<0&&pS.pull.unemployment>0&&near(pS.boom.gdp,RB_BOOM_GDP,0.01)&&rbQuakePull("health")<0,"the projection has no drag on growth and health: "+JSON.stringify(pS.pull));
  var pg=rbPg();
  ok(pg.querySelector("#rbSpend")&&pg.querySelectorAll("[data-rbpace] .rb-fx").length===3&&pg.querySelectorAll("#rbLead .rb-t").length===18&&pg.querySelectorAll("#rbLead i").length===0&&/Years spent displaced/.test(pg.textContent)&&/Public health: the quake's drag/.test(pg.textContent)&&/the rebuild's lift/.test(pg.textContent)&&pg.querySelectorAll(".rb-econ .rb-t").length===3&&/before the quake/.test(pg.textContent)&&!/NaN|undefined/.test(pg.innerHTML),"the rebuild's page has no slider, toll or health and economy: "+pg.textContent.slice(0,400));
  var sl=$("#rbSpend"); sl.value="1.8"; sl.dispatchEvent(new Event("input"));
  ok(/Where this would lead/.test($("#rbLead").textContent)&&$("#rbLead i.g")&&$("#rbLead i.r")&&/fewer|less than now/.test($("#rbLead").textContent)&&R.spend==null&&/\$1\.8B a year/.test($("#rbSpendOut").textContent),"moving the slider does not show where it leads, or commits it");
  sl.dispatchEvent(new Event("change")); ok(R.spend===1.8&&$("#rbSpend").value==="1.8"&&currentView==="board","letting go of the slider does not set the pace");
  rbSetPace("steady");
  // each choice carries its own effects: the numbers are the projections' differences
  (function(){ var a=rbProject(rbSpendSet()), b=rbProject(rbPaceCost("allOut")), h=rbFxHTML(a,b), dl=Math.round((b.left-a.left)/100)*100;
    ok(dl<0&&h.indexOf(Math.abs(dl).toLocaleString("en-US")+" fewer have left Oregon")>0&&h.indexOf('class="g"')>0&&!/NaN|undefined/.test(h),"full crews' effects are wrong: "+h);
    ok((h.match(/<span class="[gr]?">/g)||[]).length<=RB_FX_MAX+1&&/B (more|less) from the state/.test(h),"the effects run long or leave out the money: "+h); ok(/Little would change/.test(rbFxHTML(a,a)),"no difference has effects");
    var P0=JSON.stringify(R); var u=rbProject(rbSpendSet(),null,false,null,{unitLv:2}); ok(JSON.stringify(R)===P0&&u.cost>a.cost,"trying the units changes the game or costs nothing"); })();
  // where the dollars go: a share a track, diminishing returns, a finished track's share to the others
  ok(!R.split&&rbSplitEven()&&near(rbSplitX("homes"),1)&&near(rbSplitX("bridges"),1),"the dollars do not start split evenly");
  var hs1=rbStep("homes"), bs1=rbStep("bridges"), ps1=rbStep("hospitals");
  rbSetSplit({homes:0.5,bridges:0.25,hospitals:0.25});
  ok(R.split&&near(R.split.homes,0.5)&&near(rbStep("homes"),hs1*Math.pow(1.5,RB_SPLIT_EXP),0.001)&&near(rbStep("bridges"),bs1*Math.pow(0.75,RB_SPLIT_EXP),0.001)&&/50% to homes/.test(GAME.log[GAME.log.length-1]),"a split does not move speed between the tracks: "+JSON.stringify(R.split));
  var sumX=function(){ return rbSplitX("homes")+rbSplitX("bridges")+rbSplitX("hospitals"); };
  var unevenSum=sumX(); rbSetSplit({homes:1/3,bridges:1/3,hospitals:1/3}); ok(!R.split&&near(sumX(),3)&&unevenSum<3,"an even split does not rebuild the most in all: "+unevenSum);
  var mv=rbSplitMove({homes:1/3,bridges:1/3,hospitals:1/3},"homes",0.6); ok(near(mv.homes+mv.bridges+mv.hospitals,1)&&near(mv.bridges,0.2)&&near(mv.hospitals,0.2),"moving one share does not take from the others in proportion: "+JSON.stringify(mv));
  mv=rbSplitMove({homes:0.3,bridges:0.6,hospitals:0.1},"homes",0.35); ok(mv.hospitals>=RB_SPLIT_MIN-1e-9&&mv.bridges<=RB_SPLIT_MAX+1e-9&&near(mv.homes+mv.bridges+mv.hospitals,1),"a share leaves its bounds: "+JSON.stringify(mv));
  var Rf=JSON.parse(JSON.stringify(R)); Rf.hospitals=100; ok(near(rbSplitX("homes",Rf),Math.pow(1.5,RB_SPLIT_EXP),0.001),"a finished track's share does not go to the others");
  var pE=rbProject(1.5), pH=rbProject(1.5,{homes:0.6,bridges:0.2,hospitals:0.2}); ok(pH.homes>pE.homes&&pH.bridges<pE.bridges&&pH.disp<pE.disp,"the projection does not follow the split: "+[pE.homes,pH.homes,pE.disp,pH.disp].join(" "));
  var spg=rbPg(); ok(spg.querySelectorAll("[data-rbsplit]").length===3&&/Where the dollars go/.test(spg.textContent)&&!spg.querySelector("[data-rbspliteven]"),"the board has no split sliders");
  var hsl=$('[data-rbsplit="homes"]'); hsl.value="50"; hsl.dispatchEvent(new Event("input"));
  ok($('[data-rbsplit="bridges"]').value==="25"&&$('[data-rbsplitpct="homes"]').textContent==="50%"&&!R.split,"moving a split slider does not move the others, or commits it");
  hsl.dispatchEvent(new Event("change")); ok(R.split&&near(R.split.homes,0.5)&&$("[data-rbspliteven]"),"letting go of a split slider does not set the split");
  $("[data-rbspliteven]").click(); ok(!R.split&&!$("[data-rbspliteven]"),"split evenly does not reset the split");
  var mp=rbProject(rbSpendSet()), mch=document.querySelectorAll(".rb-miles .rb-mile"); ok(mch.length===RB_MILESTONES.length&&mp.mile&&Object.keys(mp.mile).length>0&&/Expected Q/.test($(".rb-miles").textContent)&&$("[data-rbtrain]")&&/building trades can take on/.test($("#rbBoard").textContent),"the board has no milestones with dates, or no crews: "+JSON.stringify(mp&&mp.mile));
  $("[data-rbtrain]").click(); ok(R.train&&$("[data-rbtrain].on"),"the training button does not train"); $("[data-rbtrain]").click(); ok(!R.train,"the training button does not stop");
  { var gb=$("[data-rbguest]"); ok(gb&&/Against full crews without them/.test(gb.textContent)&&!/NaN|undefined/.test(gb.textContent)&&+$("#rbSpend").max<=rbCap()+0.051,"no button to hire out-of-state crews, or the slider runs past the limit"); }
  // each public service has a page: why it is as open as it is, when it reopens, how to reopen it faster
  Object.keys(RB_SERVICES).forEach(function(k){ var s=0; rbSvcParts(k).forEach(function(p){ s+=p.v; }); ok(near(clamp(s,0,100),rbServiceOpen(k),0.11),"the parts of "+k+" do not add up: "+s+" "+rbServiceOpen(k)); });
  rbPg(); $('.rbpage [data-detail="rbs_courts"]').click(); var mt=$("#main").textContent;
  ok(detailKey==="rbs_courts"&&/Courts/.test($(".sectionhdr").textContent)&&/Why it is \d+% open/.test(mt)&&/When it reopens/.test(mt)&&/How to reopen it faster/.test(mt)&&$('#main [data-detail="a_odot"]')&&$('#main [data-detail="a_judiciary"]')&&!/NaN|undefined/.test($("#main").innerHTML),"the courts have no page of their own: "+mt.slice(0,300));
  $('#main [data-detail="a_odot"]').click(); ok(detailKey==="a_odot"&&/Back to courts/.test($("#backBtn").textContent),"a page opened from a service does not lead back to it: "+($("#backBtn")||{}).textContent);
  $("#backBtn").click(); ok(currentView==="detail"&&detailKey==="rbs_courts","back does not return to the service");
  ok(/Back to the rebuild/.test($("#backBtn").textContent),"a service's page does not say it goes back to the rebuild: "+$("#backBtn").textContent);
  $("#backBtn").click(); ok(currentView==="board"&&!detailKey&&$("#rbBoard"),"back from a service does not return to the board");
  rbPg(); $('.rbpage [data-detail="m_gdp"]').click(); ok(detailKey==="m_gdp"&&/Back to the rebuild/.test($("#backBtn").textContent),"a statistic opened from the rebuild does not lead back to it");
  $("#backBtn").click(); ok(currentView==="board"&&!detailKey,"back from a statistic does not return to the board");
  currentView="detail"; detailKey="s_cascadiaQuake"; render(); var ql=$('#main [data-detail="rebuild"]'); ok(ql,"the quake's page does not lead to the rebuild");
  ql.click(); ok(currentView==="board"&&!detailKey&&$("#rbBoard"),"the quake's link does not land on the board's rebuild");
  rbPg(); $('.rbpage [data-detail="rbs_universities"]').click(); var cr=$('#main [data-detail="np_campusRecovery"]');
  ok(cr&&/Campus Recovery Fund/.test(cr.textContent)&&$('#main [data-detail="np_cascadiaAuthority"]'),"a law on offer is not among the ways to reopen a service");
  cr.click(); ok(currentView==="policies"&&GAME.polSearch==="Campus Recovery Fund"&&/Campus Recovery Fund/.test($("#main").textContent),"a law on offer does not open on New Policies"); GAME.polSearch="";
  // rows that link look like it, the quake's own laws are shaded, and regular ones are not
  openDetail("rbs_courts"); var rw=function(k){ return $('#main .rbs-go[data-detail="'+k+'"]'); };
  ok(rw("np_cascadiaAuthority")&&rw("np_cascadiaAuthority").classList.contains("scen")&&rw("np_mobileServices").classList.contains("scen")&&rw("np_infraBank")&&!rw("np_infraBank").classList.contains("scen")&&getComputedStyle(rw("np_infraBank").querySelector(".rbs-n")).textDecorationLine==="underline"&&/Shaded laws exist only after the Cascadia quake/.test($("#main").textContent),"the ways to reopen a service do not read as links, or the quake's laws are not shaded");
  GAME.polScen="bigOne"; rw("np_infraBank").click(); ok(currentView==="policies"&&!GAME.polScen&&/Infrastructure Capital Program/.test($("#main .catcard").textContent),"a regular law opened from a service is hidden by the filter");
  // New Policies can list only the quake's laws
  GAME.polSearch=""; render(); var nq=Object.keys(CATALOG).filter(function(id){ return CATALOG[id].scen==="bigOne"; }).length;
  ok($('[data-polscen=""]').getAttribute("aria-pressed")==="true"&&!document.querySelector("#main .catcard.scen"),"New Policies does not open on every law"); $('[data-polscen="bigOne"]').click();
  ok(nq>5&&document.querySelectorAll("#main .catcard").length===nq&&document.querySelectorAll("#main .catcard.scen").length===nq&&$('[data-polscen="bigOne"]').getAttribute("aria-pressed")==="true","the filter does not list the quake's laws alone: "+nq+" "+document.querySelectorAll("#main .catcard").length);
  GAME.polSearch="bridges"; render(); ok(document.querySelectorAll("#main .catcard").length>0&&document.querySelectorAll("#main .catcard:not(.scen)").length===0,"a search leaves the filter"); GAME.polSearch="";
  render(); $('[data-polscen=""]').click(); ok(!GAME.polScen&&document.querySelectorAll("#main .polsec").length>3,"the filter does not come off");
  // the rally's page says what it is worth, and for how long
  { var ra=GAME.situationAge.quakeRally, rt=(currentView="detail",detailKey="s_quakeRally",render(),$("#main").textContent), rl=eventLength(SITUATIONS.quakeRally);
    ok(rt.indexOf("Quarter "+(ra+1)+" of "+rl)>=0&&rt.indexOf("+"+rallyCapitalIn(0).toFixed(1)+" as this quarter ends")>=0&&/It lasts 8 quarters in all/.test(rt)&&!/persists at least|None directly|NaN|undefined/.test(rt),"the rally's page does not say what it gives: "+rt.slice(0,900));
    ok(document.querySelectorAll("#main .rb-toll tbody tr").length===rl-ra,"the rally's table does not run to its end: "+document.querySelectorAll("#main .rb-toll tbody tr").length+" of "+(rl-ra)+" "+document.querySelectorAll("#main .rb-toll").length);
    var next=rallyCapitalIn(0); GAME.situationAge.quakeRally++; ok(near(rallyCapital(),next),"the rally's page promises "+next+" and it pays "+rallyCapital()); GAME.situationAge.quakeRally=rl-1; ok(rallyCapitalIn(0)===0&&/Ends/.test((render(),$("#main").textContent)),"the rally's last quarter promises capital: "+rallyCapitalIn(0)+" "+$("#main").textContent.slice(0,200)); GAME.situationAge.quakeRally=ra; }
  // the quake's laws in the Issue Web and the Focus Chart
  { var had=!!POLICIES.cascadiaAuthority; if(!had){ POLICIES.cascadiaAuthority=JSON.parse(JSON.stringify(CATALOG.cascadiaAuthority)); POLICIES.cascadiaAuthority.enacted=true; }
    currentView="board"; detailKey=null; render(); var nd=$('#boardSvg [data-node="p_cascadiaAuthority"] .bn-ring'), od=$('#boardSvg [data-node="p_stateSchoolFund"] .bn-ring');
    ok(nd&&nd.getAttribute("fill")==="var(--fill-scen)"&&od.getAttribute("fill")==="var(--paper-2)","the quake's laws are not purple in the Issue Web");
    window._fw.id="p_cascadiaAuthority"; fwRender(); ok($("#fwCenter").classList.contains("scen"),"the quake's laws are not purple in the Focus Chart"); window._fw.id=null; if(!had)delete POLICIES.cascadiaAuthority; }
  currentView="board"; detailKey=null; render();
  // the recovery beyond the tracks
  ok(rbSeasonX(0)===0.85&&rbSeasonX(1)===1.15&&rbSeasonX(2)===1.15&&rbSeasonX(3)===0.85&&rbRainy(3)&&!rbRainy(2),"the seasons are wrong");
  ok(GAME.quakeTurn===0&&rbQ()===1&&rbPower()===RB_POWER0+RB_POWER_RATE,"power does not come back on its own: "+rbPower());
  var Rs=JSON.stringify(GAME.rebuild), tn=GAME.turn;
  ok(R.left>0&&R.leftQ===R.left&&R.backQ===0,"no one leaves Oregon in the first quarter of rebuilding: "+JSON.stringify(R));
  R.homes=0; R.bridges=0; R.hospitals=0; R.left=0;
  ok(near(rbBusiness(),20+0.15*rbPower())&&near(rbSchools(),15+0.15*rbPower()),"businesses or schools with nothing rebuilt: "+rbBusiness()+" "+rbSchools());
  R.homes=R.bridges=R.hospitals=75; GAME.turn=8;
  ok(near(rbBusiness(),RB_MEASURES.business.goal,0.06)&&near(rbSchools(),RB_MEASURES.schools.goal,0.06)&&rbPower()===100,"the measures' goals do not match the tracks' goal: "+rbBusiness()+" "+rbSchools());
  GAME.turn=tn; R.left=100000; ok(rbBusiness()<RB_MEASURES.business.goal-3,"businesses do not lose customers who leave");
  // each statistic follows its own measure
  R.homes=0; R.bridges=40; R.hospitals=75; R.left=0;
  ok(near(rbIndSev("hospitals"),SITUATIONS.cascadiaQuake.decays.floor,0.001)&&rbMetricX("health")<1&&rbMetricX("homelessness")>1&&rbMetricX("environment")===1,"the statistics do not follow their measures: "+[rbMetricX("health"),rbMetricX("homelessness"),rbMetricX("environment")].join(" "));
  ok(near(sitMitigation("cascadiaQuake","health"),sitMitigation("cascadiaQuake")*rbMetricX("health"),0.0001),"the quake's pull on health does not follow the hospitals");
  // people leave, more as time passes; they take their taxes; some come back
  R.homes=10; R.bridges=10; R.hospitals=10; R.left=0; R.leaveX=1; GAME.turn=2; rbMigrate(); var early=R.leftQ;
  R.left=0; GAME.turn=8; rbMigrate(); var late=R.leftQ;
  ok(early>2000&&late>early*1.4,"people do not leave faster as the months pass: "+early+" "+late);
  R.left=0; GAME.turn=7; R.leaveX=0.5; rbMigrate(); var lowX=R.leftQ; R.left=0; R.leaveX=1; rbMigrate(); var stu=rbStudentsLeaving(); ok(stu>0&&near(lowX-stu,(R.leftQ-stu)*0.5,200),"a choice that keeps people here does not, or students do not leave while the campuses are closed: "+[lowX,R.leftQ,stu].join(" "));
  R.left=0; var p0=revenueBySource().personalIncome; R.left=100000; var p1=revenueBySource().personalIncome;
  ok(near(p1/p0,1-RB_TAX_W*100000/RB_OR_POP,0.002)&&rbTaxLost()>0.3&&rbTaxBaseX()<1,"the people who left do not take their income taxes: "+(p1/p0)+" "+rbTaxLost());
  R.homes=95; R.bridges=95; R.hospitals=95; R.left=60000; GAME.turn=11; rbMigrate(); ok(R.backQ>R.leftQ&&R.backQ>1500,"no one comes home when the rebuild is nearly done: "+R.backQ+" "+R.leftQ);
  ok(SITUATIONS.rbComingHome.trigger()&&!SITUATIONS.rbExodus.trigger(),"coming home is not a bright spot");
  R.leftQ=7000; R.backQ=0; ok(SITUATIONS.rbExodus.trigger()&&!SITUATIONS.rbComingHome.trigger()&&/have left the state since the quake/.test(SITUATIONS.rbExodus.desc),"many leaving is not a crisis");
  R.leftQ=3000; ok(SITUATIONS.rbExodus.clear(),"the exodus does not ease");
  // voters' patience
  R.homes=R.bridges=R.hospitals=10; GAME.turn=4;
  ok(rbQ()===4&&rbExpected()===RB_EXPECT0*4&&near(rbGap(),RB_EXPECT0*4-10)&&rbExpectAt(8)===RB_EXPECT0*4+RB_EXPECT*4,"what voters expect: "+rbExpected());
  GAME.grudges=GAME.grudges.filter(function(g){ return !/voters expected/.test(g.label); });
  rbPatienceTick(); rbPatienceTick();
  var pg=GAME.grudges.filter(function(g){ return g.target==="v_moderate"&&/behind what voters expected/.test(g.label); });
  ok(pg.length===1&&near(pg[0].value,-2*RB_PATIENCE_K*(RB_EXPECT0*4-10),0.01),"a rebuild behind what voters expect does not cool them: "+JSON.stringify(pg));
  R.homes=R.bridges=R.hospitals=50; rbPatienceTick();
  ok(GAME.grudges.some(function(g){ return g.target==="v_moderate"&&/ahead of what voters expected/.test(g.label)&&g.value>0; }),"a rebuild ahead of what voters expect does not warm them");
  GAME.grudges=GAME.grudges.filter(function(g){ return !/voters expected/.test(g.label); });
  // the anniversary
  R.homes=R.bridges=R.hospitals=0; GAME.lastDilemmaResult=null; GAME.splashNext=null; GAME.splashLater=null; var ms=GAME.mandateShock||0; rbAnniversary(1);
  ok(GAME.lastDilemmaResult&&GAME.lastDilemmaResult.title==="One Year After the Quake"&&GAME.mandateShock===ms-6&&/mandate falls by 6/.test(GAME.lastDilemmaResult.desc),"the anniversary does not judge the rebuild: "+JSON.stringify(GAME.lastDilemmaResult)+" "+(GAME.mandateShock-ms));
  GAME.lastDilemmaResult=null; GAME.mandateShock=ms;
  GAME.lastDilemmaResult=null; rbAnniversary(4); ok(GAME.lastDilemmaResult&&GAME.lastDilemmaResult.title==="Four Years After the Quake","the fourth anniversary does not take stock"); GAME.lastDilemmaResult=null;
  rbAnniversary(3); ok(GAME.lastDilemmaResult&&GAME.lastDilemmaResult.title==="Three Years After the Quake"&&/^Three years ago/.test(GAME.lastDilemmaResult.desc),"the third anniversary does not take stock: "+(GAME.lastDilemmaResult||{}).title);
  GAME.lastDilemmaResult=null; GAME.mandateShock=ms;
  // there are no aftershocks, and the code choices move Infrastructure Strain
  ok(!SITUATIONS.rbAftershock&&typeof RB_SHOCK_P==="undefined","an aftershock can still strike");
  { var gs=function(i){ var n=GAME.grudges.length, r0=JSON.stringify(GAME.rebuild); DILEMMAS.rbCode.options[i].apply(); var v=GAME.grudges.slice(n).filter(function(x){ return x.target==="i_infraStrain"; })[0]; GAME.grudges.length=n; GAME.rebuild=JSON.parse(r0); R=GAME.rebuild; return v.value; };
    var c0=gs(0), c1=gs(1); ok(c0===-7&&c1===6&&/by 7 points/.test(DILEMMAS.rbCode.options[0].text)&&/by 6 points/.test(DILEMMAS.rbCode.options[1].text)&&(CATALOG.seismicCode||POLICIES.seismicCode).indicatorEffects.infraStrain===-5,"the code choices do not move Infrastructure Strain as they say: "+c0+" "+c1); }
  // winter in the shelters
  R.homes=0; R.sites=false; var wx=rbWinterX(); R.sites=true;
  ok(near(rbWinterX(),wx*0.5)&&near(sitMitigation("rbShelterWinter"),rbWinterX()),"temporary housing sites do not soften the winter");
  R.sites=false; GAME.activeSituations.rbShelterWinter=false; GAME.turn=6; rollScenarioBeats();
  ok(GAME.activeSituations.rbShelterWinter&&eventLength(SITUATIONS.rbShelterWinter)===2,"winter in the shelters does not come as the summer ends");
  endSituation("rbShelterWinter");
  GAME.lastDilemmaResult=null; GAME.splashNext=null; GAME.splashLater=null;
  GAME.rebuild=JSON.parse(Rs); R=GAME.rebuild; GAME.turn=tn;
  // public services close with the quake and reopen with the rebuild
  R.homes=R.bridges=R.hospitals=0; R.svcMods=[]; R.svcOpen={}; GAME.turn=0;
  ok(Object.keys(RB_SERVICES).every(function(k){ return rbServiceOpen(k)<RB_SVC_OPEN; }),"a public service is open the day of the quake: "+Object.keys(RB_SERVICES).map(function(k){ return k+" "+rbServiceOpen(k); }).join(", "));
  var ux=rbServiceX("universities"); ok(near(ux,RB_SERVICES.universities.floor+(1-RB_SERVICES.universities.floor)*rbServiceOpen("universities")/100,0.001)&&ux<0.5,"a closed university delivers too much: "+ux);
  var up=policyEffect(POLICIES.universities,"education"); R.homes=R.bridges=R.hospitals=100; GAME.turn=8; var uf=policyEffect(POLICIES.universities,"education");
  ok(uf>up*1.8&&rbServiceOpen("universities")===100&&rbServiceX("universities")===1,"the universities do not deliver more once they reopen: "+up+" "+uf);
  R.homes=R.bridges=R.hospitals=0; GAME.turn=0;
  var jx=rbSvcAgencyX("judiciary"); ok(jx<0.7&&rbSvcAgencyX("corrections")===1&&rbSvcLawX(POLICIES.incomeTax)===1,"the courts are not held back, or a law with no service is: "+jx);
  ok(SITUATIONS.rbCampusClosed.trigger()&&/students transfer/.test(SITUATIONS.rbCampusClosed.desc)&&rbStudentsLeaving()>0,"closed campuses are not a crisis that sends students away");
  // reopening is news, the universities' a bright spot, once each
  GAME.lastDilemmaResult=null; GAME.splashNext=null; GAME.splashLater=null; R.homes=R.bridges=R.hospitals=60; GAME.turn=5; GAME.log=[]; rbServicesTick();
  ok(R.svcOpen.universities===5&&GAME.activeSituations.rbCampusOpen&&!GAME.activeSituations.rbCampusClosed&&allS().some(function(r){ return r.title==="The Universities Reopen"; })&&/courts are hearing cases/.test(GAME.log.join(" ")),"reopenings are not news: "+JSON.stringify(R.svcOpen)+" "+GAME.log.join(" | "));
  ok(SITUATIONS.rbCampusClosed.clear()&&rbStudentsLeaving()===0,"the campus crisis does not end when they reopen");
  endSituation("rbCampusOpen"); GAME.log=[]; rbServicesTick(); ok(!GAME.activeSituations.rbCampusOpen&&!GAME.log.length,"a service reopens twice");
  // the shelter card's campus option holds the universities back
  GAME.lastDilemmaResult=null; GAME.splashNext=null; GAME.splashLater=null;
  var u0=rbServiceOpen("universities"); DILEMMAS.rbShelter.options[2].apply();
  ok(near(rbServiceOpen("universities"),u0-25,0.06)&&R.sites===true,"sheltering the displaced on the campuses does not keep them closed: "+u0+" "+rbServiceOpen("universities"));
  GAME.turn=14; ok(near(rbServiceOpen("universities"),u0,0.06),"the campuses stay shelters for good");
  rbPg(); var svd=$(".rbpage .rb-svc"); ok(svd&&svd.querySelectorAll(".rb-sv").length===6&&/Universities/.test(svd.textContent),"the card does not show the public services");
  GAME.rebuild=JSON.parse(Rs); R=GAME.rebuild; GAME.turn=tn;
  // the Jobs Corps and the Right to Return
  ok(CATALOG.rebuildJobs&&CATALOG.rightToReturn&&CATALOG.rebuildJobs.scen==="bigOne","the recovery's laws are not on offer");
  var js0=rbStep("homes"); R.homes=R.bridges=R.hospitals=10; R.left=0; GAME.turn=7; rbMigrate(); var lj0=R.leftQ;
  _applyEnact("rebuildJobs"); POLICIES.rebuildJobs.eff=1;
  R.left=0; rbMigrate(); var lj1=R.leftQ;
  ok(near(rbJobsX(),1.05)&&lj1<lj0&&spendingByArea().rebuild>rbSpend()+0.35,"the Jobs Corps does not speed the rebuild, keep workers here or cost money: "+[rbJobsX(),lj0,lj1].join(" "));
  R.homes=R.bridges=R.hospitals=60; R.left=50000; rbMigrate(); var rb0=R.backQ;
  _applyEnact("rightToReturn"); POLICIES.rightToReturn.eff=1; R.left=50000; rbMigrate();
  ok(R.backQ>rb0*1.75&&R.backQ>0,"the Right to Return does not bring people home sooner: "+rb0+" "+R.backQ);
  // the electorate after the quake: who left, who is displaced, and where they vote
  R.homes=R.bridges=R.hospitals=55; R.left=140000; R.voteRule=null; R.eastN=0; GAME.turn=6;
  var EL=rbElectorate();
  ok(EL&&EL.left===140000&&EL.rule==="file"&&EL.prog<0&&EL.renters<0,"those who leave do not skew young, renting and progressive: "+JSON.stringify(EL&&{p:EL.prog,r:EL.renters,rule:EL.rule}));
  ok(EL.cty.Lincoln.away>EL.cty.Multnomah.away*0.9&&EL.cty.Clatsop.away>0.03&&EL.cty.Harney.away<0.01&&EL.cty["Hood River"].away<0.01&&EL.cty.Wasco.away<0.01&&EL.cty.Lincoln.prog<-RB_LEAVER_GAP*EL.cty.Lincoln.away*0.8,"the coast does not lose the most voters and move right, or counties the quake missed lose them too: "+[EL.cty.Lincoln.away,EL.cty.Multnomah.away,EL.cty.Harney.away].join(" "));
  var coastal=VOTERS.reduce(function(b,v){ return (v.cw[OR_COUNTIES.findIndex(function(c){return c[0]==="Lincoln";})]||0)>(b.cw[OR_COUNTIES.findIndex(function(c){return c[0]==="Lincoln";})]||0)?v:b; },VOTERS[0]);
  var t1=turnoutProb(coastal); var keepE=rbElectorate; rbElectorate=function(){ return null; }; var t0=turnoutProb(coastal); rbElectorate=keepE;
  ok(t1<t0&&rbVoterX(coastal)<1,"a coastal voter turns out as often after the quake: "+t0+" "+t1);
  // the legislative districts take on their county's change
  ok(districtCounty("house",42)==="Multnomah"&&districtCounty("house",27)==="Washington"&&districtCounty("house",32)==="Tillamook"&&districtCounty("house",60)!=null,"a district is placed in the wrong county: "+[districtCounty("house",42),districtCounty("house",27),districtCounty("house",32)].join(" "));
  var sw=districtCounties("senate",16), sws=0; for(var sk2 in sw)sws+=sw[sk2]; ok(near(sws,1),"a Senate district does not take half of each House district");
  rbElectorate=function(){ return null; }; var lr0=legCompRows("house"); rbElectorate=keepE; var lr1=legCompRows("house");
  var h1=function(rows){ return rows.find(function(r){ return r[0]===1; }); };
  ok(h1(lr1)[3]<h1(lr0)[3]-0.2&&lr1.length===lr0.length,"a coastal district's lean does not move with who left: "+h1(lr0)[3]+" "+h1(lr1)[3]);
  var ren=LEG_BLOCS.indexOf("renters"); ok(h1(lr1)[1][ren]<h1(lr0)[1][ren],"a coastal district keeps as many renters after they leave");
  // the voting card's rule is real now
  var aFile=EL.cty.Lincoln.away; R.voteRule="follow"; var aFol=rbElectorate().cty.Lincoln.away;
  ok(aFol<aFile,"ballots that follow the displaced do not bring more of them to vote: "+aFile+" "+aFol);
  R.voteRule="local"; R.eastN=30000; var EE=rbElectorate();
  ok(EE.east>0&&EE.cty.Deschutes.inflow>0&&EE.cty.Deschutes.prog>EL.cty.Deschutes.prog&&EE.cty.Harney.inflow===0,"the displaced voting east do not move the host counties: "+JSON.stringify(EE.cty.Deschutes));
  R.voteRule=null; R.eastN=0;
  ["follow","local","file"].forEach(function(rule,i){ R.voteRule=null; DILEMMAS.rbVote.options[i].apply(); ok(R.voteRule===rule&&new RegExp(Math.round(RB_VOTE_DROP[rule]*100)+" in every 100").test(DILEMMAS.rbVote.options[i].text()),"the voting card's "+rule+" option does not set the rule or say what it does"); });
  R.voteRule=null; var en0=R.eastN||0, dd0=rbDisplaced(); DILEMMAS.rbEast.options[0].apply(); ok(R.eastN>en0&&near(R.eastN,Math.round(dd0*0.2/100)*100,1),"resettling the displaced east does not count them there: "+R.eastN);
  R.eastN=0; R.d0=JSON.parse(Rs).d0;
  // where it shows: the desk, the county map, the results
  var dk=rbPg(); ok(dk&&/The electorate/.test(dk.textContent)&&/have left since the quake/.test(dk.textContent)&&/more conservative|more progressive/.test(dk.textContent),"the desk does not say who is left to vote");
  ok(/The quake changed who voted/.test(rbRecordHTML("mid"))&&/have left since the quake/.test(rbRecordHTML("now")),"the record does not say how the quake changed the vote");
  cmapMode="quake"; currentView="countymap"; detailKey=null; render(); var cm=document.getElementById("main");
  ok(cm.querySelector('.cmap-modes [data-mode="quake"]')&&/Since the quake/.test(cm.textContent)&&/Voters gone or without a ballot/.test(cm.textContent),"the county map has no view of the quake's toll on the voters");
  var lin=cm.querySelector('.cm-cty[aria-label="Lincoln County"]'); if(lin){ lin.dispatchEvent(new Event("mouseenter")); ok(/Voters since the quake/.test(document.getElementById("cmapInfo").textContent),"a county's panel does not show its voters since the quake"); }
  cmapMode="electorate"; currentView="board"; render();
  // the coast towns that do not come back: those settled away for good never come home
  var gKeep=JSON.stringify(GAME.grudges||[]), sdKeep=GAME.structuralDebt, capKeep=GAME.capital;
  GAME.rebuild=JSON.parse(Rs); R=GAME.rebuild; GAME.turn=R.t0+8; GAME.lastDilemmaResult=null; GAME.splashNext=null; GAME.splashLater=null;
  R.homes=R.bridges=R.hospitals=40; R.left=90000; R.leftCoast=50000; R.perm=0; R.lost=[];
  ok(rbCoastShare()>0.2&&rbCoastShare()<0.8,"the coast's share of those leaving is off: "+rbCoastShare());
  var pq=0; for(var pi=0;pi<6;pi++){ rbMigrate(); } pq=R.perm;
  ok(pq>0&&pq<=R.left&&R.leftCoast>=R.perm&&R.lost.length>=1&&R.lost[0]===RB_LOST_TOWNS[0][1],"nobody from the coast settles away for good, or no town is lost: "+[pq,R.leftCoast,R.lost.join(",")].join(" "));
  var lsp=[GAME.lastDilemmaResult].concat(GAME.splashNext||[],GAME.splashLater||[]).filter(function(s){ return s&&/Is Not Coming Back/.test(s.title); });
  ok(lsp.length===R.lost.length&&/settled out of state for good/.test(lsp[0].desc)&&!/NaN|undefined/.test(lsp[0].desc),"a lost town has no splash, or it reads badly");
  GAME.lastDilemmaResult=null; GAME.splashNext=null; GAME.splashLater=null;
  // those settled away do not come home however good the rebuild
  R.homes=R.bridges=R.hospitals=100; R.left=R.perm; R.leftCoast=R.perm; var pk=R.perm; rbMigrate();
  ok(R.backQ===0&&R.perm>=pk,"those settled away for good come home: "+R.backQ);
  // they are the coast's alone in the electorate
  R.left=60000; R.perm=0; R.voteRule="file"; var EP0=rbElectorate(); R.perm=40000; var EP1=rbElectorate();
  ok(EP1.perm===40000&&EP1.cty.Lincoln.away>EP0.cty.Lincoln.away&&EP1.cty.Multnomah.away<EP0.cty.Multnomah.away,"those settled away are not the coast's: "+[EP0.cty.Lincoln.away,EP1.cty.Lincoln.away,EP0.cty.Multnomah.away,EP1.cty.Multnomah.away].join(" "));
  ok(/settled out of state for good/.test(rbElectorateText(false)),"the electorate does not mention those settled away");
  // the choice on the tsunami zone changes who settles away
  R.retreat=null; var px0=rbPermX(R); R.retreat="buyout"; var px1=rbPermX(R); R.retreat="rebuild"; var px2=rbPermX(R); R.retreat=null;
  ok(px1>px0&&px2<px0&&/30% more/.test(DILEMMAS.rbRetreat.options[0].text)&&/20% fewer/.test(DILEMMAS.rbRetreat.options[1].text),"the tsunami zone choice does not change who settles away, or does not say so");
  R.retreat=null; DILEMMAS.rbRetreat.options[0].apply(); ok(R.retreat==="buyout","the buyout is not remembered"); R.retreat=null;
  // the coast card
  R.perm=20000; R.lost=["Rockaway Beach","Waldport","Port Orford"]; R.permX=1;
  var ct=DILEMMAS.rbCoast.text(); ok(/20,000 people from the coast/.test(ct)&&/Rockaway Beach, Waldport and Port Orford are not coming back/.test(ct)&&!/NaN|undefined/.test(ct),"the coast card reads badly: "+ct.slice(0,160));
  var cc0=countyGrudge("Lincoln"), sd0=GAME.structuralDebt||0; DILEMMAS.rbCoast.options[0].apply();
  ok(R.perm===16000&&near(R.permX,0.5)&&countyGrudge("Lincoln")>cc0&&near((GAME.structuralDebt||0)-sd0,RB_COAST_DEBT,0.001),"the coast revival fund does not bring people home, cost money or please the coast");
  R.permX=1; DILEMMAS.rbCoast.options[2].apply(); ok(near(R.permX,1.25),"letting the coast find its own level does not send more away");
  R.permX=1; var cs0=R.surcharge.length; DILEMMAS.rbCoast.options[1].apply(); ok(R.surcharge.length===cs0+1&&R.surcharge[R.surcharge.length-1].x===0.95,"sharing what is left does not save money");
  var cgate=RB_CARDS.find(function(c){ return c[0]==="rbCoast"; }); R.perm=0; ok(cgate&&!cgate[2](),"the coast card comes before any town is lost"); R.perm=RB_LOST_TOWNS[0][0]; ok(cgate[2](),"the coast card never comes");
  // the westerners who stay east: they settle, they sour the host counties, they vote there
  GAME.rebuild=JSON.parse(Rs); R=GAME.rebuild; GAME.turn=R.t0+6; GAME.lastDilemmaResult=null; GAME.splashNext=null; GAME.splashLater=null;
  R.homes=R.bridges=R.hospitals=30; R.eastN=30000; R.eastStay=0; R.voteRule="file";
  var ja=countyGrudge("Jefferson"), al0=GAME.grudges.filter(function(g){ return g.target==="i_ruralAlienation"; }).reduce(function(s,g){ return s+g.value; },0), es0=rbEastNow(R);
  rbEastSettle(6);
  var al1=GAME.grudges.filter(function(g){ return g.target==="i_ruralAlienation"; }).reduce(function(s,g){ return s+g.value; },0);
  ok(R.eastStay>0&&near(R.eastStay,Math.round(es0*RB_EAST_SETTLE/100)*100,1)&&R.eastN<30000&&countyGrudge("Jefferson")<ja&&al1>al0,"the displaced east do not settle, or the host counties do not mind: "+[R.eastStay,es0,R.eastN,countyGrudge("Jefferson")-ja,al1-al0].join(" "));
  var es1=R.eastStay; rbEastSettle(1); ok(R.eastStay===es1,"the displaced settle east in the first quarters");
  R.eastStay=RB_EAST_MILES[0]-100; R.eastN=40000; rbEastSettle(7);
  var nsp=[GAME.lastDilemmaResult].concat(GAME.splashNext||[],GAME.splashLater||[]).filter(function(s){ return s&&s.title==="The Westerners Who Stayed"; });
  ok(nsp.length===1&&/vote where they live/.test(nsp[0].desc),"the westerners who stayed have no splash");
  GAME.lastDilemmaResult=null; GAME.splashNext=null; GAME.splashLater=null;
  // they vote where they live under any rule
  R.eastN=0; R.eastStay=0; var EN0=rbElectorate(); R.eastStay=20000; var EN1=rbElectorate();
  ok(EN1.stay===20000&&EN1.east===20000&&EN1.cty.Deschutes.inflow>0&&EN1.cty.Deschutes.prog>EN0.cty.Deschutes.prog,"the westerners settled east do not vote there: "+JSON.stringify(EN1.cty.Deschutes));
  ok(/settled east of the Cascades for good/.test(rbElectorateText(false)),"the electorate does not mention the westerners settled east");
  // the newcomers card
  var nt=DILEMMAS.rbNewcomers.text(); ok(/20,000 of the displaced have settled east/.test(nt)&&!/NaN|undefined/.test(nt),"the newcomers card reads badly");
  var jb=countyGrudge("Crook"); R.eastX=1; DILEMMAS.rbNewcomers.options[0].apply(); ok(near(R.eastX,1.33)&&countyGrudge("Crook")>jb,"paying for the newcomers does not please the host counties");
  R.eastX=1; DILEMMAS.rbNewcomers.options[1].apply(); ok(R.eastStay===13400&&near(R.eastX,0.5),"moving the newcomers back west does not move them");
  var ngate=RB_CARDS.find(function(c){ return c[0]==="rbNewcomers"; }); R.eastStay=0; ok(ngate&&!ngate[2](),"the newcomers card comes before anyone settles east"); R.eastStay=RB_EAST_MILES[0]; ok(ngate[2](),"the newcomers card never comes");
  GAME.grudges=JSON.parse(gKeep); GAME.structuralDebt=sdKeep; GAME.capital=capKeep; shut();
  GAME.rebuild=JSON.parse(Rs); R=GAME.rebuild; GAME.turn=tn;
  // no unemployment meltdown after the quake
  ok(scenSitOff("unemploymentSystemFailure"),"the unemployment meltdown can happen in the Big One");
  var umA=!!GAME.activeSituations.unemploymentSystemFailure; startSituation("unemploymentSystemFailure"); ok(!!GAME.activeSituations.unemploymentSystemFailure===umA,"the unemployment meltdown starts in the Big One");
  // the old problems come back as the state recovers, one a quarter
  var obK=JSON.stringify({a:GAME.activeSituations,g:GAME.situationAge,cap:GAME.capital,ms:GAME.mandateShock||0,qt:GAME.quakeTurn}), obR=JSON.stringify(R), obT=GAME.turn;
  GAME.sitsBack={}; GAME.lastDilemmaResult=null; GAME.splashNext=null; GAME.splashLater=null; GAME.quakeTurn=R.t0; GAME.turn=R.t0+8;
  ["addictionCrisis","nonprofitComplex","doomLoop","oregonBrand"].forEach(function(s){ delete GAME.activeSituations[s]; });
  GAME.activeSituations.cascadiaQuake=true; R.homes=R.bridges=R.hospitals=60; rbOldProblems();
  ok(!GAME.sitsBack.addictionCrisis&&!GAME.activeSituations.addictionCrisis&&scenSitOff("addictionCrisis"),"an old problem comes back during the emergency");
  delete GAME.activeSituations.cascadiaQuake; rbOldProblems();
  ok(GAME.activeSituations.addictionCrisis&&GAME.sitsBack.addictionCrisis===GAME.turn&&!scenSitOff("addictionCrisis")&&!GAME.sitsBack.nonprofitComplex,"the overdose crisis does not come back once the emergency is over: "+JSON.stringify(GAME.sitsBack));
  var obs=GAME.lastDilemmaResult; ok(obs&&/Front Page/.test(obs.title)&&/back on your Governing Board as a crisis/.test(obs.desc)&&!/undefined|NaN/.test(obs.desc),"the overdose crisis returns without a word");
  rbOldProblems(); ok(!GAME.sitsBack.nonprofitComplex,"the contracting crisis comes back during the emergency");
  R.homes=R.bridges=R.hospitals=80; rbOldProblems(); ok(!GAME.sitsBack.nonprofitComplex,"the contracting crisis comes back before the rebuild is nine-tenths done");
  R.homes=R.bridges=R.hospitals=92; rbOldProblems(); ok(GAME.activeSituations.nonprofitComplex&&!GAME.sitsBack.doomLoop,"the contracting crisis does not come back, or two come back in one quarter");
  rbOldProblems(); ok(!GAME.sitsBack.doomLoop,"downtown's crisis comes back before the rebuild is finished");
  R.homes=R.bridges=R.hospitals=100; var dlT=SITUATIONS.doomLoop.trigger(); rbOldProblems();
  ok(GAME.sitsBack.doomLoop&&!scenSitOff("doomLoop")&&!!GAME.activeSituations.doomLoop===dlT,"downtown's crisis does not come back with the finished rebuild, or ignores its own trigger");
  rbOldProblems(); ok(GAME.sitsBack.oregonBrand&&!scenSitOff("oregonBrand"),"the Oregon brand does not come back with the finished rebuild");
  ok(scenSitOff("federalShock")&&scenSitOff("timberCounties")&&scenSitOff("unemploymentSystemFailure"),"a crisis left out for good comes back");
  var obk=JSON.parse(obK); GAME.activeSituations=obk.a; GAME.situationAge=obk.g; GAME.capital=obk.cap; GAME.mandateShock=obk.ms; GAME.quakeTurn=obk.qt; GAME.sitsBack=null;
  GAME.rebuild=JSON.parse(obR); R=GAME.rebuild; GAME.turn=obT; GAME.lastDilemmaResult=null; GAME.splashNext=null; GAME.splashLater=null;
  var esK=R.eastStay; R.eastStay=4200; var git=DILEMMAS.greaterIdaho.text(); R.eastStay=0; var git0=DILEMMAS.greaterIdaho.text(); R.eastStay=esK;
  ok(/4,200 westerners have settled east of the Cascades/.test(git)&&!/westerners/.test(git0),"the border question does not mention the westerners who settled east");
  // the rebuild boom, and the bust when the work runs out
  var bmK=JSON.stringify({g:GAME.grudges,cap:GAME.capital,sd:GAME.structuralDebt||0}), bmR=JSON.stringify(R), bmT=GAME.turn;
  var bmG=function(tg,lb){ var g=GAME.grudges.find(function(x){ return x.target===tg&&x.label===lb; }); return g?g.value:0; };
  GAME.lastDilemmaResult=null; GAME.splashNext=null; GAME.splashLater=null; GAME.turn=R.t0+8; R.homes=R.bridges=R.hospitals=60; R.done=null; R.bust=null; R.bustT=null; R.retroUntil=null; R.surcharge=[];
  R.pace="steady"; var bs1=rbBoomS(); rbBoomTick();
  ok(bs1>0.9&&near(bmG("m_unemployment",RB_BOOM_LABEL),-RB_BOOM_UNEMP*bs1,0.01)&&near(bmG("m_gdp",RB_BOOM_LABEL),RB_BOOM_GDP*bs1,0.01),"the rebuild does not lift jobs and growth: "+[bs1,bmG("m_unemployment",RB_BOOM_LABEL)].join(" "));
  rbBoomTick(); ok(near(bmG("m_unemployment",RB_BOOM_LABEL),-RB_BOOM_UNEMP*bs1,0.01),"the boom piles up quarter on quarter instead of holding its level");
  R.pace="allOut"; ok(rbBoomS()>bs1*1.3&&rbBoomJobs()>0,"full crews do not lift jobs more"); R.pace="minimum"; ok(rbBoomS()<bs1*0.6,"the minimum pace lifts jobs as much"); R.pace="steady";
  ok(/building-trades jobs and holds unemployment/.test(rbPageHTML()),"the desk does not say what the boom is doing");
  // the card, as the rebuild nears its end
  var bgate=RB_CARDS.find(function(c){ return c[0]==="rbBoom"; }); R.homes=R.bridges=R.hospitals=80; ok(bgate&&!bgate[2](),"the boom card comes too early");
  R.homes=R.bridges=R.hospitals=88; ok(bgate[2](),"the boom card never comes");
  var bt=DILEMMAS.rbBoom.text(); ok(/building-trades jobs/.test(bt)&&!/NaN|undefined/.test(bt),"the boom card reads badly");
  var bc0=GAME.capital, bd0=GAME.structuralDebt||0; DILEMMAS.rbBoom.options[0].apply();
  ok(R.bust==="retrofit"&&near((GAME.structuralDebt||0)-bd0,RB_RETRO_DEBT,0.001)&&GAME.capital===Math.max(0,bc0-2)&&new RegExp(RB_RETRO_LEN+" more quarters").test(DILEMMAS.rbBoom.options[0].text()),"the school retrofits do not cost what they say");
  DILEMMAS.rbBoom.options[1].apply(); ok(R.bust==="retrain","retraining is not remembered"); DILEMMAS.rbBoom.options[2].apply(); ok(R.bust==="end","letting the boom end is not remembered");
  // the bust, a quarter after the last home
  R.homes=R.bridges=R.hospitals=100; R.done=GAME.turn; R.bust="end"; var bl0=R.left||0; rbBoomTick(); ok(R.bustT==null,"the layoffs come the same quarter as the last home");
  GAME.turn++; rbBoomTick();
  ok(R.bustT===GAME.turn&&near(bmG("m_unemployment",RB_BUST_LABEL),RB_BUST_UNEMP,0.01)&&near(bmG("m_gdp",RB_BUST_LABEL),-RB_BUST_GDP,0.01)&&(R.left||0)-bl0===RB_BUST_LEAVE,"the work running out does not raise unemployment or send workers away: "+[R.bustT,bmG("m_unemployment",RB_BUST_LABEL),(R.left||0)-bl0].join(" "));
  var bsp=[GAME.lastDilemmaResult].concat(GAME.splashNext||[],GAME.splashLater||[]).filter(function(s){ return s&&s.title==="The Rebuild's Work Runs Out"; });
  ok(bsp.length===1&&bsp[0].fx.length===2&&!/NaN|undefined/.test(bsp[0].desc),"the work running out has no splash, or it reads badly");
  rbBoomTick(); ok(GAME.splashNext==null||GAME.splashNext.filter(function(s){ return s.title==="The Rebuild's Work Runs Out"; }).length===0,"the layoffs come twice");
  // retraining halves them
  GAME.grudges=GAME.grudges.filter(function(g){ return g.label!==RB_BUST_LABEL; }); GAME.lastDilemmaResult=null; GAME.splashNext=null; GAME.splashLater=null;
  R.bustT=null; R.bust="retrain"; bl0=R.left; rbBoomTick(); ok(near(bmG("m_unemployment",RB_BUST_LABEL),RB_BUST_UNEMP*0.5,0.01)&&R.left-bl0===RB_BUST_LEAVE/2,"retraining does not soften the layoffs");
  // the retrofits keep half the lift for a year and put the layoffs off
  GAME.grudges=GAME.grudges.filter(function(g){ return g.label!==RB_BUST_LABEL; }); GAME.lastDilemmaResult=null; GAME.splashNext=null; GAME.splashLater=null;
  R.bustT=null; R.bust="retrofit"; R.done=GAME.turn-1; R.retroUntil=null; rbBoomTick();
  ok(R.retroUntil===R.done+1+RB_RETRO_LEN&&rbBoomS()===RB_RETRO_X&&R.bustT==null&&near(bmG("m_unemployment",RB_BOOM_LABEL),-RB_BOOM_UNEMP*RB_RETRO_X,0.01),"the school retrofits do not hold half the lift");
  GAME.turn=R.retroUntil; rbBoomTick(); ok(R.bustT===GAME.turn&&near(bmG("m_unemployment",RB_BUST_LABEL),RB_BUST_UNEMP*0.25,0.01)&&rbBoomS()===0,"the layoffs after the retrofits are not a quarter as deep");
  var bkk=JSON.parse(bmK); GAME.grudges=bkk.g; GAME.capital=bkk.cap; GAME.structuralDebt=bkk.sd;
  GAME.rebuild=JSON.parse(bmR); R=GAME.rebuild; GAME.turn=bmT; GAME.lastDilemmaResult=null; GAME.splashNext=null; GAME.splashLater=null;
  // the Rebuild Oregon Tax Credit: homes faster, fewer owners leave
  ok(CATALOG.rebuildCredit&&CATALOG.rebuildCredit.scen==="bigOne"&&new RegExp(Math.round(RB_CREDIT_X*100)+"% faster").test(CATALOG.rebuildCredit.desc)&&new RegExp(Math.round(RB_CREDIT_STAY*100)+"% fewer").test(CATALOG.rebuildCredit.desc),"the tax credit is not on offer or its page does not match what it does");
  R.homes=R.bridges=R.hospitals=10; R.left=0; delete POLICIES.rebuildJobs; var ch0=rbStep("homes"); rbMigrate(); var cl0=R.leftQ;
  _applyEnact("rebuildCredit"); POLICIES.rebuildCredit.eff=1; R.left=0; rbMigrate();
  ok(near(rbStep("homes"),ch0*(1+RB_CREDIT_X),0.0001)&&R.leftQ<cl0,"the tax credit does not speed homes or keep owners here: "+[ch0,rbStep("homes"),cl0,R.leftQ].join(" "));
  delete POLICIES.rebuildCredit; scenLaws();
  // the laws for the recovery's second act: on offer, each page matches what it does
  var nlK=JSON.stringify({g:GAME.grudges,cap:GAME.capital,sd:GAME.structuralDebt||0}), nlR=JSON.stringify(R), nlT=GAME.turn;
  var nlOn=function(i){ if(!CATALOG[i]&&!POLICIES[i]){ GAME.scenLawSpent={}; scenLaws(); } _applyEnact(i); POLICIES[i].eff=1; }, nlOff=function(i){ delete POLICIES[i]; scenLaws(); };
  var nlG=function(tg){ return GAME.grudges.filter(function(g){ return g.target===tg; }).reduce(function(s,g){ return s+g.value; },0); };
  ["hostFund","coastComeback","retrofitProgram","ugbRebuild"].forEach(function(i){ var p=CATALOG[i];
    ok(p&&p.scen==="bigOne"&&SCENARIOS.bigOne.laws.add.indexOf(i)>=0&&SECTION_OF[i]&&!/NaN|undefined|—.*—/.test(p.desc),i+" is not on offer in the Big One, or its page reads badly"); });
  ok(/half as much/.test(CATALOG.hostFund.desc)&&new RegExp(Math.round(RB_COAST_KEEP*100)+"% fewer").test(CATALOG.coastComeback.desc)
    &&new RegExp(Math.round(RB_SAFE_LIFT*100)+"% of the rebuild's lift").test(CATALOG.retrofitProgram.desc)&&new RegExp(Math.round(RB_SAFE_BUST*100)+"% smaller").test(CATALOG.retrofitProgram.desc)
    &&new RegExp(Math.round(RB_UGB_X*100)+"% faster").test(CATALOG.ugbRebuild.desc)&&RB_HOST_EASE===0.5,"a new law's page does not match what it does");
  // the host counties fund halves the resentment
  var hj0=nlG("c_Jefferson"), ha0=nlG("i_ruralAlienation"); rbEastArrive(6000); var hj1=nlG("c_Jefferson")-hj0, ha1=nlG("i_ruralAlienation")-ha0;
  nlOn("hostFund"); hj0=nlG("c_Jefferson"); ha0=nlG("i_ruralAlienation"); rbEastArrive(6000); var hj2=nlG("c_Jefferson")-hj0, ha2=nlG("i_ruralAlienation")-ha0;
  ok(hj1<0&&ha1>0&&near(hj2,hj1/2,0.02)&&near(ha2,ha1/2,0.02),"the host counties fund does not halve the resentment: "+[hj1,hj2,ha1,ha2].join(" "));
  GAME.lastDilemmaResult=null; GAME.splashNext=null; GAME.splashLater=null; R.eastStay=RB_EAST_MILES[0]; rbNewcomersSplash(RB_EAST_MILES[0]);
  var hs=GAME.lastDilemmaResult; ok(hs&&hs.fx[0].val===1&&/Host Counties Fund/.test(hs.desc),"the westerners' splash does not count the host counties fund");
  nlOff("hostFund"); GAME.lastDilemmaResult=null; GAME.splashNext=null; GAME.splashLater=null;
  // the coast recovery act keeps more of the coast's people
  R.retreat=null; R.permX=1; var cp0=rbPermX(R); nlOn("coastComeback"); var cp1=rbPermX(R);
  ok(near(cp1,cp0*(1-RB_COAST_KEEP),0.0001),"the coast recovery act does not keep the coast's people: "+[cp0,cp1].join(" "));
  nlOff("coastComeback");
  // the retrofit program keeps part of the lift and softens the layoffs
  GAME.grudges=GAME.grudges.filter(function(g){ return g.label!==RB_BUST_LABEL&&g.label!==RB_BOOM_LABEL; });
  R.homes=R.bridges=R.hospitals=100; R.done=GAME.turn-1; R.bust="end"; R.bustT=null; R.retroUntil=null;
  ok(rbBoomS()===0,"the lift stays after the rebuild without the retrofit program");
  nlOn("retrofitProgram"); var rl=R.left||0; rbBoomTick();
  ok(near(rbBoomS(),RB_SAFE_LIFT,0.0001)&&R.bustT===GAME.turn&&near(bmG("m_unemployment",RB_BUST_LABEL),RB_BUST_UNEMP*(1-RB_SAFE_BUST),0.01)&&R.left-rl===Math.round(RB_BUST_LEAVE*(1-RB_SAFE_BUST)/100)*100,"the retrofit program does not keep part of the lift or soften the layoffs: "+[rbBoomS(),bmG("m_unemployment",RB_BUST_LABEL),R.left-rl].join(" "));
  var rs=[GAME.lastDilemmaResult].concat(GAME.splashNext||[],GAME.splashLater||[]).filter(function(s){ return s&&s.title==="The Rebuild's Work Runs Out"; });
  ok(rs.length===1&&/Retrofit Program keeps some of the crews/.test(rs[0].desc),"the layoffs' splash does not mention the retrofit program");
  R.bust="retrofit"; R.retroUntil=GAME.turn+2; ok(rbBoomS()===RB_RETRO_X,"the retrofit program cuts the school retrofits' lift");
  nlOff("retrofitProgram"); GAME.lastDilemmaResult=null; GAME.splashNext=null; GAME.splashLater=null;
  // building past the growth boundaries speeds homes and nothing else
  R.homes=R.bridges=R.hospitals=10; R.done=null; var ug0=rbStep("homes"), ub0=rbStep("bridges"); nlOn("ugbRebuild");
  ok(near(rbStep("homes"),ug0*(1+RB_UGB_X),0.0001)&&near(rbStep("bridges"),ub0,0.0001)&&SCEN_LAWS.ugbRebuild.effects.environment<0,"building past the growth boundaries does not speed homes alone: "+[ug0,rbStep("homes")].join(" "));
  nlOff("ugbRebuild");
  ok(billPush(SCEN_LAWS.ugbRebuild,"enact")>0&&billPush(SCEN_LAWS.retrofitProgram,"enact")<0,"the growth-boundaries law is not a bill of the right, or the retrofit program not one of the left");
  var nlk=JSON.parse(nlK); GAME.grudges=nlk.g; GAME.capital=nlk.cap; GAME.structuralDebt=nlk.sd;
  GAME.rebuild=JSON.parse(nlR); R=GAME.rebuild; GAME.turn=nlT; GAME.lastDilemmaResult=null; GAME.splashNext=null; GAME.splashLater=null;
  // the laws that reopen the state: businesses, schools, campuses, courts and offices, and contracts
  var rlR=JSON.stringify(R);
  ["reopenGrants","schoolsFirst","campusRecovery","mobileServices","fastContracts"].forEach(function(i){ var p=CATALOG[i];
    ok(p&&p.scen==="bigOne"&&SCENARIOS.bigOne.laws.add.indexOf(i)>=0&&SECTION_OF[i]&&!/NaN|undefined|—.*—/.test(p.desc),i+" is not on offer in the Big One, or its page reads badly"); });
  ok(new RegExp(RB_BIZ_LAW+" points higher").test(CATALOG.reopenGrants.desc)&&new RegExp(RB_SCHOOL_LAW+" points higher").test(CATALOG.schoolsFirst.desc)
    &&new RegExp(RB_SVC_LAWS.universities[1]+" points more open").test(CATALOG.campusRecovery.desc)&&new RegExp(RB_SVC_LAWS.courts[1]+" points more open").test(CATALOG.mobileServices.desc)
    &&RB_SVC_LAWS.humanServices[0]==="mobileServices"&&new RegExp(Math.round(RB_FAST_X*100)+"% faster").test(CATALOG.fastContracts.desc),"a reopening law's page does not match what it does");
  R.homes=R.bridges=R.hospitals=30; R.left=0;
  var rb0=rbBusiness(), rs0=rbSchools(), ru0=rbServiceOpen("universities"), rc0=rbServiceOpen("courts"), rh0=rbServiceOpen("humanServices"), rt0=rbServiceOpen("transit"), rsl0=rbStudentsLeaving();
  nlOn("reopenGrants"); nlOn("schoolsFirst"); nlOn("campusRecovery"); nlOn("mobileServices");
  var lx=rbLinkX(); ok(lx<1&&near(rbBusiness()-rb0,RB_BIZ_LAW*lx,0.11)&&near(rbSchools()-rs0,RB_SCHOOL_LAW*lx,0.11)&&near(rbServiceOpen("schools")-rs0,RB_SCHOOL_LAW*lx,0.11),"the grants or the Schools First Act do not open more: "+[rb0,rbBusiness(),rs0,rbSchools()].join(" "));
  ok(near(rbServiceOpen("universities")-ru0,15*lx,0.11)&&near(rbServiceOpen("courts")-rc0,15*lx,0.11)&&near(rbServiceOpen("humanServices")-rh0,15*lx,0.11)&&rbServiceOpen("transit")===rt0&&rbStudentsLeaving()<rsl0,"the campus fund or the mobile offices do not open more, or open the wrong services: "+[ru0,rbServiceOpen("universities"),rc0,rbServiceOpen("courts"),rsl0,rbStudentsLeaving()].join(" "));
  ["reopenGrants","schoolsFirst","campusRecovery","mobileServices"].forEach(nlOff);
  ok(rbBusiness()===rb0&&rbServiceOpen("courts")===rc0,"repealing the reopening laws does not undo them");
  var rf0=rbFraudP(), rst0=rbStep("bridges"); nlOn("fastContracts");
  ok(near(rbFraudP(),rf0*(1+RB_FAST_FRAUD),0.0001)&&near(rbStep("bridges"),rst0*(1+RB_FAST_X),0.0001),"the no-bid contracts are not faster, or not riskier: "+[rf0,rbFraudP(),rst0,rbStep("bridges")].join(" "));
  nlOff("fastContracts");
  ok(billPush(SCEN_LAWS.fastContracts,"enact")>0&&billPush(SCEN_LAWS.schoolsFirst,"enact")<0,"the no-bid contracts are not a bill of the right, or the Schools First Act not one of the left");
  GAME.rebuild=JSON.parse(rlR); R=GAME.rebuild;
  // reconnecting Oregon: laws and agencies held back, homes and hospitals slower, until the roads are back
  var lkK=JSON.stringify({g:GAME.grudges,cap:GAME.capital,sd:GAME.structuralDebt||0,odot:AGENCIES.odot.funding,a:GAME.activeSituations,ag:GAME.situationAge}), lkR=JSON.stringify(R), lkT=GAME.turn;
  GAME.turn=R.t0+8; R.homes=R.hospitals=20; R.bridges=0;
  ok(rbLink(R)===0&&near(rbLinkX(),RB_LINK_FLOOR)&&near(rbLinkStepX(R),RB_LINK_STEP),"nothing reconnected does not hold laws to the floor: "+[rbLink(R),rbLinkX(),rbLinkStepX(R)].join(" "));
  var lkP=Object.keys(POLICIES).filter(function(i){ var p=POLICIES[i]; return p.enacted!==false&&!p.scen&&p.effects&&Object.keys(p.effects).length&&rbSvcLawX(p)===1&&Math.abs(policyEffect(p,Object.keys(p.effects)[0]))>0.01; })[0];
  ok(!!lkP,"no ordinary law to hold back");
  var lkk=Object.keys(POLICIES[lkP].effects)[0], le0=policyEffect(POLICIES[lkP],lkk);
  var lkS=Object.keys(SCEN_LAWS).filter(function(i){ return SCEN_LAWS[i].scen==="bigOne"&&Object.keys(SCEN_LAWS[i].effects).length; })[0];
  nlOn(lkS); var ls0=policyEffect(POLICIES[lkS],Object.keys(POLICIES[lkS].effects)[0]);
  var lh0=rbStep("homes"), lp0=rbStep("hospitals"), lb0=rbStep("bridges"), la0=rbAgencyQuakeX("odot");
  ok(rbHoldNote(CATALOG[Object.keys(CATALOG).filter(function(i){ return !CATALOG[i].scen&&CATALOG[i].effects&&Object.keys(CATALOG[i].effects).length; })[0]]).indexOf("40%")>0&&rbHoldNote(SCEN_LAWS.tempBridges)==="","a law's page does not say the quake holds it back, or says so of the Big One's own laws");
  ok(/deliver <b>40%<\/b>/.test(rbLinkDeskHTML(R)),"the rebuild card does not say how much laws deliver");
  R.bridges=RB_LINK_AT;
  ok(rbLink(R)>=RB_LINK_AT-0.01&&rbLinkX()===1&&rbLinkStepX(R)===1&&rbHoldNote(POLICIES[lkP])==="","reconnected does not let laws work at full strength: "+[rbLink(R),rbLinkX()].join(" "));
  ok(near(le0/policyEffect(POLICIES[lkP],lkk),RB_LINK_FLOOR,0.005),"an ordinary law is not held to "+RB_LINK_FLOOR+" before the roads are back: "+lkP+" "+[le0,policyEffect(POLICIES[lkP],lkk)].join(" "));
  ok(near(ls0,policyEffect(POLICIES[lkS],Object.keys(POLICIES[lkS].effects)[0]),0.0001),"a Big One law is held back by the roads: "+lkS);
  ok(near(la0,RB_LINK_FLOOR)&&rbAgencyQuakeX("odot")===1,"an agency is not held back by the roads");
  ok(near(lh0/rbStep("homes"),RB_LINK_STEP,0.001)&&near(lp0/rbStep("hospitals"),RB_LINK_STEP,0.001)&&near(lb0,rbStep("bridges"),0.0001),"homes and hospitals do not wait on the roads, or the roads wait on themselves");
  nlOff(lkS);
  // temporary bridges: 15 points at once, fading as the permanent ones come back
  R.bridges=0; nlOn("tempBridges"); ok(near(rbLink(R),RB_SPAN_PTS,0.01),"temporary bridges do not reconnect the state: "+rbLink(R));
  R.bridges=35; var lpw=rbPower(R); ok(near(rbLink(R),35*(1-RB_LINK_POWER+RB_LINK_POWER*lpw/100)+RB_SPAN_PTS/2,0.06),"temporary bridges do not fade as the permanent ones come back");
  R.bridges=RB_LINK_AT; ok(near(rbLink(R),RB_LINK_AT*(1-RB_LINK_POWER+RB_LINK_POWER*lpw/100),0.06),"temporary bridges count once the permanent ones are back");
  nlOff("tempBridges");
  ok(CATALOG.tempBridges&&CATALOG.tempBridges.whileSit==="cascadiaQuake"&&new RegExp(RB_SPAN_PTS+" points more reconnected").test(CATALOG.tempBridges.desc)
    &&CATALOG.rebuildFuelTax&&CATALOG.rebuildFuelTax.revenue===0.4&&new RegExp(Math.round(RB_FUELTAX_X*100)+"% faster").test(CATALOG.rebuildFuelTax.desc)
    &&SECTION_OF.tempBridges&&SECTION_OF.rebuildFuelTax&&SCENARIOS.bigOne.laws.add.indexOf("rebuildFuelTax")>=0,"the temporary bridges or the gas tax are not on offer, or their pages do not match");
  ok(billPush(SCEN_LAWS.rebuildFuelTax,"enact")<0,"a gas tax for the rebuild reads as a bill of the right");
  // highway and transit dollars build the bridges and roads
  R.bridges=20; AGENCIES.odot.funding=0.5; var lr0=rbStep("bridges");
  AGENCIES.odot.funding=1; var lr1=rbStep("bridges"); AGENCIES.odot.funding=0; var lr2=rbStep("bridges"); AGENCIES.odot.funding=0.5;
  ok(near(lr1/lr0,1+RB_ODOT_K,0.001)&&near(lr2/lr0,1-RB_ODOT_K,0.001),"ODOT's funding does not build the bridges and roads: "+[lr0,lr1,lr2].join(" "));
  var ltr=POLICIES.transitInvestment?JSON.stringify(POLICIES.transitInvestment):null, lto=rbServiceOpen("transit");
  nlOn("transitInvestment"); POLICIES.transitInvestment.eff=1;
  ok(near(rbStep("bridges")/lr0,1+RB_TRANSIT_K,0.001)&&near(rbServiceOpen("transit")-lto,RB_SVC_LAWS.transit[1]*rbLinkX(),0.11),"transit investment does not help rebuild the bridges or reopen transit: "+[rbStep("bridges")/lr0,lto,rbServiceOpen("transit")].join(" "));
  if(ltr)POLICIES.transitInvestment=JSON.parse(ltr); else nlOff("transitInvestment");
  var lib=POLICIES.infraBank?JSON.stringify(POLICIES.infraBank):null; ok(/An Infrastructure Capital Program would put its dollars/.test(rbPageHTML())||!!lib,"the card does not offer the infrastructure program");
  nlOn("infraBank"); POLICIES.infraBank.value=1; delete POLICIES.infraBank.eff;
  ok(near(rbStep("bridges")/lr0,1+RB_INFRA_K*rbInfraLvl(),0.001)&&rbInfraLvl()>0.9&&/Infrastructure Capital Program has them/.test(rbPageHTML()),"the infrastructure program's dollars do not build the bridges and roads: "+[rbStep("bridges")/lr0,rbInfraLvl()].join(" "));
  if(lib)POLICIES.infraBank=JSON.parse(lib); else nlOff("infraBank");
  nlOn("rebuildFuelTax"); ok(near(rbStep("bridges")/lr0,1+RB_FUELTAX_X,0.001)&&/Gas Tax has them/.test(rbPageHTML()),"the rebuild gas tax does not speed the bridges, or the card does not say so"); nlOff("rebuildFuelTax");
  AGENCIES.odot.funding=1; ok(/ODOT's funding has the bridges and roads 25% faster/.test(rbPageHTML()),"the card does not say what ODOT's funding does"); AGENCIES.odot.funding=0.5;
  ok(/ODOT's highway dollars go into the bridges and roads/.test(rbPageHTML()),"the card does not say ODOT's dollars build the bridges");
  // the projections see the roads coming back
  R.bridges=10; R.homes=10; var lq=rbQuartersTo("homes",RB_GOAL), lq0=0, lv=10; while(lv<RB_GOAL&&lq0<80){ lv+=rbStep("homes",R,GAME.turn+lq0); lq0++; }
  ok(lq>0&&lq<lq0,"the forecast for homes does not see the roads coming back: "+[lq,lq0].join(" "));
  // the line crossed: once, with news
  GAME.lastDilemmaResult=null; GAME.splashNext=null; GAME.splashLater=null; R.linked=null; R.bridges=RB_LINK_AT-2; R.homes=R.hospitals=40; GAME.turn=R.t0+10; GAME.activeSituations.cascadiaQuake=true; rbTick();
  var lsp=[GAME.lastDilemmaResult].concat(GAME.splashNext||[],GAME.splashLater||[]).filter(function(s){ return s&&s.title==="Oregon Is Reconnected"; });
  ok(R.linked===GAME.turn&&lsp.length===1&&/full effect/.test(lsp[0].desc)&&!/NaN|undefined/.test(lsp[0].desc),"crossing the line has no news: "+[R.linked,R.bridges,rbLink(R)].join(" "));
  GAME.lastDilemmaResult=null; GAME.splashNext=null; GAME.splashLater=null; GAME.turn++; rbTick();
  ok(![GAME.lastDilemmaResult].concat(GAME.splashNext||[],GAME.splashLater||[]).some(function(s){ return s&&s.title==="Oregon Is Reconnected"; })&&/Reconnected in/.test(rbLinkDeskHTML(R)),"the state is reconnected twice, or the card forgets when");
  var lkk2=JSON.parse(lkK); GAME.grudges=lkk2.g; GAME.capital=lkk2.cap; GAME.structuralDebt=lkk2.sd; AGENCIES.odot.funding=lkk2.odot; GAME.activeSituations=lkk2.a; GAME.situationAge=lkk2.ag;
  GAME.rebuild=JSON.parse(lkR); R=GAME.rebuild; GAME.turn=lkT; GAME.lastDilemmaResult=null; GAME.splashNext=null; GAME.splashLater=null;
  // the recovery's laws lean the way the voters they please do: borrowing for the
  // rebuild is not a left-wing bill, and -1 on govSize is the bigger state
  ok(Math.abs(billPush(CATALOG.rebuildBonds,"enact"))<0.15&&CATALOG.rebuildBonds.blocEffect.conservative>=0,"the recovery bonds read as a partisan bill");
  ok(billPush(CATALOG.rebuildCredit,"enact")>0&&CATALOG.rebuildCredit.blocEffect.conservative>0,"the tax credit is not a bill the right would carry");
  ["rebuildJobs","rightToReturn","tempHousing","cascadiaAuthority"].forEach(function(i){ var p=CATALOG[i]||SCEN_LAWS[i]; ok(p&&(p.ideology.govSize||0)<=0,i+" grows the state but leans small-government"); });
  ok(!(SCEN_LAWS.tempHousing.blocEffect.conservative<0),"temporary housing for the displaced angers conservatives");
  ok(Object.keys(SCEN_LAWS).filter(function(i){ return SCEN_LAWS[i].scen==="bigOne"&&SCEN_LAWS[i].blocEffect.conservative>0; }).length>=2,"no Big One law pleases conservatives");
  delete POLICIES.rebuildJobs; delete POLICIES.rightToReturn; scenLaws();
  ok(CATALOG.rebuildJobs&&rbJobsX()===1,"repealing the Jobs Corps does not put it back on offer");
  GAME.rebuild=JSON.parse(Rs); R=GAME.rebuild; GAME.turn=tn;
  // Congress can extend the declaration, but only while the emergency and the declaration last
  var cg0=RB_CARDS.find(function(c){ return c[0]==="rbCongress"; });
  ok(cg0&&cg0[1]===9&&cg0[2]()===!!(GAME.activeSituations.fedDisasterAid&&GAME.activeSituations.cascadiaQuake),"the Congress card is not gated on the declaration");
  var al=eventLength(SITUATIONS.fedDisasterAid); GAME.activeSituations.fedDisasterAid=true; GAME.capital=50;
  ok(/runs out in/.test(DILEMMAS.rbCongress.text())&&/supplemental appropriation/.test(DILEMMAS.rbCongress.text()),"the Congress card does not explain itself");
  DILEMMAS.rbCongress.options[0].apply();
  ok(eventLength(SITUATIONS.fedDisasterAid)===al+4&&GAME.capital===40,"lobbying Congress does not extend the declaration a year: "+eventLength(SITUATIONS.fedDisasterAid));
  var mh=R.mods.homes; DILEMMAS.rbCongress.options[1].apply();
  ok(eventLength(SITUATIONS.fedDisasterAid)===al+8&&near(R.mods.homes,mh*0.94,0.001)&&R.fedRules===true,"taking federal rules does not extend the declaration and slow the rebuild");
  GAME.rebuild=JSON.parse(Rs); R=GAME.rebuild;
  // the port reopens once, when bridges and roads pass half
  GAME.lastDilemmaResult=null; GAME.splashNext=null; GAME.splashLater=null; R.bridges=49; R.port=null; GAME.turn=tn+1; rbTick();
  ok(R.bridges>=50&&R.port===GAME.turn&&GAME.activeSituations.rbPortOpen&&allS().some(function(r){ return r.title==="The Port Reopens"; }),"the port does not reopen when bridges and roads pass half: "+JSON.stringify(R));
  endSituation("rbPortOpen"); R.bridges=49; GAME.turn=tn+2; rbTick(); ok(!GAME.activeSituations.rbPortOpen,"the port reopens twice");
  // the milestones: half the homes, and the bridges and hospitals at three-quarters, each once
  GAME.lastDilemmaResult=null; GAME.splashNext=null; GAME.splashLater=null; R.miles={}; R.homes=49.5; R.hospitals=74.5; GAME.turn=tn+3; rbTick();
  ok(GAME.activeSituations.rbMileHomes&&GAME.activeSituations.rbMileHospitals&&R.miles.homes===GAME.turn&&allS().some(function(r){ return r.title==="Whole Neighborhoods Come Back"; }),"half the homes rebuilt is not marked: "+JSON.stringify(R.miles));
  ok(R.mile&&R.mile.homes50===GAME.turn&&R.mile.hosp75===GAME.turn&&GAME.log.some(function(l){ return /Milestone: half the lost homes rebuilt\. \+1 mandate/.test(l); }),"a milestone is not recorded with its mandate: "+JSON.stringify(R.mile));
  var mm=GAME.mandateShock; rbMileTick(); ok(GAME.mandateShock===mm,"a milestone pays twice");
  endSituation("rbMileHomes"); endSituation("rbMileHospitals"); GAME.turn=tn+4; rbTick(); ok(!GAME.activeSituations.rbMileHomes&&!GAME.activeSituations.rbMileHospitals,"a milestone is marked twice"); GAME.lastDilemmaResult=null; GAME.splashNext=null; GAME.splashLater=null;
  // fraud: costlier at the all-out pace, cheaper under the Authority's auditors; it adds to the price
  GAME.rebuild=JSON.parse(Rs); R=GAME.rebuild; GAME.turn=tn;
  var fp=rbFraudP(); R.pace="allOut"; ok(near(rbFraudP(),fp*(1+(RB_FRAUD_ALLOUT-1)*clamp((rbCap(R)-1.5)/1.5,0,1)),0.0005)&&rbFraudP()>fp&&fp>0,"fraud is no likelier with full crews");
  R.pace="steady"; GAME.lastDilemmaResult=null; GAME.splashNext=null; GAME.splashLater=null; var c1=GAME.capital, x1=rbCostX(); startSituation("rbFraud");
  ok(near(rbCostX(),x1*1.1)&&GAME.capital<c1&&GAME.lastDilemmaResult&&GAME.lastDilemmaResult.title==="Rebuilding Fraud","fraud does not cost capital and money: "+[rbCostX(),GAME.capital,c1].join(" "));
  endSituation("rbFraud"); GAME.lastDilemmaResult=null; GAME.splashNext=null; GAME.splashLater=null;
  GAME.rebuild=JSON.parse(Rs); R=GAME.rebuild; GAME.turn=tn;
  rbPg(); var rc=$("#rbp_reports .rb-rec");
  ok(rc&&rc.querySelectorAll(".rb-t").length===4&&/Have left Oregon/.test(rc.textContent)&&/season/.test($(".rbpage").textContent),"the card does not show the recovery: "+(rc?rc.textContent:"none"));
  // the budget ledger
  renderBudget(); ok(/Cascadia Rebuild/.test((document.querySelector(".budget-ledger")||{}).textContent||""),"the ledger does not show the rebuild line");
  // the emergency lasts until the rebuild averages 75%, at least six quarters, and the aid ends with it
  R.homes=70; R.bridges=80; R.hospitals=80; GAME.situationAge.cascadiaQuake=4; rbTick();
  ok(GAME.activeSituations.cascadiaQuake,"the emergency ends before six quarters");
  GAME.situationAge.cascadiaQuake=6; R.met=null; var m0=GAME.mandateShock||0, c0=GAME.capital; GAME.lastDilemmaResult=null; GAME.splashNext=null; GAME.splashLater=null; rbTick();
  var endS=allS().filter(function(r){ return r.title==="The Emergency Is Over"; })[0];
  ok(endS&&endS.fx[0].kind==="b"&&near(endS.fx[0].val,RB_FED_SHARE*rbSpend(),0.01)&&/still pays 75% of the Cascadia Rebuild line until the work is finished/.test(endS.desc),"the emergency's end has no splash, or gets the aid wrong: "+JSON.stringify(endS));
  GAME.lastDilemmaResult=null; GAME.splashNext=null; GAME.splashLater=null;
  ok(!GAME.activeSituations.cascadiaQuake&&!GAME.activeSituations.fedDisasterAid&&/The emergency is over/.test(GAME.log.join(" ")),"the emergency does not end with the rebuild, or the aid outlasts it");
  // the goal: every track at 75% and fewer than 20,000 displaced, paid once
  ok(R.homes>=75&&rbDisplaced()<20000&&R.met===GAME.turn&&near(GAME.mandateShock,m0+RB_GOAL_MANDATE)&&GAME.capital===Math.min(100,c0+RB_GOAL_CAPITAL),"the goal is not met or not paid: "+JSON.stringify(R)+" "+rbDisplaced());
  rbTick(); ok(near(GAME.mandateShock,m0+RB_GOAL_MANDATE),"the goal pays twice");
  ok(/goal was met/.test(rbElectionHTML()),"the election does not grade the rebuild");
  // finished: the line comes off the budget
  R.homes=R.bridges=R.hospitals=100; ok(rbSpend()===0&&!(spendingByArea().rebuild>0),"a finished rebuild still costs money");
  currentView="board"; detailKey=null; render(); ok(/rebuild is finished/.test(($(".rbdesk")||{}).textContent||""),"the card does not say the rebuild is finished");
  ok(rbLawsLeftText()===""||/still at work/.test(rbLawsLeftText()),"the finished board misstates the laws still costing money");
  { var thHad=!!POLICIES.tempHousing; if(!thHad)_applyEnact("tempHousing"); POLICIES.tempHousing.eff=1; render();
    ok(/still at work, at \$[\d.]+B a year/.test(($(".rbdesk")||{}).textContent||"")&&!!$('.rbdesk [data-detail="p_tempHousing"]'),"the finished board does not name a quake law still on the budget"); if(!thHad)delete POLICIES.tempHousing; }
  R.homes=30; R.bridges=40; R.hospitals=40; R.met=null;
  // the Rebuilding Authority speeds every track once it is running; the bonds borrow 60% of the state's share
  var st0=rbStep("homes"); _applyEnact("cascadiaAuthority"); POLICIES.cascadiaAuthority.eff=1;
  ok(near(rbStep("homes"),st0*1.15,0.001)&&spendingByArea().rebuild>rbSpend()+0.2,"the Rebuilding Authority does not speed the rebuild, or costs nothing: "+rbStep("homes"));
  GAME.activeSituations.fedDisasterAid=true; _applyEnact("rebuildBonds");
  var br=revenueBySource().rebuildBonds, d0=GAME.structuralDebt; rbTick();
  ok(br>0&&near(br,0.6*(rbSpend()-rbFedMatch()),0.001)&&near(GAME.structuralDebt-d0,br/4,0.01),"the recovery bonds do not borrow 60% of the state's share: "+br+" debt +"+(GAME.structuralDebt-d0));
  var rt=(rbPg()||{}).textContent||"";
  ok(/Rebuilding Authority has every track 15% faster/.test(rt)&&/Recovery bonds pay/.test(rt),"the rebuild card does not mention the laws");
  delete GAME.activeSituations.fedDisasterAid;
  // the six cards: on a schedule, in order, never on a roll
  ok(RB_CARDS.every(function(c){ return DILEMMAS[c[0]]&&DILEMMAS[c[0]].influence()<0&&DILEMMAS[c[0]].once; }),"a rebuild card can come up on a roll");
  GAME.dilemmaDone={}; GAME.pendingDilemma=null; GAME.lastDilemmaTurn=1;
  GAME.turn=1; maybeFireDilemma(); ok(GAME.pendingDilemma==="rbPowers"&&/powers no Oregon governor has held/.test(DILEMMAS.rbPowers.text()),"the emergency powers question does not come the quarter after the quake: "+GAME.pendingDilemma);
  GAME.lastDilemmaResult={title:"Waiting",icon:"warning",choice:"x",fx:[],noChoice:true}; GAME.splashNext=null; GAME.splashLater=null;
  var rl=eventLength(SITUATIONS.quakeRally); resolveDilemma(1);
  ok(GAME.lastDilemmaResult.title==="Emergency Powers"&&GAME.splashNext&&GAME.splashNext[0].title==="Waiting","a choice's splash replaces a waiting one: "+(GAME.lastDilemmaResult||{}).title);
  GAME.lastDilemmaResult=null; GAME.splashNext=null; GAME.splashLater=null; shut(); ok(eventLength(SITUATIONS.quakeRally)===rl+4&&!GAME.rebuild.powers,"a joint recovery committee does not lengthen extraordinary politics");
  GAME.pendingDilemma=null; maybeFireDilemma(); ok(!GAME.pendingDilemma,"a second card comes in the same quarter: "+GAME.pendingDilemma);
  GAME.turn=2; maybeFireDilemma(); ok(GAME.pendingDilemma==="rbShelter"&&/Oregonians lost their homes/.test(DILEMMAS.rbShelter.text()),"the shelter question does not come next: "+GAME.pendingDilemma);
  var h0=R.mods.homes; resolveDilemma(1); shut(); ok(near(GAME.rebuild.mods.homes,h0*1.15,0.001),"repairing homes in place does not speed homes");
  GAME.pendingDilemma=null; GAME.turn=3; maybeFireDilemma(); ok(GAME.pendingDilemma==="rbPackage","the recovery package does not come three quarters on: "+GAME.pendingDilemma); resolveDilemma(2); shut(); ok(rbPkgRevenue()>1&&rbPkgX("homes")===1,"the package for services does not go to the budget");
  GAME.pendingDilemma=null; maybeFireDilemma(); ok(GAME.pendingDilemma==="rbGouging","the price question does not come next: "+GAME.pendingDilemma);
  resolveDilemma(1); shut(); ok(near(rbCostX(),1.3)&&near(rbSpend(),1.95),"letting prices find their level does not raise the line: "+rbSpend());
  GAME.turn=8; ok(rbCostX()===1,"the price surcharge does not end after four quarters"); GAME.turn=3;
  GAME.pendingDilemma=null; GAME.turn=4; maybeFireDilemma(); ok(GAME.pendingDilemma==="rbEast"&&/East of the Cascades/.test(DILEMMAS.rbEast.text())&&/Rural alienation stands at \d+/.test(DILEMMAS.rbEast.text()),"the question of the displaced moving east does not come four quarters on: "+GAME.pendingDilemma);
  var e0=R.d0, eh=countyGrudge("Harney"), eu=countyGrudge("Multnomah"), ea=GAME.grudges.filter(function(g){ return g.target==="i_ruralAlienation"; }).length;
  resolveDilemma(0); shut();
  ok(GAME.rebuild.d0===Math.round(e0*0.8/1000)*1000&&countyGrudge("Harney")<eh-7&&countyGrudge("Multnomah")===eu&&GAME.grudges.filter(function(g){ return g.target==="i_ruralAlienation"&&g.value>0; }).length>ea-1&&near(rbCostX(),1.3*1.1),"resettling the displaced east does not house them sooner, or the east does not mind: "+[GAME.rebuild.d0,e0,countyGrudge("Harney")-eh,rbCostX()].join(" "));
  ["rbEast"].forEach(function(id){ DILEMMAS[id].options.forEach(function(o,i){ ok(/^[A-Z]/.test(o.label)&&o.text.length>80&&!/  /.test(o.text),id+" option "+i+" reads badly"); }); });
  GAME.pendingDilemma=null; maybeFireDilemma(); ok(!GAME.pendingDilemma||!/^rb/.test(GAME.pendingDilemma),"the code question comes early");
  GAME.pendingDilemma=null; GAME.turn=5; maybeFireDilemma(); ok(GAME.pendingDilemma==="rbCode","the code question does not come five quarters on: "+GAME.pendingDilemma);
  var b0=GAME.rebuild.mods.bridges; resolveDilemma(1); shut(); ok(near(GAME.rebuild.mods.bridges,b0*1.1,0.001),"fast-tracking does not speed the bridges");
  GAME.pendingDilemma=null; GAME.turn=6; maybeFireDilemma(); var dvd=rbDisplaced();
  ok(GAME.pendingDilemma==="rbVote"||dvd<RB_VOTE_MIN,"the displaced voters card does not come in the midterm quarter: "+GAME.pendingDilemma+" "+dvd);
  if(GAME.pendingDilemma==="rbVote"){ var vt=DILEMMAS.rbVote.text(); ok(/midterm election/.test(vt)&&!/NaN|undefined/.test(vt),"the voting card reads badly"); var vc=countyGrudge("Multnomah"); resolveDilemma(0); shut(); ok(countyGrudge("Multnomah")>vc,"ballots that follow the displaced do not please the quake zone"); }
  GAME.pendingDilemma=null; GAME.turn=7; maybeFireDilemma(); ok(GAME.pendingDilemma==="rbInsurance"&&/earthquake insurance/.test(DILEMMAS.rbInsurance.text()),"the insurance question does not come six quarters on: "+GAME.pendingDilemma);
  var ih=GAME.rebuild.mods.homes, il=GAME.rebuild.leaveX||1; resolveDilemma(2); shut();
  ok(near(GAME.rebuild.mods.homes,ih*0.9,0.001)&&near(GAME.rebuild.leaveX,il*1.25,0.001),"leaving it to FEMA does not slow homes and send more people away");
  GAME.pendingDilemma=null; GAME.turn=8; maybeFireDilemma(); ok(GAME.pendingDilemma==="rbRetreat","the coast question does not come seven quarters on: "+GAME.pendingDilemma);
  var cg=countyGrudge("Clatsop"); resolveDilemma(0); shut(); ok(countyGrudge("Clatsop")<cg-5,"buying out the tsunami zone does not anger the coast");
  // the term's second half: the labor shortage, the buyers, the audit and the tank farms
  GAME.pendingDilemma=null; GAME.turn=10; maybeFireDilemma(); ok(GAME.pendingDilemma==="rbLabor"&&/twice the electricians/.test(DILEMMAS.rbLabor.text()),"the labor question does not come nine quarters on: "+GAME.pendingDilemma);
  var lm=GAME.rebuild.mods.bridges, ll=GAME.rebuild.leaveX||1, lc=rbCostX(); resolveDilemma(1); shut();
  ok(near(GAME.rebuild.mods.bridges,lm*1.04,0.001)&&near(GAME.rebuild.leaveX,ll*0.85,0.001)&&near(rbCostX(),lc*1.1),"training Oregonians does not speed the rebuild, keep people and cost money: "+[GAME.rebuild.mods.bridges/lm,GAME.rebuild.leaveX/ll,rbCostX()/lc].join(" "));
  GAME.pendingDilemma=null; GAME.turn=11; maybeFireDilemma(); ok(GAME.pendingDilemma==="rbBuyers"&&/Investment funds from out of state/.test(DILEMMAS.rbBuyers.text()),"the buyers question does not come ten quarters on: "+GAME.pendingDilemma);
  var bd=GAME.structuralDebt||0, bd0=GAME.rebuild.d0, bh=GAME.rebuild.mods.homes; resolveDilemma(2); shut(); var bd1=GAME.structuralDebt;
  ok(near(GAME.structuralDebt,bd+RB_LANDBANK_DEBT)&&GAME.rebuild.d0===Math.round(bd0*0.95/1000)*1000&&near(GAME.rebuild.mods.homes,bh*1.05,0.001),"the land bank does not borrow, house the displaced and speed homes");
  GAME.lastDilemmaResult=null; GAME.pendingDilemma=null; GAME.turn=12; maybeFireDilemma(); ok(GAME.pendingDilemma==="rbInsurers"&&/stopped writing new homeowner policies/.test(DILEMMAS.rbInsurers.text()),"the insurers question does not come eleven quarters on: "+GAME.pendingDilemma);
  var ih2=GAME.rebuild.mods.homes, il2=GAME.rebuild.leaveX||1; resolveDilemma(0); shut();
  ok(near(GAME.structuralDebt,bd1+RB_INSURER_DEBT)&&near(GAME.rebuild.mods.homes,ih2*1.05,0.001)&&near(GAME.rebuild.leaveX,il2*0.9,0.001),"a state earthquake insurer does not borrow, speed homes and keep people"); GAME.lastDilemmaResult=null;
  var RA=GAME.rebuild; RA.fraud=5; RA.powers=false; RA.fedRules=false;
  var cw=rbClawback(); ok(near(cw,+((RB_CLAW_BASE+RB_CLAW_FRAUD)*(1-RB_CLAW_AUTH*rbLawOn("cascadiaAuthority"))).toFixed(2)),"the audit's bill is not the paperwork and the fraud: "+cw);
  RA.fedRules=true; ok(rbClawback()<cw,"federal rules do not shrink the audit"); RA.fedRules=false;
  RA.powers=true; ok(rbClawback()>cw,"no-bid contracts under emergency powers do not add to the audit"); RA.powers=false;
  GAME.pendingDilemma=null; GAME.turn=13; maybeFireDilemma(); var at=DILEMMAS.rbAudit.text();
  ok(GAME.pendingDilemma==="rbAudit"&&/wants <b>\$/.test(at)&&/billed for work they never did/.test(at)&&DILEMMAS.rbAudit.options[2].avail(),"the audit does not come twelve quarters on, or does not say why: "+GAME.pendingDilemma+" "+at.slice(0,80));
  RA.fraud=null; ok(!DILEMMAS.rbAudit.options[2].avail(),"suing the contractors is offered with no fraud to sue over"); RA.fraud=5;
  GAME.rainyDay=0.1; var ad=GAME.structuralDebt||0; resolveDilemma(2);
  ok(near(GAME.rainyDay,0)&&near(GAME.structuralDebt,ad+Math.max(0,cw-RB_CLAW_RECOVER-0.1))&&/paid back/.test(GAME.lastDilemmaResult.desc||""),"suing the contractors does not repay from the Rainy Day Fund first: "+[GAME.rainyDay,GAME.structuralDebt-ad,(GAME.lastDilemmaResult||{}).desc].join(" "));
  shut(); GAME.lastDilemmaResult=null;
  GAME.pendingDilemma=null; GAME.turn=14; GAME.rebuild.loan=0; GAME.rebuild.loanY=0; maybeFireDilemma(); ok(GAME.pendingDilemma==="rbTankFarms"&&/tank farms on the Willamette/.test(DILEMMAS.rbTankFarms.text()),"the tank farm question does not come thirteen quarters on: "+GAME.pendingDilemma);
  var tg=GAME.grudges.length; resolveDilemma(0); shut(); ok(GAME.grudges.slice(tg).some(function(g){ return g.target==="i_infraStrain"&&g.value<0; }),"making the tank farms retrofit does not ease the strain");
  ["rbLabor","rbBuyers","rbInsurers","rbAudit","rbTankFarms"].forEach(function(id){ DILEMMAS[id].options.forEach(function(o,i){ var tx=typeof o.text==="function"?o.text():o.text; ok(/^[A-Z]/.test(o.label)&&tx.length>80&&!/  /.test(tx)&&!/NaN|undefined/.test(tx),id+" option "+i+" reads badly"); }); });
  GAME.lastDilemmaResult=null; GAME.pendingDilemma=null; GAME.turn=15; maybeFireDilemma(); ok(!GAME.pendingDilemma||!/^rb/.test(GAME.pendingDilemma),"a rebuild card comes twice");
  // taking the powers instead: faster while the emergency lasts, and the goodwill runs out sooner
  GAME.rallyLen=RALLY_LEN; GAME.situationAge.quakeRally=1; var rl2=eventLength(SITUATIONS.quakeRally); DILEMMAS.rbPowers.options[0].apply();
  ok(GAME.rebuild.powers===true&&eventLength(SITUATIONS.quakeRally)===rl2-3,"taking emergency powers does not shorten extraordinary politics");
  GAME.pendingDilemma=null;
  // a save keeps it
  saveGame(); var sv=saveSlotRead(GAME.saveSlot||1);
  ok(sv&&sv.game.rebuild&&sv.game.rebuild.homes===GAME.rebuild.homes&&sv.game.rebuild.surcharge.length===4&&sv.game.rebuild.prio==="even","a save does not keep the rebuild: "+(sv?Object.keys(sv).join(",")+" "+JSON.stringify(sv.game&&sv.game.rebuild):"no save "+GAME.saveSlot));
  // a regular game gets its laws back and loses the scenario's; an enacted one stays
  GAME.scenario=""; scenLaws();
  ok(CATALOG.highSpeedRail&&CATALOG.jordanCoveLNG&&!CATALOG.cascadiaAuthority&&POLICIES.cascadiaAuthority,"a regular game does not get its laws back: "+[!!CATALOG.highSpeedRail,!!CATALOG.jordanCoveLNG,!!CATALOG.cascadiaAuthority].join(" "));
  GAME.scenario="bigOne"; scenLaws(); ok(!CATALOG.highSpeedRail&&!CATALOG.cascadiaAuthority&&!CATALOG.rebuildBonds&&POLICIES.rebuildBonds,"going back to the scenario does not take them off again");
  // the regular game's quake, rare as it is, brings the rebuild too, as hard and with the same aid, but no readiness card or end
  GAME.scenario=""; GAME.rebuild=null; GAME.activeSituations={}; GAME.situationAge={}; GAME.turn=5; GAME.term=1; GAME.scenLawOpen={}; GAME.dilemmaDone={}; GAME.grudges=[];
  startSituation("cascadiaQuake"); var Rg=GAME.rebuild;
  ok(Rg&&rbOn()&&!rbScen()&&Rg.t0===5&&Rg.goalT===5+RB_GOAL_Q&&rbEndTurn()===Math.max(GAME.termLengthTurns-1,Rg.goalT)&&GAME.activeSituations.quakeRally&&GAME.activeSituations.rbFuel,"the regular game's quake does not start the rebuild and the rally: "+JSON.stringify(Rg&&{t0:Rg.t0,goalT:Rg.goalT}));
  ok(near(sitMitigation("cascadiaQuake"),QUAKE_X)&&creditEmergencyRate()!=null&&!scenEnds()&&honeymoonLift()===0,"the regular game's quake is milder than the scenario's, loses its borrowing rate, keeps the honeymoon, or takes the scenario's end: "+[sitMitigation("cascadiaQuake"),creditEmergencyRate()].join(" "));
  ok(eventLength(SITUATIONS.cascadiaQuake)===rbQuartersToEnd()&&rbSpend()>0&&/The rebuild/.test(rbDeskHTML())&&/The rebuild's goal: every track/.test(rbDeskHTML())&&!/second term|scenario ends/i.test(rbDeskHTML())&&DILEMMAS.rbShelter.text().length>0,"the regular game's quake does not run on the rebuild, or the board says the scenario's goal");
  ok((CATALOG.cascadiaAuthority||POLICIES.cascadiaAuthority)&&CATALOG.tempHousing&&CATALOG.fastContracts&&!CATALOG.rightToReturn&&CATALOG.highSpeedRail,"the quake's laws are not on the table in the regular game, or it takes the scenario's laws off: "+[!!CATALOG.cascadiaAuthority,!!CATALOG.tempHousing,!!CATALOG.rightToReturn,!!CATALOG.highSpeedRail].join(" "));
  ok(scenLawWhere(CATALOG.tempHousing)==="after the Cascadia quake","the quake's laws are said to be only in the scenario");
  GAME.polSearch="Temporary Housing Sites Act"; currentView="policies"; detailKey=null; render(); ok(/Only after the Cascadia quake/.test($("#main").textContent)&&/exist only after the Cascadia quake/.test($("#main").textContent),"New Policies does not say the quake's laws come with the quake"); GAME.polSearch=""; currentView="board"; render();
  ok(scenSitOff("businessExodus")&&scenSitOff("layoffWave")&&!scenSitOff("doomLoop"),"the regular game's quake does not hold the crises the rebuild stands in for, or leaves out the scenario's");
  startSituation("doomLoop"); ok(GAME.activeSituations.doomLoop,"a regular game cannot have the Portland Doom Loop"); endSituation("doomLoop");
  // leaving office before the goal is due is judged on the pace, and the board says so
  var kq5=GAME.quakeTurn,kt5=GAME.turn,km5=GAME.term,kg5=Rg.goalT,hv=[Rg.homes,Rg.bridges,Rg.hospitals]; GAME.term=2; GAME.quakeTurn=27; GAME.turn=31; Rg.goalT=41;
  ok(rbGoalPast()&&/Your last term ends before then/.test(rbGoalHTML(Rg)),"the board promises a goal due after the last term");
  Rg.homes=Rg.bridges=Rg.hospitals=5; ok(/left behind schedule/.test(rbVerdict(Rg))&&!/stalled/.test(rbRecordHTML("end")),"a goal not yet due is called a failure");
  Rg.homes=Rg.bridges=Rg.hospitals=45; ok(/left on pace/.test(rbVerdict(Rg)),"a rebuild on pace is not credited"); GAME.term=1; ok(!rbGoalPast(),"a first term is called the last");
  Rg.homes=hv[0]; Rg.bridges=hv[1]; Rg.hospitals=hv[2]; GAME.quakeTurn=kq5; GAME.turn=kt5; GAME.term=km5; Rg.goalT=kg5;
  // a goal that falls in the next term is not called the term's end, and a forecast runs to the quarter it names
  ok(!/the term's end|Not this term|as the term ends/i.test(rbDeskHTML())&&rbDeskHTML().indexOf("the end of "+turnLabel(rbEndTurn()))>0,"the regular game's projection calls the goal's quarter the term's end");
  ok(rbAtTermEnd("homes",Rg.goalT-4)<rbAtTermEnd("homes",Rg.goalT),"a track's forecast does not stop at the quarter it is given");
  var qT=GAME.quakeTurn, tT=GAME.turn, trm=GAME.term; GAME.term=2; GAME.quakeTurn=20; GAME.turn=28; ok(!/inauguration/.test(DILEMMAS.rbCapitol.text()),"the Capitol card has an inauguration that came before the quake");
  GAME.quakeTurn=2; GAME.turn=19; ok(/Your second inauguration/.test(DILEMMAS.rbCapitol.text()),"the Capitol card loses the inauguration after the quake"); GAME.quakeTurn=qT; GAME.turn=tT; GAME.term=trm;
  GAME.turn=6; maybeFireDilemma(); ok(GAME.pendingDilemma==="rbPowers","the rebuild's cards do not come in the regular game: "+GAME.pendingDilemma); GAME.pendingDilemma=null;
  ok(/goal is due as/.test(rbElectionHTML())&&rbRecordHTML("now").length>0,"the regular game's election grades a goal not yet due");
  Rg.homes=Rg.bridges=Rg.hospitals=80; Rg.d0=20000; GAME.turn=Rg.goalT+1; var mq=GAME.mandateShock||0; rbTick(); ok(Rg.met==null&&/was missed/.test(rbGoalHTML(Rg)),"the regular game pays the goal after its quarter");
  GAME.lastDilemmaResult=null; GAME.splashNext=null; GAME.splashLater=null; GAME.turn=6; startSituation("fedDisasterAid");
  var raS=allS().filter(function(r){ return r.title==="Federal Disaster Declaration"; })[0];
  ok(raS&&raS.fx.length>=3&&raS.fx[0].val>0&&/Rebuild/.test(raS.desc),"the regular game's aid splash does not count the rebuild: "+JSON.stringify(raS&&raS.fx));
  GAME.lastDilemmaResult=null; endSituation("fedDisasterAid"); GAME.lastDilemmaResult=null; GAME.splashNext=null; GAME.splashLater=null;
  GAME.rebuild=null; GAME.scenario=""; ok(!rbOn()&&rbDeskHTML()===""&&rbElectionHTML()===""&&!scenSitOff("businessExodus"),"a regular game with no quake has the rebuild");
  GAME.activeSituations={}; GAME.situationAge={}; GAME.turn=0;
  // the first 72 hours: three choices on the quake's own screens, each moving where the rebuild starts
  localStorage.setItem("sc_scenario","bigOne"); bootWorld("liberal"); GAME.turn=0; GAME.pendingDilemma=null; rollEvents();
  var Rr=GAME.rebuild, base=JSON.stringify(Rr), gr0=GAME.grudges.slice(), rbhTry=function(i,o){ GAME.rebuild=JSON.parse(base); GAME.grudges=gr0.slice(); rbHourPick(i,o); return GAME.rebuild; };
  ok(RB_HOURS.length===3&&RB_HOURS.every(function(H){ return H.options.length===3&&H.options.every(function(o){ var x=typeof o.text==="function"?o.text():o.text; return x.length>80&&!/NaN|undefined|  /.test(x); }); }),"the first 72 hours read badly");
  var R0=JSON.parse(base); RB_HOURS.forEach(function(H,i){ H.options.forEach(function(o,k){ var R1=rbhTry(i,k); ok(JSON.stringify(R1)!==base||GAME.grudges.length>gr0.length,H.id+" "+k+" does nothing"); ["homes","bridges","hospitals"].forEach(function(t){ var s=0; for(var r in RB_REGIONS)s+=RB_REG_W[t][r]*rbRegVal(r,t,R1); ok(near(s,R1[t],0.1),H.id+" "+k+" leaves the regions and the state apart on "+t+": "+s+" "+R1[t]); }); }); });
  ok(near(rbhTry(0,2).hospitals,R0.hospitals+RBH_HOSP,0.1)&&rbhTry(1,1).fuelLen===RBH_FUEL&&eventLength(SITUATIONS.rbFuel)===RBH_FUEL+1,"the hospitals or the passes do not do what they say");
  var Rc=rbhTry(1,2); ok(near(rbRegVal("coast","bridges",Rc)-rbRegVal("coast","bridges",R0),RBH_101,0.3)&&near(rbRegVal("metro","bridges",Rc),rbRegVal("metro","bridges",R0),0.3),"the coast's roads do not open on the coast: "+rbRegVal("coast","bridges",Rc));
  var Rb0=rbhTry(2,0); ok(Rb0.d0===R0.d0-RBH_BUS&&Rb0.left===(R0.left||0)+RBH_BUS&&Rb0.leftCoast>0,"the buses do not carry people out of the state");
  var Rs=rbhTry(2,1); ok(near(rbSvcMod("schools",Rs),-RBH_SCHOOL)&&near(Rs.leaveX,1-RBH_STAY,0.001)&&near(rbhTry(2,2).mods.homes,1+RBH_HOMES,0.001),"the schools or the tents do not do what they say");
  // and on the screen: three choices, no key passes one, then the start of the rebuild
  GAME.rebuild=JSON.parse(base); GAME.grudges=gr0.slice(); GAME.rbChoices=null; GAME.pendingQuake={}; var nx=0; showQuakeScreen(function(){ nx++; }); $("#quakeContinue").click();
  for(var hi=0;hi<3;hi++){ ok($("#midtermCard").querySelectorAll("[data-opt]").length===3&&$("#midtermCard").textContent.indexOf(RB_HOURS[hi].title)>=0&&!nx,"hour screen "+hi+" does not show");
    document.dispatchEvent(new KeyboardEvent("keydown",{key:"Enter",bubbles:true})); document.dispatchEvent(new KeyboardEvent("keydown",{key:"Escape",bubbles:true})); ok($("#midtermCard").textContent.indexOf(RB_HOURS[hi].title)>=0&&!$("#midtermModal").classList.contains("hidden"),"a key passes hour "+hi);
    $('#midtermCard [data-opt="'+hi+'"]').click(); }
  ok(/The rebuild begins/.test($("#midtermCard").textContent)&&!/NaN|undefined/.test($("#midtermCard").textContent),"the 72 hours do not end on where the rebuild starts"); $("#quakeHoursOk").click();
  ok(nx===1&&$("#midtermModal").classList.contains("hidden")&&RB_HOURS.every(function(H,i){ return GAME.rbChoices[H.id]===H.options[i].label; })&&rbRecordHTML("now").indexOf("Where the search teams go")>0,"the 72 hours do not hand back to the quarter, or are not on the record");
  // when the rally ends behind what voters expect, the opposition holds hearings
  GAME.lastDilemmaResult=null; GAME.splashNext=null; GAME.splashLater=null; GAME.turn=8; var Rb=GAME.rebuild; Rb.homes=Rb.bridges=Rb.hospitals=20;
  var om=GAME.opposition.momentum=30, cb=GAME.capital=40; endSituation("quakeRally");
  ok(GAME.opposition.momentum===om+RB_BLAME_MOMENTUM&&GAME.capital===cb-RB_BLAME_CAPITAL&&GAME.lastDilemmaResult&&GAME.lastDilemmaResult.title==="Who Lost the Rebuild?","the opposition does not hold hearings on a rebuild behind: "+[GAME.opposition.momentum,GAME.capital].join(" "));
  GAME.lastDilemmaResult=null; Rb.homes=Rb.bridges=Rb.hospitals=90; GAME.opposition.momentum=30; startSituation("quakeRally"); endSituation("quakeRally");
  ok(GAME.opposition.momentum===25&&!GAME.lastDilemmaResult,"a rebuild ahead still draws hearings");
  GAME.lastDilemmaResult=null; GAME.splashNext=null; GAME.splashLater=null;
  // a save resumed into a page that was built as a regular game settles its own laws
  localStorage.setItem("sc_scenario","bigOne"); bootWorld("liberal");
  ok(GAME.scenario==="bigOne"&&!CATALOG.cascadiaAuthority&&!CATALOG.highSpeedRail,"a new After the Big One game has its laws before the quake, or keeps the ones it takes off");
  GAME.quakeTurn=GAME.turn; scenLawSitSync(); ok(CATALOG.cascadiaAuthority,"a new After the Big One game does not have its laws once the quake strikes");
  _applyEnact("cascadiaAuthority"); GAME.saveSlot=1; saveGame(); var svb=saveSlotRead(1);
  localStorage.setItem("sc_scenario",""); bootWorld("liberal");
  ok(GAME.scenario===""&&CATALOG.highSpeedRail&&!CATALOG.cascadiaAuthority&&!POLICIES.cascadiaAuthority&&!CATALOG.rebuildBonds,"a regular game keeps another scenario's laws");
  resumeSave(svb);
  ok(GAME.scenario==="bigOne"&&POLICIES.cascadiaAuthority&&POLICIES.cascadiaAuthority.enacted&&CATALOG.rebuildBonds&&!CATALOG.highSpeedRail&&!CATALOG.jordanCoveLNG,"a resumed After the Big One save does not have its laws: "+[GAME.scenario,!!POLICIES.cascadiaAuthority,!!CATALOG.rebuildBonds,!!CATALOG.highSpeedRail].join(" "));
  // a save from before the recovery's laws expired, with one still on after the rebuild: it ends as the save loads
  if(!GAME.rebuild)rbStart(); GAME.rebuild.homes=GAME.rebuild.bridges=GAME.rebuild.hospitals=100; GAME.rebuild.done=GAME.turn; POLICIES.cascadiaAuthority.eff=1; GAME.scenLawSpent=null; GAME.log=[]; saveGame(); resumeSave(saveSlotRead(1));
  ok(GAME.rebuild&&GAME.rebuild.done!=null&&!POLICIES.cascadiaAuthority&&!CATALOG.cascadiaAuthority&&scenLawSpent("cascadiaAuthority")&&/Cascadia Rebuilding Authority expires now that the rebuild is finished/.test(GAME.log.join(" ")),"an older save keeps a law whose work is done, or loses it without a word: "+[!!POLICIES.cascadiaAuthority,!!CATALOG.cascadiaAuthority,GAME.log.join(" ").slice(0,200)]);
  // the rebuild's history, its chart and the record of choices
  localStorage.setItem("sc_scenario","bigOne"); bootWorld("liberal"); GAME.lastDilemmaResult=null; GAME.splashNext=null; GAME.splashLater=null;
  GAME.turn=0; rollEvents(); var Rh=GAME.rebuild; rbHourPick(0,0);
  ok(Rh&&Rh.hist&&Rh.hist.length===1&&Rh.hist[0].t===0,"the quake does not start the rebuild's history: "+JSON.stringify(Rh&&Rh.hist));
  ok(rbChartHTML()===""&&rbRecordHTML("now").indexOf("rb-chart")<0,"a chart is drawn with one quarter to show");
  for(var th=2;th<=4;th++){ GAME.turn=th; rbTick(); GAME.lastDilemmaResult=null; GAME.splashNext=null; GAME.splashLater=null; }
  ok(Rh.hist.length===4&&Rh.hist[3].t===4&&Rh.hist[3].h===Rh.homes&&Rh.hist[2].h<=Rh.hist[3].h,"each quarter does not add to the history: "+JSON.stringify(Rh.hist));
  var chh=rbChartHTML(); ok(/<svg/.test(chh)&&(chh.match(/<polyline/g)||[]).length===4&&(chh.match(/class="rbc-hit"/g)||[]).length===4&&/What voters expect/.test(chh)&&!/NaN|undefined/.test(chh),"the rebuild chart is wrong: "+chh.slice(0,200));
  ok(/rb-chart/.test(rbDeskHTML()),"the rebuild on the board has no chart");
  GAME.pendingDilemma="rbPowers"; var pl=DILEMMAS.rbPowers.options[1].label; resolveDilemma(1); shut(); GAME.lastDilemmaResult=null;
  ok(GAME.rbChoices&&GAME.rbChoices.rbhSearch===RB_HOURS[0].options[0].label&&GAME.rbChoices.rbPowers===pl,"the rebuild choices are not recorded: "+JSON.stringify(GAME.rbChoices));
  var rec=rbRecordHTML("end");
  ok(/The choices you made/.test(rec)&&rec.indexOf(pl)>0&&rec.indexOf(DILEMMAS.rbPowers.title)>0&&/rb-chart/.test(rec)&&/was not met|was met/.test(rec)&&!/NaN|undefined/.test(rec),"the rebuild record is wrong: "+rec.slice(0,300));
  ok(/Halfway through the term/.test(rbRecordHTML("mid"))&&/voters expect/.test(rbRecordHTML("now")),"the rebuild record's note is wrong");
  // the Big One's newer laws: the rent freeze only during the emergency, and what each does to the rebuild
  ok(CATALOG.quakeRentFreeze&&CATALOG.tempHousing&&CATALOG.seismicCode&&GAME.activeSituations.cascadiaQuake,"the Big One's laws are not on offer during the emergency");
  ["quakeRentFreeze","tempHousing","seismicCode"].forEach(function(i){ var p=CATALOG[i]; ok(p.scen==="bigOne"&&p.desc.length>200&&!/  |NaN|undefined/.test(p.desc),i+" reads badly"); });
  ok(/half as bad/.test(CATALOG.quakeRentFreeze.desc)&&new RegExp(Math.round(RB_FREEZE_SLOW*100)+"% slower").test(CATALOG.quakeRentFreeze.desc)&&new RegExp(Math.round(RB_TEMP_STAY*100)+"% fewer").test(CATALOG.tempHousing.desc)&&new RegExp(-CATALOG.seismicCode.indicatorEffects.infraStrain+" points lower").test(CATALOG.seismicCode.desc)&&new RegExp(Math.round(RB_CODE_COST*100)+"% more").test(CATALOG.seismicCode.desc),"a Big One law's page does not match what it does");
  var rx0=rbRentX(), cx0=rbCostX(), st0=rbStep("homes"), sb0=rbStep("bridges"); Rh.d0=150000; var hm=Rh.homes; Rh.homes=10; var wx0=rbWinterX();
  ["quakeRentFreeze","tempHousing","seismicCode"].forEach(function(i){ _applyEnact(i); POLICIES[i].eff=1; });
  ok(near(rbRentX(),rx0*(1-RB_FREEZE_RENT))&&near(rbStep("homes"),st0*(1-RB_FREEZE_SLOW),0.001)&&near(rbStep("bridges"),sb0,0.001)&&near(rbWinterX(),wx0*0.5)&&near(rbCostX(),cx0*(1+RB_CODE_COST)),"the Big One's laws do not do what they say: "+[rbRentX(),rx0,rbStep("homes"),st0,rbWinterX(),wx0,rbCostX(),cx0].join(" "));
  Rh.homes=hm; endSituation("cascadiaQuake");
  ok(!POLICIES.quakeRentFreeze&&!CATALOG.quakeRentFreeze&&POLICIES.tempHousing&&POLICIES.seismicCode&&GAME.log.some(function(l){ return /Emergency Rent Freeze expires now that the quake emergency is over/.test(l); }),"the rent freeze does not expire with the emergency");
  delete POLICIES.tempHousing; delete POLICIES.seismicCode; GAME.lastDilemmaResult=null; GAME.splashNext=null; GAME.splashLater=null;
  // the second term: four cards, the rebuild finished, the later anniversaries
  RB_CARDS.forEach(function(c){ if(c[1]<16)GAME.dilemmaDone[c[0]]=1; });
  ["rbHomecoming","rbMemorial","rbLawsuits","rbNextOne"].forEach(function(id){ ok(DILEMMAS[id]&&RB_CARDS.some(function(c){ return c[0]===id; }),id+" is not a scheduled rebuild card");
    DILEMMAS[id].options.forEach(function(o,i){ var tx=typeof o.text==="function"?o.text():o.text; ok(/^[A-Z]/.test(o.label)&&tx.length>80&&!/  /.test(tx)&&!/NaN|undefined/.test(tx),id+" option "+i+" reads badly: "+tx); });
    var bt=DILEMMAS[id].text(); ok(bt.length>150&&!/NaN|undefined/.test(bt),id+" reads badly: "+bt); });
  GAME.pendingDilemma=null; GAME.turn=16; Rh.left=1000; maybeFireDilemma(); ok(GAME.pendingDilemma!=="rbHomecoming","the homecoming card comes when few have left");
  GAME.pendingDilemma=null; delete GAME.dilemmaDone.rbHomecoming; Rh.left=30000; maybeFireDilemma();
  ok(GAME.pendingDilemma==="rbHomecoming","the homecoming card does not come in the second term: "+GAME.pendingDilemma);
  GAME.capital=50; var dh=GAME.structuralDebt||0; resolveDilemma(0); shut(); GAME.lastDilemmaResult=null;
  ok(Rh.left===25500&&near(Rh.backX,RB_HOME_BACKX)&&near(GAME.structuralDebt-dh,RB_HOME_DEBT,0.01)&&GAME.capital===47,"the homecoming grants are wrong: "+[Rh.left,Rh.backX,GAME.structuralDebt-dh,GAME.capital].join(" "));
  Rh.homes=95; Rh.bridges=95; var lb=Rh.left; Rh.backX=1; rbMigrate(); var b1=Rh.backQ; Rh.left=lb; Rh.backX=RB_HOME_BACKX; rbMigrate();
  ok(b1>0&&Math.abs(Rh.backQ-b1*RB_HOME_BACKX)<=200,"the grants do not bring more home each quarter: "+b1+" "+Rh.backQ);
  Rh.homes=60; Rh.bridges=70;
  GAME.pendingDilemma=null; GAME.turn=17; maybeFireDilemma(); ok(GAME.pendingDilemma==="rbCapitol"&&/scaffolding/.test(DILEMMAS.rbCapitol.text()),"the Capitol card does not come: "+GAME.pendingDilemma); DILEMMAS.rbCapitol.options.forEach(function(o,i){ var tx=typeof o.text==="function"?o.text():o.text; ok(tx.length>60&&!/  |NaN|undefined/.test(tx),"rbCapitol option "+i+" reads badly"); }); var cpd=GAME.structuralDebt, cpc=GAME.capital=50; resolveDilemma(0); shut(); GAME.lastDilemmaResult=null; ok(near(GAME.structuralDebt-cpd,RB_CAPITOL_DEBT,0.01)&&GAME.capital===51,"restoring the Capitol is priced wrong"); GAME.pendingDilemma=null;
  GAME.turn=18; maybeFireDilemma(); ok(GAME.pendingDilemma==="rbMemorial","the memorial card does not come: "+GAME.pendingDilemma);
  dh=GAME.structuralDebt; resolveDilemma(1); shut(); GAME.lastDilemmaResult=null; ok(near(GAME.structuralDebt-dh,RB_WARN_DEBT,0.01),"the warning sirens cost nothing");
  GAME.pendingDilemma=null; GAME.turn=20; maybeFireDilemma(); ok(GAME.pendingDilemma==="rbLawsuits","the families' suits do not come: "+GAME.pendingDilemma);
  GAME.rainyDay=0.4; dh=GAME.structuralDebt; GAME.lastDilemmaResult=null; resolveDilemma(0);
  ok(near(GAME.rainyDay,0,0.001)&&near(GAME.structuralDebt-dh,RB_SETTLE_COST-0.4,0.01)&&GAME.lastDilemmaResult&&/paid the families/.test(GAME.lastDilemmaResult.desc||""),"the settlement is not paid from the Rainy Day Fund first: "+[GAME.rainyDay,GAME.structuralDebt-dh,JSON.stringify(GAME.lastDilemmaResult&&GAME.lastDilemmaResult.desc)].join(" "));
  shut(); GAME.lastDilemmaResult=null;
  GAME.pendingDilemma=null; GAME.turn=22; maybeFireDilemma(); ok(GAME.pendingDilemma==="rbNextOne","the next-one card does not come: "+GAME.pendingDilemma);
  dh=GAME.structuralDebt; resolveDilemma(0); shut(); GAME.lastDilemmaResult=null; ok(near(GAME.structuralDebt-dh,RB_NEXT_DEBT,0.01),"the retrofits cost nothing");
  ok(GAME.rbChoices.rbHomecoming&&GAME.rbChoices.rbNextOne&&rbRecordHTML("end").indexOf(DILEMMAS.rbNextOne.title)>0,"the second term's choices are not on the record");
  // the second term's goal on the desk, then the rebuild finished, once
  GAME.term=2; Rh.met=5; ok(/Finish the rebuild, every track at 100%/.test(rbDeskHTML())&&/Goal met in/.test(rbDeskHTML()),"the desk has no second-term goal");
  GAME.pendingDilemma=null; GAME.splashNext=null; GAME.splashLater=null; GAME.lastDilemmaResult=null; Rh.homes=Rh.bridges=Rh.hospitals=99.9; Rh.mile=Rh.mile||{}; RB_MILESTONES.forEach(function(M){ if(!M.own&&Rh.mile[M.k]==null)Rh.mile[M.k]=20; }); var mf=GAME.mandateShock||0; GAME.capital=50; GAME.turn=23; rbTick();
  ok(Rh.done===23&&near(GAME.mandateShock-mf,RB_DONE_MANDATE)&&GAME.capital===50+RB_DONE_CAPITAL&&allS().some(function(r){ return r.title==="The Last Home"; }),"finishing the rebuild is not marked: "+[Rh.done,GAME.mandateShock-mf,GAME.capital,JSON.stringify(allS().map(function(r){ return r.title; }))].join(" "));
  shut(); GAME.lastDilemmaResult=null; GAME.splashNext=null; GAME.splashLater=null; GAME.turn=24; rbTick(); ok(near(GAME.mandateShock-mf,RB_DONE_MANDATE),"finishing the rebuild pays twice");
  ok(/was finished in/.test(rbRecordHTML("end"))&&/rebuild is finished/.test(rbDeskHTML()),"the record does not say the rebuild was finished");
  ok(/class="[^"]*rb-verdict/.test(rbRecordHTML("end"))&&!/rb-verdict/.test(rbRecordHTML("now")),"the record has no verdict on a finished rebuild");
  // the second goal: bring Oregon back
  (function(){ var was={}, sd9=GAME.structuralDebt, keep={left:Rh.left,perm:Rh.perm,ee:Rh.emergEnd,turn:GAME.turn,md:GAME.mandateShock,cap:GAME.capital};
    RB_MARKS.forEach(function(M){ if(M.m)was[M.m]=METRICS[M.m].value; });
    function setM(k,good){ var M=RB_MARKS.filter(function(x){ return x.k===k; })[0]; if(k==="books"){ GAME.structuralDebt=rbDebtMark(Rh)+(good?-1:5); return; } if(k==="away"){ Rh.left=good?RB_BACK_AWAY-1000:RB_BACK_AWAY+20000; return; } METRICS[M.m].value=M.goal()+((M.low?1:-1)*(good?-0.1:5)); }
    function quiet(){ shut(); GAME.lastDilemmaResult=null; GAME.splashNext=null; GAME.splashLater=null; }
    var ks=RB_MARKS.map(function(M){ return M.k; }); Rh.perm=5000; Rh.back=null; Rh.backAll=null; Rh.worst=null; GAME.mandateShock=0; GAME.capital=40;
    ks.forEach(function(k){ setM(k,false); }); Rh.emergEnd=null; rbBackTick(); ok(!rbBackOn()&&rbBackHTML(Rh)===""&&!Rh.back&&Rh.worst.away===RB_BACK_AWAY+20000,"the second goal starts before the emergency is over");
    Rh.emergEnd=10; Rh.worst=null; ok(/Bring Oregon back/.test(rbBackHTML(Rh))&&!/NaN|undefined/.test(rbBackHTML(Rh)),"an older save's marks read badly");
    rbBackTick(); ok(rbBackCount(Rh)===0&&near(GAME.mandateShock,0)&&/the state did not/.test(rbVerdict(Rh)),"no marks is not judged so: "+rbVerdict(Rh));
    setM("jobs",true); rbBackTick(); rbBackTick(); ok(near(GAME.mandateShock,RB_BACK_MANDATE)&&GAME.capital===40+RB_BACK_CAPITAL&&/The governor who rebuilt Oregon/.test(rbVerdict(Rh)),"a mark does not pay once: "+[GAME.mandateShock,GAME.capital]);
    setM("jobs",false); rbBackTick(); ok(/and since lost/.test(rbBackHTML(Rh))&&/0 of 5 marks hold now/.test(rbBackHTML(Rh)),"a lost mark is not called lost"); setM("jobs",true); rbBackTick(); ok(near(GAME.mandateShock,RB_BACK_MANDATE),"a mark won back pays twice");
    quiet(); ks.forEach(function(k){ setM(k,true); }); rbBackTick(); var tot=5*RB_BACK_MANDATE+RB_BACKALL_MANDATE;
    ok(near(GAME.mandateShock,tot)&&GAME.capital===40+5*RB_BACK_CAPITAL+RB_BACKALL_CAPITAL&&allS().some(function(r){ return r.title==="Oregon Is Back"; }),"all five marks do not pay: "+[GAME.mandateShock,GAME.capital]);
    quiet(); rbBackTick(); ok(near(GAME.mandateShock,tot)&&/The governor who brought Oregon back/.test(rbVerdict(Rh))&&/5 of 5 marks hold/.test(rbRecordHTML("end"))&&/Bring Oregon back/.test(rbDeskHTML())&&!/NaN|undefined/.test(rbRecordHTML("end")),"all five marks pay twice or are not on the record");
    setM("books",false); ok(/came back on borrowed money/.test(rbVerdict(Rh))&&rbVerdictText(Rh).good,"missing only the books is not its own verdict: "+rbVerdict(Rh)); setM("books",true);
    quiet(); Rh.back=null; Rh.backAll=null; Rh.worst=null; Rh.booksLost=false; rbBackTick(); ok(near(GAME.mandateShock,tot)&&rbBackCount(Rh)===5&&Rh.backAll==null,"marks the quake never took are paid for");
    // what holds a mark back, and where it is heading
    ks.forEach(function(k){ setM(k,false); }); var JM=RB_MARKS.filter(function(x){ return x.k==="jobs"; })[0], g0=GAME.grudges.length, h0=rbBackHeading(JM);
    createGrudge("m_unemployment",4,0.9,"A test drag on jobs"); ok(near(rbBackHeading(JM)-h0,4,0.01)||rbBackHeading(JM)===METRICS.unemployment.max,"a lingering effect is not in the heading: "+[h0,rbBackHeading(JM)]);
    var cz=rbBackCauses(JM), hb=rbBackHTML(Rh); ok(cz.length>=1&&cz.length<=RB_BACK_CAUSES&&cz[0].n==="A test drag on jobs"&&cz.every(function(c){ return c.v>0&&c.n&&!/[<>]/.test(c.n); })&&/Pushed up most by A test drag on jobs/.test(hb),"the causes are wrong: "+JSON.stringify(cz));
    cz.forEach(function(c){ ok(!c.link||typeof c.link==="string","a cause has a bad link"); }); ok(!/NaN|undefined/.test(hb)&&!/rb-why/.test(rbRecordHTML("end")),"the causes read badly, or are on the record");
    setM("jobs",true); ok(/Slipping: heading for/.test(rbBackWhy(JM,Rh)),"a mark about to be lost has no warning: "+rbBackWhy(JM,Rh)); GAME.grudges.length=g0;
    Rh.left=50000; Rh.perm=5000; Rh.backQ=3000; Rh.leftQ=0; var by=rbBackHomeBy(Rh), p=45000, qn=0; while(p+5000>RB_BACK_AWAY){ p*=1-3000/45000; qn++; } ok(by===GAME.turn+qn,"the quarter people come home by is wrong: "+[by,GAME.turn+qn]);
    Rh.backQ=0; ok(rbBackHomeBy(Rh)==null&&/No more are coming home/.test(rbBackWhy(RB_MARKS[0],Rh)),"nobody coming home still has a date");
    // the last push
    var lp=RB_CARDS.find(function(c){ return c[0]==="rbLastPush"; }); ok(lp&&lp[2](),"the last push never comes"); ks.forEach(function(k){ setM(k,true); }); ok(!lp[2](),"the last push comes with every mark held"); ks.forEach(function(k){ setM(k,false); });
    var dd=GAME.dilemmaDone, pd=GAME.pendingDilemma, tn=GAME.turn; GAME.dilemmaDone={}; GAME.pendingDilemma=null; Rh.loan=0; Rh.loanY=0; GAME.turn=GAME.quakeTurn+24; maybeFireDilemma(); ok(GAME.pendingDilemma==="rbLastPush","the last push waits behind late cards: "+GAME.pendingDilemma); GAME.dilemmaDone=dd; GAME.pendingDilemma=pd; GAME.turn=tn;
    var lt=DILEMMAS.rbLastPush.text(); ok(/none of the 5 marks/.test(lt)&&/The state owes \$[\d.]+B, and the mark is/.test(lt)&&/Unemployment stands at/.test(lt)&&!/NaN|undefined|  /.test(lt),"the last push reads badly: "+lt);
    [0,1,2,3].forEach(function(i){ var gl=GAME.grudges.slice(), sd=GAME.structuralDebt||0, o=DILEMMAS.rbLastPush.options[i], tx=typeof o.text==="function"?o.text():o.text; GAME.capital=40; Rh.left=50000; Rh.perm=5000; var bx=Rh.backX; ok(tx.length>80&&!/NaN|undefined|  /.test(tx),"last push option "+i+" reads badly: "+tx);
      o.apply(); ok(near((GAME.structuralDebt||0)-sd,i<3?RB_PUSH_DEBT:0,0.01)&&GAME.capital===(i<3?37:40),"last push option "+i+" is priced wrong");
      if(i===2)ok(Rh.left===45500&&near(Rh.backX,(bx||1)*RB_PUSH_BACKX),"the rent help does not bring people home: "+Rh.left);
      var want=[["m_unemployment",-1],["m_health",4.2],["m_homelessness",-3],null][i]; if(want){ var g=GAME.grudges.slice(-9).filter(function(x){ return x.target===want[0]; }).pop(), M=METRICS[want[0].slice(2)], v=0, gv=g.value, pk=0; for(var q=0;q<8;q++){ v+=(gv-v)*M.inertia; gv*=g.decay; if(Math.abs(v)>Math.abs(pk))pk=v; } ok(Math.abs(pk-want[1])<Math.abs(want[1])*0.3,"last push option "+i+" does not do what it says: "+pk); }
      GAME.grudges=gl; GAME.structuralDebt=sd; Rh.backX=bx; });
    Rh.perm=RB_BACK_AWAY+2000; setM("away",false); ok(/out of reach/.test(rbBackHTML(Rh)),"a mark out of reach is not called one");
    quiet(); for(var m in was)METRICS[m].value=was[m]; GAME.structuralDebt=sd9; Rh.left=keep.left; Rh.perm=keep.perm; Rh.emergEnd=keep.ee; GAME.mandateShock=keep.md; GAME.capital=keep.cap; GAME.turn=keep.turn; })();
  // what Washington sends: the five streams, and the two cards
  (function(){ var keep=JSON.stringify(GAME.rebuild), kt=GAME.turn, ka=GAME.activeSituations, kg=GAME.grudges.slice(), kd=GAME.structuralDebt, kc=GAME.capital, kf=GAME.fedIndex, kdd=GAME.dilemmaDone, ec=GAME.econCycle;
    var R=GAME.rebuild, qt=GAME.quakeTurn; GAME.activeSituations={}; GAME.fedIndex=1; R.homes=R.bridges=R.hospitals=60; R.pkg=null; R.loan=0; R.loanY=0; R.left=40000;
    // the rebuild's share outlives the declaration, and stops with the work
    GAME.turn=qt+1; ok(rbFedMatch()===0&&rbMedRevenue()===0,"Washington pays before the declaration");
    GAME.turn=qt+12; ok(near(rbFedMatch(),0.75*rbWorkCost())&&fedEmergRevenue()===0&&near(fedAidRevenue(),rbFedMatch()),"the rebuild's share ends with the declaration: "+rbFedMatch());
    var pj=rbProject(rbSpendSet()); ok(pj&&pj.cost<rbWorkCost()*pj.n/4*0.6,"the projection does not count Washington's share after the declaration: "+(pj&&pj.cost));
    R.homes=R.bridges=R.hospitals=100; ok(rbFedMatch()===0,"Washington pays for a finished rebuild"); R.homes=R.bridges=R.hospitals=60;
    // Medicaid: eight quarters, and nothing on top of a block grant
    var mq=0; for(var q=0;q<14;q++){ GAME.turn=qt+q; if(rbMedRevenue()>0)mq++; } ok(mq===8,"the Medicaid match runs "+mq+" quarters");
    GAME.turn=qt+4; ok(near(rbMedRevenue(),0.08*ohpFiscal().total)&&near(revenueBySource().quakeMedicaid,rbMedRevenue()),"the Medicaid match is not on the budget"); var bg=POLICIES.ohpBlockGrant; POLICIES.ohpBlockGrant={enacted:true}; ok(rbMedRevenue()===0,"a block grant still draws the extra match"); if(bg)POLICIES.ohpBlockGrant=bg; else delete POLICIES.ohpBlockGrant;
    // the loans: half the gap, paid and owed alike, eight quarters
    var b4=JSON.stringify([METRICS.gdp.value,METRICS.unemployment.value,METRICS.gspLevel.value,GAME.econCycle,GAME.marketLevel]), g1=rbTaxGap(), lost=rbTaxLost();
    ok(JSON.stringify([METRICS.gdp.value,METRICS.unemployment.value,METRICS.gspLevel.value,GAME.econCycle,GAME.marketLevel])===b4&&g1>=0&&lost>0&&near(rbTaxLost(),lost),"measuring the lost taxes changes the state");
    GAME.econCycle=-1; var g2=rbTaxGap(); ok(g2>g1&&g2>1,"a worse economy does not widen the gap: "+[g1,g2]);
    var paid=0, lq=0, d0=GAME.structuralDebt; for(q=1;q<14;q++){ GAME.turn=qt+q; var y=revenueBySource().quakeLoans||0; if(y>0){ paid+=y/4; lq++; } rbLoanTick(R); }
    ok(lq===8&&near(rbLoanOwed(),paid,0.02)&&paid>1&&GAME.structuralDebt===d0,"the loans do not add up: "+[lq,rbLoanOwed(),paid,GAME.structuralDebt-d0]);
    // an older save, with no record of the economy before the quake
    var s0=R.stat0; R.stat0=null; var go=rbTaxGap(); ok(go>=0&&isFinite(go),"an older save's lost taxes are wrong: "+go); R.stat0=s0;
    // they come due ahead of late cards, and the three answers
    GAME.turn=qt+14; GAME.dilemmaDone={}; GAME.pendingDilemma=null; maybeFireDilemma(); ok(GAME.pendingDilemma==="rbLoanDue","the loans do not come due: "+GAME.pendingDilemma); GAME.pendingDilemma=null;
    var owed=rbLoanOwed(), L=DILEMMAS.rbLoanDue; GAME.capital=40; ok(/forgive all of it/.test(L.text())&&!/NaN|undefined|  /.test(L.text()),"the loan card reads badly: "+L.text());
    [[0,1,0],[0,0.7,0.4],[1,1,0.5],[2,1,1]].forEach(function(c){ GAME.fedIndex=c[1]; R.loan=owed; var s=GAME.structuralDebt, cap=GAME.capital, tx=L.options[c[0]].text(); ok(tx.length>80&&!/NaN|undefined|  /.test(tx),"loan option "+c[0]+" reads badly: "+tx); L.options[c[0]].apply();
      ok(near(GAME.structuralDebt-s,owed*c[2],0.02)&&R.loan===0&&GAME.capital===cap-(c[0]?0:10),"loan option "+c[0]+" settles wrong: "+[GAME.structuralDebt-s,owed*c[2]]); });
    ok(!RB_CARDS.find(function(c){ return c[0]==="rbLoanDue"; })[2](),"the loans come due twice");
    // the package: bigger with friends in Washington, two years, and each option does what it says
    GAME.fedIndex=0.7; var w1=rbPkgWorth(); GAME.fedIndex=1.1; ok(rbPkgWorth()>w1,"the package does not follow Oregon's standing"); GAME.fedIndex=1; GAME.turn=qt+4;
    var D=DILEMMAS.rbPackage; ok(/\$4\.0B/.test(D.text())&&!/NaN|undefined|  /.test(D.text()),"the package card reads badly: "+D.text());
    ["homes","roads","services","split"].forEach(function(k,i){ R.pkg=null; var s={}, lx=R.leaveX||1; for(var t in RB_TRACKS)s[t]=rbStep(t); var tx=D.options[i].text(); ok(tx.length>80&&!/NaN|undefined|  /.test(tx),"package option "+i+" reads badly: "+tx);
      D.options[i].apply(); var o=RB_PKG_OPT[k], sum=0; for(t in RB_TRACKS)ok(near(rbStep(t),s[t]*(o.x[t]||1),0.01),"package "+k+" does not speed "+t);
      for(q=0;q<12;q++){ GAME.turn=qt+4+q; sum+=(revenueBySource().quakePackage||0)/4; } GAME.turn=qt+4; ok(near(sum,4*o.budget,0.01)&&near(R.leaveX,lx*(o.leave||1),0.001),"package "+k+" pays wrong: "+sum);
      ok(rbFedHTML(R).split("<li").length===6&&!/NaN|undefined/.test(rbFedHTML(R)),"the Washington tab reads badly with "+k); });
    // the tab at each stage
    R.pkg=null; R.loanY=3; GAME.turn=qt+4; ok(new RegExp(Math.round((rbFedMatch()+rbMedRevenue())/(rbSpend()+rbTaxGap())*100)+"%</b><span>Of what the quake costs").test(rbFedHTML(R)),"the loans are counted as money Washington pays"); R.loanY=0;
    R.loan=2; [0,1,2,6,9,10,13,16].forEach(function(q){ GAME.turn=qt+q; var h=rbFedHTML(R); ok(!/NaN|undefined|\$-/.test(h)&&h.split("<li").length===6,"the Washington tab reads badly "+q+" quarters on"); });
    R.homes=R.bridges=R.hospitals=100; ok(/rbp_fed/.test(rbStateCardHTML(R))&&/>Federal Assistance</.test(rbStateCardHTML(R))&&!/>Washington</.test(rbStateCardHTML(R)),"a finished rebuild hides the loans still owed"); R.loan=0; R.loanY=0; GAME.turn=qt+20; ok(!/rbp_fed/.test(rbStateCardHTML(R)),"a finished rebuild keeps an empty Washington tab");
    GAME.rebuild=JSON.parse(keep); Rh=GAME.rebuild; GAME.turn=kt; GAME.activeSituations=ka; GAME.grudges=kg; GAME.structuralDebt=kd; GAME.capital=kc; GAME.fedIndex=kf; GAME.dilemmaDone=kdd; GAME.econCycle=ec; })();
  var dn=Rh.done; Rh.done=null; Rh.met=null; Rh.homes=Rh.bridges=Rh.hospitals=30; Rh.left=120000; ok(/The rebuild that stalled/.test(rbVerdict())&&/gave up waiting/.test(rbVerdict()),"a stalled rebuild is not called one: "+rbVerdict());
  var st1=rbStep("bridges"); GAME.activeSituations.wildfireSeason=true; ok(near(rbStep("bridges"),st1*RB_FIRE_X,0.001)&&/wildfire season has pulled crews/.test(rbPageHTML()),"a fire season does not slow the rebuild"); delete GAME.activeSituations.wildfireSeason;
  Rh.done=dn; Rh.homes=Rh.bridges=Rh.hospitals=100; Rh.left=38000;
  GAME.lastDilemmaResult=null; GAME.splashNext=null; GAME.splashLater=null; rbAnniversary(5); ok(allS().some(function(r){ return r.title==="Five Years After the Quake"; })&&RB_YEARS.length===7,"no fifth anniversary");
  shut(); GAME.lastDilemmaResult=null; GAME.splashNext=null; GAME.splashLater=null; GAME.term=1;
  GAME.saveSlot=1; saveGame(); var svh=saveSlotRead(1);
  ok(svh&&svh.game.rebuild.hist.length===Rh.hist.length&&Rh.hist.length>=4&&svh.game.rebuild.done===23&&svh.game.rbChoices&&svh.game.rbChoices.rbPowers===pl,"a save does not keep the rebuild's history and choices");
  localStorage.setItem("sc_scenario",""); bootWorld("liberal");
  ok(!GAME.rbChoices&&rbRecordHTML("now")===""&&rbChartHTML()==="","a regular game has a rebuild record: "+JSON.stringify(GAME.rbChoices));
  localStorage.removeItem("sc_scenario");
 }catch(e){ out.push("ERR "+e.message+" "+(e.stack||"").split("\n")[1]); bad++; }
 out.push("rebuild checks: "+n+", problems: "+bad);
 out.push("errors: "+JSON.stringify(window.__terr||[]));
 var t=document.createElement("textarea"); t.id="__dom"; t.textContent=out.join("\n"); document.body.appendChild(t);
},3000);
