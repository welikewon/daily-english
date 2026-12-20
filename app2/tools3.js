/* app 2 · more tools from the book-1 app, fed with book-2 Days:
   🎧 듣기 루프 (#/loop) · ⏱ 먼저 맞혀 보기 (#/guess/N) · 🧪 시험 보기 (#/test/N) · 👂 들리는 대로 고르기 (#/hear/N) ·
   🎭 역할 바꿔 말하기 (#/role/N) · 🎙 말하기 점검 (#/check/0 시작, #/check/1 끝) · ⬇ 내려받기 (#/offline).
   Uses WE2T.play / WE2T.stop from tools2.js. Phone-only keys: we2_loop, we2_test, we2_ck, we2_hear; recordings in IndexedDB we2rec. */
(function(){
var W=window.WE2||{days:{}};
function $(s,r){return (r||document).querySelector(s);}function $$(s,r){return [].slice.call((r||document).querySelectorAll(s));}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function ld(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v;}catch(e){return d;}}function sv(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
function dstr(d){return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2);}
function today(){return dstr(new Date());}
function days(){return Object.keys(W.days||{}).map(Number).sort(function(a,b){return a-b;});}
function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
function P(){return window.WE2T;}
function play(src,en,r,cb){P().play(src,en,r,cb);}function stop(){P().stop();}
function tok(){return P().seq();}
function card(h){return '<div class="card">'+h+'</div>';}
function dayNav(V,n,base){var L=days(),i=L.indexOf(n);return card('<div class="tog">'+(i>0?'<a class="btn" href="#/'+base+'/'+L[i-1]+'">‹ Day '+L[i-1]+'</a>':'')+(i<L.length-1?'<a class="btn" href="#/'+base+'/'+L[i+1]+'">Day '+L[i+1]+' ›</a>':'')+'</div>');}
function addNote(en,ko,from,a){var N=ld('we2_notes',[]);if(N.some(function(x){return x.en===en;}))return;N.push({en:en,ko:ko||'',from:from||'',added:today(),a:a||''});sv('we2_notes',N);}
/* ---------- 🎧 듣기 루프: today's Day + earlier Days (1·3·7·14·30 days ago) + ⭐ notes; 4 rounds, less text each time ---------- */
var LP=[{ko:'1. 한국어 + 영어 보며 천천히',txt:2,r:0.8,x:1},{ko:'2. 영어만 보며 두 번',txt:1,r:1,x:2},{ko:'3. 글자 없이 소리만',txt:0,r:1,x:1},{ko:'4. 글자 없이 조금 빠르게',txt:0,r:1.15,x:1}];
function loopItems(n){var p=ld('we2_prog',{}),out=[],seen={};
 function add(id,k,kind){var D=W.days[id];if(!D)return;(D.sentences||[]).slice(0,k).forEach(function(s){if(seen[s.en])return;seen[s.en]=1;out.push({day:id,en:s.en,ko:s.ko,a:s.a,kind:kind});});}
 add(n,4,'today');var sp=[];
 [1,3,7,14,30].forEach(function(k){var dt=new Date();dt.setDate(dt.getDate()-k);var key=dstr(dt);Object.keys(p).forEach(function(id){var dd=p[id]||{};if(Object.keys(dd).some(function(s){return dd[s]===key;})&&+id!==n&&sp.indexOf(+id)<0)sp.push(+id);});});
 if(!sp.length)[n-1,n-2].forEach(function(id){if(W.days[id])sp.push(id);});
 var n0=out.length;sp.forEach(function(id){if(out.length-n0<8)add(id,2,'spaced');});
 ld('we2_notes',[]).slice(-3).forEach(function(x){if(x&&x.en&&!seen[x.en]){seen[x.en]=1;out.push({day:0,en:x.en,ko:x.ko||'',a:x.a||'',kind:'saved'});}});
 return out;}
function loopScr(V,ui){var n=P().curDay(),L=loopItems(n),s0=ld('we2_loop',{});if(s0.date!==today())s0={};ui.top('🎧 듣기 루프','#/');ui.nav('home');
 var nT=L.filter(function(x){return x.kind==='today';}).length,nS=L.filter(function(x){return x.kind==='spaced';}).length,nM=L.length-nT-nS;
 V.innerHTML=card('<h1>🎧 매일 듣기 루프</h1><p class="sub">오늘 문장 '+nT+' · 지난 Day 다시 '+nS+(nM?' · ⭐ 노트 '+nM:'')+' — 4번 돌며 글자를 점점 줄여요. 화면을 꺼도 들려요. 운전 중에는 화면을 보지 마세요.</p>'+
  '<div class="lpp2">'+LP.map(function(x,k){return '<span data-k="'+k+'">'+esc(x.ko)+'</span>';}).join('')+'</div>')+
  '<div class="card lpcard2"><p class="sub" id="lpst"></p><div class="ko" id="lpko"></div><div class="en big" id="lpen"></div><p class="sub" id="lphid" hidden>👂 소리에 집중</p></div>'+
  card('<div class="tog">'+(s0.p!=null&&!s0.done?'<button type="button" class="btn lpgo" data-r="1">▶ 이어 듣기 ('+(s0.p+1)+'/4)</button><button type="button" class="btn lpgo" data-r="0">🔁 처음부터</button>':'<button type="button" class="btn lpgo" data-r="0">▶ 시작</button>')+'<button type="button" class="btn" id="lpstop">■ 멈추기</button></div>')+
  '<div class="card" id="lpl">'+L.map(function(x,i){return '<div class="line" data-i="'+i+'"><div class="en">'+esc(x.en)+'</div><div class="ko">'+esc(x.ko)+' · '+(x.kind==='saved'?'⭐ 노트':x.kind==='today'?'오늘':'Day '+x.day)+'</div></div>';}).join('')+'</div>';
 window.__loopN=L.length;
 function show(k,i){var x=L[i],Q=LP[k];$$('.lpp2 span').forEach(function(e){e.classList.toggle('now',+e.dataset.k===k);});$$('#lpl .line').forEach(function(e){e.classList.toggle('now',+e.dataset.i===i);});
  $('#lpst').textContent=Q.ko+' — '+(i+1)+' / '+L.length;$('#lpko').textContent=Q.txt>=2?x.ko:'';$('#lpen').textContent=Q.txt>=1?x.en:'';$('#lphid').hidden=Q.txt>0;$('#lpl').hidden=Q.txt===0;}
 function run(k,i,my){if(my!==tok())return;if(i>=L.length){k++;i=0;}
  if(k>=LP.length){sv('we2_loop',{date:today(),done:1});$('#lpst').textContent='✓ 오늘 루프 끝!';$('#lpko').textContent='';$('#lpen').textContent='';$('#lphid').hidden=true;$('#lpl').hidden=false;window.__loopDone=1;return;}
  sv('we2_loop',{date:today(),p:k,i:i});show(k,i);var x=L[i],Q=LP[k],rep=0;
  (function one(){if(my!==tok())return;window.__loopLog=(window.__loopLog||[]).concat([[k,i,Q.r,Q.txt]]);play(x.a,x.en,Q.r,function(){if(my!==tok())return;rep++;if(rep<Q.x){setTimeout(one,700);return;}setTimeout(function(){run(k,i+1,my);},900);});})();}
 $$('.lpgo').forEach(function(b){b.onclick=function(){stop();var my=tok(),r=b.dataset.r==='1';if(!L.length)return;run(r?s0.p:0,r?s0.i:0,my);};});
 $('#lpstop').onclick=function(){stop();};
 if(!L.length)$('#lpst').textContent='먼저 오늘의 Day를 시작해 보세요.';return true;}
/* ---------- ⏱ 먼저 맞혀 보기: drama-speed line → pick the meaning in 10 s ---------- */
function guessScr(V,n,ui){var D=W.days[n];if(!D||!D.drama)return false;ui.top('Day '+n+' · 먼저 맞혀 보기','#/');ui.nav('home');
 var L=(D.drama.lines||[]).filter(function(x){return x.d&&x.ko;}),Q=shuf(L).slice(0,5),qi=0,score=0,tm=null;
 if(L.length<3){V.innerHTML=card('<h1>⏱ 먼저 맞혀 보기</h1><p class="sub">이 Day는 아직 드라마 소리가 없어요.</p>')+dayNav(V,n,'guess');return true;}
 function ask(){clearInterval(tm);if(qi>=Q.length){V.innerHTML=card('<h1>⏱ 먼저 맞혀 보기</h1><p class="big">'+score+' / '+Q.length+'</p><button type="button" class="btn" id="gagain">🔁 다시 하기</button>')+dayNav(V,n,'guess');$('#gagain').onclick=function(){Q=shuf(L).slice(0,5);qi=0;score=0;ask();};window.__gScore=score;return;}
  var x=Q[qi],opts=shuf([x].concat(shuf(L.filter(function(y){return y!==x&&y.ko!==x.ko;})).slice(0,2))),done=false;
  V.innerHTML=card('<p class="sub">'+(qi+1)+' / '+Q.length+' · 드라마 속도로 듣고, 10초 안에 뜻을 고르세요.</p><h1>⏱ 먼저 맞혀 보기</h1><button type="button" class="btn" id="gplay">🔊 듣기</button><p class="big" id="gt"></p><div class="gopts">'+opts.map(function(o){return '<button type="button" class="btn gopt" data-ok="'+(o===x?1:0)+'" disabled>'+esc(o.ko)+'</button>';}).join('')+'</div><div id="gres"></div>');
  function reveal(b){if(done)return;done=true;clearInterval(tm);var ok=!!b&&b.dataset.ok==='1';if(ok)score++;$$('.gopt').forEach(function(o){o.disabled=true;o.classList.add(o.dataset.ok==='1'?'right':'dim');});if(b&&!ok)b.classList.add('wrong');
   $('#gres').innerHTML='<p class="sub">'+(ok?'⭕ 맞아요!':b?'❌ 아쉬워요':'⏱ 시간 끝')+'</p><div class="en">'+esc(x.who+': '+x.en)+'</div><div class="ko">'+esc(x.ko)+'</div><div class="tog"><button type="button" class="btn" id="gslow">🐢 천천히</button><button type="button" class="btn" id="gnx">다음 ▶</button></div>';
   $('#gslow').onclick=function(){stop();play(x.s||x.d,x.en,x.s?1:0.8);};$('#gnx').onclick=function(){stop();qi++;ask();};}
  $('#gplay').onclick=function(){if(done)return;stop();play(x.d,x.en,1,function(){if(done)return;$$('.gopt').forEach(function(o){o.disabled=false;});if(tm)return;var t=10;$('#gt').textContent='⏱ '+t;tm=setInterval(function(){t--;if(!$('#gt')){clearInterval(tm);return;}$('#gt').textContent='⏱ '+t;if(t<=0)reveal(null);},1000);});};
  $$('.gopt').forEach(function(b){b.onclick=function(){reveal(b);};});}
 ask();return true;}
/* ---------- 🧪 시험 보기: 6 questions, no hints — listen → meaning (sentences) and tap the English in order (drama chunks) ---------- */
function testScr(V,n,ui){var D=W.days[n];if(!D||!(D.sentences||[]).length)return false;ui.top('Day '+n+' · 시험 보기','#/');ui.nav('home');
 var S=D.sentences,C=((D.drama||{}).lines||[]).filter(function(x){return (x.ch||[]).length>=3&&x.d;});
 var Q=[],sl=shuf(S),cl=shuf(C);for(var k=0;k<6;k++){if(k%2===1&&cl.length)Q.push({t:'order',x:cl.shift()});else if(sl.length)Q.push({t:'listen',x:sl.shift()});}
 var qi=0,score=0,miss=[];window.__tsQ=Q.map(function(q){return q.t;});
 function head(){return '<p class="sub">힌트 없이 풀어요 · '+(qi+1)+' / '+Q.length+'</p>';}
 function next(ok,q){if(ok)score++;else miss.push(q);qi++;if(qi>=Q.length)end();else ask();}
 function ask(){var q=Q[qi],x=q.x;
  if(q.t==='listen'){var opts=shuf([x].concat(shuf(S.filter(function(y){return y!==x;})).slice(0,2)));
   V.innerHTML=card(head()+'<h1>👂 듣고 뜻을 고르세요</h1><button type="button" class="btn" id="tplay">🔊 듣기</button><div class="gopts">'+opts.map(function(o){return '<button type="button" class="btn topt" data-ok="'+(o===x?1:0)+'">'+esc(o.ko)+'</button>';}).join('')+'</div><div id="tres"></div>');
   var pl=function(){stop();play(x.a,x.en);};$('#tplay').onclick=pl;pl();
   $$('.topt').forEach(function(b){b.onclick=function(){if($('#tres').innerHTML)return;var ok=b.dataset.ok==='1';$$('.topt').forEach(function(o){o.classList.add(o.dataset.ok==='1'?'right':'dim');});if(!ok)b.classList.add('wrong');
    $('#tres').innerHTML='<div class="en">'+esc(x.en)+'</div><button type="button" class="btn" id="tnx">'+(ok?'⭕ 맞아요!':'❌ 다시 봐요')+' · 다음 ▶</button>';$('#tnx').onclick=function(){stop();next(ok,q);};};});}
  else{var bl=x.ch.map(function(c){return c.e;}),got=[];
   V.innerHTML=card(head()+'<h1>🧩 영어 순서대로 누르세요</h1><div class="ko big">'+esc(x.ko)+'</div><div class="tsline2"></div><div class="tchips">'+shuf(bl.map(function(t,k){return {t:t,k:k};})).map(function(o){return '<button type="button" class="btn sm tchip" data-k="'+o.k+'">'+esc(o.t)+'</button>';}).join(' ')+'</div><div id="tres"></div>');
   $$('.tchip').forEach(function(c){c.onclick=function(){if(c.disabled)return;c.disabled=true;got.push(+c.dataset.k);$('.tsline2').insertAdjacentHTML('beforeend','<span>'+esc(c.textContent)+'</span> ');
    if(got.length===bl.length){var ok=got.every(function(k,ix){return k===ix||bl[k]===bl[ix];});
     $('#tres').innerHTML='<div class="en">'+(ok?'⭕ ':'❌ ')+esc(x.en)+'</div><button type="button" class="btn" id="tnx">다음 ▶</button>';stop();play(x.n_||x.d,x.en);$('#tnx').onclick=function(){stop();next(ok,q);};}};});}}
 function end(){var b=ld('we2_test',{});if(!(b[n]>=score))b[n]=score;sv('we2_test',b);window.__tsScore=score;
  V.innerHTML=card('<h1>🧪 시험 결과</h1><p class="big">'+score+' / '+Q.length+'</p><p class="sub">최고 점수: '+b[n]+' / '+Q.length+'</p>'+(miss.length?'<h2>다시 볼 문장</h2>'+miss.map(function(q){return '<div class="line"><div class="en">'+esc(q.x.en)+'</div><div class="ko">'+esc(q.x.ko)+'</div></div>';}).join('')+'<button type="button" class="btn" id="tmiss">⭐ 모두 노트에 넣기</button>':'<p class="sub">다 맞았어요!</p>')+'<button type="button" class="btn" id="tagain">🔁 다시 보기</button>')+dayNav(V,n,'test');
  if($('#tmiss'))$('#tmiss').onclick=function(){miss.forEach(function(q){addNote(q.x.en,q.x.ko,'Day '+n+' 시험',q.x.a||q.x.n_||'');});this.textContent='⭐ 넣었어요';this.disabled=true;};
  $('#tagain').onclick=function(){testScr(V,n,ui);};}
 ask();return true;}
/* every written word in the book's drama sound marks → all the ways it is shown as heard (Korean k, spelling h) */
var SKB=null;function soundBook(){if(SKB)return SKB;SKB={};Object.keys(W.days||{}).forEach(function(n){(((W.days[n]||{}).drama||{}).lines||[]).forEach(function(l){(l.red||[]).forEach(function(r){if(!r.w)return;var w=r.w.toLowerCase(),o=SKB[w]||(SKB[w]={k:{},h:{}});if(r.k)o.k[r.k]=1;if(r.h)o.h[String(r.h).toLowerCase()]=1;});});});return SKB;}
/* ---------- 👂 들리는 대로 고르기: a drama line at drama speed → which written words made the sound you heard? ---------- */
function hearScr(V,n,ui){var D=W.days[n];if(!D||!D.drama)return false;ui.top('Day '+n+' · 들리는 대로 고르기','#/');ui.nav('home');
 var items=[];(D.drama.lines||[]).forEach(function(l){(l.red||[]).forEach(function(r){if(r.w&&r.k&&l.d)items.push({l:l,r:r});});});
if(items.length<3){V.innerHTML=card('<h1>👂 들리는 대로 고르기</h1><p class="sub">이 Day는 아직 드라마 소리가 없어요.</p>')+dayNav(V,n,'hear');return true;}
 var Q=shuf(items).slice(0,6),qi=0,score=0;
 /* wrong choices: other words of the Day that do not sound like the answer (same Korean hearing or same heard spelling = also right, so left out) */
 var SK=soundBook();   /* the same words are marked a little differently on some Days (e.g. you = 「야」 or 「여」), so the whole book is checked */
 function same(a,b){var wa=a.r.w.toLowerCase(),wb=b.r.w.toLowerCase(),ha=String(a.r.h).toLowerCase(),hb=String(b.r.h).toLowerCase(),A=SK[wa]||{k:{},h:{}},Bk=SK[wb]||{k:{},h:{}};
  return wa===wb||a.r.k===b.r.k||ha===hb||!!Bk.k[a.r.k]||!!A.k[b.r.k]||!!Bk.h[ha]||!!A.h[hb];}
 function ask(){if(qi>=Q.length){var b=ld('we2_hear',{});if(!(b[n]>=score))b[n]=score;sv('we2_hear',b);window.__hearScore=score;V.innerHTML=card('<h1>👂 들리는 대로 고르기</h1><p class="big">'+score+' / '+Q.length+'</p><button type="button" class="btn" id="hagain">🔁 다시 하기</button>')+dayNav(V,n,'hear');$('#hagain').onclick=function(){Q=shuf(items).slice(0,6);qi=0;score=0;ask();};return;}
  var x=Q[qi],seen={},others=[];shuf(items).forEach(function(y){var w=y.r.w;if(others.length>=2||same(x,y)||seen[w.toLowerCase()]||others.some(function(o){return same(o,y);}))return;seen[w.toLowerCase()]=1;others.push(y);});others=others.map(function(y){return y.r.w;});var opts=shuf([x.r.w].concat(others)),done=false;
  V.innerHTML=card('<p class="sub">'+(qi+1)+' / '+Q.length+'</p><h1>👂 들리는 대로 고르기</h1><button type="button" class="btn" id="hplay">🔊 드라마 속도로 듣기</button><p class="big">「'+esc(x.r.k)+'」처럼 들린 말은?</p><div class="gopts">'+opts.map(function(o){return '<button type="button" class="btn hopt" data-ok="'+(o===x.r.w?1:0)+'">'+esc(o)+'</button>';}).join('')+'</div><div id="hres"></div>');
  var pl=function(){stop();play(x.l.d,x.l.en);};$('#hplay').onclick=pl;pl();
  $$('.hopt').forEach(function(b){b.onclick=function(){if(done)return;done=true;var ok=b.dataset.ok==='1';if(ok)score++;$$('.hopt').forEach(function(o){o.classList.add(o.dataset.ok==='1'?'right':'dim');});if(!ok)b.classList.add('wrong');
   $('#hres').innerHTML='<p class="sub">'+(ok?'⭕ 맞아요!':'❌ 정답: <b>'+esc(x.r.w)+'</b>')+'</p><p>🔈 '+esc(x.r.h)+' ('+esc(x.r.k)+')</p><div class="en">'+esc(x.l.en)+'</div><div class="ko">'+esc(x.l.ko)+'</div><div class="tog"><button type="button" class="btn" id="hslow">🐢 천천히</button><button type="button" class="btn" id="hnx">다음 ▶</button></div>';
   $('#hslow').onclick=function(){stop();play(x.l.s||x.l.d,x.l.en,x.l.s?1:0.8);};$('#hnx').onclick=function(){stop();qi++;ask();};};});}
 ask();return true;}
/* ---------- recording (IndexedDB we2rec) ---------- */
var RC={};
function idb(){return new Promise(function(res,rej){var r=indexedDB.open('we2rec',1);r.onupgradeneeded=function(){r.result.createObjectStore('r');};r.onsuccess=function(){res(r.result);};r.onerror=function(){rej(r.error);};});}
function idbPut(k,v){return idb().then(function(db){return new Promise(function(res){var t=db.transaction('r','readwrite');t.objectStore('r').put(v,k);t.oncomplete=function(){db.close();res(true);};t.onerror=function(){db.close();res(false);};});}).catch(function(){return false;});}
function idbGet(k){return idb().then(function(db){return new Promise(function(res){var q=db.transaction('r').objectStore('r').get(k);q.onsuccess=function(){var v=q.result||null;db.close();res(v);};q.onerror=function(){db.close();res(null);};});}).catch(function(){return null;});}
function recBtn(b,max,done){var on=false,lab=b.textContent;b.onclick=function(){if(on){if(RC.mr&&RC.mr.state==='recording')RC.mr.stop();return;}
 if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia||!window.MediaRecorder){done(null,'norec');return;}stop();on=true;b.textContent='■ 녹음 끝';
 navigator.mediaDevices.getUserMedia({audio:true}).then(function(st){var ch=[],mr=new MediaRecorder(st);RC.mr=mr;mr.ondataavailable=function(e){if(e.data&&e.data.size)ch.push(e.data);};
  mr.onstop=function(){st.getTracks().forEach(function(t){t.stop();});clearTimeout(RC.t);RC.mr=null;on=false;b.textContent=lab;done(new Blob(ch,{type:mr.mimeType||'audio/mp4'}));};mr.start();RC.t=setTimeout(function(){if(mr.state==='recording')mr.stop();},max);},
  function(){on=false;b.textContent=lab;done(null,'denied');});};}
