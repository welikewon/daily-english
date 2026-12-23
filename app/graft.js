/* one-time copy of app-2 check recordings (IndexedDB we2rec ck0_i / ck1_i) into this app's store (de100rec w2ck0_i / w2ck1_i); app-2 store left as it is */
(function(){try{if(localStorage.getItem('de100mig2rec')||!window.indexedDB)return;var r=indexedDB.open('we2rec',1),fresh=false;r.onupgradeneeded=function(){fresh=true;r.transaction.abort();};r.onerror=function(){if(fresh)localStorage.setItem('de100mig2rec','0');};r.onsuccess=function(){var db=r.result,got={},q;try{q=db.transaction('r').objectStore('r').openCursor();}catch(e){db.close();localStorage.setItem('de100mig2rec','0');return;}q.onsuccess=function(){var c=q.result;if(c){if(/^ck[01]_\d+$/.test(String(c.key)))got[c.key]=c.value;c.continue();return;}db.close();var K=Object.keys(got);if(!K.length){localStorage.setItem('de100mig2rec','0');return;}var o=indexedDB.open('de100rec',1);o.onupgradeneeded=function(){o.result.createObjectStore('r');};o.onsuccess=function(){var d2=o.result,t=d2.transaction('r','readwrite'),s=t.objectStore('r');K.forEach(function(k){s.put(got[k],'w2'+k);});t.oncomplete=function(){d2.close();localStorage.setItem('de100w2ck',JSON.stringify({sent:[{"n": 31, "en": "I used to live in a small town by the sea.", "ko": "예전엔 바닷가 작은 마을에 살았어요."}, {"n": 37, "en": "Are you free this Friday evening?", "ko": "이번 금요일 저녁에 시간 있어요?"}, {"n": 44, "en": "I enjoy walking by the river after dinner.", "ko": "저녁 먹고 강가 걷는 걸 좋아해요."}, {"n": 51, "en": "My daughter lives in Seoul, and her husband teaches math.", "ko": "딸은 서울에 살고, 사위는 수학을 가르쳐요."}, {"n": 58, "en": "Is the post office open on Saturday?", "ko": "우체국 토요일에 문 열어요?"}, {"n": 65, "en": "There's no hot water, so I can't take a shower.", "ko": "온수가 안 나와서 샤워를 못 해요."}],keys:K.map(function(k){return 'w2'+k;})}));localStorage.setItem('de100mig2rec',String(K.length));};};};};}catch(e){}})();
/* one-time copy of app-2 learner data into this app (old keys stay): finished Days -> progress, saved sentences -> 내 노트 */
(function(){try{if(localStorage.getItem('de100mig2'))return;var p=JSON.parse(localStorage.getItem('we2_prog')||'{}')||{},a=JSON.parse(localStorage.getItem('de100app')||'{}')||{},m=0;a.done=a.done||{};Object.keys(p).forEach(function(n){var d=p[n]||{};if(d[8]&&!a.done[n]){a.done[n]=d[8];m++;}});if(m)localStorage.setItem('de100app',JSON.stringify(a));var N=JSON.parse(localStorage.getItem('we2_notes')||'[]')||[],S=JSON.parse(localStorage.getItem('de100star')||'[]')||[];var I=[];N.forEach(function(x){if(x&&x.en&&!S.some(function(y){return y.en===x.en;})&&!I.some(function(y){return y.en===x.en;}))I.push({en:x.en,ko:x.ko||'',saved:x.added||''});});if(I.length)localStorage.setItem('de100star',JSON.stringify(I.concat(S)));localStorage.setItem('de100mig2','1');}catch(e){}})();
/* Book-2 strengths on the book-1 Day screen, Days 31-65. Day data = window.GD[n] (g/dNNN.js, loaded when the Day opens).
   Adds: top 「오늘의 공부」 (첫 번째 듣기 / 두 번째 듣기 loop with chunk-walk), per-sentence 칸 소리 · 🔴 소리 · 🎙 녹음·비교,
   🔴 오늘의 소리 card, 🎭 church drama line by line (no play-all), ✍ 내 이야기 AI (18+), 🌙 화면 꺼도 계속 (teacher + keep tracks),
   QR alias #/day/31/K -> matching card. */
