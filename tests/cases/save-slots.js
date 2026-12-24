// Two save slots and the title screen: a fresh browser opens on New Game,
// Load Game and Play Scenario with Load greyed out; Load lists the saves
// and an empty slot you can start in; a new game takes the empty slot or
// asks which to replace; each game autosaves into its own slot, and an
// older single save is slot 1.
window.addEventListener("error",function(e){ window.__terr=(window.__terr||[]).concat(e.message+" @"+e.lineno); });
setTimeout(function(){ var acc=JSON.parse(localStorage.getItem("__slotAcc")||"{\"out\":[],\"bad\":0,\"n\":0}"), out=acc.out, bad=acc.bad, n=acc.n;
 var ok=function(x,why){ n++; if(!x){ bad++; out.push("BAD "+why); } };
 var stage=localStorage.getItem("__slotStage")||"0";
 var finish=function(){ out.push("save slot checks: "+n+", problems: "+bad); out.push("errors: "+JSON.stringify(window.__terr||[]));
   var t=document.createElement("textarea"); t.id="__dom"; t.textContent=out.join("\n"); document.body.appendChild(t); };
 var keep=function(){ localStorage.setItem("__slotAcc",JSON.stringify({out:out,bad:bad,n:n})); };
 var $=function(s){ return document.querySelector(s); };
 var title=function(){ return document.getElementById("titleModal"); };
 var panel=function(){ return document.getElementById("titlePanel"); };
 var shown=function(){ return !title().classList.contains("hidden"); };
 var box=function(k){ return $('[data-title="'+k+'"]'); };
 var play=function(){ document.querySelectorAll("[data-start]")[0].click(); document.querySelectorAll("[data-mandate]")[0].click(); document.getElementById("welcomeGo").click(); hideAll(); };
 var hideAll=function(){ document.querySelectorAll(".modal").forEach(function(m){ m.classList.add("hidden"); }); };
 try{
  if(stage==="0"){
    // a fresh browser: the title screen, three boxes, nothing to load
    ok(shown()&&document.querySelectorAll(".ts-boxes [data-title]").length===3,"no title screen with three boxes on a fresh browser");
    ok(box("load").disabled&&$("#titleHello").hidden,"Load Game is open with nothing saved");
    box("new").click(); ok(!shown()&&GAME.saveSlot===1,"New Game did not go to the opening screen in slot 1: "+GAME.saveSlot);
    play();
    saveGame(); var s1=saveSlotRead(1); ok(s1&&!saveSlotRead(2),"the first save is not in slot 1 alone");
    ok(!/<svg/.test(JSON.stringify(s1.game.blocWhy||{})),"saved reasons still carry icon markup");
    // pretend slot 1 came from an older version: no slot recorded in it
    delete s1.game.saveSlot; localStorage.setItem("sc_save",JSON.stringify(s1));
    localStorage.setItem("__slotStage","1"); keep(); location.reload(); return;
  }
  if(stage==="1"){
    // Load lists slot 1 and an empty slot 2 you can start in
    ok(shown()&&!box("load").disabled&&!$("#titleHello").hidden,"the title screen does not welcome a returning player");
    box("load").click();
    ok(panel().querySelectorAll("[data-rslot]").length===1&&/Empty/.test(panel().textContent)&&/term 1/i.test(panel().textContent),"Load does not show one save and one empty slot");
    ok(panel().querySelector('[data-rnew="2"]')&&panel().querySelector('[data-rscen="2"]'),"the empty slot cannot be chosen");
    panel().querySelector('[data-rscen="2"]').click();
    var pg=$("#titlePage"); ok(!pg.hidden&&/SAVE 2/.test(pg.textContent)&&pg.querySelectorAll("[data-tscen]").length===scenVisible().length,"a scenario for the empty slot does not open the scenarios");
    pg.querySelector('[data-tsback="home"]').click(); ok(pg.hidden&&!$(".title-screen").classList.contains("paged"),"the scenario page does not go back to the title screen");
    box("load").click(); panel().querySelector('[data-rnew="2"]').click();
    ok(!shown()&&GAME.saveSlot===2,"starting in the empty slot left the game in slot "+GAME.saveSlot);
    play();
    GAME.turn=5; saveGame(); ok(saveSlotRead(2)&&saveSlotRead(2).turn===5&&saveSlotRead(1).turn===0,"the second game did not save to slot 2 alone");
    localStorage.setItem("__slotStage","2"); keep(); location.reload(); return;
  }
  if(stage==="2"){
    // both full: two Resume rows; New Game and a scenario both ask which to replace
    box("load").click(); ok(panel().querySelectorAll("[data-rslot]").length===2&&/Resume/.test(panel().querySelector("[data-rslot]").textContent),"Load does not offer both saves");
    // with both full the question is a popup over the screen you are on, and Cancel leaves you there
    var pop=function(){ var m=document.getElementById("slotModal"); return m&&!m.classList.contains("hidden")?m:null; };
    box("new").click(); ok(shown()&&pop()&&/Select a save slot/.test(pop().textContent)&&pop().querySelectorAll("[data-rslot]").length===2&&/Replace/.test(pop().querySelector("[data-rslot]").textContent),"New Game does not ask which to replace in a popup");
    $("#slotCancel").click(); ok(!pop()&&shown()&&GAME.turn===0,"Cancel does not close the popup on the title screen");
    box("scen").click(); $('#titlePage [data-tscen="bigOne"]').click(); $('#titlePage [data-spart="liberal"]').click(); $('#titlePage [data-smand="majority"]').click(); $('#titlePage [data-tsplay]').click();
    ok(pop()&&/After the Big One/.test(pop().textContent)&&!$("#titlePage").hidden&&$('#titlePage [data-tsplay="bigOne"]'),"a scenario with both slots full does not ask over its own page");
    document.dispatchEvent(new KeyboardEvent("keydown",{key:"Escape",bubbles:true})); ok(!pop()&&$('#titlePage [data-tsplay="bigOne"]'),"Escape does not close the popup, or leaves the scenario page");
    box("load").click(); ok(/Resume/.test(panel().querySelector("[data-rslot]").textContent),"Load does not go back to the saves");
    keep(); localStorage.setItem("__slotStage","3"); panel().querySelector('[data-rslot="1"]').click(); return;   // resume the older save in slot 1
  }
  if(stage==="3"){
    ok(GAME.saveSlot===1&&!shown(),"resuming slot 1 left the game in slot "+GAME.saveSlot);
    hideAll(); GAME.turn=3; saveGame(); ok(saveSlotRead(1).turn===3&&saveSlotRead(2).turn===5,"resumed slot 1 saved elsewhere");
    // the menu goes back to the title screen, saving the game on the way
    ok($("#titleBtn")&&/Title screen/.test($("#titleBtn").textContent)&&!$("#newGameBtn"),"the menu has no Title screen item");
    GAME.turn=4; localStorage.setItem("__slotStage","3t"); keep(); $("#titleBtn").click(); return;
  }
  if(stage==="3t"){
    ok(shown()&&!box("load").disabled&&GAME.turn===0,"the menu did not land on the title screen");
    ok(saveSlotRead(1).turn===4&&saveSlotRead(2).turn===5,"going to the title screen did not save the game: "+saveSlotRead(1).turn);
    // a new game from the menu with both full asks before the oath
    localStorage.setItem("sc_freshGame","1"); localStorage.setItem("__slotStage","4"); keep(); location.reload(); return;
  }
  if(stage==="4"){
    var pm=document.getElementById("slotModal"); ok(shown()&&pm&&!pm.classList.contains("hidden")&&/Select a save slot/.test(pm.textContent),"a new game from the menu does not ask which slot to replace");
    pm.querySelector('[data-rslot="2"]').click(); ok(!shown()&&GAME.saveSlot===2,"replacing slot 2 left the game in slot "+GAME.saveSlot);
    play();
    saveGame(); ok(saveSlotRead(2).turn===0&&saveSlotRead(1).turn===4,"the replacing game wrote over the wrong slot");
    localStorage.removeItem("__slotStage"); localStorage.removeItem("__slotAcc"); localStorage.removeItem("sc_save"); localStorage.removeItem("sc_save2");
  }
 }catch(e){ out.push("ERR stage "+stage+": "+e.message+" "+(e.stack||"").split("\n")[1]); bad++; }
 finish();
},3000);
