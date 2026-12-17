/* Welcome English — shared real-time AI talk module (apps 1 and 2).
   Portrait face + listen first + say it in English word order.
   Free: browser speech recognition (en-US). No keys, no accounts, nothing stored outside this device. */
(function(){
"use strict";

var CONTR={"i'm":"i am","im":"i am","it's":"it is","here's":"here is","that's":"that is","what's":"what is","you're":"you are","they're":"they are","we're":"we are","i'd":"i would","i'll":"i will","don't":"do not","can't":"can not","cannot":"can not","let's":"let us","there's":"there is","thank-you":"thank you","l.a.":"la","okay.":"okay","ok":"okay","o.k.":"okay","two":"two","2":"two","1":"one","isle":"aisle","i'll seat":"aisle seat"};
var FILL={"um":1,"uh":1,"well":1,"oh":1,"hmm":1,"like":0,"so":0};
function norm(s){s=String(s||"").toLowerCase().replace(/[\u2018\u2019]/g,"'").replace(/[^a-z0-9' ]+/g," ").replace(/\s+/g," ").trim();
 var out=[];s.split(" ").forEach(function(w){if(!w)return;var r=CONTR[w]||w;r.split(" ").forEach(function(x){if(!FILL[x])out.push(x)})});return out;}
function lcs(a,b){var m=a.length,n=b.length,d=[];for(var i=0;i<=m;i++){d.push(new Array(n+1).fill(0))}
 for(i=1;i<=m;i++)for(var j=1;j<=n;j++)d[i][j]=a[i-1]===b[j-1]?d[i-1][j-1]+1:Math.max(d[i-1][j],d[i][j-1]);return d[m][n];}
function keyPos(toks,group){for(var i=0;i<toks.length;i++)if(group.indexOf(toks[i])>=0)return i;return -1;}
function judge(heard,you){
 var alts=Array.isArray(heard)?heard:[heard],best={r:'miss',score:0,said:alts[0]||'',hit:[]};
 alts.forEach(function(h){var t=norm(h);if(!t.length)return;
  var sc=0;(you.accept||[]).forEach(function(a){var at=norm(a);var l=lcs(t,at);var s=2*l/(t.length+at.length);if(s>sc)sc=s;});
  var pos=(you.keys||[]).map(function(g){return keyPos(t,g)});
  var present=pos.filter(function(p){return p>=0}).length, inOrder=true,last=-1;
  pos.forEach(function(p){if(p<0)return;if(p<last)inOrder=false;last=p;});
  var need=you.loose?Math.min(1,pos.length):pos.length;
  var r='miss';
  if(sc>=0.8) r='ok';
  else if(present>=need&&present>0&&inOrder&&(you.loose||present===pos.length)) r='ok';
  else if(present===pos.length&&pos.length>1&&!inOrder) r='order';
  else if(sc>=0.6) r='close';
  var rank={ok:3,order:2,close:1,miss:0};
  if(rank[r]>rank[best.r]||(rank[r]===rank[best.r]&&sc>best.score)) best={r:r,score:sc,said:h,hit:pos.map(function(p){return p>=0})};
 });
 return best;}
function branchOf(heard,you){if(!you.branch)return null;var t=' '+norm(Array.isArray(heard)?heard[0]:heard).join(' ')+' ';var ks=Object.keys(you.branch).sort(function(a,b){return b.length-a.length});for(var i=0;i<ks.length;i++){if(t.indexOf(' '+ks[i]+' ')>=0)return you.branch[ks[i]];}return null;}

var CH=window.AITALK_CHARS||[],SC=window.AITALK_SCENES||{};
var $=function(s){return document.querySelector(s)};
var LS={get:function(k,d){try{var v=localStorage.getItem("aitalk_"+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set:function(k,v){try{localStorage.setItem("aitalk_"+k,JSON.stringify(v))}catch(e){}}};
var Q=new URLSearchParams(location.search);
var APP=Q.get("app")||"1";
var SR=window.SpeechRecognition||window.webkitSpeechRecognition;
var POSE=Q.get("pose");
var st={ch:null,scene:null,ti:0,tries:0,missed:[],busy:false,rec:null,silT:0,slow:false};

/* ---------- face ---------- */
var face={amp:0,target:0,raf:0,blinkT:0,an:null,ctx:null,src:null};
function buildFace(c){
  var f=$("#face");f.innerHTML="";
  var inner=document.createElement("div");inner.className="inner";inner.style.aspectRatio=c.ar||"1/1";
  var ox=c.mouth[0],oy=(c.eyes[0][1]+c.mouth[1])/2;
  inner.style.transformOrigin=ox+"% "+oy+"%";
  var img=document.createElement("img");img.src=c.img;img.alt=c.name;img.draggable=false;inner.appendChild(img);
  var m=c.mouth;
  var hole=document.createElement("div");hole.className="hole";
  hole.style.left=(m[0]-m[2]*0.3)+"%";hole.style.width=(m[2]*0.6)+"%";hole.style.top=(m[1]-m[3]*0.1)+"%";hole.style.height=(m[3]*1.25)+"%";
  inner.appendChild(hole);
  var jaw=document.createElement("div");jaw.className="jaw";
  var jx=m[0]-m[2]*0.85,jw=m[2]*1.7,jy=m[1],jh=m[3]*3.2;
  jaw.style.left=jx+"%";jaw.style.top=jy+"%";jaw.style.width=jw+"%";jaw.style.height=jh+"%";
  jaw.style.backgroundImage="url('"+c.img+"')";
  jaw.style.backgroundSize=(100/jw*100)+"% "+(100/jh*100)+"%";
  jaw.style.backgroundPosition=(jx/(100-jw)*100)+"% "+(jy/(100-jh)*100)+"%";
  inner.appendChild(jaw);
  c.eyes.forEach(function(e){
    var lid=document.createElement("div");lid.className="lid";
    var x=e[0]-e[2]/2,y=e[1]-e[3]/2,w=e[2],h=e[3];
    lid.style.left=x+"%";lid.style.top=y+"%";lid.style.width=w+"%";lid.style.height=h+"%";
    lid.style.backgroundImage="url('"+c.img+"')";
    lid.style.backgroundSize=(100/w*100)+"% "+(100/h*100)+"%";
    var sy=Math.max(0,y-h*0.95);
    lid.style.backgroundPosition=(x/(100-w)*100)+"% "+(sy/(100-h)*100)+"%";
    inner.appendChild(lid);
  });
  f.appendChild(inner);
  face.hole=hole;face.jaw=jaw;face.m=m;
  if(!face.raf)loop();
  scheduleBlink();
  if(POSE==="blink")setTimeout(function(){var f=$("#face");f.classList.add("blink");clearTimeout(face.blinkT);},50);
}
function loop(){
  face.raf=requestAnimationFrame(loop);
  if(face.an){var d=new Uint8Array(face.an.fftSize);face.an.getByteTimeDomainData(d);var s=0;for(var i=0;i<d.length;i++){var v=(d[i]-128)/128;s+=v*v}face.target=Math.min(1,Math.sqrt(s/d.length)*5.5);}
  else if(face.fake){var t=performance.now()/1000;face.target=Math.max(0,0.55*Math.abs(Math.sin(t*9.3))*(0.6+0.4*Math.sin(t*3.1))+face.pulse);face.pulse*=0.9;}
  else face.target=0;
  if(POSE==="open")face.target=0.8;
  face.amp+= (face.target-face.amp)*0.35;
  if(face.jaw){var a=face.amp<0.04?0:face.amp;
    face.jaw.style.transform="translateY("+(a*10).toFixed(2)+"%)";
    face.hole.style.opacity=Math.min(0.92,a*1.4);face.hole.style.transform="scaleY("+(0.25+a*0.9)+")";}
}
function scheduleBlink(){clearTimeout(face.blinkT);face.blinkT=setTimeout(function(){var f=$("#face");if(f){f.classList.add("blink");setTimeout(function(){f.classList.remove("blink")},170);}scheduleBlink();},2600+Math.random()*3200);}
function setMood(m){var f=$("#face");if(!f)return;f.dataset.mood=m;}

/* ---------- voice ---------- */
var voices=[];function loadVoices(){try{voices=speechSynthesis.getVoices()||[]}catch(e){voices=[]}}
if(window.speechSynthesis){loadVoices();speechSynthesis.onvoiceschanged=loadVoices;}
function pickVoice(){
  var us=voices.filter(function(v){return /en[-_]US/i.test(v.lang)});
  var pref=["Samantha","Aria","Jenny","Google US English","Ava","Allison","Zira"];
  for(var i=0;i<pref.length;i++){for(var j=0;j<us.length;j++){if(us[j].name.indexOf(pref[i])>=0)return us[j]}}
  return us[0]||null;}
function audioPath(key){return "audio/"+st.scene.id+"/"+st.ch.voice+"/"+key+".mp3";}
function say(line,key){
  return new Promise(function(res){
    stopSpeak();setMood("speaking");
    var a=new Audio();a.src=audioPath(key);a.playbackRate=st.slow?0.85:1;a.preservesPitch=true;
    var done=function(){face.an=null;face.fake=false;setMood("idle");res();};
    var fallback=function(){speakTTS(line.en).then(done)};
    a.onerror=fallback;
    a.onended=done;
    a.play().then(function(){
      try{if(!face.ctx)face.ctx=new (window.AudioContext||window.webkitAudioContext)();var s=face.ctx.createMediaElementSource(a);var an=face.ctx.createAnalyser();an.fftSize=512;s.connect(an);an.connect(face.ctx.destination);face.an=an;}catch(e){face.fake=true;face.pulse=0;}
    }).catch(function(){a.onerror=null;fallback();});
    st.audio=a;
  });
}
function speakTTS(text){
  return new Promise(function(res){
    if(!window.speechSynthesis){res();return;}
    var u=new SpeechSynthesisUtterance(text);u.lang="en-US";var v=pickVoice();if(v)u.voice=v;
    u.rate=st.slow?0.85:1.0;u.pitch=1.05;
    face.fake=true;face.pulse=0;
    u.onboundary=function(){face.pulse=0.35};
    var end=function(){face.fake=false;res()};u.onend=end;u.onerror=end;
    speechSynthesis.speak(u);
  });
}
function stopSpeak(){try{if(st.audio){st.audio.onended=null;st.audio.onerror=null;st.audio.pause()}}catch(e){}try{speechSynthesis.cancel()}catch(e){}face.an=null;face.fake=false;}

/* ---------- screens ---------- */
function show(id){["#pick","#talk","#end"].forEach(function(s){$(s).hidden=(s!==id)});}
function renderPick(){
  var g=$("#pickgrid");g.innerHTML="";
  CH.forEach(function(c){
    var b=document.createElement("button");b.className="pc";b.type="button";
    b.innerHTML='<img src="'+c.img+'" alt=""><b>'+c.name+'</b><span>'+c.style_ko+'</span><small>'+c.about_ko+'</small>';
    if(LS.get("char")===c.id)b.classList.add("last");
    b.onclick=function(){LS.set("char",c.id);startScene(c,"airport_checkin");};
    g.appendChild(b);
  });
  show("#pick");
}
function startScene(c,sid){
  st.ch=c;st.scene=SC[sid];st.ti=0;st.tries=0;st.missed=[];st.skip={};
  $("#scname").textContent=st.scene.title_ko;$("#who").textContent=c.name+" · "+st.scene.role_ko;
  buildFace(c);show("#talk");
  $("#intro").textContent=(Q.get("ed")==="general"&&st.scene.intro_ko_general)||st.scene.intro_ko;$("#intro").hidden=false;
  setLine(null);setYou(null);setStatus("시작 버튼을 누르면 "+c.name+"가 먼저 말해요.");
  $("#startbtn").hidden=false;
}
function curTurn(){return st.scene.turns[st.ti]}
function setLine(line){
  var en=$("#en"),ko=$("#ko"),cs=$("#cs");
  if(!line){en.textContent="";ko.textContent="";cs.innerHTML="";$("#linebox").hidden=true;return;}
  $("#linebox").hidden=false;en.textContent=line.en;ko.textContent=line.ko;
  cs.innerHTML=(line.cs||[]).map(function(x){return '<span class="csx"><b>'+x[0]+'</b> → <i>'+x[1]+'</i> <em>'+x[2]+'</em></span>'}).join("");
  applyShow();
}
function applyShow(){
  var showEn=LS.get("showEn",false),showKo=LS.get("showKo",false);
  $("#en").hidden=!showEn;$("#cs").hidden=!showEn;$("#ko").hidden=!showKo;
  $("#tEn").setAttribute("aria-pressed",showEn);$("#tKo").setAttribute("aria-pressed",showKo);
  $("#tEn").textContent=showEn?"글 숨기기":"글 보기";$("#tKo").textContent=showKo?"뜻 숨기기":"뜻 보기";
  var y=$("#yourline");if(y)y.hidden=!(showEn||st.reveal);
}
function setYou(t){
  var bar=$("#bar");bar.innerHTML="";
  if(!t){$("#youbox").hidden=true;return;}
  $("#youbox").hidden=false;st.reveal=false;
  t.you.slots.forEach(function(s,i){var d=document.createElement("span");d.className="slot";d.innerHTML='<i>'+t.you.labels[i]+'</i><b>'+s+'</b>';bar.appendChild(d);});
  $("#yourline").textContent=t.you.en;$("#yourko").textContent=t.you.ko;$("#yourko").hidden=true;
  $("#heard").textContent="";applyShow();
}
function lightSlots(hit,all){[].forEach.call(document.querySelectorAll("#bar .slot"),function(s,i){s.classList.toggle("on",!!(all||hit&&hit[i]))});}
function setStatus(s){$("#status").textContent=s||"";}

/* ---------- turn flow ---------- */
function aiTurn(){
  var t=curTurn();if(!t){return finish();}
  if(st.skip[t.id]){st.ti++;return aiTurn();}
  st.tries=0;setYou(null);setLine(t.ai);setStatus("잘 들어 보세요…");
  say(t.ai,t.id+"_ai").then(function(){youTurn();});
}
function youTurn(){
  var t=curTurn();setYou(t);setMood("listening");
  setStatus("이제 내 차례예요. 마이크를 누르고 영어 순서대로 말해 보세요.");
  $("#mic").classList.add("ready");
  if(st.autoMic)setTimeout(function(){if(!st.busy)listen()},900);
}
function listen(){
  if(!SR){setStatus("이 브라우저는 음성 인식이 안 돼요. 아래에 쓰거나 「말했어요」를 누르세요.");$("#typebox").hidden=false;return;}
  if(st.busy)return;
  stopSpeak();
  var r=new SR();r.lang="en-US";r.interimResults=true;r.maxAlternatives=3;r.continuous=false;
  st.rec=r;st.busy=true;var finals=null,interim="";
  $("#mic").classList.add("on");setStatus("듣고 있어요…");setMood("listening");
  clearTimeout(st.silT);st.silT=setTimeout(function(){if(st.busy&&!interim){try{r.stop()}catch(e){}}},7000);
  r.onresult=function(e){var alts=[];for(var i=e.resultIndex;i<e.results.length;i++){var res=e.results[i];if(res.isFinal){for(var k=0;k<res.length;k++)alts.push(res[k].transcript);}else interim=res[0].transcript;}
    if(interim)$("#heard").textContent="들린 말: "+interim;if(alts.length)finals=alts;};
  r.onerror=function(e){if(e.error==="not-allowed"||e.error==="service-not-allowed"){setStatus("마이크 허락이 필요해요. 브라우저 설정에서 마이크를 허락하거나, 아래에 써 주세요.");$("#typebox").hidden=false;}};
  r.onend=function(){st.busy=false;clearTimeout(st.silT);$("#mic").classList.remove("on");
    if(finals){evaluate(finals);}
    else if(interim){evaluate([interim]);}
    else{reprompt();}};
  try{r.start()}catch(e){st.busy=false;$("#mic").classList.remove("on");}
}
function reprompt(){var L=st.scene.lines.reprompt;setStatus("천천히 하셔도 돼요. 「도움」을 누르면 한국어 뜻이 나와요.");say(L,"reprompt").then(function(){setMood("listening")});}
function evaluate(alts){
  var t=curTurn();var r=judge(alts,t.you);
  $("#heard").textContent="들린 말: "+r.said;
  $("#mic").classList.remove("ready");
  if(r.r==="ok"){
    lightSlots(null,true);setMood("happy");
    var br=branchOf([r.said],t.you)||t.ok;if(br&&br.skip)st.skip[br.skip]=1;
    setStatus("잘했어요!");setLine(br);
    var key=t.id+"_ok"+(t.you.branch&&br!==t.ok?"_"+Object.keys(t.you.branch).filter(function(k){return t.you.branch[k]===br})[0].replace(/ /g,"_"):"");
    say(br,key).then(function(){st.ti++;setTimeout(aiTurn,500);});
    return;
  }
  st.tries++;
  if(r.r==="order"){
    lightSlots(r.hit);setMood("kind");st.reveal=true;applyShow();
    setStatus("뜻은 맞아요! 영어는 이 순서로 말해요. 한 번 더 해 보세요.");
    var L=st.scene.lines.order;setLine({en:L.en+" "+t.you.en,ko:L.ko+" "+t.you.ko});
    say({en:L.en+" "+t.you.en},t.id+"_model").then(function(){setMood("listening");$("#mic").classList.add("ready");});
    if(st.tries>=2)giveUp(t);
    return;
  }
  if(st.tries>=2){giveUp(t);return;}
  lightSlots(r.hit);setMood("kind");
  setStatus(r.r==="close"?"거의 맞았어요! 한 번 더 말해 보세요.":"다시 한 번 말해 볼까요? 「도움」을 눌러도 돼요.");
  say(st.scene.lines.retry,"retry").then(function(){setMood("listening");$("#mic").classList.add("ready");});
}
function giveUp(t){
  st.missed.push(t);st.reveal=true;applyShow();lightSlots(null,true);
  setStatus("괜찮아요. 이렇게 말하면 돼요. 들어 보고 계속해요.");
  var L=st.scene.lines.move;
  say({en:t.you.en},t.id+"_model_plain").then(function(){return say(L,"move")}).then(function(){st.ti++;setTimeout(aiTurn,400);});
}
function finish(){
  setMood("happy");setLine(st.scene.lines.done);
  say(st.scene.lines.done,"done").then(function(){
    var l=$("#endlist");l.innerHTML="";
    var miss=st.missed.slice(0,3);
    $("#endmsg").textContent=miss.length?"다시 해 볼 문장 "+miss.length+"개":"모든 문장을 잘 말했어요!";
    miss.forEach(function(t){var li=document.createElement("li");li.innerHTML='<b>'+t.you.en+'</b><span>'+t.you.ko+'</span>';
      var b=document.createElement("button");b.type="button";b.textContent="듣기";b.onclick=function(){say({en:t.you.en},t.id+"_model_plain")};li.appendChild(b);l.appendChild(li);});
    var hist=LS.get("missed",[]);miss.forEach(function(t){hist.push({scene:st.scene.id,turn:t.id,en:t.you.en,ko:t.you.ko,at:Date.now()})});LS.set("missed",hist.slice(-60));
    LS.set("done_"+st.scene.id,(LS.get("done_"+st.scene.id,0)||0)+1);
    show("#end");
  });
}

/* ---------- wire up ---------- */
document.addEventListener("DOMContentLoaded",function(){
  $("#back").onclick=function(){stopSpeak();if(!$("#pick").hidden){if(document.referrer&&history.length>1)history.back();else location.href=APP==="2"?(Q.get("ed")==="general"?"../app2/index_general.html":"../app2/"):"../app/";}else renderPick();};
  $("#startbtn").onclick=function(){this.hidden=true;$("#intro").hidden=true;
    try{if(!face.ctx)face.ctx=new (window.AudioContext||window.webkitAudioContext)();face.ctx.resume()}catch(e){}
    aiTurn();};
  $("#again").onclick=function(){var t=curTurn();if(t)say(t.ai,t.id+"_ai");};
  $("#slow").onclick=function(){st.slow=!st.slow;this.setAttribute("aria-pressed",st.slow);this.textContent=st.slow?"보통 빠르기":"천천히";};
  $("#tEn").onclick=function(){LS.set("showEn",!LS.get("showEn",false));applyShow();};
  $("#tKo").onclick=function(){LS.set("showKo",!LS.get("showKo",false));applyShow();};
  $("#mic").onclick=function(){if(st.busy){try{st.rec.stop()}catch(e){}return;}listen();};
  $("#help").onclick=function(){$("#yourko").hidden=false;st.reveal=true;applyShow();};
  $("#said").onclick=function(){var t=curTurn();if(t)evaluate([t.you.en]);};
  $("#typego").onclick=function(){var v=$("#typed").value.trim();if(v){$("#typed").value="";evaluate([v]);}};
  $("#typed").onkeydown=function(e){if(e.key==="Enter")$("#typego").click();};
  $("#typeopen").onclick=function(){$("#typebox").hidden=!$("#typebox").hidden;};
  $("#redo").onclick=function(){startScene(st.ch,st.scene.id);};
  $("#other").onclick=function(){renderPick();};
  if(!SR)$("#micnote").textContent="이 브라우저는 음성 인식이 안 돼요(크롬·사파리 권장). 쓰거나 「말했어요」로 할 수 있어요.";
  var c=Q.get("c");var pre=CH.filter(function(x){return String(x.id)===c})[0];
  if(pre)startScene(pre,Q.get("scene")||"airport_checkin");else renderPick();
});
})();
