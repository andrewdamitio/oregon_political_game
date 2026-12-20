// The seat bars on election night: each change of control is named under the
// bar, the three-fifths line goes when the rule does, your held-over Senate
// seats fade like theirs, and a tied chamber is not called a lost one.
window.addEventListener("error",function(e){ window.__terr=(window.__terr||[]).concat(e.message+" @"+e.lineno); });
setTimeout(function(){ var out=[], bad=0, n=0;
 var rule=function(on){ if(on)delete POLICIES.revenueMajority; else POLICIES.revenueMajority=Object.assign({},CATALOG.revenueMajority||{},{name:"Simple-Majority Revenue",enacted:true}); };
 // mine before, splinter before, mine after, splinter after, expected from>to ("" = nothing said), words that must appear
 var H=[[33,0,30,0,"maj>tie","tied, 30\u201330"],[33,0,29,0,"maj>oppmaj","flipped to the"],[29,0,32,0,"oppmaj>maj","flipped to your party"],[30,0,31,0,"tie>maj","won control"],
  [30,0,28,0,"tie>oppmaj","won control"],[30,0,30,0,"tie>tie","still tied"],[33,0,36,0,"maj>sup","won a supermajority"],[36,0,35,0,"sup>maj","lost its supermajority"],
  [29,0,24,0,"oppmaj>oppsup","won a supermajority"],[24,0,26,0,"oppsup>oppmaj","lost their supermajority"],[36,0,30,0,"sup>tie","supermajority and its majority"],[33,0,24,0,"maj>oppsup","with a supermajority"],
  [33,0,28,3,"maj>none","No party has a majority"],[28,3,28,4,"none>none","Still no party"],[33,0,34,0,""],[27,0,26,0,""],[28,3,27,0,"none>oppmaj","won control"]];
 var bar=function(r){ GAME.splinter=r[3]?{side:"left",house:Array(r[3]).fill(1),senate:[]}:null; var d=document.createElement("div");
   d.innerHTML=legisBarHTML("House",60,r[2],LEGIS.superH,r[2]-r[0],r[3],null,r[1]); return d; };
 var fail=function(x){ bad++; out.push("BAD "+x); };
 try{
  document.querySelectorAll("[data-start]")[0].click(); 
  rule(true);
  H.forEach(function(r){ n++; var d=bar(r), c=d.querySelector(".lg-call"), k=c?c.dataset.from+">"+c.dataset.to:"";
    if(k!==r[4])fail(r.slice(0,4)+" said "+(k||"nothing")+", wanted "+(r[4]||"nothing")); else if(c&&c.textContent.indexOf(r[5])<0)fail(r.slice(0,4)+" reads: "+c.textContent);
    if(c&&/undefined|NaN/.test(c.textContent))fail(c.textContent); if(!d.querySelector(".lg-super"))fail("no three-fifths line while the rule stands"); });
  rule(false);
  H.forEach(function(r){ n++; var d=bar(r), c=d.querySelector(".lg-call"); if(d.querySelector(".lg-super")||/three-fifths|supermajority/i.test(d.innerHTML))fail("three-fifths shown after the rule is struck: "+r.slice(0,4));
    var same=r[4].replace(/sup/g,"maj").split(">"); if(same[0]===same[1]&&same[0].indexOf("maj")>=0&&c)fail("struck rule, still reports "+r.slice(0,4)); });
  GAME.splinter=null;
  [[18,36],[18,33],[16,31],[16,30],[15,30],[15,28],[13,27]].forEach(function(x){ var t=legisStanding({senate:x[0],house:x[1]}); n++; if(/three-fifths in|needs? three-fifths/i.test(t.label+t.note))fail("standing "+x+": "+t.note); });
  if(/3\/5|Three-fifths/.test(forecastCardHTML(seatForecast("house"))))fail("the forecast still shows three-fifths");
  rule(true);
  if(!/3\/5/.test(forecastCardHTML(seatForecast("house"))))fail("the forecast lost its three-fifths line");
  [[15,30,"Both chambers are tied"],[15,28,"The Senate is tied, and the opposition holds the House"],[16,30,"You hold the Senate, and the House is tied"],[13,27,"The opposition holds both chambers"]].forEach(function(x){ n++;
    var t=legisStanding({senate:x[0],house:x[1]}); if(t.label!==x[2])fail("standing "+x[0]+"/"+x[1]+": "+t.label); });
  var d=document.createElement("div"); d.style.cssText="position:fixed;left:0;top:0;width:600px"; document.body.appendChild(d);
  d.innerHTML=legisBarHTML("Senate",30,15,18,-2,0,{mine:8,opp:7},0);
  // the fade has to survive the fill animation, so let it finish first
  d.querySelectorAll("i").forEach(function(i){ i.getAnimations().forEach(function(a){ a.finish(); }); });
  var o=function(q){ return +getComputedStyle(d.querySelector(q)).opacity; };
  if(Math.abs(o("i.lg-yes.held")-o("i.lg-no.held"))>0.01||o("i.lg-yes:not(.held)")<0.99)fail("held-over seats fade: yours "+o("i.lg-yes.held")+", theirs "+o("i.lg-no.held"));
  if(!d.querySelector(".k-held"))fail("no key for the faded seats");
 }catch(e){ out.push("ERR "+e.message); bad++; }
 out.push("chamber results checked: "+n+", problems: "+bad);
 out.push("errors: "+JSON.stringify(window.__terr||[]));
 var t=document.createElement("textarea"); t.id="__dom"; t.textContent=out.join("\n"); document.body.appendChild(t);
},3000);