(function(){
var G=null,GL={};function gset(n){var x=window.GD&&window.GD[n];if(x){if(G!==x){G=x;DD=(window.DAYS||[]).filter(function(y){return y.id===G.n;})[0]||{a:{}};ADIR='../audio/d'+('00'+G.n).slice(-3)+'/';}return true;}if(n>=1&&n<=65&&!GL[n]&&(window.DAYS||[]).some(function(y){return y.id===n;})){GL[n]=1;var sc=document.createElement('script');sc.src='g/d'+('00'+n).slice(-3)+'.js?v='+(window.GV||'');sc.onload=function(){trBtn();inject();fixDay();qpInject();gLayout();};sc.onerror=function(){GL[n]=0;fixDay();qpInject();};document.head.appendChild(sc);}return false;}
var gA=new Audio(), gtok=0, gtm=null;
function ge(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function gstop(){gtok++;clearTimeout(gtm);try{gA.pause();}catch(e){}try{speechSynthesis.cancel();}catch(e){}document.querySelectorAll('.gebig').forEach(function(b){b.textContent='▶ 귀로만 시작';});}
function gplay(src,cb){var t=gtok;try{stopAll();}catch(e){}gA.src=src;gA.onended=function(){if(t===gtok&&cb)cb(gA.duration||3);};gA.onerror=function(){if(t===gtok&&cb)cb(3);};var p=gA.play();if(p&&p.catch)p.catch(function(){if(t===gtok&&cb)cb(3);});}
function gwait(sec,cb,show){var t=gtok,left=Math.ceil(sec);if(show)show(left);var go=function(){if(t!==gtok)return;left--;if(left<=0){cb();return;}if(show)show(left);gtm=setTimeout(go,1000);};var fr=sec-Math.floor(sec);gtm=setTimeout(go,(fr>0?fr:1)*1000);}
function seq(list,cb,gap){var i=0;(function nx(){if(i>=list.length){cb&&cb();return;}var s=list[i++];gplay(s,function(){var t=gtok;gtm=setTimeout(function(){if(t===gtok)nx();},gap||350);});})();}
function gchime(src,cb){var t=gtok;try{var X=new (window.AudioContext||window.webkitAudioContext)(),o=X.createOscillator(),g=X.createGain();o.frequency.value=880;g.gain.setValueAtTime(0.18,X.currentTime);g.gain.exponentialRampToValueAtTime(0.001,X.currentTime+0.5);o.connect(g);g.connect(X.destination);o.start();o.stop(X.currentTime+0.5);}catch(e){}gtm=setTimeout(function(){if(t===gtok&&cb)cb(2);},1500);}
function nn(i){return ('0'+(i+1)).slice(-2);}
function enc(i,j){return 'g/d'+('00'+G.n).slice(-3)+'/en/s'+nn(i)+'_c'+nn(j)+'.mp3';}
function koc(i){return (G.sentences[i]||{}).k||'';}
var follow=function(d){return Math.max(3,d||3);}, think=function(d){return Math.max(3,1.6*(d||2)+1);};
function hl(L){var t=ge(L.en);(L.red||[]).forEach(function(r){t=t.replace(ge(r.w),'<span class="gred">'+ge(r.w)+'</span>');});return t;}
function cur(){var m=location.hash.match(/^#\/day\/(\d+)(?:\/(\d))?/);return m?{n:+m[1],k:m[2]?+m[2]:0}:null;}

/* ---------- loop player (overlay on the Day screen) ---------- */
function loop(part,i){gstop();var S=G.sentences,s=S[i];var o=document.querySelector('.gov');if(!o){o=document.createElement('div');o.className='gov';document.body.appendChild(o);}
 o.innerHTML='<div class="gbox"><div class="ghd"><b>'+(part===1?'▶ 첫 번째 듣기 · 새 문장':'▶ 두 번째 듣기 · 떠올려 말하기')+'</b><button class="gx">✕ 닫기</button></div>'+
  '<div class="gstage"><div class="gph"></div><div class="gko"></div><div class="gwalk"></div><div class="gcnt"></div><div class="gen"></div></div>'+
  '<div class="gprog">'+(i+1)+' / '+S.length+'</div><div class="grow"><button class="gpv">◀ 앞</button><button class="grp">↺ 다시</button><button class="gnx">다음 ▶</button></div></div>';
 var q=function(c){return o.querySelector(c);},ph=q('.gph'),k=q('.gko'),c=q('.gcnt'),e=q('.gen'),wk=q('.gwalk');
 q('.gx').onclick=function(){gstop();o.remove();};q('.gpv').onclick=function(){if(i>0)loop(part,i-1);};q('.grp').onclick=function(){loop(part,i);};q('.gnx').onclick=function(){if(i<S.length-1)loop(part,i+1);else{gstop();o.remove();}};
 var cnt=function(n){c.textContent=n;},clr=function(){c.textContent='';};
 function next(){if(i<S.length-1)loop(part,i+1);else{ph.textContent=part===1?'첫 번째 듣기 끝! 이제 두 번째 듣기로 가 볼까요?':'두 번째 듣기 끝! 잘하셨어요.';k.textContent='';e.textContent='';wk.innerHTML='';clr();}}
 function tail(){wk.innerHTML='';e.textContent=s.en;ph.textContent='글자와 함께 · 여자 목소리';
  gplay(s.a,function(d1){ph.textContent='따라 말해 보세요';gwait(follow(d1),function(){clr();ph.textContent=s.m?'남자 목소리':'한 번 더';
   gplay(s.m||s.a,function(d2){ph.textContent='따라 말해 보세요';gwait(follow(d2),function(){clr();next();},cnt);});},cnt);});}
 var C=G.ch[i]||[];
 if(part===1){ph.textContent='🎧 먼저 소리만 들어요 (글자 없이)';
  var walk=function(j){if(j>=C.length){ph.textContent='이제 문장 전체';tail();return;}ph.textContent='영어 순서로 한 덩어리씩';
   wk.innerHTML=C.map(function(x,qq){return '<span class="gck'+(qq<j?' dn':qq===j?' on':'')+'"><span class="gckk">'+ge(x[0])+'</span><span class="gcke">'+(qq<=j?ge(x[1]):'')+'</span></span>';}).join('');
   gplay(enc(i,j),function(){var t=gtok;gtm=setTimeout(function(){if(t===gtok)walk(j+1);},500);});};
  gplay(s.a,function(d){k.textContent=s.ko;ph.textContent='뜻을 보고, 들은 대로 따라 말해 보세요';gwait(follow(d),function(){clr();if(C.length)walk(0);else tail();},cnt);});
 }else{ph.textContent='한국어 뜻';k.textContent=s.ko;var dEn=0,pr=new Audio(s.a);pr.preload='metadata';pr.onloadedmetadata=function(){dEn=pr.duration||3;};
  (koc(i)?gplay:gchime)(koc(i),function(){ph.textContent='영어로 먼저 말해 보세요';gwait(think(dEn||s.d||3),function(){clr();tail();},cnt);});}
}


/* ---------- now-playing panel for teacher / keep tracks (cues from the track sidecar json) ---------- */
var NP=null;
function npStop(){if(NP){try{NP.a.pause();}catch(e){}clearInterval(NP.iv);NP.el.remove();NP=null;}}
function npOpen(src,label){npStop();gstop();try{stopAll();}catch(e){}var a=new Audio(src),el=document.createElement('div');el.className='gnp';
 el.innerHTML='<div class="gnph"><b>'+ge(label)+'</b><button class="gnpx">✕ 닫기</button></div><div class="gnpday"></div><div class="gnpko"></div><div class="gnpen"></div>'+
  '<div class="gnpbar"><span></span></div><div class="grow"><button class="gnpp">◀ 앞 문장</button><button class="gnpt">⏸ 멈춤</button><button class="gnpn">다음 문장 ▶</button></div><p class="n2">화면을 꺼도 계속 나와요. 잠금 화면에 지금 영어 문장이 보여요.</p>';
 document.body.appendChild(el);NP={a:a,el:el,cues:[],iv:0,last:-2};
 var q=function(c){return el.querySelector(c);};
 fetch(src.replace(/\.mp3$/,'.json')).then(function(r){return r.json();}).then(function(j){if(NP&&NP.a===a){NP.cues=(j&&j.cues)||[];if(!NP.cues.length){NP.fb=1;show();}}}).catch(function(){if(NP&&NP.a===a){NP.fb=2;show();}});
 function idx(t){var c=NP.cues,i=-1;for(var k=0;k<c.length;k++){if(c[k].t<=t+0.05)i=k;else break;}return i;}
 function show(){if(!NP)return;var t=a.currentTime,i=idx(t),c=NP.cues[i];q('.gnpbar span').style.width=(a.duration?100*t/a.duration:0)+'%';
  if(!c){q('.gnpday').textContent=NP.fb?'Day '+G.n+' · 소리만 들어요 (글자는 곧 나와요)':'';if(NP.fb===2)q('.gnpko').textContent='(글자 자료가 아직 없어요)';return;}
  if(c.intro){q('.gnpday').textContent=c.intro;q('.gnpko').textContent='';q('.gnpen').textContent='';}
  else{q('.gnpday').textContent='Day '+c.d+' · '+c.s+'번 문장'+(c.r?(c.r===1?' · 첫 번째 듣기':' · 두 번째 듣기'):'');q('.gnpko').textContent=c.ko;var showEn=t>=c.te-0.05;q('.gnpen').textContent=showEn?c.en:'';
   var key=i*2+(showEn?1:0);if(key!==NP.last){NP.last=key;if('mediaSession' in navigator){try{navigator.mediaSession.metadata=new MediaMetadata({title:showEn?c.en:c.ko,artist:'Day '+c.d+' · '+c.s+'번 문장',album:label});}catch(e){}}}}}
 function seekCue(dir){var i=idx(a.currentTime),c=NP.cues,k=i+dir;while(k>=0&&k<c.length&&c[k].intro)k+=dir;if(dir<0&&i>=0&&a.currentTime-c[i].t>2&&!c[i].intro)k=i;if(k>=0&&k<c.length){a.currentTime=c[k].t+0.01;show();}}
 q('.gnpx').onclick=npStop;q('.gnpt').onclick=function(){if(a.paused){a.play();this.textContent='⏸ 멈춤';}else{a.pause();this.textContent='▶ 계속';}};
 q('.gnpp').onclick=function(){seekCue(-1);};q('.gnpn').onclick=function(){seekCue(1);};
 if('mediaSession' in navigator){try{navigator.mediaSession.setActionHandler('previoustrack',function(){seekCue(-1);});navigator.mediaSession.setActionHandler('nexttrack',function(){seekCue(1);});navigator.mediaSession.setActionHandler('play',function(){a.play();});navigator.mediaSession.setActionHandler('pause',function(){a.pause();});}catch(e){}}
 a.ontimeupdate=show;NP.iv=setInterval(show,250);a.onended=function(){q('.gnpt').textContent='▶ 처음부터';};a.play().catch(function(){});}


/* ---------- QR page = app Day screen (12/22): bring every section of site/dNNN.html into the app Day screen, same buttons ---------- */
var QP={};
function qpLoad(n,cb){if(QP[n])return cb(QP[n]);fetch('../d'+('00'+n).slice(-3)+'.html?v='+Date.now()).then(function(r){if(!r.ok)throw 0;return r.text();}).then(function(t){var d=new DOMParser().parseFromString(t,'text/html'),m=d.getElementById('meta');QP[n]={doc:d,meta:m?JSON.parse(m.textContent):null};cb(QP[n]);}).catch(function(){cb(null);});}
function qpS(meta,k){return '../'+meta.dir+'/'+k+'.mp3';}
function qpBind(root,meta){var a=meta.a||{};root.addEventListener('click',function(e){var b=e.target.closest('button[data-p]');
 if(b){e.stopPropagation();var n=b.dataset.p,kind=b.dataset.kind||'single',card=b.closest('.sent,.snd-i,.try,.step,.vb,.flip')||null;
  if(b.classList.contains('act')){stopEverything();return;}
  if(kind==='x3'){dePlay(qpS(meta,n+'_x3'),{mode:'x3',starts:(a[n+'_x3']||{}).starts,total:3,unit:'번',btn:b,cards:card?[card]:[]});return;}
  if(kind==='chunk'){var ch=card?[].slice.call(card.querySelectorAll('.ch')):[],st=(a[n+'_chunks']||{}).starts||[];dePlay(qpS(meta,n+'_chunks'),{mode:'chunk',starts:st,total:st.length,btn:b,cards:[],chunks:ch});return;}
  dePlay(qpS(meta,n),{mode:kind==='slow'?'slow':'single',btn:b,cards:card?[card]:[],starts:[0],total:0});return;}
 var f=e.target.closest('.flip');if(f&&!e.target.closest('button')){f.classList.toggle('open');if(f.classList.contains('open')&&f.dataset.k)dePlay(qpS(meta,f.dataset.k),{mode:'single',cards:[f],starts:[0]});return;}
 var t=e.target.closest('.try');if(t&&!e.target.closest('button')){t.classList.toggle('open');return;}});
 var K='de100',all={};try{all=JSON.parse(localStorage.getItem(K)||'{}');}catch(e){}var me=all[meta.id]||{steps:[]},bx=[].slice.call(root.querySelectorAll('.chk input'));
 bx.forEach(function(x,i){x.checked=!!me.steps[i];x.onchange=function(){me.steps=bx.map(function(y){return y.checked;});all[meta.id]=me;localStorage.setItem(K,JSON.stringify(all));};});}

var FOLD=[];   /* 12/22b: the 「📖 책으로 공부」 groups fold these now (gLayout) */
function qpFold(w,id){if(FOLD.indexOf(id)<0)return;var h=w.querySelector('h2');if(!h)return;var body=document.createElement('div');body.className='gqb';while(h.nextSibling)body.appendChild(h.nextSibling);
 var sm=(body.textContent||'').replace(/\s+/g,' ').trim().slice(0,46);var k='gfold_'+id,open=localStorage.getItem(k)==='1';
 var line=document.createElement('div');line.className='gqsum';line.innerHTML='<span class="n2">'+ge(sm)+'…</span><button class="gqtog">'+(open?'접기':'펼쳐 보기')+'</button>';
 w.appendChild(line);w.appendChild(body);body.hidden=!open;line.querySelector('.n2').hidden=open;
 line.querySelector('.gqtog').onclick=function(){var o=body.hidden;body.hidden=!o;line.querySelector('.n2').hidden=o;this.textContent=o?'접기':'펼쳐 보기';localStorage.setItem(k,o?'1':'0');};}
function qpOpen(el){var b=el&&el.querySelector('.gqb');if(b&&b.hidden){var t=el.querySelector('.gqtog');if(t)t.click();}}
function qpInject(){var r=cur();if(!r)return;var V=document.getElementById('view');if(!V||V.querySelector('.gqp')||!V.querySelector('.card.sent'))return;var n=r.n;V.dataset.gqpd='';
 qpLoad(n,function(P){if(cur()==null||cur().n!==n)return;V.dataset.gqpd=String(n);if(!P||!P.meta||V.querySelector('.gqp')){gLayout();return;}var d=P.doc;
  var sec=function(id){var s=d.getElementById(id);if(!s)return null;var w=document.createElement('div');w.className='gqp card';w.id='q-'+id;w.innerHTML=s.innerHTML;qpFold(w,id);return w;};
  var sentH=V.querySelector('.card.sent');sentH=sentH&&sentH.previousElementSibling&&sentH.previousElementSibling.tagName==='H2'?sentH.previousElementSibling:sentH;
  var before=function(ref,els){els.forEach(function(x){if(x&&ref)ref.parentNode.insertBefore(x,ref);});};
  var after=function(ref,els){var at=ref;els.forEach(function(x){if(x&&at){at.parentNode.insertBefore(x,at.nextSibling);at=x;}});};
  var gg=V.querySelector('#g-gram');if(gg&&d.getElementById('gram'))gg.remove();
  var top=[sec('pat'),sec('gram')];before(sentH,top);
  var lastSent=[].slice.call(V.querySelectorAll('.card.sent')).pop();
  var mid=[sec('snd'),sec('drill'),sec('verb')];after(lastSent,mid);
  var dl=[].slice.call(V.querySelectorAll('h2')).filter(function(h){return /^대화/.test(h.textContent);})[0],dlEnd=dl;while(dlEnd&&dlEnd.nextElementSibling&&/dline|dlg|card/.test(dlEnd.nextElementSibling.className)&&!/gqp|gextra/.test(dlEnd.nextElementSibling.className))dlEnd=dlEnd.nextElementSibling;
  var tail=[sec('quiz'),sec('ai'),sec('speak'),sec('words'),sec('write'),sec('check')];
  var nav=d.querySelector('nav.pn,.pager,footer nav');var nv=document.createElement('div');nv.className='gqp card gnav';nv.innerHTML=(P.meta.prev?'<a class="go" href="#/day/'+P.meta.prev+'">◀ Day '+P.meta.prev+'</a>':'')+'<a class="go" href="../d'+('00'+n).slice(-3)+'.html">📄 큐알 쪽 그대로 보기</a>'+(P.meta.next?'<a class="go" href="#/day/'+P.meta.next+'">Day '+P.meta.next+' ▶</a>':'');tail.push(nv);
  var fin=V.querySelector('.gextra')||V.querySelector('#fin');if(fin)before(fin,tail);else if(dlEnd)after(dlEnd,tail);else tail.forEach(function(x){if(x)V.appendChild(x);});
  var hk=document.createElement('button');hk.className='gqp ghk';hk.textContent='한글 숨기기 · Hide Korean';hk.onclick=function(){document.body.classList.toggle('hideko');hk.classList.toggle('on',document.body.classList.contains('hideko'));};
  var tc=V.querySelector('.card.ten');if(tc)tc.appendChild(hk);
  [].slice.call(V.querySelectorAll('.gqp')).forEach(function(w){if(w.classList.contains('card'))qpBind(w,P.meta);});
  window.__qpN=V.querySelectorAll('.gqp.card').length;
  gLayout();});}

/* ---------- recording ---------- */
var REC=null;
function rec(b,i){recCmp(b,G.sentences[i].a);}
function recCmp(b,src){if(REC){REC.stop();return;}if(!navigator.mediaDevices||!window.MediaRecorder){b.textContent='이 휴대폰은 녹음이 안 돼요';return;}gstop();
 navigator.mediaDevices.getUserMedia({audio:true}).then(function(st){var ch=[];REC=new MediaRecorder(st);REC.ondataavailable=function(e){ch.push(e.data);};
  REC.onstop=function(){st.getTracks().forEach(function(t){t.stop();});REC=null;var u=URL.createObjectURL(new Blob(ch,{type:ch[0]&&ch[0].type||'audio/webm'}));b.textContent='▶ 내 소리 → 원어민 소리 듣는 중';
   seq([u,src],function(){b.textContent='🎙 다시 녹음 · 비교';},600);};
  REC.start();b.textContent='■ 멈추고 비교하기';}).catch(function(){b.textContent='마이크를 허락해 주세요';});}

/* ---------- inject into the Day 31 screen ---------- */
function inject(){var r=cur();if(!r||!gset(r.n))return;var V=document.getElementById('view');if(!V||V.querySelector('.gtop'))return;
 var hd=V.querySelector('header.atop'),first=hd?hd.nextElementSibling:V.querySelector('.card');while(first&&first.classList&&first.classList.contains('fsback'))first=first.nextElementSibling;if(!first)return;
 var top=document.createElement('div');top.className='card gtop';
 top.innerHTML='<b class="inst">'+(G.b1?'📘 오늘의 공부':'📗 오늘의 공부 · 2권 방식')+'</b><p class="n2">한 문장씩 저절로 이어져요. 처음엔 소리부터, 두 번째엔 한국어를 듣고 먼저 영어로 말해요.</p>'+
  '<button class="go gbig" data-part="1">▶ 첫 번째 듣기 <small>소리 먼저 → 뜻 → '+(G.b1?'':'한 덩어리씩 → ')+'글자와 함께</small></button>'+
  '<button class="go gbig g2" data-part="2">▶ 두 번째 듣기 <small>한국어 뜻 → 생각할 시간(3초 이상) → 영어</small></button>';
 first.parentNode.insertBefore(top,first);
 top.querySelectorAll('[data-part]').forEach(function(b){b.onclick=function(){loop(+b.dataset.part,0);};});if(G.b1)return;
 /* per-sentence buttons */
 V.querySelectorAll('.card.sent').forEach(function(cd){var i=(+cd.dataset.n)-1,s=G.sentences[i];if(!s)return;
  var snd=(G.sound&&G.sound.items||[]).filter(function(x){return x.en===s.en;})[0];
  var row=document.createElement('div');row.className='gsb';
  row.innerHTML='<button class="gkan">🧱 칸 소리로 듣기</button>'+(snd?'<button class="gsnd">🔴 소리</button>':'')+'<button class="grec">🎙 녹음 · 비교</button>'+
   '<div class="gkanbox" hidden></div>'+(snd?'<div class="gsndbox" hidden><p><b class="gred">'+ge(snd.rule_ko)+'</b></p><p class="n2">들리는 소리: '+ge(snd.hint_ko)+'</p></div>':'');
  cd.appendChild(row);
  var kb=row.querySelector('.gkanbox');
  row.querySelector('.gkan').onclick=function(){var C=G.ch[i]||[];kb.hidden=false;var j=0;
   (function w(){kb.innerHTML=C.map(function(x,q){return '<span class="gck'+(q<j?' dn':q===j?' on':'')+'"><span class="gckk">'+ge(x[0])+'</span><span class="gcke">'+ge(x[1])+'</span></span>';}).join('');
    if(j>=C.length)return;gplay(enc(i,j),function(){j++;var t=gtok;gtm=setTimeout(function(){if(t===gtok)w();},350);});})();};
  var sb=row.querySelector('.gsnd');if(sb)sb.onclick=function(){var x=row.querySelector('.gsndbox');x.hidden=!x.hidden;if(!x.hidden)gplay(s.a);};
  row.querySelector('.grec').onclick=function(){rec(this,i);};});
 /* extra cards before the end mark */
 var anchor=V.querySelector('#fin')||null, box=document.createElement('div');box.className='gextra';
 var h='';
 var dr=G.drama;
 if(dr&&dr.lines){var pts=[],seen={};dr.lines.forEach(function(L){(L.pts||[]).forEach(function(p,j){if(seen[p.c]||pts.length>=5||!(L.red||[])[j])return;seen[p.c]=1;pts.push({p:p,L:L,r:L.red[j]});});});
  if(pts.length)h+='<div class="card gsound" id="g-sound"><b class="inst">🔴 오늘의 소리 · 원어민은 이렇게 이어 말해요</b><button class="gfold">펼쳐 보기</button><div class="gfb" hidden>'+pts.map(function(x){return '<div class="gpt"><div class="en">'+ge(x.L.en).replace(ge(x.r.w),'<span class="gred">'+ge(x.r.w)+'</span>')+'</div><div class="n2"><b>'+ge(x.p.c)+'</b> · '+ge(x.p.l)+'</div><div class="n2">'+ge(x.p.y)+'</div><div class="gsb2"><button data-src="'+ge(x.L.d)+'">▶ 보통</button><button data-src="'+ge(x.L.s)+'">🐢 천천히</button></div></div>';}).join('')+'</div></div>';
  h+='<div class="card gdrama" id="g-drama"><b class="inst">🎭 교회 드라마 · '+ge(dr.title)+'</b><p class="n2">'+ge(dr.setting)+'</p><p class="n2">한 줄씩 눌러 들어요. 빨간 글자는 소리가 바뀌는 곳이에요.</p><button class="gfold">대화 '+dr.lines.length+'줄 펼치기</button><div class="gfb" hidden>'+
   dr.lines.map(function(L){return '<div class="gline'+(L.me?' me':'')+'"><div class="gwho">'+ge(L.who)+(L.me?' (나)':'')+'</div><div class="en">'+hl(L)+'</div><div class="ko">'+ge(L.ko)+'</div><div class="gsb2"><button data-src="'+ge(L.d)+'">▶ 듣기</button><button data-src="'+ge(L.s)+'">🐢 천천히</button></div></div>';}).join('')+'</div></div>';}
 if(G.story)h+='<div class="card gstory" id="g-story"><b class="inst">✍ 내 이야기 · AI가 영어로 바꿔 줘요 (만 18세 이상)</b><p class="n2">'+ge(G.story.prompt_ko)+'</p><p class="n2">예) '+ge(G.story.example_en)+'</p><textarea class="gta" rows="3" placeholder="한국어로 써 보세요"></textarea><button class="go gtr">🔁 영어로 바꾸기</button><div class="gout en"></div><button class="gsay" hidden>▶ 들어 보기</button></div>';
 var trk=[];if(G.teacher)trk.push(['👩‍🏫 선생님과 말하기 (한국어 → 3초 → 영어)',G.teacher.src,G.teacher.dur]);(G.keep||[]).forEach(function(k){trk.push(['📻 켜 두기 몰아 듣기 · Day '+k.days[0]+'–'+k.days[1],k.src,k.dur]);});
 if(trk.length)h+='<div class="card gkeep" id="g-keep"><b class="inst">🌙 화면 꺼도 계속 · 귀로만 공부</b><p class="n2">휴대폰 화면을 꺼도 계속 나와요. 운전·산책할 때 좋아요.</p>'+trk.map(function(t){return '<button class="gkb" data-src="'+ge(t[1])+'">▶ '+ge(t[0])+' · 약 '+Math.round(t[2]/60)+'분</button>';}).join('')+'</div>';
 box.innerHTML=h; if(anchor)anchor.parentNode.insertBefore(box,anchor); else V.appendChild(box);
 box.querySelectorAll('.gfold').forEach(function(b){b.onclick=function(){var f=b.nextElementSibling;f.hidden=!f.hidden;};});
 box.querySelectorAll('.gsb2 [data-src]').forEach(function(b){b.onclick=function(){gplay(b.dataset.src);};});
 box.querySelectorAll('.gkb').forEach(function(b){b.onclick=function(){npOpen(b.dataset.src,b.textContent.replace(/^▶ /,''));};});
 var tb=box.querySelector('.gtr');if(tb)tb.onclick=function(){var go=function(){var t=box.querySelector('.gta').value.trim(),out=box.querySelector('.gout');if(!t){out.textContent='한국어로 먼저 써 주세요.';return;}
   if(!window.deTR){out.textContent='이 화면에서는 AI 연결이 준비되지 않았어요.';return;}out.textContent='바꾸는 중…';
   window.deTR.translate(t,'ko','en').then(function(j){out.textContent=j.translation;var sy=box.querySelector('.gsay');sy.hidden=false;sy.onclick=function(){try{window.deTR.say(j.translation);}catch(e){}};}).catch(function(e){out.textContent=(window.deTR.err?window.deTR.err(e):'지금은 연결이 안 돼요. 잠시 뒤 다시 해 보세요.');});};
  if(typeof ageOK==='function'&&!ageOK()){if(typeof ageNo==='function'&&ageNo()){box.querySelector('.gout').textContent='만 18세 이상만 쓸 수 있어요.';return;}ageGate(go,function(){});}else go();};
 /* QR alias #/day/31/K: handled in gLayout (the target may sit in a folded group) */
}
/* book-2 Days use the church drama (same format) */
var _f=window.fetch;window.fetch=function(u){if(typeof u==='string'){u=u.replace(/(^|\/)drama\/d0(3[1-9]|[4-6][0-9])\.json/,'$1drama_church/d0$2.json');}return _f.apply(this,[u].concat([].slice.call(arguments,1)));};
function homeBtn(){document.querySelectorAll('header.atop').forEach(function(h){var bk=h.querySelector('.aback');if(!bk||h.querySelector('.ghome'))return;var a=document.createElement('a');a.className='ghome';a.href='#/';a.textContent='🏠 처음 화면';bk.parentNode.insertBefore(a,bk.nextSibling);});}
function trBtn(){homeBtn();if(typeof ageNo==='function'&&ageNo())return;if(/^#\/tr(\/\d+)?$/.test(location.hash))return;document.querySelectorAll('header.atop').forEach(function(hd){if(hd.querySelector('.gtrb'))return;var h=hd.querySelector('.hbtn');if(!h){h=document.createElement('div');h.className='hbtn gtrw';hd.appendChild(h);}
  var b=document.createElement('button');b.className='gtrb';b.setAttribute('data-go','#/tr');b.innerHTML='🗣 통역<small>Translate</small>';b.onclick=function(e){e.preventDefault();e.stopPropagation();location.hash='#/tr';};h.insertBefore(b,h.firstChild);});}

/* ---------- STEP 3 fixes: today = Day 31 here, book-2 badge, grammar card, path in screen order, global STOP bar ---------- */

var MEDIA=[];var _pl=HTMLMediaElement.prototype.play;HTMLMediaElement.prototype.play=function(){if(MEDIA.indexOf(this)<0)MEDIA.push(this);return _pl.apply(this,arguments);};
var _sa=window.shadowAll;if(_sa)window.shadowAll=function(){var r=_sa.apply(this,arguments);window.__saH=r;return r;};
function playingNow(){var pb=document.getElementById('pbar');for(var i=0;i<MEDIA.length;i++){var m=MEDIA[i];if(!m.paused&&!m.ended)return true;}try{if(window.speechSynthesis&&speechSynthesis.speaking)return true;}catch(e){}return !!(document.querySelector('.gov')||(NP&&NP.a&&!NP.a.paused));}
function stopEverything(){PT++;try{stopAll();}catch(e){}gstop();try{window.__saH&&window.__saH.stop();}catch(e){}try{speechSynthesis.cancel();}catch(e){}MEDIA.forEach(function(m){try{m.pause();}catch(e){}});
 if(NP){try{NP.a.pause();}catch(e){}var t=NP.el.querySelector('.gnpt');if(t)t.textContent='▶ 계속';}var o=document.querySelector('.gov');if(o)o.remove();try{window.deCallStop&&window.deCallStop();}catch(e){}try{window.deDramaStop&&window.deDramaStop();}catch(e){}
 document.querySelectorAll('.act').forEach(function(b){b.classList.remove('act');});}
var SB=document.createElement('div');SB.className='gstopbar';SB.innerHTML='<button>■ 멈추기 · Stop</button>';SB.hidden=true;document.body.appendChild(SB);SB.querySelector('button').onclick=function(){stopEverything();SB.hidden=true;};
var lastBtn=null;
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('button,a');if(!b||b.closest('.gstopbar,#pbar,.gfgh,.gstar,.gmtog,.gmode,.gdm'))return;
 if(lastBtn===b&&playingNow()&&!b.closest('.gov,.gnp')){e.preventDefault();e.stopImmediatePropagation();stopEverything();lastBtn=null;return;}lastBtn=b;},true);

/* overlays (.gov: 3초 말하기, loops, 귀로만 …): phone back button and Esc close them; ✕ closes too */
(function(){var open=false;
 new MutationObserver(function(){var o=document.querySelector('.gov');if(o&&!open){open=true;try{history.pushState({gov:1},'',location.href);}catch(e){}}else if(!o&&open){open=false;if(history.state&&history.state.gov){try{history.back();}catch(e){}}}}).observe(document.body,{childList:true});
 window.addEventListener('popstate',function(){var o=document.querySelector('.gov');if(o){try{gstop();}catch(e){}try{stopEverything();}catch(e){}open=false;o.remove();}});
 window.addEventListener('hashchange',function(){var o=document.querySelector('.gov');if(o){try{gstop();}catch(e){}open=false;o.remove();}});})();
document.addEventListener('keydown',function(e){if(e.key==='Escape'){stopEverything();try{gstop();}catch(x){}var o=document.querySelector('.gov');if(o)o.remove();}});
setInterval(function(){var pb=document.getElementById('pbar');var pbOn=pb&&pb.offsetParent!==null&&getComputedStyle(pb).display!=='none'&&pb.classList.contains('on');SB.hidden=!(playingNow()&&!document.querySelector('.gov')&&!NP)||!!pbOn;},300);
function fixDay(){var r=cur();if(!r||!gset(r.n)||G.b1)return;var V=document.getElementById('view');
 /* book-2 badge instead of the book-1 course-map chip */
  V.querySelectorAll('a.cmchip').forEach(function(el){if(el.dataset.gfix)return;el.dataset.gfix=1;el.innerHTML='📗 '+ge(G.title)+' · 2권 '+G.nbook2+' / '+G.ofbook2;el.removeAttribute('href');el.classList.add('gbadge');});
 /* grammar card, before the sentence cards */
 if(G.grammar&&!V.querySelector('#g-gram')&&!V.querySelector('#q-gram')&&!V.querySelector('#g-study')){var gr=G.grammar,o=G.order||{},SL={WHO:'#1F3A5F',DO:'#C2410C',WHAT:'#1F8A45',WHERE:'#7B4FC4',WHEN:'#B7791F',HOW:'#0E7490',WHY:'#9D174D'};
  var blk=function(L){return (L||[]).map(function(b){return '<span class="gblk" style="border-color:'+(SL[b.slot]||'#888')+'"><i style="color:'+(SL[b.slot]||'#888')+'">'+ge(b.ko)+'</i><b>'+ge(b.en)+'</b></span>';}).join('');};
  var ex=(o.three||[]).slice(0,4);
  var c=document.createElement('div');c.className='card ggram';c.id='g-gram';
  c.innerHTML='<b class="inst">📐 오늘의 문법 · '+ge(G.title_grammar_ko||'')+'</b><p class="gone">'+ge((gr.explain_ko||[])[0]||'')+'</p>'+
   '<div class="n2">순서 색칸: 누가 → 한다 → 무엇을/어디서 → 언제</div><div class="gblks">'+blk(o.grow||o.core)+'</div>'+
   '<b class="inst">예문 (Day 31)</b>'+ex.map(function(x){return '<div class="gex"><div class="gblks">'+blk(x.blocks)+'</div><div class="ko">'+ge(x.ko)+'</div><button data-src="'+ge(x.a)+'">▶ 듣기</button></div>';}).join('')+
   (gr.table?'<table class="gtab">'+gr.table.rows.map(function(r){return '<tr><th>'+ge(r[0])+'</th><td>'+ge(r[1])+'</td></tr>';}).join('')+'</table>':'')+
   (gr.mistake?'<div class="gmis"><b>⚠ 자주 하는 실수</b><div><s>'+ge(gr.mistake.x)+'</s> ✗</div><div><b>'+ge(gr.mistake.o)+'</b> ✓</div><div class="n2">'+ge(gr.mistake.why_ko)+'</div></div>':'')+
   '<button class="gfold">더 알아보기</button><div class="gfb" hidden>'+(gr.explain_ko||[]).slice(1).concat((G.gp&&G.gp.explain_ko)||[]).map(function(t){return '<p class="n2">· '+ge(t)+'</p>';}).join('')+'</div>';
  var s1=V.querySelector('.card.sent');var h2=s1&&s1.previousElementSibling&&s1.previousElementSibling.tagName==='H2'?s1.previousElementSibling:s1;if(h2)h2.parentNode.insertBefore(c,h2);
  c.querySelectorAll('[data-src]').forEach(function(b){b.onclick=function(){gplay(b.dataset.src);};});c.querySelector('.gfold').onclick=function(){var f=this.nextElementSibling;f.hidden=!f.hidden;};}
 fixDay2();
}
function fixDay2(){var r=cur();if(!r||!gset(r.n)||G.b1)return;var V=document.getElementById('view');
 var slot=V.querySelector('#pathslot');if(!slot||!V.querySelector('#g-study')||slot.dataset.gfix==='2')return;slot.dataset.gfix='2';
 /* 12/22b: the path lists the new screen order; a tap jumps there and unfolds the group */
 var T=[['.gtop [data-part="1"]','▶ 첫 번째 듣기','소리 먼저'],['.gtop [data-part="2"]','▶ 두 번째 듣기','한국어 → 영어'],['#g-player','🎧 따라 말하기','3번씩 · 쉐도잉 · 끊어 · 천천히'],['#g-ears','🔁 귀로만 복습','지난 Day 문장'],['#g-keep','🌙 화면 꺼도 계속','선생님 · 몰아 듣기']]
  .concat([].slice.call(V.querySelectorAll('.gfg')).map(function(g){return ['#'+g.id,g.querySelector('.gfgt').textContent,''];}));
 var items=T.map(function(t){var el=V.querySelector(t[0]);return el?{el:el,ko:t[1],en:t[2]}:null;}).filter(Boolean);
 slot.innerHTML='<div class="card path"><b class="inst">🧭 오늘의 길</b><p class="n2">위에서부터 차례로 해요. 누르면 그곳으로 가요.</p><ol class="pathl gpath">'+items.map(function(x,i){return '<li data-i="'+i+'"><button class="gpl">'+ge(x.ko)+(x.en?' <small>'+ge(x.en)+'</small>':'')+'</button></li>';}).join('')+'</ol></div>';
 slot.querySelectorAll('.gpl').forEach(function(b){b.onclick=function(){gGo(items[+b.parentNode.dataset.i].el);};});}
function gGo(x){if(!x)return;var g=x.closest('.gfg');if(g&&g.querySelector('.gfgb').hidden)grpSet(g,true);var t=x.closest('.gtop')||x;t.scrollIntoView({block:'start'});x.classList.add('ghl');setTimeout(function(){x.classList.remove('ghl');},1800);}

/* ---------- 12/22b simple layout: 🎧 소리로 공부 (always open) + 📖 책으로 공부 (folded groups, state kept) ---------- */
var DD={a:{}};
var ADIR='',PT=0,pOn=0,eOn=0;
function sentCards(){return [].slice.call(document.querySelectorAll('#view .card.sent'));}
function sayUS(en,cb){var t=gtok;try{stopAll();}catch(e){}try{speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(en);u.lang='en-US';var v=(speechSynthesis.getVoices()||[]).filter(function(x){return /en[-_]US/i.test(x.lang);})[0];if(v)u.voice=v;u.rate=0.95;
 u.onend=function(){if(t===gtok&&cb)cb(2);};u.onerror=function(){if(t===gtok&&cb)cb(2);};speechSynthesis.speak(u);}catch(e){if(cb)cb(2);}}
function audioFor(en){var S=G.sentences,i;for(i=0;i<S.length;i++)if(S[i].en===en)return S[i].a;var L=(G.speak||[]).concat(G.review||[]);for(i=0;i<L.length;i++)if(L[i].en===en&&L[i].a)return L[i].a;return null;}
function playEn(x,cb){var a=x.a||audioFor(x.en);if(a)gplay(a,cb);else sayUS(x.en,cb);}
/* 📒 내 노트 = the book-1 star list (de100star), so the home 「오늘 복습」 brings saved lines back after 1 · 3 · 7 days */
function stars(){try{return JSON.parse(localStorage.getItem('de100star')||'[]')||[];}catch(e){return [];}}
function tday(){var d=new Date();return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2);}
function addStar(en,ko){var L=stars();if(L.some(function(x){return x.en===en;}))return false;L.unshift({en:en,ko:ko||'',saved:tday()});try{localStorage.setItem('de100star',JSON.stringify(L.slice(0,1000)));}catch(e){}notesPaint();return true;}
function delStar(en){try{localStorage.setItem('de100star',JSON.stringify(stars().filter(function(x){return x.en!==en;})));}catch(e){}notesPaint();}
function starBtn(en,ko){return '<button class="gstar" data-en="'+ge(en)+'" data-ko="'+ge(ko)+'">⭐ 내 노트에 저장</button>';}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.gstar');if(!b)return;e.stopPropagation();b.textContent=addStar(b.dataset.en,b.dataset.ko)?'✓ 노트에 저장했어요':'✓ 이미 노트에 있어요';});
function notesPaint(){var c=document.getElementById('g-notes');if(!c)return;var L=stars();
 c.innerHTML='<p class="n2">⭐를 누른 문장이 여기에 모여요. 처음 화면의 「오늘 복습」에도 1 · 3 · 7일 뒤 다시 나와요. 한국어를 보고 먼저 말한 뒤 「▶ 영어 확인」을 누르세요.</p>'+
  (L.length?L.map(function(x,i){return '<div class="gnote"><div class="ko">'+ge(x.ko||'(뜻 없음)')+'</div><div class="en gnen" hidden>'+ge(x.en)+'</div><div class="gsb2"><button class="gnpl" data-i="'+i+'">▶ 영어 확인</button><button class="gndel" data-i="'+i+'">🗑 지우기</button></div></div>';}).join(''):'<p class="n2"><b>아직 저장한 문장이 없어요.</b> 문장 카드의 「⋯ 더보기」나 3초 말하기에서 ⭐를 누르세요.</p>');
 c.querySelectorAll('.gnpl').forEach(function(b){b.onclick=function(){var x=L[+b.dataset.i];b.closest('.gnote').querySelector('.gnen').hidden=false;playEn({en:x.en});};});
 c.querySelectorAll('.gndel').forEach(function(b){b.onclick=function(){delStar(L[+b.dataset.i].en);};});
 var s=document.querySelector('#gf-notes .gfgs');if(s)s.textContent=L.length?'저장한 문장 '+L.length+'개':'아직 저장한 문장이 없어요';}

/* folded group: one big header button (title + 1-line summary + 펼쳐 보기), open state in localStorage */
function grp(key,title,sum,els){els=els.filter(Boolean);if(!els.length)return null;var g=document.createElement('div');g.className='card gfg';g.id='gf-'+key;var op=false;try{op=localStorage.getItem('gfold_'+key)==='1';}catch(e){}
 g.innerHTML='<button class="gfgh" aria-expanded="'+op+'"><span class="gfgt">'+ge(title)+'</span><span class="gfgo">'+(op?'접기 ▲':'펼쳐 보기 ▼')+'</span><span class="gfgs n2">'+ge(sum||'')+'</span></button><div class="gfgb"'+(op?'':' hidden')+'></div>';
 var b=g.querySelector('.gfgb');els.forEach(function(x){b.appendChild(x);});g.querySelector('.gfgh').onclick=function(){grpSet(g,b.hidden);};return g;}
function grpSet(g,open){var b=g.querySelector('.gfgb'),h=g.querySelector('.gfgh');b.hidden=!open;h.setAttribute('aria-expanded',open);h.querySelector('.gfgo').textContent=open?'접기 ▲':'펼쳐 보기 ▼';
 try{localStorage.setItem('gfold_'+g.id.slice(3),open?'1':'0');}catch(e){}if(open)setTimeout(function(){try{window.dispatchEvent(new Event('resize'));}catch(e){}},60);}
function sumOf(el){if(!el)return '';var h=el.querySelector('h2'),t=el.textContent||'';if(h)t=t.replace(h.textContent,'');return t.replace(/\s+/g,' ').trim().slice(0,70);}
function withHead(el){if(!el)return [];var out=[el],p=el.previousElementSibling;while(p&&out.length<3&&(p.tagName==='H2'||(p.tagName==='P'&&p.classList.contains('n2')))){out.unshift(p);if(p.tagName==='H2')break;p=p.previousElementSibling;}return out;}

/* 🎧 one shadowing player: 3번씩 / 쉐도잉 / 끊어 듣기 / 천천히 + one big ▶ (book-1 clips and starts; Day 31 has no x3all.mp3, so 3번씩 chains s01..s12 _x3) */
var PM=[['x3','🔁 3번씩','한 문장을 3번씩 들어요. 12문장이 차례로 이어져요.'],['shadow','🎧 쉐도잉','12문장을 한 번에 들으며 바로 따라 말해요.'],['chunk','✂ 끊어 듣기','덩어리로 끊어서 들어요. 12문장이 차례로 이어져요.'],['slow','🐢 천천히','천천히 또박또박 들어요. 12문장이 차례로 이어져요.']];
function pm(v){return PM.filter(function(x){return x[0]===v;})[0];}
function playerCard(){var c=document.createElement('div');c.className='card gplay';c.id='g-player';var m='shadow';try{m=localStorage.getItem('gpmode')||'shadow';}catch(e){}if(!pm(m))m='shadow';
 c.innerHTML='<b class="inst">🎧 따라 말하기 · 오늘의 12문장</b><p class="n2">방법을 고르고 큰 ▶를 누르세요.</p><div class="gmodes">'+PM.map(function(x){return '<button class="gmode" data-m="'+x[0]+'" aria-pressed="'+(x[0]===m)+'">'+x[1]+'</button>';}).join('')+'</div><p class="n2 gmdesc"></p><button class="go gpbig"></button><div class="gpnow n2"></div>';
 var B=c.querySelector('.gpbig'),desc=c.querySelector('.gmdesc'),now=c.querySelector('.gpnow');
 function setM(v){m=v;try{localStorage.setItem('gpmode',v);}catch(e){}c.querySelectorAll('.gmode').forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.m===v));});desc.textContent=pm(v)[2];B.textContent='▶ '+pm(v)[1].replace(/^\S+ /,'')+' 시작';now.textContent='';}
 c.querySelectorAll('.gmode').forEach(function(b){b.onclick=function(){stopEverything();setM(b.dataset.m);};});setM(m);
 B.onclick=function(){if(pOn&&pOn===PT){stopEverything();now.textContent='';return;}pRun(m,B,now);};
 var bg=document.getElementById('bg');if(bg&&bg.closest('label'))c.appendChild(bg.closest('label'));
 return c;}
