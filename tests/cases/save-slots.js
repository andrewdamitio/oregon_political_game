// Two save slots: the resume card lists both, a new game takes the empty one
// or asks which to replace, each game autosaves into its own slot, and an
// older single save is slot 1.
window.addEventListener("error",function(e){ window.__terr=(window.__terr||[]).concat(e.message+" @"+e.lineno); });
setTimeout(function(){ var acc=JSON.parse(localStorage.getItem("__slotAcc")||"{\"out\":[],\"bad\":0,\"n\":0}"), out=acc.out, bad=acc.bad, n=acc.n;
 var ok=function(x,why){ n++; if(!x){ bad++; out.push("BAD "+why); } };
 var stage=localStorage.getItem("__slotStage")||"0";
 var finish=function(){ out.push("save slot checks: "+n+", problems: "+bad); out.push("errors: "+JSON.stringify(window.__terr||[]));
   var t=document.createElement("textarea"); t.id="__dom"; t.textContent=out.join("\n"); document.body.appendChild(t); };
 var keep=function(){ localStorage.setItem("__slotAcc",JSON.stringify({out:out,bad:bad,n:n})); };
 var card=function(){ return document.getElementById("resumeModal"); };
 var shown=function(){ return !card().classList.contains("hidden"); };
 var hideAll=function(){ document.querySelectorAll(".modal").forEach(function(m){ m.classList.add("hidden"); }); };
 try{
  if(stage==="0"){
    // a fresh browser: no card, the game takes slot 1 and saves there
    ok(!shown(),"a resume card with nothing saved"); ok(GAME.saveSlot===1,"a first game is in slot "+GAME.saveSlot);
    document.querySelectorAll("[data-start]")[0].click(); document.querySelectorAll("[data-mandate]")[0].click(); document.getElementById("welcomeGo").click(); hideAll();
    saveGame(); var s1=saveSlotRead(1); ok(s1&&!saveSlotRead(2),"the first save is not in slot 1 alone");
    ok(!/<svg/.test(JSON.stringify(s1.game.blocWhy||{})),"saved reasons still carry icon markup");
    // pretend slot 1 came from an older version: no slot recorded in it
    delete s1.game.saveSlot; localStorage.setItem("sc_save",JSON.stringify(s1));
    localStorage.setItem("__slotStage","1"); keep(); location.reload(); return;
  }
  if(stage==="1"){
    // the card lists slot 1 and an empty slot 2; New game goes straight to slot 2
    ok(shown()&&card().querySelectorAll("[data-rslot]").length===1&&/Empty/.test(card().innerText)&&/Term 1/.test(card().innerText),"the card does not show one save and one empty slot");
    document.getElementById("resumeNo").click(); ok(!shown()&&GAME.saveSlot===2,"New game does not take the empty slot: "+GAME.saveSlot);
    hideAll(); document.querySelectorAll("[data-start]")[0].click(); document.querySelectorAll("[data-mandate]")[0].click(); document.getElementById("welcomeGo").click(); hideAll();
    GAME.turn=5; saveGame(); ok(saveSlotRead(2)&&saveSlotRead(2).turn===5&&saveSlotRead(1).turn===0,"the second game did not save to slot 2 alone");
    localStorage.setItem("__slotStage","2"); keep(); location.reload(); return;
  }
  if(stage==="2"){
    // both full: two Resume buttons; New game asks which to replace, Back returns
    ok(shown()&&card().querySelectorAll("[data-rslot]").length===2,"the card does not offer both saves");
    document.getElementById("resumeNo").click(); ok(shown()&&!document.getElementById("resumeAsk").hidden&&/Replace/.test(card().querySelector("[data-rslot]").textContent),"New game does not ask which to replace");
    document.getElementById("resumeNo").click(); ok(/Resume/.test(card().querySelector("[data-rslot]").textContent)&&document.getElementById("resumeAsk").hidden,"Back does not return to the saves");
    keep(); localStorage.setItem("__slotStage","3"); card().querySelector('[data-rslot="1"]').click(); return;   // resume the older save in slot 1
  }
  if(stage==="3"){
    ok(GAME.saveSlot===1&&!shown(),"resuming slot 1 left the game in slot "+GAME.saveSlot);
    hideAll(); GAME.turn=3; saveGame(); ok(saveSlotRead(1).turn===3&&saveSlotRead(2).turn===5,"resumed slot 1 saved elsewhere");
    // a new game from the menu with both full asks before the oath
    localStorage.setItem("sc_freshGame","1"); localStorage.setItem("__slotStage","4"); keep(); location.reload(); return;
  }
  if(stage==="4"){
    ok(shown()&&!document.getElementById("resumeAsk").hidden,"a new game from the menu does not ask which slot to replace");
    card().querySelector('[data-rslot="2"]').click(); ok(!shown()&&GAME.saveSlot===2,"replacing slot 2 left the game in slot "+GAME.saveSlot);
    hideAll(); document.querySelectorAll("[data-start]")[0].click(); document.querySelectorAll("[data-mandate]")[0].click(); document.getElementById("welcomeGo").click(); hideAll();
    saveGame(); ok(saveSlotRead(2).turn===0&&saveSlotRead(1).turn===3,"the replacing game wrote over the wrong slot");
    localStorage.removeItem("__slotStage"); localStorage.removeItem("__slotAcc"); localStorage.removeItem("sc_save"); localStorage.removeItem("sc_save2");
  }
 }catch(e){ out.push("ERR stage "+stage+": "+e.message+" "+(e.stack||"").split("\n")[1]); bad++; }
 finish();
},3000);