var NOREC='녹음이 안 되면 소리 내어 말한 뒤 원어민 소리를 들어 보세요.';
/* ---------- 🎭 역할 바꿔 말하기: the app plays the other part; you say your part (🎤 녹음 → 내 목소리 → 원어민) ---------- */
function roleScr(V,n,ui){var D=W.days[n],G=D&&D.dialogue;if(!G||!(G.lines||[]).length)return false;ui.top('Day '+n+' · 역할 바꿔 말하기','#/');ui.nav('home');
 var who=[];G.lines.forEach(function(l){if(who.indexOf(l.who)<0)who.push(l.who);});
 V.innerHTML=card('<h1>🎭 역할 바꿔 말하기</h1><p class="sub">'+esc(G.setting||'')+' — 내가 말할 역할을 고르세요. 다른 역할은 앱이 들려 줘요.</p><div class="tog">'+who.map(function(w){return '<button type="button" class="btn rwho" data-w="'+esc(w)+'">'+esc(w)+' 역할</button>';}).join('')+'</div>')+'<div id="rl"></div>';
 $$('.rwho').forEach(function(b){b.onclick=function(){$$('.rwho').forEach(function(x){x.setAttribute('aria-pressed',String(x===b));});go(b.dataset.w);};});
 function go(me){var i=0;stop();var my=tok();
  function step(){if(my!==tok()&&i>0)return;if(i>=G.lines.length){$('#rl').innerHTML=card('<p class="big">🎉 끝! 다른 역할로도 해 보세요.</p>')+dayNav(V,n,'role');window.__roleDone=me;return;}
   var l=G.lines[i];
   if(l.who!==me){$('#rl').innerHTML=card('<p class="sub">'+(i+1)+' / '+G.lines.length+' · 🔊 '+esc(l.who)+'</p><div class="en">'+esc(l.en)+'</div><div class="ko">'+esc(l.ko)+'</div>');my=tok();play(l.a,l.en,null,function(){if(my!==tok())return;i++;setTimeout(step,500);});return;}
   var mine=null;$('#rl').innerHTML=card('<p class="sub">'+(i+1)+' / '+G.lines.length+' · 🗣 내 차례 ('+esc(me)+')</p><div class="ko big">'+esc(l.ko)+'</div><button type="button" class="btn" id="rsee">👀 영어 보기</button><div class="en" id="ren" hidden>'+esc(l.en)+'</div>'+
    '<div class="tog"><button type="button" class="btn" id="rrec">🎤 녹음</button><button type="button" class="btn" id="rcmp" hidden>▶ 내 목소리 → 원어민</button><button type="button" class="btn" id="rnat">🔊 원어민</button></div><p class="sub" id="rst"></p><button type="button" class="btn" id="rnx">다음 ▶</button>');
   $('#rsee').onclick=function(){$('#ren').hidden=false;};$('#rnat').onclick=function(){stop();play(l.a,l.en);};
   recBtn($('#rrec'),15000,function(b,err){if(err||!b||!b.size){$('#rst').textContent=NOREC;return;}mine=URL.createObjectURL(b);$('#rcmp').hidden=false;});
   $('#rcmp').onclick=function(){if(!mine)return;stop();play(mine,'',1,function(){setTimeout(function(){play(l.a,l.en);},500);});};
   $('#rnx').onclick=function(){stop();my=tok();i++;step();};}
  step();}
 return true;}