function pRun(m,B,now){stopEverything();var tok=++PT,a=DD.a||{},cs=sentCards(),N=G.sentences.length,i=0;pOn=tok;
 var vis=function(){var g=document.getElementById('gf-sent');return !!(g&&!g.querySelector('.gfgb').hidden);};
 if(m==='shadow'){now.textContent='12문장 쉐도잉';dePlay(ADIR+'shadow.mp3',{mode:'shadow',label:'🎧 쉐도잉',starts:a.shadow||[],total:cs.length||N,btn:B,cards:vis()?cs:[],onend:function(){if(tok===PT){pOn=0;now.textContent='✓ 쉐도잉 끝! 잘하셨어요.';}}});return;}
 (function nx(){if(tok!==PT)return;if(i>=N){pOn=0;now.textContent='✓ 12문장 끝! 잘하셨어요.';return;}
  var k='s'+nn(i),card=cs[i],o={btn:B,cards:vis()&&card?[card]:[],starts:[0],total:0,onend:function(){if(tok!==PT)return;setTimeout(function(){if(tok===PT)nx();},500);}},src;
  now.textContent=(i+1)+' / '+N+' · '+G.sentences[i].en;
  if(m==='x3'){src=ADIR+k+'_x3.mp3';o.mode='x3';o.starts=a[k+'_x3']||[0];o.total=3;o.unit='번';o.label='🔁 3번씩 · '+(i+1)+' / '+N;}
  else if(m==='chunk'){src=ADIR+k+'_chunks.mp3';o.mode='chunk';o.starts=a[k+'_chunks']||[0];o.total=o.starts.length;o.chunks=card?[].slice.call(card.querySelectorAll('.ch')):[];o.label='✂ 끊어 듣기 · '+(i+1)+' / '+N;}
  else{src=ADIR+k+'_slow.mp3';o.mode='slow';o.label='🐢 천천히 · '+(i+1)+' / '+N;}
  i++;dePlay(src,o);})();}

