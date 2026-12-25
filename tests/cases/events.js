// Random events: every eligible event rolls and one of those that came up
// starts, at random, not the first in the list; the federal tax-law shock,
// the megaquake and the first offshore array come once a game; the repeatable
// events rest between repeats; and Administrative Overhead opens with room
// above it on its new scale.
window.addEventListener("error",function(e){ window.__terr=(window.__terr||[]).concat(e.message+" @"+e.lineno); });
setTimeout(function(){ var out=[], bad=0, n=0;
 var ok=function(x,why){ n++; if(!x){ bad++; out.push("BAD "+why); } };
 try{
  document.querySelectorAll(".modal").forEach(function(m){ m.classList.add("hidden"); });
  localStorage.setItem("sc_scenario",""); bootWorld("liberal");
  document.querySelectorAll(".modal").forEach(function(m){ m.classList.add("hidden"); });
  // Administrative Overhead on its new scale
  var O=INDICATORS.adminOverhead;
  ok(O.value>OH_STRAIN&&O.value<ADMIN_SEVERE_AT&&GAME.activeSituations.adminStrain&&!GAME.adminSevere,"overhead does not open in plain Strain with room above it: "+O.value);
  ok(OH_STRAIN===65&&OH_CLEAR<OH_STRAIN&&ADMIN_EASE_AT<ADMIN_SEVERE_AT&&ADMIN_SEVERE_AT<OH_PEAK&&OH_PEAK<=100-OH_SHIFT,"the overhead thresholds are out of order");
  ok(new RegExp("Above "+OH_STRAIN+", Administrative Strain").test(O.desc)&&new RegExp("passes "+OH_STRAIN).test(SITUATIONS.adminStrain.rules)&&!/\b85\b|\b95\b/.test(O.desc+SITUATIONS.adminStrain.rules),"overhead's pages give the old thresholds");
  var v0=O.value; O.value=OH_STRAIN; ok(govOverheadMult()===1,"strain starts below its threshold"); O.value=OH_PEAK; ok(near(govOverheadMult(),0.85),"strain is not at its worst at "+OH_PEAK); O.value=v0;
  // the roll: one of the events that came up, at random
  var pool=EVENT_POOL.slice(), clear=function(){ ["oilShock","teacherStrike","federalShock"].forEach(function(s){ delete GAME.activeSituations[s]; delete GAME.situationAge[s]; }); GAME.eventCooldown={}; };
  EVENT_POOL.length=0; EVENT_POOL.push({id:"oilShock",prob:1,gate:function(){ return true; }},{id:"teacherStrike",prob:1,gate:function(){ return true; }});
  var got={oilShock:0, teacherStrike:0}, wh=RUN_HISTORY.weight; RUN_HISTORY.weight=function(){ return 1; };
  for(var i=0;i<200;i++){ clear(); rollEvents(); for(var k in got)if(GAME.activeSituations[k])got[k]++; }
  ok(got.oilShock+got.teacherStrike===200,"more or fewer than one event a quarter: "+JSON.stringify(got));
  ok(got.oilShock>60&&got.teacherStrike>60,"the first event in the list wins: "+JSON.stringify(got));
  // once a game
  EVENT_POOL.length=0; EVENT_POOL.push(pool.find(function(e){ return e.id==="federalShock"; }));
  ok(EVENT_POOL[0]&&EVENT_POOL[0].once&&pool.find(function(e){ return e.id==="cascadiaQuake"; }).once&&pool.find(function(e){ return e.id==="offshoreWind"; }).once,"the one-off events can repeat");
  var p0=EVENT_POOL[0].prob; EVENT_POOL[0].prob=1; clear(); GAME.eventSeen={}; rollEvents(); ok(GAME.activeSituations.federalShock&&GAME.eventSeen.federalShock===1,"the tax-law shock does not come");
  clear(); rollEvents(); ok(!GAME.activeSituations.federalShock,"the tax-law shock comes twice");
  EVENT_POOL[0].prob=p0; EVENT_POOL.length=0; pool.forEach(function(e){ EVENT_POOL.push(e); }); RUN_HISTORY.weight=wh;
  var oh=eventOddsHTML("federalShock"); ok(/once a game, and it has happened/.test(oh)&&/<b>0%<\/b>/.test(oh),"the shock's odds do not say it is spent: "+oh.slice(0,300));
  ok(/one of them starts, at random/.test(oh),"the odds do not say how the quarter's event is picked");
  // a rest between repeats
  var rest={federalWindfall:8, scandal:8, oilShock:8, measlesOutbreak:6, heatDome:3, unemploymentSystemFailure:8, gridEmergency:4, teacherStrike:6};
  ok(Object.keys(rest).every(function(s){ return SITUATIONS[s].cooldown===rest[s]; }),"a repeatable event has no rest");
  clear(); GAME.turn=10; startSituation("oilShock"); endSituation("oilShock"); ok(GAME.eventCooldown.oilShock===18&&/cannot start again for 8 more quarters/.test(eventOddsHTML("oilShock")),"the oil shock can come straight back");
  ok(EVENT_POOL.length===pool.length,"the event list was not put back");
 }catch(e){ out.push("ERR "+e.message+" "+(e.stack||"").split("\n")[1]); bad++; }
 out.push("event checks: "+n+", problems: "+bad);
 out.push("errors: "+JSON.stringify(window.__terr||[]));
 var t=document.createElement("textarea"); t.id="__dom"; t.textContent=out.join("\n"); document.body.appendChild(t);
 function near(a,b){ return Math.abs(a-b)<0.011; }
},3000);
