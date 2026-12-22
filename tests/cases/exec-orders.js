// Executive orders and your party: an order that leans against your party
// costs your legislators loyalty when you sign it, one that leans your way
// gives back only a little, and one with no left or right lean does nothing.
window.addEventListener("error",function(e){ window.__terr=(window.__terr||[]).concat(e.message+" @"+e.lineno); });
setTimeout(function(){ var out=[], bad=0, n=0;
 var ok=function(x,why){ n++; if(!x){ bad++; out.push("BAD "+why); } };
 var hide=function(){ document.querySelectorAll(".modal").forEach(function(m){ m.classList.add("hidden"); }); };
 try{
  document.querySelectorAll("[data-start]")[0].click(); document.querySelectorAll("[data-mandate]")[0].click(); document.getElementById("welcomeGo").click(); hide();
  caucusSync(); GAME.capital=80;
  ok(GAME.startId!=="conservative","the first start is not the Democratic one");

  // --- sizes: off-side costs, on-side gives a fifth, centrist orders nothing
  var hb=eoPartyEffect("eoHoldback"), sa=eoPartyEffect("eoSanctuary");
  ok(hb<=-6&&hb>=-EO_PARTY_MAX,"the holdback costs a Democrat "+hb);
  ok(sa>0&&sa<=1.6,"the sanctuary directive gives a Democrat "+sa);
  ok(eoPartyEffect("eoDroughtEmergency")===0&&eoPartyEffect("eoOdotMaintenance")===0&&eoPartyEffect("eoHousingTarget")===0,"an order with no lean moves the party");
  var ids=Object.keys(EXEC_ORDERS), worst=Math.min.apply(null,ids.map(eoPartyEffect)), best=Math.max.apply(null,ids.map(eoPartyEffect));
  ok(worst>=-EO_PARTY_MAX&&best<=EO_PARTY_MAX*EO_PARTY_WARM,"the range runs "+worst+" to "+best);

  // --- signing an off-side order: a member with no union tie and a safe seat loses half the points at once
  var key=Object.keys(GAME.caucus.m).filter(function(k){ var m=GAME.caucus.m[k]; return m.p==="mine"&&!m.x&&!caucusTraitsOf(k).some(function(t){ return t.id==="pu"; }); })[0];
  var m=GAME.caucus.m[key], L0=m.L, c0=GAME.caucus.control, logN=GAME.log.length;
  ok(signExecOrder("eoHoldback"),"the holdback would not sign");
  ok(Math.abs((L0-m.L)+hb*0.5)<0.01,"a member's loyalty moved "+(m.L-L0).toFixed(2)+" for a hit of "+hb);
  ok(GAME.caucus.control<c0,"party control did not fall: "+c0+" to "+GAME.caucus.control);
  ok(caucusHist(m).some(function(x){ return /Signed the Across-the-Board Allotment Holdback/.test(x.nm)&&x.now<0; }),"the member's record does not name the order");
  ok(GAME.log.slice(logN).some(function(l){ return /Democratic legislators resent the Across-the-Board Allotment Holdback/.test(l); }),"no log line names the resentment");
  // a member whose seat leans the other way feels half (the opening bench
  // has none, so one is marked for the check and put back after)
  var kx=Object.keys(GAME.caucus.m).filter(function(k){ return k!==key&&GAME.caucus.m[k].p==="mine"&&!caucusTraitsOf(k).some(function(t){ return t.id==="pu"; }); })[0];
  var mx=GAME.caucus.m[kx], wasX=mx.x; mx.x=true;
  var Lx=mx.L, Lk=m.L, rf=eoPartyEffect("eoRegFreeze");
  ok(rf<0&&signExecOrder("eoRegFreeze"),"the rule freeze would not sign, or costs nothing: "+rf);
  ok(Math.abs((Lx-mx.L)+rf*0.25)<0.01&&Math.abs((Lk-m.L)+rf*0.5)<0.01,"a cross-pressured member moved "+(mx.L-Lx).toFixed(2)+", a safe one "+(m.L-Lk).toFixed(2)+", for a hit of "+rf);
  mx.x=wasX;

  // --- signing an on-side order: a small lift, no resentment line
  var L1=m.L; logN=GAME.log.length;
  ok(signExecOrder("eoSanctuary"),"the sanctuary directive would not sign");
  ok(Math.abs((m.L-L1)-sa*0.5)<0.01,"an on-side order moved a member "+(m.L-L1).toFixed(2));
  ok(!GAME.log.slice(logN).some(function(l){ return /resent/.test(l); }),"an on-side order logged resentment");

  // --- the order page says what it does to your party, before and after signing
  var page=renderEoDetail("eoDetainers");
  ok(/Your Democratic legislators/.test(page)&&/loyalty<\/b> when you sign/.test(page)&&/cuts against what they stand for/.test(page),"the detainers page does not show the party cost");
  ok(/an order does little for them/.test(renderEoDetail("eoCommutations")),"the commutations page does not show the small lift");
  ok(!/legislators<\/span>/.test(renderEoDetail("eoDroughtEmergency")),"the drought page shows a party line");

  // --- a Republican governor: the sides swap
  var sid=GAME.startId; GAME.startId="conservative";
  ok(eoPartyEffect("eoHoldback")>0&&eoPartyEffect("eoHoldback")<=1.6&&eoPartyEffect("eoSanctuary")<=-5,"a Republican's sides: holdback "+eoPartyEffect("eoHoldback")+", sanctuary "+eoPartyEffect("eoSanctuary"));
  ok(/Your Republican legislators/.test(renderEoDetail("eoSanctuary")),"the page does not name the Republican caucus");
  GAME.startId=sid;
 }catch(e){ out.push("ERR "+e.message+" "+(e.stack||"").split("\n")[1]); bad++; }
 out.push("executive order checks: "+n+", problems: "+bad);
 out.push("errors: "+JSON.stringify(window.__terr||[]));
 var t=document.createElement("textarea"); t.id="__dom"; t.textContent=out.join("\n"); document.body.appendChild(t);
},3000);
