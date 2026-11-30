// A crisis must not push the measure that ends it in the direction that keeps
// it running: you walk toward the exit and the exit walks away. Checks each
// crisis's metricEffect and indicatorEffect, and any term in an indicator's
// formula that reads the crisis being active. A push that helps the crisis
// end (the Timber Wars slowing logging) is allowed.
window.addEventListener("error",function(e){ window.__terr=(window.__terr||[]).concat(e.message+" @"+e.lineno); });
setTimeout(function(){ var out=[], bad=0, checked=0;
 try{
  for(var sid in SITUATIONS){ var S=SITUATIONS[sid], W=S.watch; if(!W||S.kind==="good")continue;
    var tests=[{k:W.metric||W.indicator, high:!!W.badHigh}];
    if(W.alsoMetric)tests.push({k:W.alsoMetric, high:!W.alsoAbove});
    if(W.alsoOrMetric)tests.push({k:W.alsoOrMetric, high:!W.alsoOrAbove});
    tests.forEach(function(t){ if(!t.k)return; checked++;
      var pushes=[];
      if(S.metricEffect&&S.metricEffect[t.k])pushes.push({how:"metricEffect", v:S.metricEffect[t.k]});
      if(S.indicatorEffect&&S.indicatorEffect[t.k])pushes.push({how:"indicatorEffect", v:S.indicatorEffect[t.k]});
      var I=INDICATORS[t.k];
      if(I&&I.derive){ var src=I.derive.toString(), re=new RegExp("activeSituations\\."+sid+"\\)\\s*v\\s*([+-])=\\s*([0-9.]+)","g"), m;
        while((m=re.exec(src)))pushes.push({how:"formula", v:(m[1]==="-"?-1:1)*parseFloat(m[2])}); }
      pushes.forEach(function(p){
        // the crisis needs the measure LOW (badHigh) and pushes it up, or needs it HIGH and pushes it down
        var harmful=t.high?p.v>0:p.v<0;
        out.push((harmful?"LOOP ":"ok   ")+sid+" pushes "+t.k+" "+(p.v>0?"+":"")+p.v+" ("+p.how+"), and needs it "+(t.high?"low":"high")+" to end");
        if(harmful)bad++;
      });
    });
  }
 }catch(e){ out.push("ERR "+e.message); bad++; }
 out.push("measures checked: "+checked+", loops: "+bad);
 out.push("opening housing affordability: "+INDICATORS.housingAffordability.value.toFixed(2));
 out.push("errors: "+JSON.stringify(window.__terr||[]));
 var t=document.createElement("textarea"); t.id="__dom"; t.textContent=out.join("\n"); document.body.appendChild(t);
},3000);
