window.addEventListener("error",function(e){ window.__terr=(window.__terr||[]).concat(e.message+" @"+e.lineno); });
document.documentElement.dataset.motion="reduce";
setTimeout(function(){ var _dn=Date.now.bind(Date); window.__skew=0; Date.now=function(){ return _dn()+window.__skew; };
 var out=[], hide=function(){ document.querySelectorAll(".modal").forEach(function(m){m.classList.add("hidden")}); };
 var clip=[]; navigator.clipboard.writeText=function(t){ clip.push("text:"+String(t).split("\n")[0].slice(0,60)); return Promise.resolve(); }; navigator.clipboard.write=function(i){ clip.push("image"); return Promise.resolve(); };
 var dl=[]; var _ac=HTMLAnchorElement.prototype.click; HTMLAnchorElement.prototype.click=function(){ if(this.download){ dl.push(this.download); return; } return _ac.call(this); };
 var press=function(root){ ["save","copyimg","text","link"].forEach(function(k){ var b=root.querySelector('[data-sh="'+k+'"]'); if(b)b.click(); }); };
 hide(); GAME.turn=1; Object.keys(CATALOG).filter(function(k){return CATALOG[k].mechanic==="law"&&!CATALOG[k].reform;}).slice(0,3).forEach(function(id){ _applyEnact(id,1,"floor"); });
 var mode=(location.search.match(/m=(\w+)/)||[])[1];
 var q=0; var step=function(){ if(q>=7){ hide();
     if(mode==="rec"){ showRecordShare(); return; }
     for(var k in SIMULANTS)SIMULANTS[k].approval=Math.min(100,SIMULANTS[k].approval+16); tickVoterApproval(); GAME.turn=14; doElectionTurn();
     setTimeout(function(){ showElectionShare(); if(mode==="pop")return;
       setTimeout(function(){
         var sc=document.getElementById("shareCard");
         out.push("election popup: primary '"+sc.querySelector(".sh-primary").innerText+"' | quiet: "+[].map.call(sc.querySelectorAll(".sh-quiet .sh-link"),function(b){return b.innerText}).join(" · ")+" | icons "+sc.querySelectorAll(".sn-btn").length+" | numbers: "+sc.querySelector("#pickSum").innerText+" | chips hidden "+sc.querySelector("#pickWrap").hidden);
         sc.querySelector("#pickEdit").click(); out.push("after Change: chips hidden "+sc.querySelector("#pickWrap").hidden+", button '"+sc.querySelector("#pickEdit").innerText+"'");
         press(sc); setTimeout(function(){ out.push("election buttons → downloads "+JSON.stringify(dl)+" clipboard "+JSON.stringify(clip)+" toast '"+((document.getElementById("shToast")||{}).textContent||"")+"'"); dl=[]; clip=[];
           hide(); showRecordShare(); setTimeout(function(){ var c=document.getElementById("shareCard");
             press(c); setTimeout(function(){ out.push("record buttons → downloads "+JSON.stringify(dl)+" clipboard "+JSON.stringify(clip));
               var x=c.querySelector('[data-sn="x"]'), m=c.querySelector('[data-sn="mail"]'); out.push("record X: "+decodeURIComponent((x.href.match(/text=([^&]*)/)||[])[1]||"")); out.push("record email: "+decodeURIComponent((m.href.match(/subject=([^&]*)/)||[])[1]||"")+" / "+decodeURIComponent((m.href.match(/body=([^&]*)/)||[])[1]||"").split("\n")[0]);
               out.push("errors: "+JSON.stringify(window.__terr||[])); var t=document.createElement("textarea"); t.id="__dom"; t.textContent=out.join("\n"); document.body.appendChild(t); },800); },2500); },800); },2500); },3000); return; }
   hide(); GAME.pendingDilemma=null; window.__skew+=3000; try{ doEndTurn(); }catch(e){} q++; setTimeout(step,500); };
 setTimeout(step,300);
},3000);
