// The groups on a ballot measure must add up to its headline poll. Splits the
// electorate by ideology and by region, weights each group by its voters, and
// compares the average with the statewide yes share. Catches an adjustment
// (taxpayer aversion, outside money, a referendum's broad opposition) that
// reaches the headline and the counties but not the groups.
window.addEventListener("error",function(e){ window.__terr=(window.__terr||[]).concat(e.message+" @"+e.lineno); });
setTimeout(function(){ var out=[], bad=0, checked=0, worst=0;
 var keep=function(v){ return JSON.parse(JSON.stringify(v)); };
 try{
  var pct=function(x){ return (x*100).toFixed(1); };
  // the raw vote, with no adjustments: how far a category's own average sits
  // from the headline just because membership is not a perfect partition
  var avg=function(bd,cat){ var y=0,w=0; for(var s in bd.blocs){ if(SIMULANTS[s].category!==cat)continue; y+=bd.blocs[s].yes*bd.blocs[s].weight; w+=bd.blocs[s].weight; } return w?y/w:null; };
  var list=[];
  for(var id in POLICIES){ var p=POLICIES[id]; if(!p.blocEffect)continue;
    list.push({id:id,dir:"repeal"});
    if(p.mechanic==="slider"||p.mechanic==="intensity"){ var cur=p.mechanic==="intensity"?p.intensity:p.value;
      if(cur>=0.25)list.push({id:id,dir:"set",target:+(cur-0.25).toFixed(2)}); if(cur<=0.75)list.push({id:id,dir:"set",target:+(cur+0.25).toFixed(2)}); } }
  for(var cid in CATALOG)if(CATALOG[cid].blocEffect&&!POLICIES[cid])list.push({id:cid,dir:"enact"});
  list.forEach(function(b){ [{},{backlash:true,stance:"oppose",energy:4,blocPull:{conservatives:-3,moderates:-2},countyPull:{Multnomah:-3}}].forEach(function(x,i){
    var m=Object.assign({name:b.id,source:"citizen",stance:null,energy:0},b,keep(x));
    var bd=measureBreakdown(m), raw=measureBreakdown(Object.assign({},m,{_taxed:true,_raw:true,_money:true}));
    if(bd.yes<0.06||bd.yes>0.94)return;       // clamped at the ends
    ["ideology","region"].forEach(function(cat){ var a=avg(bd,cat), r=avg(raw,cat); if(a==null)return; checked++;
      var gap=Math.abs((a-bd.yes)-(r-raw.yes)); if(gap>worst)worst=gap;
      if(gap>0.015){ bad++; out.push("GAP "+b.id+" "+b.dir+(b.target!=null?" to "+b.target:"")+(i?" as a referendum you fight":"")+": headline "+pct(bd.yes)+"%, "+cat+" groups average "+pct(a)+"%"); } }); }); });
  // the case a player reported: a referendum cutting the income tax
  var it=POLICIES.incomeTax, v0=it.value; it.value=Math.min(1,v0+0.3);
  var t={id:"incomeTax",dir:"set",target:v0,name:"t",source:"citizen",backlash:true,stance:"oppose",energy:0,blocPull:{conservatives:-5,moderates:-2}}, B=measureBreakdown(t);
  out.push("income tax cut: headline "+pct(B.yes)+"%, ideology "+Object.keys(B.blocs).filter(function(s){return SIMULANTS[s].category==="ideology";}).map(function(s){return s+" "+pct(B.blocs[s].yes);}).join(", "));
  it.value=v0;
 }catch(e){ out.push("ERR "+e.message); bad++; }
 out.push("group averages checked: "+checked+", off: "+bad+", worst gap "+(worst*100).toFixed(1)+" pts");
 out.push("errors: "+JSON.stringify(window.__terr||[]));
 var t=document.createElement("textarea"); t.id="__dom"; t.textContent=out.join("\n"); document.body.appendChild(t);
},3000);
