window.addEventListener("error",function(e){ window.__terr=(window.__terr||[]).concat(e.message+" @"+e.lineno); });
setTimeout(function(){ var out=[], W=window.innerWidth;
 var desc=function(e){ var c=String(e.className&&e.className.baseVal!==undefined?e.className.baseVal:(e.className||"")).trim().split(/\s+/).slice(0,2).join("."); return e.tagName.toLowerCase()+(e.id?"#"+e.id:"")+(c?"."+c:""); };
 var scan=function(label,root){
   var docW=document.documentElement.scrollWidth, offs=[];
   [].forEach.call((root||document.body).querySelectorAll("*"),function(e){ if(e.closest(".tut-dim,.tut-hole"))return; var r=e.getBoundingClientRect(); if(r.width<=0||r.height<=0)return;
     var cs=getComputedStyle(e); if(cs.position==="fixed"&&!root)return;
     if(r.right>W+2){ // report only the outermost offender
       var p=e.parentElement, pr=p&&p.getBoundingClientRect(); if(p&&pr.right>W+2)return; offs.push(desc(e)+" right="+Math.round(r.right)+" (w "+Math.round(r.width)+")"); } });
   out.push(label+": page width "+docW+(docW>W+2?" OVERFLOWS":" ok")+(offs.length?"\n    "+offs.slice(0,6).join("\n    "):""));
 };
 var hide=function(){ document.querySelectorAll(".modal").forEach(function(m){m.classList.add("hidden")}); };
 try{
  // the opening screen
  var wm=document.getElementById("welcomeModal"); if(wm&&wm.classList.contains("hidden"))showWelcome(function(){}); scan("opening screen",wm);
  // a phone's address bar hides the bottom of 100vh: stand in for one by making every vh 86px too tall, then reach each page's last button
  var BAR=86, px=window.innerHeight+BAR, grow=function(rs){ [].forEach.call(rs,function(r){ if(r.cssRules&&r.cssRules.length)grow(r.cssRules); if(r.style)[].slice.call(r.style).forEach(function(p){ var v=r.style.getPropertyValue(p); if(/[0-9]vh/.test(v))r.style.setProperty(p,v.replace(/([0-9.]+)vh/g,function(m,n){ return (n*px/100)+"px"; }),r.style.getPropertyPriority(p)); }); }); };
  [].forEach.call(document.styleSheets,function(s){ try{ grow(s.cssRules); }catch(e){} });
  var reach=function(label,b){ if(!b){ out.push(label+" OVERFLOWS: no button"); return; } var c=b.closest(".card,.camp-popup-card"); 
    if(b.closest(".go-bar")){ c.scrollTop=0; var r0=b.getBoundingClientRect(); if(r0.top<0||r0.bottom>window.innerHeight)out.push(label+" OVERFLOWS: not pinned at the top of the page, bottom "+Math.round(r0.bottom)); }
    c.scrollTop=99999; var r=b.getBoundingClientRect(), h=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);
    out.push(label+(r.bottom<=window.innerHeight&&(h===b||b.contains(h))?" can be tapped":" OVERFLOWS behind the address bar: bottom "+Math.round(r.bottom)+" of "+window.innerHeight)); };
  var tt=document.getElementById("titleModal"); if(tt)tt.classList.add("hidden");
  reach("Take office",document.getElementById("welcomeGo"));
  hide(); var pl=window._scenPick; titleScreen("scenOne",{scen:"bigOne"}); reach("a scenario's Take office",document.querySelector("[data-tsplay]")); hide(); window._scenPick=pl; localStorage.removeItem("sc_scenario"); bootWorld(activeStartId());
  showPlatformModal(); reach("the platform's Take office",document.querySelector(".platform-commit-bottom [data-commit]"));
  showHowToPlay(); reach("How to play's close",document.querySelector("#helpClose"));
  hide();
  ["board","policies","caucus","execorders","appointments","voters","budget","camphq","compass","countymap"].forEach(function(v){ currentView=v; detailKey=null; render(); scan("view "+v); });
  // the Campaign HQ popup at the end of a quarter, its folder tabs on one row
  hide(); showCampPopup({}); scan("campaign popup",document.getElementById("campPopupModal"));
  [].forEach.call(document.querySelectorAll("#campPopupModal .ctabs button"),function(b){ var cr=b.closest(".camp-popup-card").getBoundingClientRect(), r=b.getBoundingClientRect(); if(r.right>cr.right+1)out.push("campaign popup tab "+b.dataset.camptab+" OVERFLOWS the card by "+Math.round(r.right-cr.right)); }); hide();
  ["funds","credit"].forEach(function(t){ currentView="budget"; window._budgetTab=t; render(); scan("budget tab "+t); }); window._budgetTab="budget";
  ["p_charterSchools","p_stateSchoolFund","a_corrections","m_gdp","i_localAutonomy","v_renters"].forEach(function(d){ currentView="detail"; detailKey=d; render(); scan("page "+d); });
  // a vote screen
  var key="p_charterSchools", o=snapshotFor(key); POLICIES.charterSchools.tierIndex=3; showPendingFloor(key,o,snapshotFor(key),function(){}); scan("vote screen",document.getElementById("floorModal")); hide(); GAME.pendingFloorChange=null; restoreFrom(key,o);
  // the quarterly report and an election night
  try{ GAME.turn=14; doElectionTurn(); setTimeout(function(){ var em=document.getElementById("electionModal"); scan("election night",em); fin(); },3000); }catch(e){ out.push("election err "+e.message); fin(); }
 }catch(e){ out.push("ERR "+e.message+" "+e.stack); fin(); }
 function fin(){ out.push("errors: "+JSON.stringify(window.__terr||[])); var ta=document.createElement("textarea"); ta.id="__dom"; ta.textContent=out.join("\n"); document.body.appendChild(ta); try{ parent.postMessage({result:out.join("\n")},"*"); }catch(e){} }
},3000);
