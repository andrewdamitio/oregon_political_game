// Scenarios from the title screen: each one starts the world it promises,
// New Game goes back to today's Oregon, the PR ones stand the legislature
// row aside, and a PR game keeps its one Senate when resumed.
window.addEventListener("error",function(e){ window.__terr=(window.__terr||[]).concat(e.message+" @"+e.lineno); });
setTimeout(function(){ var out=[], bad=0, n=0;
 var ok=function(x,why){ n++; if(!x){ bad++; out.push("BAD "+why); } };
 var $=function(s){ return document.querySelector(s); };
 var titleUp=function(){ return !$("#titleModal").classList.contains("hidden"); };
 var back=function(){ if(!titleUp())$("#welcomeBack").click(); };
 var scen=function(k){ back(); $('[data-title="scen"]').click(); $('#titlePage [data-tscen="'+k+'"]').click(); $('#titlePage [data-tsplay]').click(); };
 var today=function(){ back(); $('[data-title="new"]').click(); };
 try{
  var base={bal:budgetBalance().balance, ra:INDICATORS.ruralAlienation.derive(), rainy:GAME.rainyDay};
  ok(GAME.scenario===""&&base.rainy>1.5&&base.bal>-1.8,"today's Oregon is not the default: "+GAME.scenario+" "+base.bal.toFixed(2));
  ok(titleUp(),"the page does not open on the title screen");
  $('[data-title="scen"]').click(); ok(document.querySelectorAll("#titlePage [data-tscen]").length===5&&$(".title-screen").classList.contains("paged"),"Play Scenario does not open a page of five scenarios");
  // each scenario has its own page: the legislature, where it starts against today's Oregon, and its drawing if it has one
  var page=function(k){ $('#titlePage [data-tsback="scen"]')&&$('#titlePage [data-tsback="scen"]').click(); $('#titlePage [data-tscen="'+k+'"]').click(); return $("#titlePage"); };
  var pd=page("deficit"), diff=function(p){ return [].map.call(p.querySelectorAll(".ts-stats tr.diff td:first-child"),function(x){ return x.textContent; }).join("|"); };
  ok(pd.querySelectorAll(".ts-stats tbody tr").length===6&&/Budget balance/.test(diff(pd))&&/Rainy Day/.test(diff(pd))&&!pd.querySelector(".ts-art")&&pd.querySelector('[data-tsplay="deficit"]'),"the Deficit Session page: "+diff(pd));
  var pb=page("bigOne"); ok(pb.querySelector(".ts-art svg.quake-map")&&/House of 60/.test(pb.textContent),"After the Big One has no Cascadia drawing or no districts");
  var pi=page("idaho"); ok(pi.querySelector('.ts-art img[src*="convoy"]')&&/Rural alienation/.test(diff(pi)),"Greater Idaho has no convoy drawing, or its alienation does not differ: "+diff(pi));
  var pp=page("propOregon"); ok(/One Senate of 100/.test(pp.textContent)&&!pp.querySelector(".ts-art"),"Proportional Oregon does not describe its Senate");
  var pl=page("legisChooses"); ok(/chooses the governor/.test(pl.textContent),"The Legislature Chooses does not say who chooses the governor");
  $('#titlePage [data-tsback="scen"]').click(); $('#titlePage [data-tsback="home"]').click(); ok(!$(".title-screen").classList.contains("paged"),"the scenario pages do not go back to the title screen");
  $('[data-title="new"]').click();
  document.querySelectorAll("[data-start]")[0].click(); document.querySelectorAll("[data-mandate]")[0].click();

  // --- The Deficit Session
  scen("deficit");
  ok(GAME.scenario==="deficit"&&localStorage.getItem("sc_scenario")==="deficit"&&!titleUp(),"choosing the Deficit Session did not take");
  ok(budgetBalance().balance<-2&&GAME.rainyDay<0.3&&GAME.eduStability<0.2&&GAME.activeSituations.fiscalCrisis,"the Deficit Session: balance "+budgetBalance().balance.toFixed(2)+", reserves "+GAME.rainyDay+"/"+GAME.eduStability);
  ok($(".wm-scen")&&/The Deficit Session/.test($(".wm-scen").textContent)&&/\$2B/.test($(".wm-scen").textContent),"the scenario is not named on the opening screen");
  $("#welcomeBack").click(); ok(titleUp(),"the back link does not return to the title screen");
  today();
  ok(GAME.scenario===""&&GAME.rainyDay>1.5&&!GAME.activeSituations.fiscalCrisis&&!$(".wm-scen"),"New Game does not go back to today's Oregon");

  // --- the PR scenarios
  scen("propOregon");
  ok(GAME.prMode&&GAME.prGovMode==="independent"&&LEGIS.house===100&&GAME.pendingCoalition,"Proportional Oregon does not open under PR");
  ok($(".mandrow").classList.contains("locked")&&!$("#welcomeGo").disabled,"the legislature row is not set aside under PR");
  // under PR the government is formed before the platform
  GAME.pendingCoalition=true; showPlatformModal();
  ok(!$("#coalitionModal").classList.contains("hidden")&&$("#platformModal").classList.contains("hidden"),"the platform comes before forming a government");
  $("#coalitionModal").classList.add("hidden"); GAME.pendingCoalition=true; $("#welcomeModal")&&$("#welcomeModal").classList.remove("hidden");
  scen("legisChooses"); ok(GAME.prMode&&GAME.prGovMode==="parliament","The Legislature Chooses is not a parliament");
  today(); document.querySelectorAll("[data-start]")[0].click(); document.querySelectorAll("[data-mandate]")[0].click(); ok(!GAME.prMode&&LEGIS.house===60&&!$(".mandrow").classList.contains("locked")&&!$("#welcomeGo").disabled,"leaving PR does not give the districts back");

  // --- Greater Idaho
  scen("idaho");
  ok(INDICATORS.ruralAlienation.value>base.ra+12&&Math.abs(scenIndShift("ruralAlienation")-IDAHO_ALIENATION)<0.01,"Greater Idaho alienation "+INDICATORS.ruralAlienation.value.toFixed(1)+" against "+base.ra.toFixed(1));
  ok(groupGrudge("rural")<0&&GAME.grudges.some(function(g){ return g.target==="c_Harney"; }),"Greater Idaho does not sour rural voters and the eastern counties");
  var wp=walkoutPressure(); ok(wp.side==="right"&&wp.heat>=WALK_IDAHO_HEAT,"the Republican caucus is no warmer to a walkout: "+JSON.stringify(wp.heat));
  var t0=GAME.turn; GAME.turn=2; var inf=DILEMMAS.greaterIdaho.influence(); GAME.turn=t0; ok(inf>0,"the border question cannot come early: "+inf);
  // the convoys come once, between the third and sixth quarter, whatever you have signed
  var at=idahoConvoyAt(), CB=SITUATIONS.convoyBlockade; GAME.convoyFired={};
  ok(at>=3&&at<=6,"the Greater Idaho convoy is due in quarter "+at);
  GAME.turn=at-1; ok(!CB.trigger(),"the Greater Idaho convoy comes early");
  GAME.turn=at; ok(convoyCauses().border&&CB.trigger(),"the Greater Idaho convoy does not come");
  CB.onStart(); GAME.situationAge.convoyBlockade=0; ok(GAME._convoyBorder&&!CB.clear()&&!CB.trigger(),"the border convoy ends at once, or comes twice");
  GAME.situationAge.convoyBlockade=1; ok(CB.clear(),"the border convoy does not go home after a quarter");
  delete GAME.situationAge.convoyBlockade; GAME.convoyFired={}; GAME._convoyBorder=false; GAME.turn=t0;

  // --- After the Big One: take office and the quake comes as the first quarter ends
  scen("bigOne"); document.querySelectorAll("[data-start]")[0].click(); document.querySelectorAll("[data-mandate]")[0].click(); $("#welcomeGo").click();
  document.querySelectorAll(".modal").forEach(function(m){ m.classList.add("hidden"); });
  ok(GAME.scenario==="bigOne"&&/Big One/.test(GAME.log.join(" ")),"After the Big One does not say so");
  GAME.turn=1; rollEvents(); ok(GAME.activeSituations.cascadiaQuake,"Cascadia did not strike as the first quarter ended");
  GAME.turn=0;

  // --- the save names the scenario, and a PR game resumed keeps its Senate of 100
  saveGame(); var sv=saveSlotRead(GAME.saveSlot||1);
  ok(sv&&sv.scen==="After the Big One"&&/After the Big One/.test(saveSlotsHTML("resume")),"the save slot does not name the scenario");
  localStorage.setItem("sc_scenario","propOregon"); bootWorld("liberal"); GAME.turn=3; saveGame(); var pv=saveSlotRead(GAME.saveSlot||1);
  localStorage.setItem("sc_scenario",""); bootWorld("liberal"); ok(LEGIS.house===60,"the districts did not come back");
  resumeSave(pv); ok(GAME.prMode&&LEGIS.house===100&&LEGIS.majH===51,"a resumed PR game has the wrong chamber: "+LEGIS.house+"/"+LEGIS.majH);
  localStorage.removeItem("sc_scenario");
 }catch(e){ out.push("ERR "+e.message+" "+(e.stack||"").split("\n")[1]); bad++; }
 out.push("scenario checks: "+n+", problems: "+bad);
 out.push("errors: "+JSON.stringify(window.__terr||[]));
 var t=document.createElement("textarea"); t.id="__dom"; t.textContent=out.join("\n"); document.body.appendChild(t);
},3000);
