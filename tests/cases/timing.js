// After the Big One's timing: the laws go on the table when their problem
// appears, the emergency's own laws expire with it, at most two news screens
// a quarter, the crises held through the emergency come back a year after it
// and one a quarter, the world is calibrated with the crises that return, and
// a quarter after the emergency investment comes back and fades.
window.addEventListener("error",function(e){ window.__terr=(window.__terr||[]).concat(e.message+" @"+e.lineno); });
setTimeout(function(){ var out=[], bad=0, n=0;
 var ok=function(x,why){ n++; if(!x){ bad++; out.push("BAD "+why); } };
 var $=function(s){ return document.querySelector(s); };
 var near=function(a,b,e){ return Math.abs(a-b)<(e||0.011); };
 var shut=function(){ document.querySelectorAll(".modal").forEach(function(m){ if(m.id!=="titleModal")m.classList.add("hidden"); }); };
 var clearS=function(){ GAME.lastDilemmaResult=null; GAME.splashNext=null; GAME.splashLater=null; };
 var logHas=function(re){ return (GAME.log||[]).some(function(l){ return re.test(l); }); };
 try{
  shut(); titleScreen("home"); $('[data-title="scen"]').click(); $('#titlePage [data-tscen="bigOne"]').click();
  $('#titlePage [data-spart="liberal"]').click(); $('#titlePage [data-smand="majority"]').click(); $('#titlePage [data-tsplay]').click();
  shut();
  var S=SCENARIOS.bigOne, back=Object.keys(S.sitsBack||{});
  // calibrated with the crises that come back: away at the start, and back they restore the baseline
  ok(!GAME._calibBack&&back.length>=3&&back.every(function(s){ return !GAME.activeSituations[s]; }),"the crises that come back are on the board at the start: "+back.filter(function(s){ return GAME.activeSituations[s]; }).join(","));
  var h0=METRICS.homelessness.value, g0=METRICS.gdp.value;
  back.forEach(function(s){ if(SITUATIONS[s].startActive){ GAME.activeSituations[s]=true; GAME.situationAge[s]=0; } });
  var hT=metricTarget("homelessness"), gT=metricTarget("gdp");
  back.forEach(function(s){ delete GAME.activeSituations[s]; delete GAME.situationAge[s]; });
  ok(Math.abs(hT-h0)<4&&Math.abs(gT-g0)<0.8,"the crises that come back shock the baseline: homelessness "+h0.toFixed(1)+" to "+hT.toFixed(1)+", growth "+g0.toFixed(2)+" to "+gT.toFixed(2));
  ok(metricTarget("homelessness")<hT,"the crises left out are no respite");
  // the feedback anchors are the world as it starts, crises that come back included
  ok(["downtown","inMigration","businessClimate","tourism"].every(function(id){ return Math.abs(INDICATORS[id].base0-INDICATORS[id].value)<1; }),"an indicator's anchor is not where it starts: "+["downtown","inMigration","businessClimate","tourism"].map(function(id){ return id+" "+INDICATORS[id].value.toFixed(1)+"/"+INDICATORS[id].base0.toFixed(1); }).join(", "));
  ok(RB_BOOM_GDP>=1.5,"the rebuild boom is too small to lift growth off its floor: "+RB_BOOM_GDP);
  // the quake, and the laws for the emergency
  GAME.pendingDilemma=null; GAME.turn=0; GAME.log=[]; rollEvents(); var R=GAME.rebuild;
  ok(GAME.quakeTurn===0&&R,"the quake does not strike");
  ok(CATALOG.tempHousing&&CATALOG.cascadiaAuthority&&CATALOG.reopenGrants&&CATALOG.tempBridges,"the emergency's laws are not on the table with the quake");
  ok(!CATALOG.rightToReturn&&!CATALOG.hostFund&&!CATALOG.coastComeback&&!CATALOG.retrofitProgram,"a law is on the table before its problem: "+["rightToReturn","hostFund","coastComeback","retrofitProgram"].filter(function(i){ return CATALOG[i]; }).join(","));
  ok(GAME.log.filter(function(l){ return /drafted the laws for the emergency/.test(l); }).length===1,"the emergency's laws are not announced once: "+GAME.log.filter(function(l){ return /drafted/.test(l); }).length);
  scenLawSitSync(); ok(GAME.log.filter(function(l){ return /drafted the laws/.test(l); }).length===1,"the emergency's laws are announced twice");
  // each later law, when its problem appears
  var opens=[["rightToReturn",function(){ R.left=RB_LAW_LEFT; },/tens of thousands of Oregonians have left/],
    ["hostFund",function(){ R.eastStay=RB_LAW_EAST; },/settling east of the Cascades/],
    ["coastComeback",function(){ R.perm=1; },/coast have begun settling out of state/],
    ["retrofitProgram",function(){ R.homes=R.bridges=R.hospitals=RB_LAW_RETRO; },/past 60%/]];
  var keep=JSON.stringify(R);
  opens.forEach(function(o,i){ GAME.turn=1+i; GAME.log=[]; o[1](); scenLawSitSync();
    var nm=SCEN_LAWS[o[0]].name;
    ok(CATALOG[o[0]]&&GAME.scenLawOpen[o[0]]===GAME.turn,o[0]+" does not go on the table when its problem appears");
    ok(logHas(new RegExp("New on the table: "+nm))&&logHas(o[2]),o[0]+" is not announced with its reason: "+GAME.log.join(" | "));
    ok(scenLawNewsText().indexOf(nm)>=0&&rbDeskHTML().indexOf(nm)>=0,o[0]+" is not news on the rebuild desk"); });
  GAME.turn=4+RB_LAW_NEWS; ok(scenLawNewsText()===""&&!/New on the table/.test(rbDeskHTML()),"a law stays news on the desk: "+scenLawNewsText());
  GAME.rebuild=JSON.parse(keep); R=GAME.rebuild; GAME.log=[]; scenLawSitSync();
  ok(opens.every(function(o){ return CATALOG[o[0]]; }),"a law goes off the table once its problem eases");
  ok(GAME.log.filter(function(l){ return /New on the table/.test(l); }).length===0,"a law is announced again");
  // the emergency's own laws expire with it
  var temp=["reopenGrants","schoolsFirst","campusRecovery","mobileServices","fastContracts"];
  ok(temp.every(function(i){ return SCEN_LAWS[i].whileSit==="cascadiaQuake"&&/^Temporary, for as long as the quake emergency lasts\./.test(SCEN_LAWS[i].desc); }),"an emergency law is not temporary, or does not say so");
  _applyEnact("reopenGrants"); POLICIES.reopenGrants.eff=1; GAME.log=[];
  var q=GAME.activeSituations.cascadiaQuake; delete GAME.activeSituations.cascadiaQuake; scenLawSitSync();
  ok(!POLICIES.reopenGrants&&!CATALOG.reopenGrants&&logHas(/expires now that the quake emergency is over/),"an emergency law outlasts the emergency");
  ok(CATALOG.rightToReturn&&CATALOG.cascadiaAuthority,"the laws for the recovery go with the emergency");
  GAME.activeSituations.cascadiaQuake=q; scenLawSitSync(); ok(CATALOG.reopenGrants,"an emergency law does not come back with the emergency");
  // one milestone for reconnection, and it is on the board
  ok(!RB_MILES.some(function(m){ return m[0]==="bridges"; })&&SITUATIONS.rbMileBridges.name==="Oregon Is Reconnected","reconnection still has two milestones");
  clearS(); GAME.turn=3; R.linked=null; rbReconnected(); ok(GAME.activeSituations.rbMileBridges&&R.linked===3,"reconnecting Oregon is not on the board");
  ok([GAME.lastDilemmaResult].concat(GAME.splashNext||[],GAME.splashLater||[]).filter(function(s){ return s&&/Reconnected/.test(s.title); }).length===1,"reconnecting Oregon is not one news screen");
  delete GAME.activeSituations.rbMileBridges;
  // at most two news screens a quarter, the rest the quarter after
  clearS(); for(var k=0;k<4;k++)pushSplash({title:"News "+k, icon:"sparkle", choice:"No decision", noChoice:true, fx:[], desc:"x"});
  ok(rbSplashCount()===RB_SPLASH_MAX&&RB_SPLASH_MAX===2&&(GAME.splashLater||[]).length===2,"more than two news screens a quarter: "+rbSplashCount()+" now, "+(GAME.splashLater||[]).length+" later");
  pushSplash({title:"A choice", icon:"sparkle", choice:"You chose", fx:[], desc:"x"});
  ok([GAME.lastDilemmaResult].concat(GAME.splashNext||[]).some(function(s){ return s&&s.title==="A choice"; }),"the result of a choice waits behind the news");
  GAME.lastDilemmaResult=null; GAME.splashNext=null; rbSplashRelease();
  ok(rbSplashCount()===2&&!(GAME.splashLater||[]).length&&[GAME.lastDilemmaResult].concat(GAME.splashNext||[]).map(function(s){ return s&&s.title; }).join()==="News 2,News 3","the news held back is not shown the quarter after: "+[GAME.lastDilemmaResult].concat(GAME.splashNext||[]).map(function(s){ return s&&s.title; }).join());
  clearS();
  // voters expect a slow first year and a steady pace after it
  ok(rbExpectAt(0)===0&&near(rbExpectAt(4),RB_EXPECT0*4)&&near(rbExpectAt(8),RB_EXPECT0*4+RB_EXPECT*4)&&rbExpectAt(40)===100&&RB_EXPECT0<RB_EXPECT,"what voters expect does not follow a steady rebuild: "+[rbExpectAt(4),rbExpectAt(8),rbExpectAt(40)].join(" "));
  // the crises held through the emergency
  var held=Object.keys(S.sitsHeld||{});
  ok(held.length>=6&&held.indexOf("businessExodus")>=0&&held.indexOf("layoffWave")>=0&&held.every(function(s){ return SITUATIONS[s]&&S.sitsHeld[s].length>10; }),"the held crises have no reasons");
  GAME.turn=5; startSituation("businessExodus"); ok(!GAME.activeSituations.businessExodus,"a held crisis begins in the emergency");
  delete GAME.activeSituations.cascadiaQuake; R.emergEnd=5; GAME.turn=6;
  startSituation("businessExodus"); ok(!GAME.activeSituations.businessExodus,"a held crisis begins the quarter the emergency ends");
  GAME.turn=5+RB_HELD_GRACE-1; startSituation("businessExodus"); ok(!GAME.activeSituations.businessExodus,"a held crisis begins before its year of grace is up");
  GAME.turn=5+RB_HELD_GRACE; startSituation("businessExodus"); startSituation("layoffWave");
  ok(GAME.activeSituations.businessExodus&&!GAME.activeSituations.layoffWave,"the held crises do not come back one a quarter: "+[!!GAME.activeSituations.businessExodus,!!GAME.activeSituations.layoffWave].join(" "));
  GAME.turn++; startSituation("layoffWave"); ok(GAME.activeSituations.layoffWave,"a held crisis does not come back the next quarter");
  delete GAME.activeSituations.businessExodus; delete GAME.activeSituations.layoffWave; clearS();
  // the rebound, a quarter after the emergency
  var RB=SITUATIONS.rbRebound;
  ok(RB&&RB.kind==="good"&&eventLength(RB)===12&&RB.indicatorEffect.businessClimate>0&&RB.indicatorEffect.inMigration>0&&RB.indicatorEffect.downtown>0&&RB.metricEffect.gdp>0&&RB.metricEffect.unemployment<0,"there is no rebound after the emergency");
  ok((RB.desc.match(/\u2014/g)||[]).length<=1&&/three years/.test(RB.desc)&&/fades/.test(RB.desc)&&RB.card.length<110,"the rebound's page does not state what it does: "+RB.desc);
  R.rebound=null; R.emergEnd=8; GAME.turn=8; rbTick(); ok(!GAME.activeSituations.rbRebound&&R.rebound==null,"the rebound starts the quarter the emergency ends");
  GAME.turn=9; clearS(); var bc0=sitIndicatorPush("businessClimate"); rbTick();
  ok(GAME.activeSituations.rbRebound&&R.rebound===9,"the rebound does not start a quarter after the emergency");
  ok(near(sitIndicatorPush("businessClimate")-bc0,RB.indicatorEffect.businessClimate,0.5),"the rebound does not lift business climate at full strength: "+(sitIndicatorPush("businessClimate")-bc0).toFixed(2));
  ok([GAME.lastDilemmaResult].concat(GAME.splashNext||[],GAME.splashLater||[]).some(function(s){ return s&&s.title==="Investment Comes Back"; }),"the rebound is not news");
  GAME.situationAge.rbRebound=RB.decays.half; ok(near(situationDecay("rbRebound"),0.5,0.01),"the rebound does not fade on its half-life: "+situationDecay("rbRebound"));
  GAME.situationAge.rbRebound=11; GAME.turn=10; rbTick(); ok(R.rebound===9,"the rebound starts twice");
  GAME.situationAge.rbRebound=12; tickSituations(); ok(!GAME.activeSituations.rbRebound,"the rebound does not end after three years");
  // Washington pays the share Congress sets for the worst disasters, and the emergency borrows at the rate before the quake
  GAME.activeSituations.cascadiaQuake=q; GAME.activeSituations.fedDisasterAid=true; GAME.fedIndex=1;
  ok(fedAidShare()===FED_AID_BIG&&FED_AID_BIG>FED_AID_SHARE&&near(fedAidRevenue(),FED_AID_BIG*quakeBudgetCost()+rbFedMatch(),0.001),"Washington does not pay the Big One's share: "+[fedAidShare(),fedAidRevenue(),quakeBudgetCost()].join(" "));
  ok(new RegExp(Math.round(FED_AID_BIG*100)+"% of what the quake costs").test(SITUATIONS.fedDisasterAid.desc)&&new RegExp(Math.round(FED_AID_BIG*100)+"%").test(fedAidSplash().desc),"the aid's page or notice gives the wrong share");
  var C=creditState(); ok(C.quakeRate===CREDIT_RATES[CREDIT_START],"the rate before the quake is not kept: "+C.quakeRate);
  var r0=C.r; C.r=CREDIT_LADDER.length-1; ok(creditNewRate()===C.quakeRate&&creditEmergencyRate()===C.quakeRate,"the emergency borrows at the downgraded rate: "+creditNewRate());
  var d0=GAME.structuralDebt||0; C.lastDebt=d0; C.debtRate=C.quakeRate; GAME.structuralDebt=d0+10; creditTick(); ok(near(C.debtRate,C.quakeRate,0.0005),"the emergency's debt is priced at the downgraded rate: "+C.debtRate);
  delete GAME.activeSituations.cascadiaQuake; ok(creditNewRate()===CREDIT_RATES[C.r],"the emergency's rate outlasts the emergency");
  GAME.activeSituations.cascadiaQuake=q; C.r=r0; GAME.structuralDebt=d0; C.lastDebt=d0; delete GAME.activeSituations.fedDisasterAid;
  // bars sized by each statistic's range: a small nudge draws a short bar
  ok(fxShare([["adminOverhead","i",1]])===FX_FULL&&near(fxScale("adminOverhead","i",FX_FULL),12)&&near(fxScale("gdp","m",FX_FULL),0.96),"bars are not sized by the statistic's range");
  ok(/width:4\.1\d*%/.test(effectBar("x",1,fxScale("adminOverhead","i",FX_FULL))),"a one-point nudge fills its bar: "+effectBar("x",1,fxScale("adminOverhead","i",FX_FULL)).match(/width:[^;]*/));
  // a regular game has none of it
  localStorage.setItem("sc_scenario",""); bootWorld("liberal");
  ok(scenLawOpen("rightToReturn")&&!GAME.rebuild&&!SITUATIONS.rbRebound.trigger&&fedAidShare()===FED_AID_SHARE&&creditEmergencyRate()==null,"a regular game has the Big One's timing");
  localStorage.removeItem("sc_scenario");
 }catch(e){ out.push("ERR "+e.message+" "+(e.stack||"").split("\n")[1]); bad++; }
 out.push("timing checks: "+n+", problems: "+bad);
 out.push("errors: "+JSON.stringify(window.__terr||[]));
 var t=document.createElement("textarea"); t.id="__dom"; t.textContent=out.join("\n"); document.body.appendChild(t);
},3000);