/* 🔁 귀로만 복습 (app 2): Day n-1 · 3 · 7 · 14 lines + up to 5 saved notes; Korean (voice when the book has it) -> 3 s -> English twice */
function earsCard(){var R=G.review||[];if(!R.length)return null;var c=document.createElement('div');c.className='card gears';c.id='g-ears';
 var from=R.map(function(x){return x.from;}).filter(function(v,i,a){return a.indexOf(v)===i;});
 c.innerHTML='<b class="inst">🔁 귀로만 복습 · 1 · 3 · 7 · 14일 전 문장</b><p class="n2">화면을 안 봐도 돼요. 한국어 뜻 → 말할 시간(3초) → 영어 두 번. Day '+from.join(' · ')+'에서 '+R.length+'문장 + 내 노트</p><button class="go gebig">▶ 귀로만 시작</button><div class="gestage" hidden><div class="gph"></div><div class="gko"></div><div class="gcnt"></div><div class="gen"></div></div>';
 var B=c.querySelector('.gebig'),st=c.querySelector('.gestage'),q=function(s){return st.querySelector(s);};
 B.onclick=function(){if(eOn&&eOn===gtok){stopEverything();return;}
  var L=R.concat(stars().slice(0,5).map(function(x){return {en:x.en,ko:x.ko,note:1};})),i=0;gstop();eOn=gtok;var tok=gtok;st.hidden=false;B.textContent='■ 멈추기';
  (function nx(){if(tok!==gtok)return;if(i>=L.length){q('.gph').textContent='✓ 복습 끝! 잘하셨어요.';q('.gko').textContent='';q('.gen').textContent='';q('.gcnt').textContent='';B.textContent='▶ 다시 시작';eOn=0;return;}
   var x=L[i++];q('.gph').textContent=i+' / '+L.length+(x.note?' · ⭐ 내 노트':' · Day '+x.from);q('.gko').textContent=x.ko;q('.gen').textContent='';q('.gcnt').textContent='';
   var after=function(){if(tok!==gtok)return;gwait(3,function(){q('.gcnt').textContent='';q('.gen').textContent=x.en;playEn(x,function(){gtm=setTimeout(function(){if(tok!==gtok)return;playEn(x,function(){gtm=setTimeout(function(){if(tok===gtok)nx();},900);});},700);});},function(n){q('.gcnt').textContent=n;});};
   if(x.ka)gplay(x.ka,after);else after();})();};
 return c;}

