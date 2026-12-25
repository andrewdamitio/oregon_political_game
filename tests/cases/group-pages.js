// Voter group pages (ten reasons, the rest behind a button, one net figure per
// inherited program), the two stages of Administrative Strain, an older save
// that held Administrative Overload as its own crisis, and shared surnames.
window.addEventListener("error",function(e){ window.__terr=(window.__terr||[]).concat(e.message+" @"+e.lineno); });
setTimeout(function(){ var out=[], bad=0, n=0;
 var ok=function(x,why){ n++; if(!x){ bad++; out.push("BAD "+why); } };
 var go=function(v,d){ currentView=v; detailKey=d||null; render(); };
 var txt=function(){ return document.getElementById("main").innerText; };
 var near=function(a,b){ return Math.abs(a-b)<0.02; };
 try{
  document.querySelectorAll("[data-start]")[0].click(); document.querySelectorAll("[data-mandate]")[0].click(); document.getElementById("welcomeGo").click();
  document.querySelectorAll(".modal").forEach(function(m){ m.classList.add("hidden"); });

  // --- reasons on a group's page
  Object.keys(SIMULANTS).forEach(function(sid){ if(SIMULANTS[sid].static)return; window._whyAll=null; go("detail","v_"+sid);
    var mc=blocMoodContributors(sid), rest=document.querySelector(".why-rest"), b=document.querySelector("[data-whyall]");
    ok(!mc.some(function(c){ return /Expectations of/.test(c.lbl); }),sid+" still lists expectations as a complaint");
    ok(document.querySelector(".why-sum"),sid+" has no total"); ok(!/Small reactions/.test([].slice.call(document.querySelectorAll(".why-sum + .ebgroup > .ebrow"),0,10).map(function(r){ return r.innerText; }).join()),sid+" ranks the added-up line among its reasons"); if(mc.length<=10)return;
    ok(rest&&b&&rest.offsetParent===null&&rest.parentNode.querySelectorAll(":scope > .ebrow").length===10&&rest.querySelectorAll(".ebrow").length===mc.length-10,sid+" does not show ten reasons and hide the rest");
    b.click(); ok(rest.offsetParent!==null&&/ten largest/.test(b.textContent),sid+": Show all does not open"); render(); ok(document.querySelector(".why-rest").offsetParent!==null,sid+": the open list closes on a redraw");
    document.querySelector("[data-whyall]").click(); ok(document.querySelector(".why-rest").offsetParent===null,sid+": the list does not close"); });

  // --- one net figure per inherited program, the same on both pages
  var C=function(id){ return blocMoodContributors("collegeEducated").filter(function(c){ return c.lnk==="p_"+id; })[0]; };
  POLICIES.universities.value=1; var hi=C("universities"), b0=policyMoodRaw("collegeEducated");
  POLICIES.universities.value=0; var lo=C("universities"), want=programExpectation("policy",POLICIES.universities,"collegeEducated");
  ok(want>0&&hi&&hi.v>0&&lo&&lo.v<0,"Public Universities: full "+(hi&&hi.v)+", nothing "+(lo&&lo.v));
  ok(near(b0-policyMoodRaw("collegeEducated"),hi.v-lo.v),"the net figures do not move with approval");
  POLICIES.universities.value=1; go("detail","p_universities"); ok(/groups that value it expect it/.test(txt()),"the program's page does not say it is expected");
  var P=POLICIES.oregonPromise; CATALOG.oregonPromise=P; delete POLICIES.oregonPromise;
  var gone=0; for(var g in SIMULANTS)if(!SIMULANTS[g].static)gone+=blocMoodContributors(g).filter(function(c){ return /Oregon Promise \(repealed\)/.test(c.lbl)&&c.v<0; }).length;
  ok(gone>0,"nobody minds that Oregon Promise was repealed"); POLICIES.oregonPromise=P; delete CATALOG.oregonPromise;

  // --- Administrative Strain, Overload and back
  var O=INDICATORS.adminOverhead, set=function(x){ O.value=x; adminStageTick("ease"); for(var s in SITUATIONS)if(s==="adminStrain"){ var a=!!GAME.activeSituations[s]; if(!a&&SITUATIONS[s].trigger())startSituation(s); else if(a&&SITUATIONS[s].clear())endSituation(s); } adminStageTick("worsen"); };
  GAME.turn=3; delete GAME.activeSituations.adminStrain; GAME.adminSevere=false; GAME.capital=50;
  ok(!SITUATIONS.adminCrisis,"Administrative Overload is still its own crisis");
  set(70); ok(GAME.activeSituations.adminStrain&&!GAME.adminSevere&&SITUATIONS.adminStrain.name==="Administrative Strain"&&!SITUATIONS.adminStrain.capitalDrain,"70 is not plain Strain");
  ok(near(sitGroupMood("adminStrain","businessClass"),-4-0.6*SIMULANTS.businessClass.ideology.govSize),"Strain's effect on business changed: "+sitGroupMood("adminStrain","businessClass"));
  go("detail","s_adminStrain"); ok(/Past 75 this becomes Administrative Overload/.test(txt()),"Strain's page does not warn of Overload");
  pushHistory(); set(82); ok(GAME.adminSevere&&SITUATIONS.adminStrain.name==="Administrative Overload"&&SITUATIONS.adminStrain.capitalDrain===-1,"82 is not Overload");
  var b1=SIMULANTS.businessClass.ideology; ok(near(sitGroupMood("adminStrain","businessClass"),-4-0.6*b1.govSize-11-1.5*b1.govSize-0.6*b1.economic),"Overload's full cost with business is not the two old ones together");
  ok(near(SITUATIONS.adminStrain.metricEffect.gdp,-0.2)&&near(SITUATIONS.adminStrain.indicatorEffect.businessClimate,-9),"Overload's drag at its worst changed");
  ok(!Object.keys(GAME.blocWhy.businessClass).some(function(k){ return /Administrative Strain$/.test(k); }),"last quarter's reasons keep the old name");
  go("detail","s_adminStrain"); ok(/Administrative Overload/.test(txt())&&/eases back to Administrative Strain/.test(txt())&&!/undefined|NaN/.test(txt()),"Overload's page is incomplete");
  go("board"); ok((txt().match(/Administrative (Strain|Overload)/g)||[]).length>0&&!/Administrative Strain/.test(txt()),"the board shows both stages");
  set(72); ok(GAME.adminSevere,"Overload ends above 68"); var c0=GAME.capital; set(67); ok(!GAME.adminSevere&&GAME.activeSituations.adminStrain&&GAME.capital===c0+2,"67 does not ease back to Strain");
  set(79); set(60); ok(!GAME.adminSevere&&!GAME.activeSituations.adminStrain,"60 does not end it");

  // --- a save from before 12.5
  set(70); saveGame(); var sv=JSON.parse(localStorage.getItem("sc_save")); delete sv.game.adminSevere; sv.game.activeSituations.adminCrisis=true; sv.game.situationAge.adminCrisis=2;
  var lab=ico(POLICIES.universities.icon)+" "+POLICIES.universities.name; sv.game.blocWhy={collegeEducated:{"x Expectations of colleges, student aid and forestry":-9}}; sv.game.blocWhy.collegeEducated[lab]=8;
  resumeSave(sv); ok(GAME.adminSevere&&GAME.activeSituations.adminStrain&&!GAME.activeSituations.adminCrisis,"an older save loses Administrative Overload");
  var W=GAME.blocWhy.collegeEducated; ok(Object.keys(W).length===1&&near(W[POLICIES.universities.name],8-want),"an older save's reasons are not converted: "+JSON.stringify(W));
  openDetail("s_adminCrisis"); ok(detailKey==="s_adminStrain","an old timeline link goes to "+detailKey);
  // a save from before 15.3: Administrative Overhead moves down to the new scale, once
  saveGame(); var so=JSON.parse(localStorage.getItem("sc_save")); delete so.game.ohScale; so.indicators.adminOverhead.v=91; so.indicators.adminOverhead.b=91; resumeSave(so);
  ok(INDICATORS.adminOverhead.value===91-OH_SHIFT&&INDICATORS.adminOverhead.base0===91-OH_SHIFT&&GAME.ohScale===2,"an older save keeps the old overhead scale: "+INDICATORS.adminOverhead.value);
  saveGame(); so=JSON.parse(localStorage.getItem("sc_save")); resumeSave(so); ok(INDICATORS.adminOverhead.value===91-OH_SHIFT,"a converted save is converted again");

  // --- surnames, over new legislatures and their challengers
  var share=function(list,why){ var c={}, top=0; list.forEach(function(x){ var l=x.slice(x.indexOf(" ")+1); c[l]=(c[l]||0)+1; top=Math.max(top,c[l]); }); ok(list.length>50&&top<=2&&new Set(list).size===list.length,why+": "+list.length+" members, "+top+" share a surname"); };
  for(var i=0;i<4;i++){ GAME.caucus=null; caucusSync(); share(Object.keys(GAME.caucus.m).map(function(k){ return GAME.caucus.m[k].n; }),"the legislature"); }
  ok(focusName(0)==="Hollis Nakagawa"&&focusName(7)==="Beatriz Ferriday","the focus group was renamed: "+focusName(0)+", "+focusName(7));
  enterPRMode(); runLegislativeElection(); go("caucus"); share(Object.keys(GAME.pr.m).map(function(k){ return GAME.pr.m[k].n; }),"the proportional legislature");
 }catch(e){ out.push("ERR "+e.message+" "+(e.stack||"").split("\n")[1]); bad++; }
 out.push("group page checks: "+n+", problems: "+bad);
 out.push("errors: "+JSON.stringify(window.__terr||[]));
 var t=document.createElement("textarea"); t.id="__dom"; t.textContent=out.join("\n"); document.body.appendChild(t);
},3000);
