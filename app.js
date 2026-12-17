
(function(){
var A=document.createElement('audio');A.preload='none';A.setAttribute('playsinline','');document.body.appendChild(A);
var ST=null; /* {mode,label,starts,total,btn,cards,chunks} */
var MODES={single:['#1F8A45','▶ 듣기 중'],slow:['#1F8A45','🐢 천천히 듣기 중'],shadow:['#1E63C6','🎧 쉐도잉 중'],x3:['#C25E0E','🔁 3번 반복 중'],x3all:['#C25E0E','🔁 3번씩 듣기 중'],
 chunk:['#7B4FC4','✂ 끊어 듣기 중'],dlg:['#1F3A5F','💬 대화 듣기 중'],seq:['#1E63C6','🎧 이어 듣기 중'],quiz:['#C62F55','🗣 말해 보기 중']};
/* ---- UI: stop bar + back button ---- */
var bar=document.createElement('div');bar.id='pbar';
bar.innerHTML='<div class="pl"><span class="pd"></span><b id="plab"></b><span id="pprog"></span><div class="pg"><i id="pgf"></i></div></div><button type="button" id="pstop" aria-label="Stop all sound">■ 멈추기 · Stop</button>';
document.body.appendChild(bar);
if(!document.body.dataset.home){var bk=document.createElement('a');bk.id='pback';bk.href='index.html';bk.textContent='← 목록 · List';document.body.appendChild(bk);}
var plab=document.getElementById('plab'),pprog=document.getElementById('pprog'),pgf=document.getElementById('pgf');
function clearMarks(){document.querySelectorAll('.now,.play,.act').forEach(function(x){x.classList.remove('now','play','act');x.style.removeProperty('--m');});}
function stopAll(){var was=!!ST;if(ST&&('restoreNext' in ST))window.deNext=ST.restoreNext;ST=null;try{A.pause();}catch(e){}try{A.removeAttribute('src');A.load();}catch(e){}
 document.querySelectorAll('audio').forEach(function(x){if(x===A)return;try{x.pause();}catch(e){}
  /* still loading (or a play() pending): drop the source so nothing starts late, keep it for the next tap */
  if(x.readyState<3||!x.paused){var s=x.getAttribute('src')||x.dataset.src;if(s){x.dataset.src=s;try{x.removeAttribute('src');x.load();x.setAttribute('src',s);x.preload='none';}catch(e){}}}});
 clearMarks();document.body.classList.remove('playing');
 if('mediaSession' in navigator){try{navigator.mediaSession.playbackState='none';navigator.mediaSession.metadata=null;}catch(e){}}
 window.__stops=(window.__stops||0)+(was?1:0);}
window.stopAll=stopAll;
document.getElementById('pstop').addEventListener('click',stopAll);
/* window.deKeepPlaying (app setting "화면 꺼도 계속 듣기"): screen-off / app-switch do not stop; back/leave still do */
function keep(){return window.deKeepPlaying||(ST&&ST.keep);}  /* ST.keep: tracks meant for screen-off listening (「3번씩 듣기」) */
document.addEventListener('visibilitychange',function(){if(document.hidden&&!keep())stopAll();});
window.addEventListener('pagehide',stopAll);window.addEventListener('blur',function(){if(!keep())stopAll();});window.addEventListener('popstate',stopAll);
document.addEventListener('freeze',function(){if(!keep())stopAll();});
if('mediaSession' in navigator){try{navigator.mediaSession.setActionHandler('stop',stopAll);}catch(e){}
 try{navigator.mediaSession.setActionHandler('pause',function(){if(keep()&&ST){A.pause();try{navigator.mediaSession.playbackState='paused';}catch(e){}}else stopAll();});}catch(e){}
 try{navigator.mediaSession.setActionHandler('play',function(){if(ST&&A.getAttribute('src')){A.play();try{navigator.mediaSession.playbackState='playing';}catch(e){}}});}catch(e){}
 try{navigator.mediaSession.setActionHandler('nexttrack',function(){if(window.deNext)window.deNext();});}catch(e){}}
/* native <audio controls> on the page (quiz/all-in-one): only one sound at a time + same bar */
document.querySelectorAll('audio[controls]').forEach(function(x){x.addEventListener('play',function(){if(ST)stopAll();
 document.querySelectorAll('audio[controls]').forEach(function(y){if(y!==x)y.pause();});
 ST={mode:'seq',label:x.dataset.label||'🎧 듣는 중',starts:[],total:0,native:x};show();});
 x.addEventListener('pause',function(){if(ST&&ST.native===x)stopAll();});
 x.addEventListener('timeupdate',function(){if(ST&&ST.native===x&&x.duration){pgf.style.width=(100*x.currentTime/x.duration)+'%';}});});
function show(){var m=MODES[ST.mode]||MODES.single;bar.style.setProperty('--m',m[0]);plab.textContent=ST.label||m[1];pprog.textContent='';pgf.style.width='0';
 document.body.classList.add('playing');
 if(ST.btn){ST.btn.classList.add('act');ST.btn.style.setProperty('--m',m[0]);}
 if('mediaSession' in navigator){try{navigator.mediaSession.metadata=new MediaMetadata({title:ST.label||m[1],artist:'웰컴 잉글리시 100'});navigator.mediaSession.playbackState='playing';}catch(e){}}}
/* auto-center (owner 2026-12-04): keep the active item in the middle; skip if already in the middle 60%; pause 3 s after a manual scroll */
var MAN=0;['touchmove','wheel'].forEach(function(t){window.addEventListener(t,function(){MAN=Date.now();},{passive:true});});
window.addEventListener('keydown',function(e){if(/^(ArrowUp|ArrowDown|PageUp|PageDown|Home|End)$/.test(e.key))MAN=Date.now();});
function deCenter(el){try{if(!el||!el.getBoundingClientRect||Date.now()-MAN<3000)return false;var r=el.getBoundingClientRect();if(!r.width&&!r.height)return false;
 var vh=window.innerHeight||document.documentElement.clientHeight,t0=0,b0=vh,pb=document.getElementById('pbar');
 if(pb&&document.body.classList.contains('playing')){var q=pb.getBoundingClientRect();if(q.height){if(q.top>vh/2)b0=Math.min(b0,Math.max(q.top,vh*0.4));else t0=Math.max(t0,Math.min(q.bottom,vh*0.6));}}
 [].forEach.call(document.querySelectorAll('nav.bar,#ibar'),function(x){try{var cs=getComputedStyle(x);if(cs.position!=='sticky'&&cs.position!=='fixed')return;var q=x.getBoundingClientRect();if(!q.height)return;var bt=cs.position==='fixed'?q.bottom:(parseFloat(cs.top)||0)+q.height;if(cs.position==='fixed'&&q.top>vh/2)return;t0=Math.max(t0,Math.min(bt,vh*0.6));}catch(e){}});   /* sticky: where it sits once stuck (top + height), not where it is now */   /* sticky top toolbar (owner 2026-12-16): the item must sit BELOW it, never under it */
 var h=b0-t0,mid=(r.top+r.bottom)/2;
 if(r.height>h*0.6){if(r.top>=t0&&r.top<=t0+h*0.4)return false;mid=r.top-8+h/2;}   /* tall card: show its top instead of its middle */
 else if(mid>=t0+h*0.2&&mid<=t0+h*0.8)return false;
 var rm=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 window.scrollTo({top:Math.max(0,(window.pageYOffset||document.documentElement.scrollTop)+mid-(t0+h/2)),behavior:rm?'auto':'smooth'});window.__centers=(window.__centers||0)+1;return true;}catch(e){return false;}}
window.deCenter=deCenter;
/* phone toolbar (owner 2026-12-16): short labels (English part hidden by CSS on narrow screens), extras under ⋯ */
(function(){var nb=document.querySelector('nav.bar');if(!nb||nb.querySelector('.btog'))return;
 [].forEach.call(nb.querySelectorAll('button,a'),function(b){var t=b.textContent,i=t.indexOf(' · ');if(i>0&&!b.children.length){b.setAttribute('aria-label',t);b.textContent=t.slice(0,i);var s=document.createElement('span');s.className='bl-en';s.textContent=t.slice(i);b.appendChild(s);}});
 var ex=[].filter.call(nb.children,function(x){return !x.classList.contains('big');});if(!ex.length)return;
 var t=document.createElement('button');t.type='button';t.className='btog';t.textContent='⋯';t.setAttribute('aria-label','더 보기 · More');t.setAttribute('aria-expanded','false');
 t.onclick=function(){var o=nb.classList.toggle('open');t.setAttribute('aria-expanded',o?'true':'false');};
 var w=document.createElement('span');w.className='bmore';ex.forEach(function(x){w.appendChild(x);});nb.appendChild(t);nb.appendChild(w);})();
try{if(localStorage.getItem('de100hk')==='off')document.querySelectorAll('.hkd').forEach(function(x){x.hidden=true;});}catch(e){}   /* 한글 도움 off (Settings) also hides the web pages' sound hints */
/* play(src, opts): MUST be called inside the tap handler */
function play(src,o){stopAll();o=o||{};ST={mode:o.mode||'single',label:o.label,starts:o.starts||[],total:o.total||0,btn:o.btn,cards:o.cards||[],chunks:o.chunks||[],unit:o.unit||'',onend:o.onend,keep:!!o.keep};
 if(o.nextSeek){var prevNext=window.deNext,me=ST;ST.restoreNext=prevNext;window.deNext=function(){if(ST!==me)return;var k=idx();if(ST.starts[k+1]!=null){A.currentTime=ST.starts[k+1];tick();}};}
 A.src=src;A.currentTime=0;A.defaultPlaybackRate=A.playbackRate=(o.rate||1)*(function(){try{return localStorage.getItem('de100older')==='1'?0.85:1;}catch(e){return 1;}})();   /* older-learner mode: 0.85x, pitch kept */var p=A.play();window.__plays=(window.__plays||0)+1;
 var mine=ST;if(p&&p.catch)p.catch(function(err){window.__playErr=String(err);if(ST===mine)stopAll();});
 show();tick();}
window.dePlay=play;
function idx(){if(!ST||!ST.starts.length)return -1;var t=A.currentTime,k=0;for(var i=0;i<ST.starts.length;i++){if(t+0.05>=ST.starts[i])k=i;}return k;}
function tick(){if(!ST)return;var k=idx();
 if(A.duration)pgf.style.width=(100*A.currentTime/A.duration)+'%';
 if(k>=0&&ST.total){pprog.textContent=' · '+Math.min(k+1,ST.total)+' / '+ST.total+(ST.unit||'');if(ST.k!==k){window.__maxIdx=Math.max(window.__maxIdx||0,k+1);}}
 if(k>=0&&ST.k!==k){ST.k=k;
  var tg=ST.cards[Math.min(k,ST.cards.length-1)];
  ST.cards.forEach(function(c){if(c){c.classList.toggle('now',c===tg);c.style.setProperty('--m',(MODES[ST.mode]||MODES.single)[0]);}});
  if(tg)deCenter(tg);
  ST.chunks.forEach(function(c,i){c.classList.toggle('play',i===k);});}}
A.addEventListener('timeupdate',tick);
A.addEventListener('ended',function(){var cb=ST&&ST.onend;window.__ended=(window.__ended||0)+1;stopAll();if(cb){try{cb();}catch(e){}}});
A.addEventListener('error',function(){if(ST){window.__playErr='media error';stopAll();}});
/* ---- day page bindings ---- */
var M=document.getElementById('meta');if(!M){window.__playerReady=1;return;}
var meta=JSON.parse(M.textContent),dir=meta.dir,a=meta.a;
function S(n){return dir+'/'+n+'.mp3';}
document.addEventListener('click',function(e){
 var b=e.target.closest('button[data-p]');
 if(b){var n=b.dataset.p,kind=b.dataset.kind||'single',card=b.closest('.sent,.snd-i,.try,.step,.vb,.flip')||null;
  if(b.classList.contains('act')){stopAll();return;}
  if(kind==='shadow'){var cs=[].slice.call(document.querySelectorAll('.sent[data-n]'));play(S('shadow'),{mode:'shadow',starts:(a.shadow||{}).starts,total:cs.length,btn:b,cards:cs});return;}
  if(kind==='x3all'){var cs3=[].slice.call(document.querySelectorAll('.sent[data-n]'));play(S('x3all'),{mode:'x3all',label:'🔁 3번씩 듣기 · Listen 3 times',starts:(a.x3all||{}).starts,total:cs3.length,btn:b,cards:cs3,keep:true,nextSeek:true});return;}
  if(kind==='x3'){play(S(n+'_x3'),{mode:'x3',starts:(a[n+'_x3']||{}).starts,total:3,unit:'번',btn:b,cards:card?[card]:[]});return;}
  if(kind==='chunk'){var ch=card?[].slice.call(card.querySelectorAll('.ch')):[];var st=(a[n+'_chunks']||{}).starts||[];
   play(S(n+'_chunks'),{mode:'chunk',starts:st,total:st.length,btn:b,cards:[],chunks:ch});return;}
  if(kind==='dlg'){var ls=[].slice.call(document.querySelectorAll('.dlg .ln'));play(S('dlg'),{mode:'dlg',starts:(a.dlg||{}).starts,total:ls.length,btn:b,cards:ls});return;}
  play(S(n),{mode:kind==='slow'?'slow':'single',btn:b,cards:card?[card]:[],starts:[0],total:0});return;}
 var ln=e.target.closest('.dlg .ln');if(ln){play(S(ln.dataset.k),{mode:'single',cards:[ln],starts:[0]});return;}
 var f=e.target.closest('.flip');if(f&&!e.target.closest('button')){f.classList.toggle('open');if(f.classList.contains('open')&&f.dataset.k)play(S(f.dataset.k),{mode:'single',cards:[f],starts:[0]});return;}
 var t=e.target.closest('.try');if(t&&!e.target.closest('button')){t.classList.toggle('open');return;}
 var r=e.target.closest('[data-run]');if(r&&r.dataset.run==='ko'){document.body.classList.toggle('hideko');r.classList.toggle('on',document.body.classList.contains('hideko'));}
});
/* daily check (localStorage only) */
var K='de100',all=JSON.parse(localStorage.getItem(K)||'{}'),me=all[meta.id]||{steps:[]},boxes=[].slice.call(document.querySelectorAll('.chk input'));
function save(){me.steps=boxes.map(function(x){return x.checked;});var ok=boxes.length&&boxes.every(function(x){return x.checked;});
 if(ok&&!me.done)me.done=new Date().toISOString().slice(0,10);if(!ok)delete me.done;all[meta.id]=me;localStorage.setItem(K,JSON.stringify(all));
 var d=document.querySelector('.done');if(d){d.style.display=me.done?'block':'none';d.textContent='오늘 공부 완료! '+(me.done||'');}}
boxes.forEach(function(x,i){x.checked=!!me.steps[i];x.addEventListener('change',save);});save();
window.__playerReady=1;
})();