/* ⏱ 3초 말하기 (app 2): Korean (text + book Korean voice) -> 3 s -> English with the native clip */
function threeCard(){var P=G.speak||[];if(!P.length)return null;var c=document.createElement('div');c.className='card g3s';c.id='g-3s';
 c.innerHTML='<b class="inst">⏱ 3초 말하기</b><p class="n2">한국어를 보고 들은 뒤, 3초 안에 영어로 먼저 말해 보세요. 그다음 원어민 소리를 들어요. '+P.length+'문장</p><button class="go g3go">▶ 3초 말하기 시작</button>';
 c.querySelector('.g3go').onclick=function(){three(0);};return c;}
function three(i){gstop();var P=G.speak||[],x=P[i],o=document.querySelector('.gov');if(!o){o=document.createElement('div');o.className='gov';document.body.appendChild(o);}
 var hd='<div class="ghd"><b>⏱ 3초 말하기</b><button class="gx">✕ 닫기</button></div>';
 if(!x){o.innerHTML='<div class="gbox">'+hd+'<div class="gstage"><div class="gph">🎉 '+P.length+'문장 끝! 잘하셨어요.</div><button class="go g3again">↺ 처음부터</button></div></div>';o.querySelector('.gx').onclick=function(){gstop();o.remove();};o.querySelector('.g3again').onclick=function(){three(0);};return;}
 o.innerHTML='<div class="gbox">'+hd+'<div class="gstage"><div class="gph">한국어를 보고 영어로 말해 보세요</div><div class="gko">'+ge(x.ko)+'</div><div class="gcnt"></div><div class="gen" hidden>'+ge(x.en)+'</div></div><div class="gprog">'+(i+1)+' / '+P.length+'</div>'+
  '<div class="grow"><button class="g3skip">바로 답 보기</button><button class="grp">↺ 다시 듣기</button><button class="gnx">다음 ▶</button></div><div class="g3star">'+starBtn(x.en,x.ko)+'</div></div>';
 var q=function(s){return o.querySelector(s);},shown=false;
 function show(){if(shown)return;shown=true;gstop();q('.gcnt').textContent='';q('.gen').hidden=false;q('.gph').textContent='원어민 소리 · 따라 말해 보세요';playEn(x);}
 q('.gx').onclick=function(){gstop();o.remove();};q('.g3skip').onclick=show;q('.gnx').onclick=function(){three(i+1);};
 q('.grp').onclick=function(){if(shown)playEn(x);else if(x.ka)gplay(x.ka);};
 var cd=function(){gwait(3,show,function(n){q('.gcnt').textContent=n;});};
 if(x.ka)gplay(x.ka,cd);else cd();}

