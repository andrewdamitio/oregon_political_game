// Appointees and your legislators, by ideology: members judge an appointee
// by their own views on what the post runs, the appointee's position read off
// the ideology of the group they come from. Confirming one moves them by how
// far they agree; removing one early moves them the other way, harder.
window.addEventListener("error",function(e){ window.__terr=(window.__terr||[]).concat(e.message+" @"+e.lineno); });
setTimeout(function(){ var out=[], bad=0, n=0;
 var ok=function(x,why){ n++; if(!x){ bad++; out.push("BAD "+why); } };
 var hide=function(){ document.querySelectorAll(".modal").forEach(function(m){ m.classList.add("hidden"); }); };
 var near=function(a,b){ return Math.abs(a-b)<0.02; };
 try{
  document.querySelectorAll("[data-start]")[0].click(); document.querySelectorAll("[data-mandate]")[0].click(); document.getElementById("welcomeGo").click(); hide();
  caucusSync(); GAME.capital=80;

  // --- where an appointee stands, from their group's ideology
  ok(apptIssuePos("conservative","crime")===-1&&apptIssuePos("liberal","climate")===1&&Math.abs(apptIssuePos("moderate","crime"))<0.2,"positions: conservative on crime "+apptIssuePos("conservative","crime")+", liberal on climate "+apptIssuePos("liberal","climate"));
  ok(Object.keys(APPT_POST_ISSUES).every(function(p){ return APPT_POSTS[p]&&APPT_POST_ISSUES[p].every(function(x){ return ISSUES[x[0]]&&ISSUE_AXES[x[0]]; }); })&&Object.keys(APPT_POSTS).every(function(p){ return APPT_POST_ISSUES[p]; }),"a post has no issues, or an issue no axes");

  // --- by views, not by group: a reformer and a tough-on-crime member split over a conservative at Corrections
  var keys=Object.keys(GAME.caucus.m).filter(function(k){ return GAME.caucus.m[k].p==="mine"; });
  var ka=keys[0], kb=keys[1], a=GAME.caucus.m[ka], b=GAME.caucus.m[kb], va=a.v.crime, vb=b.v.crime;
  a.v.crime={pos:1,int:1}; b.v.crime={pos:-0.6,int:1};
  ok(caucusApptViewOf(a,"conservative","corrections")===-1&&near(caucusApptViewOf(b,"conservative","corrections"),0.6),"views of a conservative at Corrections: "+caucusApptViewOf(a,"conservative","corrections")+", "+caucusApptViewOf(b,"conservative","corrections"));
  var t=caucusApptTies("conservative",null,"yours","corrections");
  ok(t.angered.indexOf(ka)>=0&&t.pleased.indexOf(kb)>=0&&t.on==="crime","the reformer is not angered or the tough-on-crime member not pleased");
  ok(/Judged on crime/.test(caucusTiesHTML(t,"yours"))&&/strongly/.test(caucusTiesHTML(t,"yours")),"the ties line does not say what they judge or how strongly: "+caucusTiesHTML(t,"yours"));
  a.v.crime={pos:1,int:0.5};
  ok(near(caucusApptViewOf(a,"conservative","corrections"),-0.5),"a member who cares less reacts less: "+caucusApptViewOf(a,"conservative","corrections"));
  ok(caucusApptViewOf(a,"moderate","corrections")>-APPT_LIKE,"a moderate angers a reformer");
  a.v.crime=va; b.v.crime=vb;

  // --- the confirmation lands by how far each member agrees
  // a removable post, and a group from its pool that some of your members strongly agree with
  var pid=null, grp=null, fans=[];
  Object.keys(APPT_POSTS).filter(apptCanRemove).some(function(p){ return APPT_POSTS[p].pool.some(function(g){
    var fs=keys.filter(function(k){ return caucusApptViewOf(GAME.caucus.m[k],g,p)>=APPT_STRONG; });
    if(fs.length){ pid=p; grp=g; fans=fs; return true; } return false; }); });
  ok(!!pid,"no removable post with a group your members strongly agree with");
  out.push("  using "+pid+" ("+apptPostIssueWords(pid)+"), a "+grp+" pick: "+fans.length+" strong fans");
  var foes=keys.filter(function(k){ return caucusApptViewOf(GAME.caucus.m[k],grp,pid)<=-APPT_LIKE; });
  var f=GAME.caucus.m[fans[0]], L0=f.L, rf=caucusApptViewOf(f,grp,pid);
  GAME.appointments[pid]={name:"Test Appointee", trait:"safePick", group:grp, foe:null, side:"yours", loyalty:0.5, since:GAME.turn, term:GAME.turn+12};
  caucusApptLanded(pid);
  ok(near(f.L-L0,rf*1.5),"a fan's loyalty moved "+(f.L-L0).toFixed(2)+" on confirmation, for a view of "+rf);
  ok(caucusHist(f).some(function(x){ return /You appointed Test Appointee/.test(x.nm)&&x.now>0; }),"the fan's record does not name the appointment");
  var parts=caucusTargetParts(f,fans[0]).map(function(p){ return p[0]; });
  ok(parts.indexOf("Appointees who share their politics")>=0,"the fan's loyalty does not list the appointee: "+parts.join("; "));

  // --- removing them early: fans resent it, more than the appointment pleased them; foes welcome it
  GAME.turn=Math.max(GAME.turn,1);
  var L1=f.L, g1=f.g||0, eff=caucusApptRemoveEffects(pid,GAME.appointments[pid]);
  ok(eff.resent.some(function(x){ return x[0]===fans[0]; })&&eff.resent.length>=fans.length,"the removal preview does not count the fans: "+eff.resent.length);
  var foe=foes.length?GAME.caucus.m[foes[0]]:null, Lf=foe?foe.L:0, rfo=foe?caucusApptViewOf(foe,grp,pid):0;
  ok(!foes.length||eff.welcome.some(function(x){ return x[0]===foes[0]; }),"the removal preview does not count those who disagree");
  openApptPanel(pid);
  var ph=document.getElementById("apptPanelCard").innerHTML;
  ok(/If removed/.test(ph)&&/would resent it/.test(ph),"the appointee panel does not say who would resent the removal");
  ok(/Politics/.test(ph)&&apptPoliticsList(grp,pid).every(function(x){ return ph.indexOf(x.word)>=0; }),"the appointee panel does not show their politics");
  ok(/\((strong|leaning)\)|Middle of the road/.test(apptPoliticsHTML("conservative","corrections"))&&apptPoliticsList("conservative","corrections")[0].word==="Tough on crime (strong)","politics words: "+apptPoliticsList("conservative","corrections")[0].word);
  hide(); var logN=GAME.log.length;
  ok(apptRemove(pid),"the removal did not go through");
  ok(near(f.L-L1,-rf*APPT_RM_RESENT)&&(f.g||0)<g1,"a fan's loyalty moved "+(f.L-L1).toFixed(2)+" on removal, for a view of "+rf);
  ok(Math.abs(f.L-L1)>Math.abs(rf*1.5),"the removal does not hurt more than the appointment pleased");
  ok(!foe||near(foe.L-Lf,-rfo*APPT_RM_WELCOME),"a member who disagreed moved "+(foe?(foe.L-Lf).toFixed(2):"")+" on removal");
  ok(caucusHist(f).some(function(x){ return /You removed Test Appointee/.test(x.nm)&&x.now<0; }),"the fan's record does not name the removal");
  ok(GAME.log.slice(logN).some(function(l){ return /Removing Test Appointee: \d+ of your members resent it/.test(l); }),"no log line for the removal");

  // --- holdovers: nobody in the first year, half after
  var h={name:"Old Hand", group:grp, side:"sitting"}, T=GAME.turn;
  GAME.turn=2; var e1=caucusApptRemoveEffects(pid,h);
  GAME.turn=6; var e2=caucusApptRemoveEffects(pid,h), full=caucusApptRemoveEffects(pid,{name:"x",group:grp,side:"yours"});
  GAME.turn=T;
  ok(!e1.resent.length&&!e1.welcome.length,"clearing a holdover in the first year moves somebody");
  ok(e2.resent.length===full.resent.length&&e2.resent.every(function(x,i){ return near(x[1],full.resent[i][1]*0.5); }),"a holdover after the first year does not count half");

  // --- the faction lists offer chairs by politics, with a group to draw from
  var html=caucusApptListsHTML(fans.slice(0,4),[],"mine","they");
  var tags=(html.match(/data-cgroups="([^"]+)"/g)||[]).map(function(s){ return s.slice(14,-1); });
  ok(tags.every(function(x){ var g=x.split("|")[0]; return SIMULANTS[g]; }),"a chair offers no group to draw from: "+tags.join(" "));

  // --- an empty chair: overhead for a year, then the deputy becomes the acting head
  var p2=Object.keys(APPT_POSTS).filter(function(p){ return p!==pid; })[0];
  apptOpenVacancy(p2); GAME.apptVacancies[p2].opened=GAME.turn;
  ok(!apptActing(p2)&&apptVacantOverhead(p2)===APPT_VACANT_OVERHEAD&&near(apptChairMult(p2),1+APPT_VACANT_EFF),"a new vacancy is not at the vacant rate");
  var dr=INDICATORS.adminOverhead.drivers();
  ok(dr.some(function(d){ return /empty chair/.test(d.name)&&d.v>=1; }),"the overhead breakdown has no row for empty chairs: "+dr.map(function(d){ return d.name; }).join(" | "));
  ok(/acting head/.test(INDICATORS.adminOverhead.desc),"the overhead description does not mention the acting head");
  openApptPanel(p2);
  ok(/In 4 quarters the deputy becomes the acting head/.test(document.getElementById("apptPanelCard").innerHTML),"the vacancy panel does not say when the deputy takes over");
  hide();
  var oh0=apptOverheadRaw();
  GAME.apptVacancies[p2].opened=GAME.turn-APPT_ACTING_AFTER;
  ok(apptActing(p2)&&apptVacantOverhead(p2)===0&&near(apptChairMult(p2),1+APPT_ACTING_EFF),"a year-old vacancy is not run by an acting head");
  ok(near(oh0-apptOverheadRaw(),APPT_VACANT_OVERHEAD),"the acting head did not take the chair's overhead off: "+(oh0-apptOverheadRaw()));
  var lg=GAME.log.length; tickAppointments(); tickAppointments();
  ok(GAME.log.slice(lg).filter(function(l){ return /is now acting head of/.test(l); }).length===1,"the acting head is not announced exactly once");
  openApptPanel(p2);
  ok(/is now the acting head/.test(document.getElementById("apptPanelCard").innerHTML),"the vacancy panel does not show the acting head");
  hide();

  // --- directors bring legislation only about disasters, each law once
  var kq=GAME.quakeTurn, kt=GAME.turn, kr=Math.random, noms={};
  GAME.turn=30; GAME.pendingProposal=null; GAME.disasterAsked={};
  for(var pp in APPT_POSTS){ GAME.apptVacancies&&delete GAME.apptVacancies[pp]; if(!apptHolder(pp))GAME.appointments[pp]={name:"T "+pp,trait:"reformer",group:"moderate",since:0}; apptHolder(pp).since=0; }
  ok(Object.keys(DISASTER_LAWS).every(function(k){ return APPT_POSTS[DISASTER_LAWS[k]]&&(CATALOG[k]||POLICIES[k]||SCEN_LAWS[k]); }),"a disaster law names no law or no chair");
  ok(SCENARIOS.bigOne.laws.add.every(function(k){ return !DISASTER_LAWS[k]; }),"a department would bring one of the quake's laws");
  var seen={}, i, pk; for(i=0;i<300;i++){ pk=apptProposalPick(); if(pk)seen[pk.policy]=1; }
  ok(Object.keys(seen).every(function(k){ return DISASTER_LAWS[k]; }),"a director brings a law that is not about a disaster: "+Object.keys(seen).join(" "));
  out.push("brought before the quake: "+Object.keys(seen).join(" "));
  var other=Object.keys(CATALOG).filter(function(k){ return !DISASTER_LAWS[k]; })[0], hd=apptHolder("das");
  ok(!proposalLive({ppost:"das",pname:hd.name,ppolicy:other,pkind:"enact"}),"an older save's proposal still stands");
  GAME.rebuild=null; Math.random=function(){ return 0.01; }; GAME.lastProposalTurn=-9; maybeFireProposal(); Math.random=kr; var c1=GAME.pendingProposal;
  ok(c1&&DISASTER_LAWS[c1.ppolicy]===c1.ppost&&GAME.disasterAsked[c1.ppolicy]===30&&/only about preparing for disasters/.test(proposalCardHTML(c1,"data-prop")),"the proposal does not fire or draw");
  GAME.pendingProposal=null; var again=false; for(i=0;i<200;i++){ pk=apptProposalPick(); if(pk&&c1&&pk.policy===c1.ppolicy)again=true; } ok(!again,"the same law is brought twice");
  // the quake drops one already waiting, and nobody brings another until the rebuild is done
  GAME.pendingProposal=c1; ok(proposalLive(c1),"a proposal is not live before the quake");
  GAME.turn=28; startSituation("cascadiaQuake"); scenLawSitSync(); ok(rbOn()&&!rbDone()&&!proposalLive(c1),"a proposal stands in the quarter of the quake"); proposalSettle(); ok(!GAME.pendingProposal,"a waiting proposal outlives the quake");
  var fire=function(){ GAME.disasterAsked={}; GAME.lastProposalTurn=-9; Math.random=function(){ return 0.01; }; maybeFireProposal(); Math.random=kr; var g=!!GAME.pendingProposal; GAME.pendingProposal=null; return g; };
  GAME.turn=30; ok(!fire(),"a proposal is announced during the recovery"); var R0=GAME.rebuild, h0=[R0.homes,R0.bridges,R0.hospitals], sc0=GAME.scenario;
  R0.homes=R0.bridges=R0.hospitals=100; GAME.scenario="bigOne"; ok(!fire(),"a proposal is announced in After the Big One"); GAME.scenario=null; apptHolder("forestry").group="moderate"; ok(fire(),"no proposal ever comes again once the rebuild is done"); GAME.scenario=sc0; R0.homes=h0[0]; R0.bridges=h0[1]; R0.hospitals=h0[2]; GAME.turn=30;
  // every department is on the rebuild until it is done
  GAME.agencyEventsDone={}; for(var ap in APPT_POSTS)apptHolder(ap).group="publicUnions"; apptHolder("forestry").group="liberal"; apptHolder("oha").group="poor";
  var RR=GAME.rebuild; ok(RR&&!rbDone()&&agencyEventPick()===null&&DILEMMAS.agencyInitiative.influence()===-1,"a department goes ahead on its own during the rebuild");
  RR.homes=RR.bridges=RR.hospitals=100; ok(agencyEventPick()!==null,"departments never act on their own again once the rebuild is done");
  GAME.rebuild=null; ok(agencyEventPick()!==null,"departments do not act on their own in a game with no quake"); GAME.rebuild=RR;
  GAME.quakeTurn=kq; GAME.turn=kt;
 }catch(e){ out.push("ERR "+e.message+" "+(e.stack||"").split("\n")[1]); bad++; }
 out.push("appointee checks: "+n+", problems: "+bad);
 out.push("errors: "+JSON.stringify(window.__terr||[]));
 var t2=document.createElement("textarea"); t2.id="__dom"; t2.textContent=out.join("\n"); document.body.appendChild(t2);
},3000);