/* ---------- 🎙 말하기 점검: the same 6 sentences at the start (0) and the end (1) of book 2; the end screen plays the start recording ---------- */
function ckList(){var L=days(),pick=[L[0],L[6],L[13],L[20],L[27],L[L.length-1]],out=[];pick.forEach(function(n){var D=W.days[n];if(D&&D.sentences&&D.sentences[0])out.push({n:n,en:D.sentences[0].en,ko:D.sentences[0].ko,a:D.sentences[0].a});});return out;}
function checkScr(V,k,ui){var C=ckList();if(!C.length)return false;ui.top(k?'2권 끝 점검':'2권 시작 점검','#/');ui.nav('home');var i=0;
 function show(){if(i>=C.length){var s=ld('we2_ck',{});s[k]=today();sv('we2_ck',s);V.innerHTML=card('<h1>✓ 점검 끝</h1><p class="sub">'+(k?'처음 녹음과 비교해 보셨나요? 2권을 끝까지 하셨어요!':'녹음은 이 휴대폰에만 저장돼요. 2권 끝에서 같은 문장으로 다시 녹음해 비교해요.')+'</p><a class="btn" href="#/">홈으로</a>');window.__ckDone=k;return;}
  var it=C[i],mine=null,key='ck'+k+'_'+i;
  V.innerHTML=(i===0?card('<p class="sub">🔒 녹음은 이 휴대폰에만 저장되고 어디에도 보내지 않아요.</p><button type="button" class="btn sm" id="cdel">🗑 내 녹음 모두 지우기</button>'):'')+card('<p class="sub">'+(i+1)+' / '+C.length+' · 한국어를 보고 영어로 말해 보세요.</p><div class="ko big">'+esc(it.ko)+'</div><div class="tog"><button type="button" class="btn" id="crec">🎤 녹음하기</button><button type="button" class="btn" id="cmine" hidden>▶ 내 목소리 → 원어민</button>'+(k?'<button type="button" class="btn" id="cold" hidden>▶ 시작 때 내 목소리</button>':'')+'</div><button type="button" class="btn" id="csee">👀 영어 보기</button><div class="en" id="cen" hidden>'+esc(it.en)+'</div><p class="sub" id="cst"></p><button type="button" class="btn" id="cnx">'+(i===C.length-1?'점검 끝 ✓':'다음 ▶')+'</button>');
  recBtn($('#crec'),20000,function(b,err){if(err||!b||!b.size){$('#cst').textContent=NOREC;return;}mine=URL.createObjectURL(b);$('#cmine').hidden=false;idbPut(key,b).then(function(ok){window.__ckSaved=ok;});});
  $('#cmine').onclick=function(){if(!mine)return;stop();play(mine,'',1,function(){setTimeout(function(){play(it.a,it.en);},500);});};
  $('#csee').onclick=function(){$('#cen').hidden=false;stop();play(it.a,it.en);};
  if(k)idbGet('ck0_'+i).then(function(b){var o=$('#cold');if(b&&o){o.hidden=false;o.onclick=function(){stop();play(URL.createObjectURL(b),'',1);};}});
  $('#cnx').onclick=function(){stop();i++;show();window.scrollTo(0,0);};
  if($('#cdel'))$('#cdel').onclick=function(){if(!confirm('말하기 점검 녹음을 모두 지울까요?'))return;var b=this;try{var q=indexedDB.deleteDatabase('we2rec');q.onsuccess=q.onerror=q.onblocked=function(){sv('we2_ck',{});b.textContent='✓ 지웠어요';b.disabled=true;window.__recDeleted=1;};}catch(e){}};}
 show();return true;}