/* 🧱 칸 늘리기 (app 2 어순 칸): the core grows one colour box at a time to the right + the order examples with sound */
var SLC={WHO:'#1F3A5F',DO:'#C2410C',WHAT:'#1F8A45',WHERE:'#7B4FC4',WHEN:'#B7791F',HOW:'#0E7490',WHY:'#9D174D'};
function blks(L){return (L||[]).map(function(b){return '<span class="gblk" style="border-color:'+(SLC[b.slot]||'#888')+'"><i style="color:'+(SLC[b.slot]||'#888')+'">'+ge(b.ko)+'</i><b>'+ge(b.en)+'</b></span>';}).join('');}
function growCard(){var o=G.order||{};if(!o.grow||!o.grow.length)return null;var c=document.createElement('div');c.className='card ggrow';c.id='g-grow';
 c.innerHTML='<b class="inst">🧱 칸 늘리기 · 한 칸씩 오른쪽으로</b><p class="n2">누가 → 한다 → 어디서 → 언제. 영어는 뒤에 한 칸씩 붙어요.</p>'+o.grow.map(function(L){return '<div class="gblks">'+blks(L)+'</div>';}).join('')+
  ((o.three||[]).length?'<b class="inst">예문 · 소리와 함께</b>'+o.three.map(function(x){return '<div class="gex"><div class="gblks">'+blks(x.blocks)+'</div><div class="ko">'+ge(x.ko)+'</div><button data-src="'+ge(x.a)+'">▶ 듣기</button></div>';}).join(''):'');
 c.querySelectorAll('[data-src]').forEach(function(b){b.onclick=function(){gplay(b.dataset.src);};});return c;}
