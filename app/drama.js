/* Our mini-drama (우리 드라마): slow -> natural -> drama speed, 「들리는 소리 → 원래 문장」 captions, listening drills. Original scripts and our own synthetic voices only. */
(function(){
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
var IDX=null,idxP=null;
function index(){if(!idxP)idxP=fetch('../drama/index.json').then(function(r){return r.ok?r.json():{days:[]};}).then(function(j){IDX=j;return j;},function(){IDX={days:[]};return IDX;});return idxP;}
/* hero card (top of home + each Day): real-speed lines with no text, then the way in (slow, sound by sound) */
window.deDramaSlot=function(n,id){id=id||'dramaslot';var el=document.getElementById(id);if(!el)return;index().then(function(j){if(document.getElementById(id)!==el)return;
 if((j.days||[]).indexOf(n)<0)return;
 el.innerHTML='<div class="dhero"><div class="dhk">🎬 원어민 진짜 속도 드라마 · Real-speed drama</div><div class="dht">들리나요? <small>Can you catch it?</small></div>'+
  '<p class="dhs">Day '+n+' · 글자 없이, 미국 사람이 실제로 말하는 속도로 들어 보세요. · No text, real American speed.</p>'+
  '<button class="go dhplay">▶ 진짜 속도로 듣기 · Play</button>'+
  '<div class="dhafter" hidden><p class="dhq">어땠어요? 이 속도가 들리면 미국 사람 말이 들려요. · This is the goal.</p><a class="go dhsnd" href="#/drama/'+n+'/sound">🐢 다시 천천히 · 소리로 풀어 보기<small>Slowly, sound by sound</small></a></div>'+
  '<a class="dhall" href="#/drama/'+n+'">🎭 드라마 전체 보기 · Whole drama</a></div>';
 var b=el.querySelector('.dhplay');b.onclick=function(){b.disabled=true;b.textContent='🔊 듣는 중… · Playing…';hero(n,function(D){b.disabled=false;b.textContent='🔁 한 번 더 · Again';var a=el.querySelector('.dhafter');if(D&&D.card&&D.card.s&&!a.querySelector('.dhc')&&!(window.deHK&&!window.deHK.on())){var p=document.createElement('p');p.className='dhc';p.textContent='🔈 '+D.card.s;if(HKSP(D.card.s)){p.hidden=true;var hb=document.createElement('button');hb.className='nolink hkb';hb.textContent='🔤 한글 도움 · Sound help';hb.onclick=function(){p.hidden=!p.hidden;};a.insertBefore(hb,a.firstChild.nextSibling);a.insertBefore(p,hb.nextSibling);}else a.insertBefore(p,a.firstChild.nextSibling);}a.hidden=false;window.__heroDone=n;});};});};
function hero(n,cb){fetch('../drama/d'+('00'+n).slice(-3)+'.json').then(function(r){return r.json();}).then(function(D){var i=0,t0=Date.now();window.__heroLines=0;window.__heroSrc=[];
 (function nx(){if(i>=D.lines.length||(i>0&&Date.now()-t0>=10000))return cb(D);var L=D.lines[i++];window.__heroSrc.push(L.a+'d.mp3');play(L.a+'d.mp3',function(){window.__heroLines=i;if(stopQ)return cb(D);setTimeout(nx,250);});})();},function(){cb();});}
var A=null,stopQ=false;
function stop(){stopQ=true;if(A){try{A.pause();}catch(e){}A=null;}V0&&V0.querySelectorAll('.dl.on').forEach(function(x){x.classList.remove('on');});}
window.deDramaStop=stop;
var V0=null;
/* 2026-12-04: Hangul spelling of English sounds (e.g. 'want a → 워너') is hidden until a listen and sits behind 한글 도움; plain Korean explanations stay visible */
function HKSP(s){return /[A-Za-z][^→]*→\s*[가-힣]/.test(String(s||''));}
function play(src,cb){stopQ=false;try{window.stopAll&&window.stopAll();}catch(e){}if(A){try{A.pause();}catch(e){}}A=new Audio(src);A.onended=function(){cb&&cb(true);};A.onerror=function(){cb&&cb(false);};A.play().catch(function(){cb&&cb(false);});window.__dramaPlays=(window.__dramaPlays||0)+1;}
var SP=[{k:'d',ko:'🎬 빠르게',en:'미국인 실제 대화 · Real speed'},{k:'n',ko:'🙂 보통',en:'Natural'},{k:'s',ko:'🐢 천천히',en:'Slow'}];   /* order: fast (default) -> normal -> slow */
window.dramaScreen=function(V,n,back,mode){V0=V;stop();V.innerHTML='<p class="n2" style="padding:16px">불러오는 중… · Loading…</p>';
 Promise.all([index(),fetch('../drama/d'+('00'+n).slice(-3)+'.json').then(function(r){if(!r.ok)throw 0;return r.json();})]).then(function(r){render(V,r[1],r[0],back,mode);},function(){location.replace(back);});};
function render(V,D,I,back,mode){var sp=+(localStorage.getItem('de100dsp2')||0);if(!(sp>=0&&sp<3))sp=0;
 var h='<header class="atop"><a class="aback" href="'+back+'">← Day '+D.day+'</a><div class="k">🎭 우리 드라마 · Our mini-drama</div><h1>'+esc(D.title_ko)+'</h1><div class="sub">'+esc(D.title_en)+'</div></header>'+
  (D.card&&D.card.s?'<div class="card dtoday"><div class="dts"'+(HKSP(D.card.s)?' hidden':'')+'>🔈 '+esc(D.card.s)+'</div>'+(D.card.o?'<div class="dto">🧩 '+esc(D.card.o)+'</div>':'')+'</div>':'')+'<div class="card dsnd" id="dsnd" hidden></div>'+
  '<div class="card"><p class="n2">'+esc(D.setting_ko)+'</p><p class="n2">등장: '+D.cast.map(function(c){return esc(c.name)+(c.me?' (나)':'');}).join(', ')+'</p>'+
  '<div class="dsp" role="group" aria-label="속도 · Speed">'+SP.map(function(s,i){return '<button data-sp="'+i+'"'+(i===sp?' class="on"':'')+'>'+s.ko+'<small>'+s.en+'</small></button>';}).join('')+'</div>'+
  '<button id="dsbtn" class="go dsgo">👂 소리로 듣기 · 한 줄씩 풀어 보기<small>Sound listening, line by line</small></button><button id="dall" class="go">▶ 처음부터 듣기 · Play all</button><button id="dstop" class="big2" hidden>⏹ 멈춤 · Stop</button>'+
  '<div class="drp"><div class="n2">🎭 역할 연습 · Role-play — 내 역할을 고르면 상대 대사만 들리고, 내 차례에는 멈춰요. · Pick your part: the other part plays, your turn is a pause.</div>'+D.cast.map(function(c,i){return '<button class="big2 drpb" data-who="'+esc(c.name)+'">'+String.fromCharCode(65+i)+' · '+esc(c.name)+(c.me?' (나)':'')+'</button>';}).join('')+'</div>'+
  '<p class="n2 dnote">🔈 '+esc(I.note_ko||'소리 흉내 (대략)')+' · 「들리는 소리 → 원래 문장」</p></div>'+
  '<p class="n2 dcred">🎙 드라마 목소리: 합성 음성 Kokoro-82M (Apache-2.0, 미국 영어) · Synthetic voices: af_heart, af_bella, af_kore, af_nicole, af_sarah, af_aoede, af_nova, af_sky, am_michael, am_fenrir, am_puck</p>'+
  '<div class="card dlines">'+D.lines.map(function(L,i){return '<div class="dl'+(L.me?' me':'')+'" data-i="'+i+'"><div class="who">'+esc(L.who)+'</div>'+
   '<div class="en">'+esc(L.en)+'</div><div class="dh"><span class="hk">🔈 '+esc(L.hk)+'</span><div class="sp">'+esc(L.sp)+' → '+esc(L.en)+'</div>'+
   (L.red.length?'<div class="reds">'+L.red.map(function(x){return '<span class="red">'+esc(x.w)+' → <b>'+esc(x.h)+'</b> ('+esc(x.k)+')</span>';}).join('')+'</div>':'')+'</div>'+
   '<div class="ko n2">'+esc(L.ko)+'</div><button class="dplay" data-i="'+i+'" aria-label="듣기 · Play">▶</button></div>';}).join('')+'</div>'+
  (D.drill.length?'<div class="card ddrill"><h2>👂 들리는 대로 고르기 · What did they say?</h2><p class="n2">드라마 속도로 듣고 원래 문장을 골라요 · Listen at drama speed, pick the written words</p><div id="dq"></div></div>':'');
 V.innerHTML=h;var $=function(s){return V.querySelector(s);};
 function setSp(i){sp=i;localStorage.setItem('de100dsp2',i);V.querySelectorAll('.dsp button').forEach(function(b){b.classList.toggle('on',+b.dataset.sp===i);});V.querySelector('.dlines').classList.toggle('drama',i===0);}
 setSp(sp);
 V.querySelector('.dsp').onclick=function(e){var b=e.target.closest('button');if(b)setSp(+b.dataset.sp);};
 function line(i,cb){var L=D.lines[i];V.querySelectorAll('.dl.on').forEach(function(x){x.classList.remove('on');});var el=V.querySelector('.dl[data-i="'+i+'"]');el.classList.add('on');(window.deCenter||function(x){x.scrollIntoView({block:'center',behavior:'smooth'});})(el);
  play(L.a+SP[sp].k+'.mp3',function(ok){el.classList.remove('on');if(ok)heard(el);cb&&cb(ok);});}
  /* 한글 도움 (rule 2026-12-04): hidden first; a per-line button appears only after that line was heard; obeys the off setting; not Book-capped for dramas */
  function heard(el){if(el.classList.contains('heard'))return;el.classList.add('heard');if(window.deHK&&!window.deHK.on())return;var ts=V.querySelector('.dtoday .dts[hidden]');if(ts&&!V.querySelector('.dtoday .hkb')){var tb=document.createElement('button');tb.className='nolink hkb';tb.textContent='🔤 오늘의 소리 한글 도움 · Sound help';tb.onclick=function(){ts.hidden=!ts.hidden;};ts.parentNode.insertBefore(tb,ts);}var b=document.createElement('button');b.className='nolink hkb';b.textContent='🔤 한글 도움 · Sound help';b.onclick=function(){el.classList.toggle('hkon');};el.insertBefore(b,el.querySelector('.ko'));}
 V.querySelector('.dlines').onclick=function(e){var b=e.target.closest('.dplay');if(b){line(+b.dataset.i);}};
 $('#dall').onclick=function(){var i=0;$('#dall').hidden=true;$('#dstop').hidden=false;stopQ=false;
  (function nx(){if(stopQ||i>=D.lines.length){$('#dall').hidden=false;$('#dstop').hidden=true;window.__dramaAll=i;return;}var k=i++;line(k,function(){if(stopQ)return nx();setTimeout(nx,sp===0?(D.lines[k].gf||350):(D.lines[k].gap||600)*(sp===2?1.3:1));});})();};
 $('#dstop').onclick=function(){stop();$('#dall').hidden=false;$('#dstop').hidden=true;V.querySelectorAll('.dl.myturn').forEach(function(x){x.classList.remove('myturn');});};
 /* 🎭 A/B role-play (batch3 ticket #4): the learner's lines are a pause with the text; the other parts play at the chosen speed */
 V.querySelectorAll('.drpb').forEach(function(b){b.onclick=function(){var who=b.dataset.who,i=0;stop();stopQ=false;$('#dall').hidden=true;$('#dstop').hidden=false;window.__rpWho=who;window.__rpMine=0;
  (function nx(){if(stopQ||i>=D.lines.length){$('#dall').hidden=false;$('#dstop').hidden=true;V.querySelectorAll('.dl.myturn').forEach(function(x){x.classList.remove('myturn');});window.__rpDone=i;return;}
   var k=i++,L=D.lines[k];
   if(L.who===who){var el=V.querySelector('.dl[data-i="'+k+'"]');V.querySelectorAll('.dl.myturn').forEach(function(x){x.classList.remove('myturn');});el.classList.add('myturn');(window.deCenter||function(x){x.scrollIntoView({block:'center',behavior:'smooth'});})(el);window.__rpMine++;
    setTimeout(function(){el.classList.remove('myturn');nx();},1800+String(L.en||'').split(/\s+/).length*450);}
   else line(k,function(){if(stopQ)return nx();setTimeout(nx,350);});})();};});
 /* 소리로 듣기: per line ① just listen (fast x2, no text) ② see the sounds ③ slowly + meaning ④ fast again + the words */
 function lfBlank(en){en=String(en);var SW=/^(about|after|again|also|been|before|being|could|didn't|does|doesn't|don't|from|have|having|here|into|just|like|many|more|most|much|must|over|really|should|some|such|than|that|their|them|then|there|these|they|this|those|very|want|were|what|when|where|which|while|will|with|would|your|yours|you're|i'm|it's|that's|can't|won't|isn't|aren't)$/i,w=en.match(/[A-Za-z']+/g)||[],b='';w.forEach(function(x){if(x.length>=4&&x.indexOf("'")<0&&x.toLowerCase()===x&&!SW.test(x)&&x.length>b.length)b=x;});if(!b)w.forEach(function(x){if(x.length>=3&&x.indexOf("'")<0&&!SW.test(x)&&x.length>b.length)b=x;});if(!b)w.forEach(function(x){if(x.length>b.length)b=x;});var re=/[A-Za-z']+/g,m;while(b&&(m=re.exec(en))){if(m[0]===b)return en.slice(0,m.index)+'＿＿＿'+en.slice(m.index+b.length);}return en;}
 function snd(i,st){var box=$('#dsnd');box.hidden=false;var L=D.lines[i];window.__sndStep=i+':'+st;
  if(!L){box.innerHTML='<p class="big">🎉 끝까지 들었어요! · Done!</p><button class="go" id="dsx">처음부터 다시 · Again</button>';$('#dsx').onclick=function(){snd(0,1);};return;}
  var S={1:'① 그냥 들어 보기 · Just listen',2:'② 들리는 소리 보기 · See the sounds',3:'③ 천천히 듣기 · Slowly',4:'④ 다시 빠르게 + 문장 · Fast again + words'},body='';
  if(st===1)body='<p class="dsq">👂 들리나요? · Can you catch it?</p><p class="n2">글자 없이 세 번 들어요 (두 번째는 한 단어가 빈칸) · 3 times; the 2nd with one word missing</p><div class="dsq2" hidden></div>';
  if(st>=2)body+=(window.deHK&&!window.deHK.on()?'':'<button class="nolink hkb dshkb">🔤 한글 도움 · Sound help</button><div class="dshk" hidden>🔈 '+esc(L.hk)+'</div>')+((L.pts||[]).length?'<div class="spts">'+L.pts.map(function(x){return '<div class="spt"><b class="cat">'+esc(x.c)+'</b> '+esc(x.l)+(x.y?'<small>'+esc(x.y)+'</small>':'')+'</div>';}).join('')+'</div>':L.red.length?'<div class="reds">'+L.red.map(function(x){return '<span class="red">'+esc(x.w)+' → <b>'+esc(x.h)+'</b>'+(x.k?' <span class="rk">('+esc(x.k)+')</span>':'')+'</span>';}).join('')+'</div>':'');
  if(st>=3)body+=((L.ch||[]).length?'<div class="dch2" aria-label="영어 순서대로 · In English order">'+L.ch.map(function(c){return '<span class="chk"><b>'+esc(c.e)+'</b><small>'+esc(c.k)+'</small></span>';}).join('<span class="cha">→</span>')+'</div>':'')+'<div class="dsko n2">'+esc(L.kn||L.ko)+'</div>';
  if(st>=4)body+='<div class="dsen">'+esc(L.en)+'</div>';
  box.innerHTML='<div class="dsst">'+S[st]+'</div><div class="n2">'+(i+1)+' / '+D.lines.length+' · '+esc(L.who)+'</div>'+body+'<div class="dsrow"><button class="big2" id="dsre">🔁 다시 듣기 · Again</button><button class="go" id="dsnx">'+(st<4?'다음 단계 ▶ · Next step':'다음 줄 ▶ · Next line')+'</button></div>';
  var hb=box.querySelector('.dshkb');box.classList.remove('hkon');if(hb)hb.onclick=function(){var x=box.querySelector('.dshk');if(x)x.hidden=!x.hidden;box.classList.toggle('hkon');};
  var k=st===3?'s':'d',tw=st===1?2:0,q2=box.querySelector('.dsq2');var go=function(){play(L.a+k+'.mp3',function(ok){if(tw&&ok){tw--;if(q2){q2.hidden=tw!==1;if(tw===1)q2.textContent=lfBlank(L.en);}window.__sndPlays=(window.__sndPlays||0)+1;setTimeout(go,500);}});};go();
  $('#dsre').onclick=function(){tw=0;if(q2)q2.hidden=true;play(L.a+k+'.mp3');};$('#dsnx').onclick=function(){snd(st<4?i:i+1,st<4?st+1:1);};
  box.scrollIntoView({block:'start'});}
 $('#dsbtn').onclick=function(){snd(0,1);};
 if(mode==='sound')snd(0,1);
 if(!D.drill.length)return;var qi=0,score=0;
 function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
 function q(){var box=$('#dq');if(qi>=D.drill.length){box.innerHTML='<p class="big">🎉 '+score+' / '+D.drill.length+'</p><button class="big2" id="dqr">🔁 다시 하기 · Again</button>';$('#dqr').onclick=function(){qi=0;score=0;q();};window.__dramaScore=score;return;}
  var Q=D.drill[qi],L=D.lines.filter(function(x){return x.n===Q.line;})[0];
  box.innerHTML='<div class="n2">'+(qi+1)+' / '+D.drill.length+'</div><button class="big2" id="dqp">🔊 드라마 속도로 듣기 · Listen</button><div class="dqt">'+esc(Q.prompt)+'</div>'+
   shuffle(Q.ch).map(function(c){return '<button class="dch" data-c="'+esc(c)+'">'+esc(c)+'</button>';}).join('')+'<div id="dqf" class="n2"></div>';
  var pl=function(){if(L)play(L.a+'d.mp3');};$('#dqp').onclick=pl;pl();
  box.querySelectorAll('.dch').forEach(function(b){b.onclick=function(){if(box.dataset.done==='1')return;box.dataset.done='1';var ok=b.dataset.c===Q.ans;if(ok)score++;
   b.classList.add(ok?'ok':'no');box.querySelectorAll('.dch').forEach(function(x){if(x.dataset.c===Q.ans)x.classList.add('ok');});
   $('#dqf').innerHTML=(ok?'⭕ 맞았어요! · Correct! ':'❌ 정답 · Answer: <b>'+esc(Q.ans)+'</b> ')+'<br>🔈 '+esc(Q.heard)+(Q.k&&!(window.deHK&&!window.deHK.on())?' <button class="nolink hkb dqhk">🔤 한글 도움 · Sound help</button><span class="rk2" hidden>('+esc(Q.k)+')</span>':'')+'<br><button class="go" id="dqn">다음 · Next ▶</button>';var qh=box.querySelector('.dqhk');if(qh)qh.onclick=function(){var r=box.querySelector('.rk2');r.hidden=!r.hidden;};
   $('#dqn').onclick=function(){box.dataset.done='';qi++;q();};};});}
 q();}
})();