/* ---------- ⬇ 내려받기: each Day's sound files into its own cache (we2-day-NNN); sw.js answers sound from these caches ---------- */
function cname(n){return 'we2-day-'+('00'+n).slice(-3);}
function urls(n){var s=JSON.stringify(W.days[n]||{}),m=s.match(/"\.\.\/audio\/[^"]+?\.mp3"/g)||[],seen={},out=[];m.forEach(function(x){var u=new URL(x.slice(1,-1),location.href).href;if(!seen[u]){seen[u]=1;out.push(u);}});return out;}
/* how many of the Day's sound files are in its cache: {got, all}; 「받음」 only when got === all */
function state(n){var u=urls(n);if(!window.caches)return Promise.resolve({got:0,all:u.length,any:false});return caches.has(cname(n)).then(function(h){if(!h)return {got:0,all:u.length,any:false};return caches.open(cname(n)).then(function(c){return Promise.all(u.map(function(x){return c.match(x).then(function(r){return r?1:0;});}));}).then(function(a){return {got:a.reduce(function(s,v){return s+v;},0),all:u.length,any:true};});});}
function download(n,cb){var u=urls(n),i=0,fail=0;if(!window.caches){cb('이 브라우저는 내려받기를 지원하지 않아요.');return Promise.resolve(false);}
 return caches.open(cname(n)).then(function(c){function next(){if(i>=u.length)return Promise.resolve();var x=u[i++];return c.match(x).then(function(h){if(h)return;return fetch(x).then(function(r){if(!r.ok)throw 0;return c.put(x,r);});}).catch(function(){fail++;}).then(function(){cb(Math.round(100*i/u.length)+'%');return next();});}return next();})
  .then(function(){if(fail){cb('일부 파일을 받지 못했어요 ('+fail+'개). 인터넷 연결을 확인하고 다시 눌러 주세요.');return false;}cb('✓ 받음');return true;});}
function offScr(V,ui){ui.top('⬇ 내려받기','#/more');ui.nav('more');var L=days(),c=P().curDay();
 V.innerHTML=card('<h1>⬇ 소리 내려받기</h1><p class="sub">와이파이에서 받아 두면 인터넷 없이도 들을 수 있어요. Day 하나에 약 5MB예요.</p><button type="button" class="btn" id="dl7">⬇ 이번 주 7일 받기 (Day '+c+'부터)</button><p class="sub" id="ust"></p>')+
  '<div class="card" id="dls">'+L.map(function(n){return '<div class="line dlr" data-n="'+n+'"><b>Day '+n+'</b> '+esc((W.days[n]||{}).title||'')+' <span class="sub dst"></span> <button type="button" class="btn sm dget">⬇ 받기</button> <button type="button" class="btn sm ddel" hidden>🗑 지우기</button></div>';}).join('')+'</div>';
 function mark(n,keep){var r=$('.dlr[data-n="'+n+'"]');if(!r)return Promise.resolve();return state(n).then(function(s){var full=s.all>0&&s.got===s.all;if(!keep)r.querySelector('.dst').textContent=full?'✓ 받음':s.got?'일부만 받음 ('+s.got+'/'+s.all+')':'';r.querySelector('.dget').textContent=full?'⬇ 받기':s.got?'⬇ 다시 받기':'⬇ 받기';r.querySelector('.ddel').hidden=!s.any;r.dataset.full=full?'1':'';});}
 function usage(){if(navigator.storage&&navigator.storage.estimate)navigator.storage.estimate().then(function(e){$('#ust').textContent='이 사이트(1권·2권 앱)가 휴대폰에 저장한 양: 약 '+(e.usage/1e6).toFixed(1)+' MB';});}
 L.forEach(function(n){mark(n);});usage();
 $$('.dget').forEach(function(b){b.onclick=function(){var n=+b.closest('.dlr').dataset.n,st=b.closest('.dlr').querySelector('.dst');b.disabled=true;download(n,function(t){st.textContent=t;}).then(function(ok){b.disabled=false;mark(n,!ok);usage();window.__dlOk=ok;});};});
 $$('.ddel').forEach(function(b){b.onclick=function(){var n=+b.closest('.dlr').dataset.n;caches.delete(cname(n)).then(function(){mark(n);usage();});};});
 $('#dl7').onclick=function(){var b=this,i=L.indexOf(c),list=L.slice(i<0?0:i,(i<0?0:i)+7);b.disabled=true;
  (function nx(k){if(k>=list.length){b.disabled=false;$('#ust').textContent='✓ 7일 받기 끝';usage();return;}var n=list[k],st=$('.dlr[data-n="'+n+'"] .dst');download(n,function(t){if(st)st.textContent=t;}).then(function(ok){mark(n,!ok);nx(k+1);});})(0);};
 return true;}
/* ---------- hooks ---------- */
window.WE2T3={
 owns:function(h){return /^#\/(loop|offline|check\/[01]|(guess|test|hear|role)\/\d+)$/.test(h);},
 route:function(h,V,ui){var m;if(h==='#/loop')return loopScr(V,ui);if(h==='#/offline')return offScr(V,ui);if((m=h.match(/^#\/check\/([01])$/)))return checkScr(V,+m[1],ui);
  if((m=h.match(/^#\/(guess|test|hear|role)\/(\d+)$/))){var n=+m[2];return ({guess:guessScr,test:testScr,hear:hearScr,role:roleScr})[m[1]](V,n,ui);}return false;},
 tiles:function(n){var ck=ld('we2_ck',{}),L=days(),t=[];
  var D=W.days[n]||{},snd=((D.drama||{}).lines||[]).filter(function(x){return x.d;}).length>=3;   /* Days without drama sound: no guess / hear tiles */
  if(snd)t.push('<a class="tool" href="#/guess/'+n+'">⏱<b>먼저 맞혀 보기</b><small>Day '+n+'</small></a>');
  if(snd)t.push('<a class="tool" href="#/hear/'+n+'">👂<b>들리는 대로 고르기</b><small>Day '+n+'</small></a>');
  t.push('<a class="tool" href="#/role/'+n+'">🎭<b>역할 바꿔 말하기</b><small>Day '+n+'</small></a>');
  if(!ck[0])t.push('<a class="tool" href="#/check/0">🎙<b>2권 시작 점검</b><small>녹음 1분</small></a>');
  else if(!ck[1]&&n>=L[L.length-1]-5)t.push('<a class="tool" href="#/check/1">🎙<b>2권 끝 점검</b><small>처음과 비교</small></a>');
  return t.join('');}};
})();
