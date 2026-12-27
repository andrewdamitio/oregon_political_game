// Two save slots and the title screen: a fresh browser opens on New Game,
// Play Scenario and How to play with no saves shown; the saves sit on the
// title screen, the most recent saying Continue; New Game and a scenario
// page say which slot the game goes into and let you pick the other; each
// game autosaves into its own slot; an older single save is slot 1; and a
// save can be deleted after a second click.
window.addEventListener("error",function(e){ window.__terr=(window.__terr||[]).concat(e.message+" @"+e.lineno); });
setTimeout(function(){ var acc=JSON.parse(localStorage.getItem("__slotAcc")||"{\"out\":[],\"bad\":0,\"n\":0}"), out=acc.out, bad=acc.bad, n=acc.n;
 var ok=function(x,why){ n++; if(!x){ bad++; out.push("BAD "+why); } };
 var stage=localStorage.getItem("__slotStage")||"0";
 var finish=function(){ out.push("save slot checks: "+n+", problems: "+bad); out.push("errors: "+JSON.stringify(window.__terr||[]));
   var t=document.createElement("textarea"); t.id="__dom"; t.textContent=out.join("\n"); document.body.appendChild(t); };
 var keep=function(){ localStorage.setItem("__slotAcc",JSON.stringify({out:out,bad:bad,n:n})); };
 var $=function(s){ return document.querySelector(s); };
 var title=function(){ return document.getElementById("titleModal"); };
 var saves=function(){ return document.getElementById("titleSaves"); };
 var shown=function(){ return !title().classList.contains("hidden"); };
 var welcome=function(){ var w=document.getElementById("welcomeModal"); return w&&!w.classList.contains("hidden"); };
 var box=function(k){ return $('[data-title="'+k+'"]'); };
 var slotNote=function(){ var x=$("#wmSlot .ts-slotnote"); return x?x.textContent:""; };
 var play=function(){ document.querySelectorAll("[data-start]")[0].click(); document.querySelectorAll("[data-mandate]")[0].click(); document.getElementById("welcomeGo").click(); hideAll(); };
 var hideAll=function(){ document.querySelectorAll(".modal").forEach(function(m){ m.classList.add("hidden"); }); };
 try{
  if(stage==="0"){
    // a fresh browser: the title screen, three boxes, no saves
    ok(shown()&&document.querySelectorAll(".ts-boxes [data-title]").length===2&&box("new")&&box("scen")&&!box("help")&&!box("load"),"no title screen with New Game and Play Scenario on a fresh browser");
    ok(saves().hidden&&$("#titleHello").hidden,"the title screen shows saves with nothing saved");
    box("new").click(); ok(!shown()&&welcome()&&GAME.saveSlot===1,"New Game did not go to the opening screen in slot 1: "+GAME.saveSlot);
    // the realistic start is chosen already, and Take office works at once
    ok(!$("#welcomeGo").disabled&&$('[data-start="liberal"]').classList.contains("selected")&&$('[data-mandate="supermajority"]').classList.contains("selected"),"New Game does not open with a Democratic supermajority chosen");
    ok(/Save 1 is empty/.test(slotNote())&&$('#wmSlot [data-slotpick="1"]').classList.contains("selected"),"New Game does not say it saves to the empty slot 1: "+slotNote());
    ok($("#welcomeCard details.ts-set #welcomeTermLimit")&&$("#welcomeCard details.ts-set #welcomeSeedBtn")&&$("#welcomeCard details.ts-set #welcomeSandboxBtn")&&!$("#welcomeCard details.ts-set").open,"the settings are not folded together under Game settings");
    ok($("#welcomeTutorial")&&!$("#welcomeTutorial").closest("details"),"the tutorial switch is hidden in the settings rather than on the page");
    // How to play opens over New Game from under the tutorial switch, and Escape closes it alone
    var help=function(){ var m=document.getElementById("helpModal"); return m&&!m.classList.contains("hidden")?m:null; };
    $("#welcomeCard [data-howto]").click(); ok(help()&&/The two things you spend/.test(help().textContent),"Read how to play does not open How to play");
    document.dispatchEvent(new KeyboardEvent("keydown",{key:"Escape",bubbles:true})); ok(!help()&&welcome()&&!shown(),"Escape on How to play does not close it alone");
    // and the menu opens it in a game
    ok($("#howToBtn")&&/How to play/.test($("#howToBtn").textContent),"the menu has no How to play item");
    $("#howToBtn").click(); ok(help(),"the menu item does not open How to play"); $("#helpClose").click(); ok(!help(),"Close does not close How to play");
    var sum=function(){ return $("#welcomeCard .ts-set-sum").textContent; };
    ok(/Term limit on/.test(sum())&&/Sandbox off/.test(sum())&&/Seed /.test(sum()),"the settings line does not say how they stand: "+sum());
    ok(/Off/.test(($("#welcomeCard .ts-set .ts-state")||{}).textContent||"")&&/Start in sandbox/.test($("#welcomeSandboxBtn").textContent),"the sandbox row does not say sandbox mode is off");
    $("#welcomeTermLimit").click(); ok(/Term limit off/.test(sum()),"the settings line does not follow the term-limit switch"); $("#welcomeTermLimit").click();
    play();
    saveGame(); var s1=saveSlotRead(1); ok(s1&&!saveSlotRead(2),"the first save is not in slot 1 alone");
    ok(!/<svg/.test(JSON.stringify(s1.game.blocWhy||{})),"saved reasons still carry icon markup");
    // pretend slot 1 came from an older version: no slot recorded in it
    delete s1.game.saveSlot; localStorage.setItem("sc_save",JSON.stringify(s1));
    localStorage.setItem("__slotStage","1"); keep(); location.reload(); return;
  }
  if(stage==="1"){
    // one save: its card on the title screen says Continue
    ok(shown()&&!saves().hidden&&!$("#titleHello").hidden,"the title screen does not welcome a returning player");
    var cs=saves().querySelectorAll("[data-rslot]");
    ok(cs.length===1&&/Continue/.test(cs[0].textContent)&&/term 1/i.test(cs[0].textContent)&&cs[0].classList.contains("rs-latest"),"the title screen does not offer Continue on the one save");
    box("new").click();
    ok(!shown()&&GAME.saveSlot===2&&/Save 2 is empty/.test(slotNote()),"New Game did not take the empty slot 2: "+GAME.saveSlot+" "+slotNote());
    play();
    GAME.turn=5; saveGame(); ok(saveSlotRead(2)&&saveSlotRead(2).turn===5&&saveSlotRead(1).turn===0,"the second game did not save to slot 2 alone");
    localStorage.setItem("__slotStage","2"); keep(); location.reload(); return;
  }
  if(stage==="2"){
    // both full: the most recent first, saying Continue, the other Resume
    var cs2=saves().querySelectorAll("[data-rslot]");
    ok(cs2.length===2&&cs2[0].dataset.rslot==="2"&&/Continue/.test(cs2[0].textContent)&&/Resume/.test(cs2[1].textContent),"the title screen does not put the most recent save first with Continue");
    // New Game goes into the save left longest, says so, and can take the other
    box("new").click();
    ok(!shown()&&GAME.saveSlot===1&&/replaces the game in Save 1/.test(slotNote()),"New Game with both full does not say it replaces Save 1: "+slotNote());
    $('#wmSlot [data-slotpick="2"]').click();
    ok(GAME.saveSlot===2&&/replaces the game in Save 2/.test(slotNote())&&$('#wmSlot [data-slotpick="2"]').classList.contains("selected"),"picking Save 2 on New Game does not take");
    titleScreen("home"); ok(shown()&&GAME.turn===0,"New Game does not go back to the title screen");
    // a scenario's page has the same choice
    box("scen").click(); $('#titlePage [data-tscen="bigOne"]').click();
    var sn=function(){ return ($("#tsSlot .ts-slotnote")||{}).textContent||""; };
    ok(/replaces the game in Save 1/.test(sn())&&!$('#titlePage [data-tsplay="bigOne"]').disabled,"a scenario page with both full does not say which save it replaces: "+sn());
    $('#tsSlot [data-slotpick="2"]').click(); ok(window._scenPick.slot===2&&/Save 2/.test(sn()),"picking a save on a scenario page does not take");
    titleScreen("home");
    keep(); localStorage.setItem("__slotStage","3"); saves().querySelector('[data-rgo="1"]').click(); return;   // resume the older save in slot 1
  }
  if(stage==="3"){
    ok(GAME.saveSlot===1&&!shown(),"resuming slot 1 left the game in slot "+GAME.saveSlot);
    hideAll(); GAME.turn=3; saveGame(); ok(saveSlotRead(1).turn===3&&saveSlotRead(2).turn===5,"resumed slot 1 saved elsewhere");
    // the menu goes back to the title screen, saving the game on the way
    ok($("#titleBtn")&&/Title screen/.test($("#titleBtn").textContent)&&!$("#newGameBtn"),"the menu has no Title screen item");
    GAME.turn=4; localStorage.setItem("__slotStage","3t"); keep(); $("#titleBtn").click(); return;
  }
  if(stage==="3t"){
    ok(shown()&&!saves().hidden&&GAME.turn===0,"the menu did not land on the title screen");
    ok(saveSlotRead(1).turn===4&&saveSlotRead(2).turn===5,"going to the title screen did not save the game: "+saveSlotRead(1).turn);
    ok(saves().querySelector("[data-rslot]").dataset.rslot==="1","the game just saved is not first on the title screen");
    // a new game from the menu with both full goes straight to New Game, in the save left longest
    localStorage.setItem("sc_freshGame","1"); localStorage.setItem("__slotStage","4"); keep(); location.reload(); return;
  }
  if(stage==="4"){
    ok(!shown()&&welcome()&&GAME.saveSlot===2&&/replaces the game in Save 2/.test(slotNote()),"a new game from the menu does not open New Game in Save 2: "+GAME.saveSlot+" "+slotNote());
    play();
    saveGame(); ok(saveSlotRead(2).turn===0&&saveSlotRead(1).turn===4,"the replacing game wrote over the wrong slot");
    // deleting a save asks once more, and Keep keeps it
    titleScreen("home");
    saves().querySelector('[data-rdel="2"]').click(); ok(/Delete Save 2\? This cannot be undone/.test(saves().textContent)&&/Confirm deletion/.test(saves().querySelector("[data-rdelyes]").textContent)&&/Go back/.test(saves().querySelector("[data-rkeep]").textContent)&&saveSlotRead(2),"Delete does not ask, with Confirm deletion and Go back, before deleting");
    saves().querySelector("[data-rkeep]").click(); ok(saveSlotRead(2)&&saves().querySelectorAll("[data-rslot]").length===2,"Go back did not keep the save");
    saves().querySelector('[data-rdel="2"]').click(); saves().querySelector("[data-rdelyes]").click();
    ok(!saveSlotRead(2)&&saveSlotRead(1)&&saves().querySelectorAll("[data-rslot]").length===1&&shown(),"deleting Save 2 did not remove it alone");
    localStorage.removeItem("__slotStage"); localStorage.removeItem("__slotAcc"); localStorage.removeItem("sc_save"); localStorage.removeItem("sc_save2");
  }
 }catch(e){ out.push("ERR stage "+stage+": "+e.message+" "+(e.stack||"").split("\n")[1]); bad++; }
 finish();
},3000);