/* 🖼 그림 문법 (book-1 grammar_pictures, text form of the timeline) */
function gpCard(){var p=G.gp||{},dg=p.diagram||{};if(!(p.explain_ko||[]).length&&!dg.caption_ko)return null;var c=document.createElement('div');c.className='card ggp';
 var sp=(dg.spans||[])[0],mk=(dg.marks||[])[0];
 c.innerHTML='<b class="inst">🖼 '+ge(p.title_ko||'그림으로 보는 문법')+'</b>'+(dg.caption_ko?'<p class="gone">'+ge(dg.caption_ko)+'</p>':'')+
  (sp||mk?'<div class="gtl"><div class="gtlp"><small>예전</small><div class="gtlr">● ● ● ●</div><b>'+ge(sp?sp.label:'')+'</b><small>'+ge(sp?sp.label_ko:'')+'</small></div><div class="gtlx">✕</div><div class="gtln"><small>'+ge(mk?mk.label_ko:'지금')+'</small><div class="gtlr">▶</div><b>'+ge(mk?mk.label:'')+'</b></div></div>':'')+
  (p.explain_ko||[]).map(function(t){return '<p class="n2">· '+ge(t)+'</p>';}).join('')+(p.summary_ko?'<p class="gone">'+ge(typeof p.summary_ko==='string'?p.summary_ko:[].concat(p.summary_ko).join(' '))+'</p>':'');return c;}
/* 💬 대화 → 영어로만 다시 (app 2) + record my lines */
function enBar(){var c=document.createElement('div');c.className='gtog';
 c.innerHTML='<button class="gdm" data-m="0" aria-pressed="true">① 뜻과 함께</button><button class="gdm" data-m="1" aria-pressed="false">② 영어로만 다시</button><p class="n2">②에서는 한국어가 숨어요. 내 줄은 🎙로 녹음해서 원어민 소리와 비교해요.</p>';
 c.querySelectorAll('.gdm').forEach(function(b){b.onclick=function(){var g=c.closest('.gfgb');if(g)g.classList.toggle('genonly',b.dataset.m==='1');c.querySelectorAll('.gdm').forEach(function(x){x.setAttribute('aria-pressed',String(x===b));});};});return c;}
function recBtn2(src){var b=document.createElement('button');b.className='grec2';b.textContent='🎙 내가 말하기 · 녹음 → 비교';b.onclick=function(e){e.stopPropagation();recCmp(b,src);};return b;}
function realTalk(){var t=G.real_talk;if(!t)return null;var c=document.createElement('div');c.className='card grt';var a=audioFor(t.say_en);
 c.innerHTML='<b class="inst">🗣 실제로 말해 보기</b><p class="n2">'+ge(t.who_ko)+'</p>'+[['A',t.say_en,t.say_ko],['B',t.reply_en,t.reply_ko],['A',t.follow_en,t.follow_ko]].map(function(x){return '<div class="gex"><div class="en">'+x[0]+': '+ge(x[1])+'</div><div class="ko">'+ge(x[2])+'</div></div>';}).join('')+
  (a?'<button data-src="'+ge(a)+'">▶ 첫 줄 듣기</button>':'')+'<div class="gmis"><b>못 알아들었을 때</b><div class="en">'+ge(t.repair_en)+'</div><div class="ko">'+ge(t.repair_ko)+'</div></div>';
 c.querySelectorAll('[data-src]').forEach(function(b){b.onclick=function(){gplay(b.dataset.src);};});return c;}
function linksCard(){var c=document.createElement('div');c.className='card glinks';var h='';
 if(!(typeof ageNo==='function'&&ageNo()))h+='<a class="go" href="#/tr">📷 사진 · 글자 번역 / 🗣 바로 통역<small>통역 화면의 「📷 글자 찍어 번역」 · 「📁 사진에서 읽기」 · 만 18세 이상</small></a>';
 h+='<a class="go" href="#/restart">🔤 다시 시작하는 영어 읽기<small>글자 → 소리 → 낱말 → 우리 책 문장</small></a>';c.innerHTML=h;return c;}

function gLayout(){var r=cur();if(!r||!gset(r.n)||G.b1)return;var V=document.getElementById('view');if(!V||V.querySelector('#g-study')||!V.querySelector('.gtop')||!V.querySelector('.card.sent')||V.dataset.gqpd!==String(r.n))return;
 var $1=function(s){return V.querySelector(s);},$a=function(s){return [].slice.call(V.querySelectorAll(s));};
 var study=document.createElement('div');study.id='g-study';
 /* A. 🎧 소리로 공부 — always open */
 var A=document.createElement('section');A.className='gsec';A.id='g-sec-snd';A.innerHTML='<h2 class="gsech">🎧 소리로 공부</h2><p class="n2">귀로 먼저 공부해요. 이 부분은 늘 열려 있어요.</p>';
 [$1('.gtop'),playerCard(),earsCard(),$1('#g-keep'),$1('#dramaslot')].forEach(function(x){if(x)A.appendChild(x);});
 study.appendChild(A);
 /* per-sentence card: only ▶ and 🐢 stay; every other tool goes under ⋯ 더보기 */
 var sents=$a('.card.sent');
 sents.forEach(function(cd){var sb=cd.querySelector('.sb');if(!sb||cd.querySelector('.gmore'))return;var s=G.sentences[(+cd.dataset.n)-1]||{};
  var mo=document.createElement('div');mo.className='sb gmore';mo.hidden=true;
  [].slice.call(sb.querySelectorAll('.lfb,.lfshow,[data-x3],[data-ck]')).forEach(function(b){mo.appendChild(b);});
  var gsb=cd.querySelector('.gsb');if(gsb)mo.appendChild(gsb);mo.insertAdjacentHTML('beforeend',starBtn(s.en||'',s.ko||''));
  var tg=document.createElement('button');tg.className='gmtog';tg.textContent='⋯ 더보기';tg.setAttribute('aria-expanded','false');
  tg.onclick=function(){mo.hidden=!mo.hidden;tg.textContent=mo.hidden?'⋯ 더보기':'▲ 접기';tg.setAttribute('aria-expanded',String(!mo.hidden));};
  sb.appendChild(tg);sb.parentNode.insertBefore(mo,sb.nextSibling);});
 var sh=sents[0]&&sents[0].previousElementSibling;if(sh&&sh.tagName!=='H2')sh=null;if(sh)sh.hidden=true;
 var lft=$1('#lftog');lft=lft&&lft.closest('label');
 /* duplicates of the player: hide the book-1 track buttons for shadowing / 3번씩 (대화 듣기 · 전체 듣기 stay in 더 하기; 한국어 보고 말하기 moves to 말해 보기) */
 $a('.card.ten [data-trk="shadow"],.card.ten [data-trk="x3all"]').forEach(function(b){b.style.display='none';});
 var spgo=$1('.card.ten .spgo');if(spgo){spgo.classList.add('go');spgo.classList.remove('big2');}
 var gs=$1('#g-sound'),gd=$1('#g-drama');[gs,gd].forEach(function(x){if(!x)return;var f=x.querySelector('.gfb'),b=x.querySelector('.gfold');if(f)f.hidden=false;if(b)b.style.display='none';});
 var meW={};((G.dialogue||{}).lines||[]).forEach(function(L){if(L.me)meW[L.who]=1;});
 var dlH=$a('h2').filter(function(h){return /^대화/.test(h.textContent);})[0],dl=[];
 if(dlH){var x=dlH;while(x&&(x===dlH||x.matches('[data-trk="dlg"],.card.ln'))){dl.push(x);x=x.nextElementSibling;}}
 dl.forEach(function(e){if(e.matches('.card.ln')){var w=e.querySelector('.who');if(w&&meW[w.textContent.trim()])e.appendChild(recBtn2(ADIR+e.dataset.k+'.mp3'));}});
 if(gd)[].slice.call(gd.querySelectorAll('.gline.me')).forEach(function(l){var p=l.querySelector('[data-src]');if(p)l.appendChild(recBtn2(p.dataset.src));});
 var more=$1('details.card.more'),moreEls=[];if(more){[].slice.call(more.children).forEach(function(c){if(c.tagName!=='SUMMARY')moreEls.push(c);});}
 moreEls.push(linksCard(),$1('.gnav'));
 var ol=$a('.olcard'),fd=$a('.fdcard'),gram=$1('#q-gram')||$1('#g-gram'),S0=G.sentences[0]||{};
 var B=document.createElement('section');B.className='gsec';B.id='g-sec-book';B.innerHTML='<h2 class="gsech">📖 책으로 공부</h2><p class="n2">책을 펴고 하나씩 펼쳐 보세요. 펼친 곳은 다음에도 그대로예요.</p>';
 var hk=$1('.ghk');if(hk)B.appendChild(hk);
 var nb=document.createElement('div');nb.id='g-notes';
 var G2=[
  ['sent','📝 오늘의 문장 '+G.sentences.length,(S0.en||'')+' …',[lft,sh].concat(sents)],
  ['pat','🔑 핵심 구문',sumOf($1('#q-pat')),[$1('#q-pat')]],
  ['gram','📐 오늘의 문법',(G.title_grammar_ko||'')+' · 그림 문법',[gram,gpCard()]],
  ['snd','🔊 소리 원리 · 🔴 오늘의 소리',(G.sound&&G.sound.focus)||sumOf($1('#q-snd')),[$1('#q-snd'),gs,$1('.cecard')]],
  ['order','🪜 어순 훈련 · 오늘의 순서 · 틀 하나','누가 → 한다 → 무엇을/어디서 → 언제',[$1('#q-drill'),growCard()].concat(withHead(ol[0]),ol.slice(1),withHead(fd[0]),fd.slice(1),[$1('.cscard')])],
  ['verb','💪 만능 동사',sumOf($1('#q-verb')),[$1('#q-verb'),$1('.swl')]],
  ['words','📦 단어 상자',sumOf($1('#q-words')),[$1('#q-words')]],
  ['write','✍ 쓰기 확인','책에 먼저 쓰고 눌러서 확인해요',[$1('#q-write')]],
  ['dlg','💬 대화 · 🎭 교회 드라마',(dlH?dlH.textContent.replace(/^대화\s*·\s*/,''):'')+(G.drama?' · '+G.drama.title:''),[dl.length||gd?enBar():null].concat(dl,[realTalk(),gd])],
  ['speak','🗣 영어로 말해 보기 · 3초 말하기','한국어를 보고 먼저 영어로 말해요',[threeCard(),spgo,$1('#q-quiz'),$1('#q-speak'),$1('.mycard'),$1('.mtlink')]],
  ['story','✍ 내 이야기 · AI',(G.story&&G.story.prompt_ko)||'',[$1('#g-story'),$1('#q-ai')]],
  ['check','✓ 오늘의 체크','오늘 한 것에 표시해요',[$1('#q-check')]],
  ['notes','📒 내 노트','',[nb]],
  ['more','➕ 더 하기','시험 보기 · 내려받기 · 대화 듣기 · AI 대화 · 통역 · 막혔을 때 · 다시 읽기',moreEls]];
 G2.forEach(function(x){var g=grp(x[0],x[1],x[2],x[3]);if(g)B.appendChild(g);});
 study.appendChild(B);
 if(more)more.remove();
 var ps=$1('#pathslot');if(ps)ps.parentNode.insertBefore(study,ps.nextSibling);else{var fin=$1('#fin');if(fin)fin.parentNode.insertBefore(study,fin);else V.appendChild(study);}
 notesPaint();fixDay2();
 var go=null;try{go=sessionStorage.getItem('gopen');sessionStorage.removeItem('gopen');}catch(e){}
 var map={1:'.gtop',5:'.gtop',8:'.gtop',2:'#g-sound',6:'#g-drama',7:'#g-story',3:'.olcard',4:'.card.sent'},t=go?V.querySelector('#gf-'+go):r.k?V.querySelector(map[r.k]||'.gtop'):null;
 if(t)setTimeout(function(){gGo(t);},150);}

/* home: 📒 내 노트 + 🔤 다시 시작하는 영어 읽기 (app 2 front section) */
function homeExtras(){var h=location.hash;if(h&&h!=='#/'&&h!=='#')return;var V=document.getElementById('view');if(!V||V.querySelector('.ghomex'))return;var t=V.querySelector('.todaycard');if(!t)return;var n=stars().length,c=document.createElement('div');c.className='card ghomex';
 c.innerHTML='<a class="go" href="#/day/'+((G&&G.n)||31)+'" data-gopen="notes">📒 내 노트<small>'+(n?'저장한 문장 '+n+'개':'공부하다가 ⭐를 누르면 여기에 모여요')+'</small></a><a class="go" href="#/restart">🔤 다시 시작하는 영어 읽기<small>영어를 오래전에 배우셨어도 괜찮아요 · 글자 → 소리 → 낱말</small></a>';
 c.querySelector('[data-gopen]').onclick=function(){try{sessionStorage.setItem('gopen','notes');}catch(e){}};t.parentNode.insertBefore(c,t.nextSibling);}

new MutationObserver(function(){trBtn();inject();fixDay();qpInject();gLayout();homeExtras();}).observe(document.getElementById('view'),{childList:true});
window.addEventListener('hashchange',function(){stopEverything();npStop();var o=document.querySelector('.gov');if(o)o.remove();});
/* ---------- 🔤 다시 시작하는 영어 읽기 inside this app (#/restart): letters -> sounds -> words -> our book sentences; Hangul sound help hidden unless switched on ---------- */
function gmk(w){return ge(w).replace(/(th|Th|f|F|v|V)/g,'<u class="gmk">$1</u>');}
function restartScr(){if(location.hash!=='#/restart')return;var X=window.GRESTART,V=document.getElementById('view');if(!V)return;gstop();
 var hg=false;try{hg=localStorage.getItem('ghg')==='1';}catch(e){}var H=function(t){return '<small class="ghg'+(hg?'':' ghid')+'">'+ge(t)+'</small>';};
 var wb=function(w){return '<button class="gwd" data-w="'+ge(w.replace(/[.,?!]/g,''))+'">'+gmk(w)+'</button>';};
 var h='<header class="atop"><a class="aback" href="#/">← 뒤로 · Back</a><div class="k">웰컴 잉글리시</div><h1>🔤 다시 시작하는 영어 읽기</h1></header>';
 if(!X){V.innerHTML=h+'<div class="card"><p>준비 중이에요.</p></div>';return;}
 h+='<div class="grs">'+X.intro.map(function(p){return '<p class="n2">'+ge(p)+'</p>';}).join('')+
  '<div class="grsbar"><button class="ghgt" aria-pressed="'+hg+'">🔤 한글 소리 도움 '+(hg?'켜짐':'꺼짐')+'</button><button class="grsstop">■ 멈추기 · Stop</button></div>'+
  '<div class="card"><b class="inst">👄 입 모양이 다른 소리</b><p class="n2">이 다섯 소리는 한국어에 없어요. 낱말 속 f·v·th에는 밑줄을 쳤어요.</p>'+Object.keys(X.marks).map(function(k){return '<div class="gpt"><b class="gmkb">'+ge(k)+'</b> '+ge(X.marks[k])+'</div>';}).join('')+'</div>'+
  '<div class="card"><b class="inst">① 글자와 첫소리</b><p class="n2">글자를 누르면 낱말을 들려줘요.</p><div class="gabc">'+X.letters.map(function(L){return '<button class="gabt" data-w="'+ge(L.w)+'"><b>'+ge(L.U)+ge(L.l)+(L.m?' <i class="gmkb">'+ge(L.m)+'</i>':'')+'</b><span>'+gmk(L.w)+'</span>'+H(L.k)+'</button>';}).join('')+'</div></div>'+
  '<div class="card"><b class="inst">② 짧은 모음 다섯</b>'+X.vowels.map(function(v){return '<div class="gpt"><b class="gbigl">'+ge(v[0])+'</b> '+H(v[1])+'<div>'+v[2].map(wb).join('')+'</div></div>';}).join('')+'</div>'+
  '<div class="card"><b class="inst">③ 두 글자가 한 소리</b>'+X.pairs.map(function(v){return '<div class="gpt"><b class="gbigl">'+gmk(v[0])+'</b> '+H(v[1])+'<div>'+v[2].map(wb).join('')+'</div></div>';}).join('')+'</div>'+
  '<div class="card"><b class="inst">④ 우리 책 문장 읽기</b><p class="n2">낱말을 하나씩 눌러 읽고, ▶로 문장 전체를 들어 보세요.</p>'+X.sent.map(function(s){return '<div class="gpt"><div>'+s.en.split(' ').map(wb).join('')+'</div><div class="ko">'+ge(s.ko)+' <small>(Day '+s.day+')</small></div><button class="gsa" data-a="'+ge(s.a||'')+'" data-en="'+ge(s.en)+'">▶ 문장 듣기</button></div>';}).join('')+'</div></div>';
 V.innerHTML=h;
 V.querySelectorAll('.gabt,.gwd').forEach(function(b){b.onclick=function(){sayUS(b.dataset.w);};});
 V.querySelectorAll('.gsa').forEach(function(b){b.onclick=function(){if(b.dataset.a)gplay(b.dataset.a);else sayUS(b.dataset.en);};});
 V.querySelector('.grsstop').onclick=function(){stopEverything();};
 V.querySelector('.ghgt').onclick=function(){hg=!hg;try{localStorage.setItem('ghg',hg?'1':'0');}catch(e){}this.setAttribute('aria-pressed',String(hg));this.textContent='🔤 한글 소리 도움 '+(hg?'켜짐':'꺼짐');V.querySelectorAll('.ghg').forEach(function(x){x.classList.toggle('ghid',!hg);});};}
window.addEventListener('hashchange',restartScr);
trBtn();inject();fixDay();qpInject();homeExtras();restartScr();   /* gLayout runs from qpInject once the QR-page sections are in (or failed to load) */
/* 예전 녹음 듣기: app-2 check recordings copied into this app (w2ck0_i -> start check ck/31, w2ck1_i -> end check ck/65), shown only where a copy exists */
(function(){function oldCk(){var m=location.hash.match(/^#\/ck\/(31|65)/),V=document.getElementById('view');if(!m||!V||V.querySelector('.gold'))return;var X=null;try{X=JSON.parse(localStorage.getItem('de100w2ck')||'null');}catch(e){}if(!X||!X.sent||!X.keys)return;var p='w2ck'+(m[1]==='31'?'0':'1')+'_';var L=X.sent.map(function(s,i){return X.keys.indexOf(p+i)>=0?{s:s,k:p+i}:null;}).filter(Boolean);if(!L.length)return;var c=document.createElement('div');c.className='card gold';c.innerHTML='<b class="inst">🎙 예전 앱에서 녹음한 문장</b>'+L.map(function(x){return '<div class="gpt"><div class="en">'+ge(x.s.en)+'</div><div class="n2">'+ge(x.s.ko)+'</div><button class="go" data-k="'+x.k+'">▶ 예전 녹음 듣기</button></div>';}).join('');V.appendChild(c);c.querySelectorAll('[data-k]').forEach(function(b){b.onclick=function(){var r=indexedDB.open('de100rec',1);r.onupgradeneeded=function(){r.result.createObjectStore('r');};r.onsuccess=function(){var q=r.result.transaction('r').objectStore('r').get(b.dataset.k);q.onsuccess=function(){r.result.close();if(q.result)gplay(URL.createObjectURL(q.result));};};};});}new MutationObserver(oldCk).observe(document.getElementById('view'),{childList:true});window.addEventListener('hashchange',function(){setTimeout(oldCk,50);});oldCk();})();
})();
