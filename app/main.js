/* 웰컴 잉글리시 100 app (PWA): hash routes  #/  #/day/N  #/talk/N  #/install  — needs ../app.js (dePlay/stopAll), content.js, talk.js */
(function(){
var D=window.DAYS,V=document.getElementById('view'),AU='../audio/';
function $(s,r){return (r||document).querySelector(s);}function $$(s,r){return [].slice.call((r||document).querySelectorAll(s));}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function did(n){return 'd'+('00'+n).slice(-3);}
function day(n){return D.filter(function(x){return x.id===+n;})[0];}
/* ---------- progress (shared keys with the day pages and the talk page) ---------- */
function prog(){var a=JSON.parse(localStorage.getItem('de100app')||'{}');a.done=a.done||{};var s=JSON.parse(localStorage.getItem('de100')||'{}');
 Object.keys(s).forEach(function(k){if(s[k]&&s[k].done){var n=+String(k).replace(/\D/g,'');if(n&&!a.done[n])a.done[n]=s[k].done;}});return a;}
function saveProg(a){localStorage.setItem('de100app',JSON.stringify(a));}
function today(){var d=new Date();return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2);}
function markDay(){var m=location.hash.match(/^#\/(day|speak|test)\/(\d+)/);if(m)try{enrollDay(+m[2]);}catch(e){}var K='de100talk',st=JSON.parse(localStorage.getItem(K)||'{}');st.dates=st.dates||[];if(st.dates.indexOf(today())<0)st.dates.push(today());localStorage.setItem(K,JSON.stringify(st));}
function streak(){var st=JSON.parse(localStorage.getItem('de100talk')||'{}'),ds=st.dates||[],n=0,d=new Date();
 function key(x){return x.getFullYear()+'-'+('0'+(x.getMonth()+1)).slice(-2)+'-'+('0'+x.getDate()).slice(-2);}
 var x=new Date(d);if(ds.indexOf(key(x))<0)x.setDate(x.getDate()-1);while(ds.indexOf(key(x))>=0){n++;x.setDate(x.getDate()-1);}
 var dots='';for(var k=13;k>=0;k--){var y=new Date(d);y.setDate(d.getDate()-k);dots+='<i class="'+(ds.indexOf(key(y))>=0?'on':'')+'"></i>';}
 return '🔥 <b>'+n+'</b>일 연속 · <span class="dots">'+dots+'</span>'+finDate(n);}
/* finish date (batch3 #5): one Day a day from today -> date the current Book ends (Books = 30 Days) */
/* 📚 BOOKS: Book 1 = Day 1-30, Book 2 = 31-60, Book 3 = 61-100 (decided 2026-12-02). Book-complete screen + end state. */
var BOOKR=[[1,30],[31,60],[61,100]];
function bookOf(id){for(var i=0;i<BOOKR.length;i++)if(id>=BOOKR[i][0]&&id<=BOOKR[i][1])return i+1;return BOOKR.length;}
function bookDays(b){return D.filter(function(d){return bookOf(d.id)===b;});}
function bookDone(b){var p=prog(),L=bookDays(b);return L.length>0&&L.every(function(d){return p.done[d.id];});}
function bookCheck(n){var b=bookOf(n);if(bookDone(b)){var s={};try{s=JSON.parse(localStorage.getItem('de100book')||'{}')||{};}catch(e){}if(!s[b]){s[b]=today();localStorage.setItem('de100book',JSON.stringify(s));setTimeout(function(){location.hash='#/bookdone/'+b;},900);}}}
function bookScreen(b){var L=bookDays(b);if(!L.length){location.hash='#/';return;}var nx=bookDays(b+1),p=prog(),last=L[L.length-1].id,full=L[0].id===BOOKR[b-1][0]&&last===BOOKR[b-1][1];window.__bookScreen=b;
 V.innerHTML=top('🎉 '+b+'권 완주! · Book '+b+' complete','',['#/','오늘 · Today'])+'<div class="card bookdone"><div class="big">Day '+L[0].id+'–'+last+' ✓</div>'+
  '<p>'+L.length+'일 동안 매일 영어를 들었어요. 정말 잘했어요! · You studied English for '+L.length+' days. Well done!</p>'+
  '<p class="n2">복습은 계속 날짜에 맞춰 나와요. · Your reviews keep coming on their dates.</p>'+
  (nx.length?'<a class="go" href="#/day/'+nx[0].id+'">'+(b+1)+'권 시작 ▶ · Start Book '+(b+1)+' (Day '+nx[0].id+')</a>':
   '<p class="inst">'+(full&&b<BOOKR.length?(b+1)+'권은 곧 열려요. 새 내용이 오면 앱이 알려 줘요. · Book '+(b+1)+' opens soon.':!full?'다음 Day들은 곧 열려요. · More Days open soon.':'100일 완주! 축하해요 · You finished all 100 Days!')+'</p>')+
  '<a class="go lplink" href="#/loop">🎧 매일 듣기 루프 · Daily listen loop</a></div>';}
function finDate(n){try{var p=prog(),bk=0,left=0;for(var i=0;i<D.length;i++){if(!p.done[D[i].id]){bk=bookOf(D[i].id);break;}}if(!bk)return '';
 for(var j=0;j<D.length;j++){var b=bookOf(D[j].id);if(b===bk&&!p.done[D[j].id])left++;}
 var f=new Date();f.setDate(f.getDate()+left-1);window.__finDate={book:bk,left:left,date:f.toISOString().slice(0,10)};
 return '<div class="findate">📅 '+(n>0?'이대로 매일 하면':'오늘부터 매일 하면')+' <b>'+(f.getMonth()+1)+'월 '+f.getDate()+'일</b>에 '+bk+'권을 끝내요 · Keep going and you finish Book '+bk+' on <b>'+f.toLocaleDateString('en-US',{month:'short',day:'numeric'})+'</b></div>';}catch(e){return '';}}
function todayDay(){var p=prog();for(var i=0;i<D.length;i++)if(!p.done[D[i].id])return D[i].id;return D[D.length-1].id;}
/* ---------- install state ---------- */
var standalone=(window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true;
var isIOS=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
var deferred=null;window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();deferred=e;$$('.instbtn').forEach(function(b){b.hidden=false;});if(location.hash.indexOf('#/install')===0)install();});
/* first open from the QR code (not yet on the home screen): show the one-button install screen once */
try{if(!standalone&&!localStorage.getItem('de100inst')&&!localStorage.getItem('de100first')&&(!location.hash||location.hash==='#/')){localStorage.setItem('de100first','1');location.replace('#/install');}}catch(e){}
var SR=window.SpeechRecognition||window.webkitSpeechRecognition;
/* ---------- settings ---------- */
var S=JSON.parse(localStorage.getItem('de100set')||'{"bg":true}');window.deKeepPlaying=!!S.bg;
function setBg(v){S.bg=v;window.deKeepPlaying=v;localStorage.setItem('de100set',JSON.stringify(S));}
/* ---------- offline day packs ---------- */
function urls(d){return d.files.map(function(f){return new URL(AU+did(d.id)+'/'+f+'.mp3',location.href).href.replace('/'+did(d.id)+'/../talk/','/talk/');});}
function cname(n){return 'de100-day-'+('00'+n).slice(-3);}
function has(n){if(!window.caches)return Promise.resolve(false);return caches.has(cname(n));}
function download(n,cb,fresh){var d=day(n),u=urls(d).concat((d.xf||[]).map(function(f){return new URL(f,location.href).href;})),i=0,fail=0;if(!window.caches){cb&&cb('이 브라우저는 내려받기를 지원하지 않아요.');return Promise.resolve(false);}
 return caches.open(cname(n)).then(function(c){function next(){if(i>=u.length)return Promise.resolve();var x=u[i++];
  return fetch(x,fresh?{cache:'reload'}:undefined).then(function(r){if(!r.ok)throw 0;return c.put(x,r);}).catch(function(){fail++;}).then(function(){cb&&cb(Math.round(100*i/u.length)+'%');return next();});}
  return next();}).then(function(){if(fail){cb&&cb('일부 파일을 받지 못했어요 ('+fail+'개). 인터넷 연결을 확인하고 다시 눌러 주세요.');return false;}cb&&cb('완료');return true;});}
function remove(n){return window.caches?caches.delete(cname(n)):Promise.resolve(false);}
function usage(el){if(navigator.storage&&navigator.storage.estimate)navigator.storage.estimate().then(function(e){el.textContent='이 휴대폰에 저장한 양: 약 '+(e.usage/1e6).toFixed(1)+' MB';});}
/* ---------- screens ---------- */
function top(title,sub,back){return '<button class="fsback" data-big="0">가 보통 글씨로 · Normal text</button><header class="atop">'+(back?'<a class="aback" href="'+back[0]+'" aria-label="'+esc(back[1])+'">← '+esc(String(back[1]).split(' · ')[0])+'</a>':'')+'<div class="hbtn"><button class="hbig" data-bigtog aria-pressed="'+bigOn()+'" aria-label="'+'글자 크기 바꾸기 · Text size: '+BIGL[bigLv()]+'">가 글자<small><span class="bn">A 보통</span><span class="bb">A+ 크게</span><span class="bx">A++</span> · Text</small></button><button data-go="#/update" class="hupd"><span class="u0">🔄 업데이트</span><span class="u1">🔴 새 버전</span><span class="u2">✓ 최신</span><small><span class="u0">Update</span><span class="u1">New · tap</span><span class="u2">Up to date</span></small></button><button data-go="#/settings">⚙ 설정<small>Settings</small></button>'+((standalone||lsGet('de100inst'))?'':'<button class="hinst" data-inst>📲 바탕화면에 두기<small>핸드폰에 저장</small></button>')+'</div><div class="k">웰컴 잉글리시 100</div><h1>'+esc(title)+'</h1>'+(sub?'<div class="sub">'+sub+'</div>':'')+'</header>';}
/* ---------- big text (persists) ---------- */
/* 3 sizes (trend ticket #1): 0 = A normal, 1 = A+ big (zoom 1.3, the old 'big'), 2 = A++ bigger (zoom 1.5) */
function bigLv(){var v=localStorage.getItem('de100big');return v==='2'?2:v==='1'?1:0;}
function bigOn(){return bigLv()>0;}
var BIGL=['A 보통 · Normal','A+ 크게 · Big','A++ 더 크게 · Bigger'];
function bigSet(v){localStorage.setItem('de100big',String(v));document.documentElement.classList.toggle('bigtext',v>0);document.documentElement.classList.toggle('bigtext2',v===2);}
bigSet(bigLv());
function bigBtn(){return '<div class="fsz" role="group"><span>글자 크기 · Text size</span><button class="fszb" data-big="0">A<small>보통</small></button><button class="fszb" data-big="1">A+<small>크게</small></button><button class="fszb" data-big="2">A++<small>더 크게</small></button></div>';}
window.deBigBtn=bigBtn;
function bindBig(){}
/* one handler for every 「글자 크기」 picker and the 「가 보통 글씨로」 button (state is shown by CSS from html.bigtext) */
/* header 「가 글자」 button toggles normal <-> big */
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-big],[data-bigtog]');if(!b)return;var v=b.hasAttribute('data-bigtog')?(bigLv()+1)%3:+b.dataset.big||0;if(v===bigLv())return;
 bigSet(v);
 [].forEach.call(document.querySelectorAll('.hbig'),function(x){x.setAttribute('aria-pressed',String(v>0));x.setAttribute('aria-label','글자 크기 바꾸기 · Text size: '+BIGL[v]);});
 try{window.dispatchEvent(new Event('resize'));}catch(x){}});
/* ---------- auto review: due queue +1/+3/+7/+14/+30 days from first study; overdue carried forward; no 'Done' tap needed ---------- */
function dstr(dt){return dt.getFullYear()+'-'+('0'+(dt.getMonth()+1)).slice(-2)+'-'+('0'+dt.getDate()).slice(-2);}
var DUEI=[1,3,7,14,30];
function addD(s,k){var p=s.split('-'),dt=new Date(+p[0],+p[1]-1,+p[2]);dt.setDate(dt.getDate()+k);return dstr(dt);}
function dueGet(){try{return JSON.parse(localStorage.getItem('de100due')||'{}')||{};}catch(e){return {};}}
function dueSet(q){localStorage.setItem('de100due',JSON.stringify(q));}
function enrollDay(n,first){var d=day(n);if(!d||!d.sentences)return;var q=dueGet(),f=first||today(),ch=0;
 (d.must&&d.must.length?d.must:[1,2]).forEach(function(k){var id=n+'_'+k;if(!d.sentences[k-1]||q[id])return;q[id]={s:f,st:0,due:addD(f,DUEI[0])};ch=1;});if(ch)dueSet(q);}
function dueAdvance(id){var q=dueGet(),e=q[id];if(!e)return;e.st++;if(e.st>=DUEI.length){e.due=null;}else{var nx=addD(e.s,DUEI[e.st]),tm=addD(today(),1);e.due=nx>tm?nx:tm;}q[id]=e;dueSet(q);window.__dueAdv=(window.__dueAdv||0)+1;}
function reviewItems(){var p=prog(),t=today(),q=dueGet();
 Object.keys(p.done).forEach(function(id){var dd=p.done[id];if(/^\d{4}-\d\d-\d\d$/.test(String(dd)))enrollDay(+id,dd);});q=dueGet();   /* Days marked done before the queue existed */
 var out=Object.keys(q).filter(function(id){return q[id].due&&q[id].due<=t;}).sort(function(a,b){return q[a].due<q[b].due?-1:q[a].due>q[b].due?1:0;}).map(function(id){var x=id.split('_'),n=+x[0],k=+x[1],d=day(n),s=d&&d.sentences[k-1];
  return s?{day:n,en:s.en,ko:s.ko,id:id,src:'../audio/'+did(n)+'/s'+('0'+k).slice(-2)+'.mp3'}:null;}).filter(Boolean);
 var st=(window.deStars?window.deStars():[]).filter(function(x){return [1,3,7].some(function(k){var dt=new Date();dt.setDate(dt.getDate()-k);return x.saved===dstr(dt);});}).slice(0,2);
 var pick=out.slice(0,8-st.length);window.__dueN=out.length;
 st.forEach(function(x){pick.push({day:0,en:x.en,ko:x.ko,src:null,star:1});});return pick;}
var REVT=0;document.addEventListener('click',function(e){if(e.target.closest('#pstop'))REVT++;},true);window.addEventListener('hashchange',function(){REVT++;});
function playReview(items,btn){var tok=++REVT,i=0,rep=0;
 function next(){if(tok!==REVT)return;if(i>=items.length){$$('.rv').forEach(function(r){r.classList.remove('now');});window.__revDone=1;return;}
  $$('.rv').forEach(function(r,k){r.classList.toggle('now',k===i);if(k===i&&window.deCenter)window.deCenter(r);});var it=items[i];
  var after=function(){if(tok!==REVT)return;rep++;if(rep>=2){rep=0;if(it.id)dueAdvance(it.id);i++;}window.__revPlays=(window.__revPlays||0)+1;setTimeout(next,rep?800:1500);};
  if(!it.src&&window.deTR){window.deTR.say(it.en,'en',0.9,after);return;}   /* saved sentence (no recording): phone voice */
  dePlay(it.src,{label:'🔁 오늘 복습 '+(i+1)+' / '+items.length,btn:btn,onend:after});}
 next();}
/* ---------- daily reminder: calendar event (no server); Android app bonus: notification ---------- */
function icsFor(h){var now=new Date(),st=new Date();st.setHours(h,0,0,0);if(st<now)st.setDate(st.getDate()+1);
 var z=function(n){return ('0'+n).slice(-2);},loc=st.getFullYear()+z(st.getMonth()+1)+z(st.getDate())+'T'+z(h)+'0000',
  stamp=now.toISOString().replace(/[-:]/g,'').replace(/.d+/,''),url=new URL('./',location.href).href;
 return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//daily-english//app//KO','CALSCALE:GREGORIAN','BEGIN:VEVENT','UID:de100-daily-'+h+'@daily-english','DTSTAMP:'+stamp,'DTSTART:'+loc,'DURATION:PT10M','RRULE:FREQ=DAILY',
  'SUMMARY:웰컴영어 10분','DESCRIPTION:오늘의 영어 10분: '+url,'URL:'+url,'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:웰컴영어 10분','TRIGGER:PT0M','END:VALARM','END:VEVENT','END:VCALENDAR'].join('\r\n')+'\r\n';}
function remind(h){var ics=icsFor(h);window.__ics=ics;var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([ics],{type:'text/calendar;charset=utf-8'}));a.download='웰컴영어_알림.ics';document.body.appendChild(a);a.click();setTimeout(function(){a.remove();},1000);
 localStorage.setItem('de100remind',String(h));$('#remst').textContent='달력 앱이 열리면 「추가」 또는 「저장」을 누르세요. 매일 '+(h===7?'아침 7시 · 7 AM':h===12?'낮 12시 · 12 PM':'저녁 9시 · 9 PM')+'에 알려 줘요.';
 if(standalone&&'Notification' in window&&navigator.serviceWorker){Notification.requestPermission().then(function(pm){if(pm!=='granted')return;navigator.serviceWorker.ready.then(function(reg){if(reg.periodicSync)reg.periodicSync.register('de100-daily',{minInterval:12*3600*1000}).then(function(){window.__psync=1;}).catch(function(){});});});}}
/* ---------- 🔄 새 내용 받기 · Get updates (version.json on the site; one tap = new files + reload) ---------- */
var APPV='2026.12.23-1';window.APPV=APPV;var EDN=/\/g\//.test(location.pathname)?'general':'pastors';
function vfetch(){return fetch('../version.json?t='+Date.now(),{cache:'no-store'}).then(function(r){if(!r.ok)throw 0;return r.json();});}
function vnotes(j){return '<div class="updn"><b>이번에 달라진 점 · What is new</b><ul>'+(j.notes_ko||[]).map(function(k,i){return '<li>'+esc(k)+'<br><span class="n2">'+esc((j.notes_en||[])[i]||'')+'</span></li>';}).join('')+'</ul></div>';}
function doUpdate(st){st.innerHTML='<p>⏳ 새 내용을 받는 중… · Downloading…</p>';localStorage.setItem('de100redl','1');
 if(window.WEUpgrade){WEUpgrade.run('1',window.__vj||null,st);return;}   /* shared 업그레이드 (site/shared/upgrade.js): drop shell cache + service worker, reload, keep every saved key; shows 「새 기능이 들어왔습니다」 after */
 var go=function(){location.reload();};if(!navigator.serviceWorker){go();return;}
 navigator.serviceWorker.getRegistration().then(function(reg){if(!reg){go();return;}var t=setTimeout(go,15000);
  navigator.serviceWorker.addEventListener('controllerchange',function(){clearTimeout(t);go();});
  reg.update().then(function(){if(!reg.installing&&!reg.waiting){clearTimeout(t);go();}}).catch(function(){clearTimeout(t);go();});}).catch(go);}
function vcheck(st,auto){if(!navigator.onLine){if(!auto)st.innerHTML='<p>📶 인터넷에 연결되면 받을 수 있어요. · You can get it when you are online.</p>';return Promise.resolve(null);}
 if(!auto)st.innerHTML='<p>⏳ 확인하는 중… · Checking…</p>';
 return vfetch().then(function(j){window.__vj=j;if(j.version===APPV){if(!auto)st.innerHTML='<p class="updok">✓ 최신 버전이에요 · Up to date<br><span class="n2">'+esc(j.version)+' · '+esc(j.date)+'</span></p>';return null;}
  st.innerHTML='<div class="updnew"><b>🆕 새 버전이 있어요 · New version</b> <span class="n2">'+esc(j.version)+' · '+esc(j.date)+'</span>'+vnotes(j)+'<button class="go updnow">⬇ 지금 받기 · Update now</button></div>';
  st.querySelector('.updnow').onclick=function(){doUpdate(st);};return j;})
  .catch(function(){if(!auto)st.innerHTML='<p>📶 인터넷에 연결되면 받을 수 있어요. · You can get it when you are online.</p>';return null;});}
function pdfInfo(st){st.innerHTML='<p>⏳ …</p>';vfetch().then(function(j){var p=(j.pdf||{})[EDN]||{};
  if(p.status!=='ready'||!p.url){st.innerHTML='<p>📕 곧 나와요 · Coming soon</p>';return;}
  st.innerHTML='<p><b>'+esc(p.title||'웰컴 잉글리시 100')+'</b><br><span class="n2">'+esc(p.version||'')+' · '+esc(p.date||'')+'</span></p>'+((p.notes_ko||[]).length?'<div class="updn"><b>이번 판에서 달라진 점 · What changed</b><ul>'+p.notes_ko.map(function(k){return '<li>'+esc(k)+'</li>';}).join('')+'</ul></div>':'')+
   '<a class="go" href="'+esc(p.url)+'" download>⬇ PDF 받기 · Download PDF</a>';}).catch(function(){st.innerHTML='<p>📶 인터넷에 연결되면 받을 수 있어요. · You can get it when you are online.</p>';});}
/* 🌙 dark mode (batch3 ticket #1): saved on the phone, works with A/A+/A++ */
function darkOn(){return localStorage.getItem('de100dark')==='1';}
function darkSet(on){localStorage.setItem('de100dark',on?'1':'0');document.documentElement.classList.toggle('dark',!!on);$$('.darkgo').forEach(function(b){b.setAttribute('aria-pressed',!!on);b.innerHTML=on?'☀ 밝은 화면 · Light mode':'🌙 어두운 화면 · Dark mode';});}
document.documentElement.classList.toggle('dark',darkOn());
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.darkgo');if(b)darkSet(!darkOn());});
/* 💾 PROGRESS SAFETY: ask the browser to keep our data; export / import progress as a code or a file (no account) */
function bkData(){var o={};for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(k&&k.indexOf('de100')===0)o[k]=localStorage.getItem(k);}return o;}
function bkCode(){return 'WE1:'+btoa(unescape(encodeURIComponent(JSON.stringify(bkData()))));}
function bkRead(t){t=String(t||'').trim();var j=null;try{if(t.indexOf('WE1:')===0)j=JSON.parse(decodeURIComponent(escape(atob(t.slice(4).replace(/\s+/g,'')))));else j=JSON.parse(t);}catch(e){return null;}
 if(!j||typeof j!=='object')return null;var ks=Object.keys(j).filter(function(k){return k.indexOf('de100')===0&&typeof j[k]==='string';});return ks.length?{j:j,ks:ks}:null;}
function bkApply(r,st){if(!r){st.textContent='코드를 읽지 못했어요. 처음부터 끝까지 그대로 붙여 넣어 주세요. · Could not read the code.';return;}
 if(!confirm('이 휴대폰의 진도를 백업한 진도로 바꿀까요? · Replace this phone\'s progress with the backup?'))return;r.ks.forEach(function(k){localStorage.setItem(k,r.j[k]);});window.__bkImported=r.ks.length;st.textContent='✓ 진도를 되살렸어요 ('+r.ks.length+') · Restored';setTimeout(function(){location.reload();},800);}
function bkPersist(el){if(!(navigator.storage&&navigator.storage.persist))return;navigator.storage.persisted().then(function(p){return p||navigator.storage.persist();}).then(function(p){window.__persist=!!p;if(el)el.textContent=p?'🔒 이 휴대폰에 진도가 안전하게 저장돼요 · Saved safely on this phone':'⚠ 휴대폰이 공간이 모자라면 진도를 지울 수 있어요. 가끔 백업해 두세요. · Back up now and then.';}).catch(function(){});}
function bkCard(){return '<details class="card bkc"><summary>💾 진도 백업 · Back up progress</summary><div id="bkst0" class="n2"></div><p class="n2">휴대폰을 바꾸거나 앱을 지워도 진도를 되살릴 수 있어요. 가입은 필요 없어요. · Keep your progress when you change phones. No account.</p>'+
 '<button class="big2" id="bkcopy">📋 백업 코드 복사 · Copy backup code</button><button class="big2" id="bkfile">⬇ 백업 파일 저장 · Save backup file</button>'+
 '<textarea id="bktxt" rows="3" placeholder="백업 코드를 여기에 붙여 넣으세요 · Paste a backup code here"></textarea><button class="big2" id="bkin">♻ 코드로 되살리기 · Restore from code</button>'+
 '<label class="big2 bkfl">📂 파일로 되살리기 · Restore from file<input type="file" id="bkfi" accept=".json,.txt,application/json,text/plain" hidden></label><div id="bkst" class="n2"></div></details>';}
function bkBind(){var c=document.getElementById('bkcopy');if(!c)return;var st=document.getElementById('bkst');bkPersist(document.getElementById('bkst0'));
 c.onclick=function(){var t=bkCode();document.getElementById('bktxt').value=t;window.__bkCode=t.length;(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(function(){st.textContent='✓ 복사했어요. 카카오톡 나에게 보내기 등에 붙여 넣어 두세요. · Copied.';},function(){st.textContent='아래 칸의 코드를 길게 눌러 복사해 두세요. · Long-press the box to copy.';});};
 document.getElementById('bkfile').onclick=function(){var b=new Blob([bkCode()],{type:'text/plain'}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='welcome-english-backup-'+today()+'.txt';document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},1000);st.textContent='✓ 파일로 저장했어요 · Saved';};
 document.getElementById('bkin').onclick=function(){bkApply(bkRead(document.getElementById('bktxt').value),st);};
 document.getElementById('bkfi').onchange=function(e){var f=e.target.files&&e.target.files[0];if(!f)return;var r=new FileReader();r.onload=function(){bkApply(bkRead(r.result),st);};r.readAsText(f);};}
/* 한글 도움 (rule 2026-12-04): optional, hidden first, off-switch; Day ko_sound fades by Book (B1 5, B2 2, B3 1 per Day) */
window.deHK={on:function(){return localStorage.getItem('de100hk')!=='off';},cap:function(n){var b=bookOf(n);return b===1?5:b===2?2:1;}};
function settingsCard(){return '<div class="card setc" id="setc"><b>⚙ 설정 · Settings</b>'+bigBtn()+'<button class="big2 hkset" aria-pressed="'+window.deHK.on()+'">'+(window.deHK.on()?'🔤 한글 도움 끄기 · Sound help off':'🔤 한글 도움 켜기 · Sound help on')+'</button>'+'<button class="big2 darkgo" aria-pressed="'+darkOn()+'">'+(darkOn()?'☀ 밝은 화면 · Light mode':'🌙 어두운 화면 · Dark mode')+'</button>'+'<div class="n2">버전 · Version '+esc(APPV)+'</div>'+
 '<div class="agerow n2" id="agerow"></div><button id="updgo" class="big2">🔄 새 내용 받기 · Get updates</button><div id="updst"></div><button id="pdfgo" class="big2">📕 최신 PDF 받기 · Latest PDF</button><div id="pdfst"></div></div>'+bkCard();}
function ageRow(){var r=document.getElementById('agerow');if(!r)return;r.innerHTML='🔞 '+esc(AGEQ)+'<br>'+(ageOK()?'✓ 만 18세 이상으로 확인했어요 · Confirmed 18+':ageNo()?'AI 기능 꺼짐 · AI features off':'아직 확인하지 않았어요 · Not confirmed yet')+
  ' <button class="nolink" id="agechg">'+(ageOK()?'AI 기능 끄기 · Turn AI off':'AI 기능 켜기 (만 18세 이상) · Turn AI on (18+)')+'</button>';
 document.getElementById('agechg').onclick=function(){if(ageOK()){localStorage.setItem('de100age','n');ageSync();ageRow();}else{localStorage.removeItem('de100age');ageSync();ageGate(function(){ageRow();route();},function(){ageRow();});}};}
function bindSettings(){ageRow();bkBind();var hs=document.querySelector('.hkset');if(hs)hs.onclick=function(){localStorage.setItem('de100hk',window.deHK.on()?'off':'on');hs.setAttribute('aria-pressed',window.deHK.on());hs.textContent=window.deHK.on()?'🔤 한글 도움 끄기 · Sound help off':'🔤 한글 도움 켜기 · Sound help on';};var u=document.getElementById('updgo');if(!u)return;u.onclick=function(){vcheck(document.getElementById('updst'),false);};document.getElementById('pdfgo').onclick=function(){pdfInfo(document.getElementById('pdfst'));};
 if(location.hash==='#/update'||location.hash==='#/settings'){var g=location.hash;history.replaceState(null,'','#/');setTimeout(function(){homeGo(g);},60);}
 vbar();}
/* header buttons 「🔄 업데이트」 / 「⚙ 설정」 (every main screen) */
function homeGo(g){var c=document.getElementById('setc');if(!c)return;c.scrollIntoView({block:'start'});c.classList.add('flash');setTimeout(function(){c.classList.remove('flash');},1500);if(g==='#/update')vcheck(document.getElementById('updst'),false);}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.hbtn [data-go]');if(!b)return;var g=b.dataset.go;if(document.getElementById('setc')&&(!location.hash||location.hash==='#/'))homeGo(g);else location.hash=g;});
/* every time the app opens or comes back: yellow bar when a newer version exists (✕ hides it until the next version) */
var vLast=0;
var vJ=null;
function vbar(){if(!navigator.onLine||Date.now()-vLast<30000){if(vJ)showBar(vJ);return;}vLast=Date.now();
 vfetch().then(function(j){window.__vbarChecked=(window.__vbarChecked||0)+1;vJ=j;showBar(j);}).catch(function(){});}
function showBar(j){var o=document.getElementById('updbar');if(o)o.remove();   /* the red header button replaces the old yellow bar */
  var nw=j.version!==APPV,h=document.documentElement;h.classList.toggle('vnew',nw);h.classList.toggle('vok',!nw);window.__vstate=nw?'new':'ok';if(nw)vbuzz(j.version);}
/* one soft buzz per new version, on the next tap (browsers need a gesture); never in the interpreter */
function vbuzz(v){if(localStorage.getItem('de100vbuzz')===v||vbuzz.on)return;vbuzz.on=1;var f=function(){if(/^#\/tr/.test(location.hash))return;document.removeEventListener('pointerdown',f,true);vbuzz.on=0;if(localStorage.getItem('de100vbuzz')===v)return;localStorage.setItem('de100vbuzz',v);
  try{navigator.vibrate&&navigator.vibrate(60);}catch(e){}try{var C=window.AudioContext||window.webkitAudioContext,c=new C(),o=c.createOscillator(),g=c.createGain(),t=c.currentTime;o.type='sine';o.frequency.value=520;g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(0.07,t+0.03);g.gain.exponentialRampToValueAtTime(0.0001,t+0.4);o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+0.45);window.__vbuzzed=v;}catch(e){}};
 document.addEventListener('pointerdown',f,true);}
setTimeout(vbar,1200);
document.addEventListener('visibilitychange',function(){if(document.visibilityState==='visible'){vLast=0;vbar();}});
window.addEventListener('hashchange',function(){if(/^#\/tr/.test(location.hash)){var o=document.getElementById('updbar');if(o)o.remove();}else if(vJ)showBar(vJ);});
/* after an update: refresh the days already downloaded, quietly */
if(window.WEUpgrade)WEUpgrade.after('1');
if(localStorage.getItem('de100redl')==='1'){localStorage.removeItem('de100redl');window.__redl=0;setTimeout(function(){if(!window.caches)return;caches.keys().then(function(ks){ks.filter(function(k){return /^de100-day-\d{3}$/.test(k);}).forEach(function(k){var n=+k.slice(-3);if(day(n))download(n,null,true).then(function(){window.__redl++;});});});},1500);window.__updated=APPV;}
/* 💬 short replies (TOP10 #5): Korean question shown -> English question x2 -> you answer first (4 s, skip) -> 2-3 model answers, each in its own American voice, x2 */
function replyScreen(ci){var R=window.REPLY||[];var h=top('💬 짧게 대답하기','Short replies',['#/','홈 · Home']);
 if(ci==null||!R[ci]){h+='<p class="n2">질문을 듣고 먼저 짧게 대답해 보세요. 그다음 원어민 대답 2–3개를 들어요. · Hear the question, answer first, then hear 2-3 short answers.</p>'+R.map(function(c,i){return '<a class="go" href="#/reply/'+i+'">'+esc(c.ko)+' · '+esc(c.en)+' <small>('+c.items.length+')</small></a>';}).join('');V.innerHTML=h;bindBig();return;}
 var C=R[ci];h+='<h2>'+esc(C.ko)+' · '+esc(C.en)+'</h2><div class="card rpcard"><div class="rpbox"></div></div><a class="nolink" href="#/reply">← 다른 장면 · Other scenes</a>';V.innerHTML=h;bindBig();
 var card=$('.rpcard'),box=$('.rpbox');
 function run(i){var it=C.items[i],tm=null,stopped=false;window.__rpStep=i;
  box.innerHTML='<div class="n2">'+(i+1)+' / '+C.items.length+'</div><div class="rpq ko">'+esc(it.qk)+'</div><div class="rpen big" hidden>'+esc(it.q)+'</div>'+(/your name/i.test(it.q)?'<p class="rphint" hidden>💡 또는 자기 이름을 말해 보세요 · or say your own name</p>':'')+
   '<div class="rpst">👂 질문 듣기 · Listen to the question</div><div class="rpwait" hidden><div class="rpbar"><i></i></div><button class="big2 rpskip">⏭ 건너뛰기 · Skip</button></div><div class="rpans"></div>'+
   '<div class="olrow"><button class="big2 rpre">🔁 처음부터 · Again</button><button class="go rpnx">'+(i<C.items.length-1?'다음 질문 ▶ · Next':'✓ 끝! 처음부터 · Done, again')+'</button></div>';
  var st=box.querySelector('.rpst'),btn=box.querySelector('.rpre'),seq=[];
  function play(src,cb){if(stopped)return;window.__rpPlays=(window.__rpPlays||[]).concat([src.split('/').slice(-1)[0]]);window.__playErr=null;dePlay(src,{mode:'single',btn:btn,cards:[card],starts:[0],onend:function(){setTimeout(cb,350);}});
   var iv=setInterval(function(){if(window.__playErr){clearInterval(iv);cb();}else if(!btn.classList.contains('act'))clearInterval(iv);},400);}
  function answers(){var A=box.querySelector('.rpans'),j=0,r=0;st.textContent='🎧 이렇게도 대답해요 · Short answers';box.querySelector('.rpen').hidden=false;
   function nx(){if(j>=it.ans.length){st.textContent='✓ 다시 대답해 보세요 · Try again yourself';window.__rpDone=(window.__rpDone||0)+1;return;}var a=it.ans[j];if(r===0)A.insertAdjacentHTML('beforeend','<div class="rpa"><b>'+esc(a.en)+'</b><span class="n2">'+esc(a.ko)+'</span></div>');
    play(a.a+'.mp3',function(){r++;if(r>=2){r=0;j++;}nx();});}
   nx();}
  function wait(){st.textContent='🗣 먼저 대답해 보세요! · Your answer first';var w=box.querySelector('.rpwait'),hn=box.querySelector('.rphint');w.hidden=false;if(hn)hn.hidden=false;var bar=w.querySelector('i');bar.style.transition='none';bar.style.width='0';
   setTimeout(function(){bar.style.transition='width 4s linear';bar.style.width='100%';},30);window.__rpWait=(window.__rpWait||0)+1;
   var go=function(){clearTimeout(tm);if(w.hidden)return;w.hidden=true;answers();};tm=setTimeout(go,4000);w.querySelector('.rpskip').onclick=go;}
  st.textContent='👂 질문 듣기 · Listen to the question';
  play(it.qa+'_slow.mp3',function(){play(it.qa+'.mp3',wait);});
  btn.onclick=function(){stopped=true;clearTimeout(tm);try{stopAll();}catch(e){}run(i);};
  box.querySelector('.rpnx').onclick=function(){stopped=true;clearTimeout(tm);try{stopAll();}catch(e){}run(i<C.items.length-1?i+1:0);};}
 run(0);}
/* 🎧 daily listen loop (TOP10 #6): today + spaced earlier Days + saved lines; 4 passes, support fades; chime between items; resume */
function loopItems(){var p=prog(),t=todayDay(),out=[],seen={};
 function add(id,max,kind){var d=day(id);if(!d)return;(d.must&&d.must.length?d.must:[1,2]).slice(0,max).forEach(function(n){var s=d.sentences[n-1];if(!s||seen[id+'_'+n])return;seen[id+'_'+n]=1;
  out.push({day:id,en:s.en,ko:s.ko,kind:kind,src:'../audio/'+did(id)+'/s'+('0'+n).slice(-2)});});}
 add(t,4,'today');var sp=[];
 [1,3,7,14,30].forEach(function(k){var dt=new Date();dt.setDate(dt.getDate()-k);var key=dstr(dt);Object.keys(p.done).forEach(function(id){if(p.done[id]===key&&+id!==t&&sp.indexOf(+id)<0)sp.push(+id);});});
 if(!sp.length)[t-1,t-2].forEach(function(id){if(id>0&&day(id))sp.push(id);});
 var n0=out.length;sp.forEach(function(id){if(out.length-n0<8)add(id,2,'spaced');});
 (window.deStars?window.deStars():[]).slice(0,3).forEach(function(x){if(x&&x.en)out.push({day:0,en:x.en,ko:x.ko||'',kind:'saved',src:null});});
 return out;}
var LOOPP=[{ko:'1. 한국어 + 영어 보며 천천히',en:'Korean + English, slow',txt:2,s:'_slow',r:1,x:1},{ko:'2. 영어만 보며 두 번',en:'English only, twice',txt:1,s:'',r:1,x:2},{ko:'3. 글자 없이 소리만',en:'Sound only',txt:0,s:'',r:1,x:1},{ko:'4. 글자 없이 조금 빠르게',en:'Sound only, faster',txt:0,s:'',r:1.2,x:1}];
function chime(cb){try{var C=window.__chimeCtx||(window.__chimeCtx=new (window.AudioContext||window.webkitAudioContext)());if(C.state==='suspended')C.resume();var o=C.createOscillator(),g=C.createGain(),t0=C.currentTime;
 o.type='sine';o.frequency.setValueAtTime(880,t0);o.frequency.setValueAtTime(1320,t0+0.12);g.gain.setValueAtTime(0.0001,t0);g.gain.exponentialRampToValueAtTime(0.25,t0+0.02);g.gain.exponentialRampToValueAtTime(0.0001,t0+0.35);
 o.connect(g);g.connect(C.destination);o.start(t0);o.stop(t0+0.4);}catch(e){}window.__chimes=(window.__chimes||0)+1;setTimeout(cb,600);}
function loopScreen(){var L=loopItems(),key='de100loop',sv={};try{sv=JSON.parse(localStorage.getItem(key)||'{}')||{};}catch(e){}if(sv.date!==today())sv={};
 var h=top('🎧 매일 듣기 루프','Daily listen loop',['#/','홈 · Home']);
 if(!L.length){V.innerHTML=h+'<p class="n2">먼저 오늘의 Day를 시작해 보세요. · Start today\'s Day first.</p>';bindBig();return;}
 var nT=L.filter(function(x){return x.kind==='today';}).length,nS=L.filter(function(x){return x.kind==='spaced';}).length,nM=L.length-nT-nS;
 h+='<p class="n2">오늘 문장 '+nT+' · 지난 Day 다시 '+nS+(nM?' · ⭐ 저장한 문장 '+nM:'')+' — 4번 돌며 글자를 점점 줄여요. 화면을 꺼도 들려요. · Today '+nT+', earlier Days '+nS+(nM?', saved '+nM:'')+'. 4 rounds, less text each time.</p>'+
  '<div class="lpass">'+LOOPP.map(function(P,k){return '<span class="lpp" data-k="'+k+'">'+esc(P.ko)+'<small>'+esc(P.en)+'</small></span>';}).join('')+'</div>'+
  '<div class="card lpcard"><div class="lpst n2"></div><div class="lpko ko"></div><div class="lpen big"></div><div class="lphid" hidden>👂 소리에 집중 · Just listen</div></div>'+
  '<div class="olrow">'+(sv.p!=null?'<button class="go lpgo" data-r="1">▶ 이어 듣기 · Resume ('+(sv.p+1)+'/4)</button><button class="big2 lpgo" data-r="0">🔁 처음부터 · From the start</button>':'<button class="go lpgo" data-r="0">▶ 시작 · Start</button>')+'</div>'+
  '<div class="lplist">'+L.map(function(x,i){return '<div class="rv lpi" data-i="'+i+'"><div class="en">'+esc(x.en)+'</div><div class="n2">'+esc(x.ko)+' · '+(x.kind==='saved'?'⭐ Saved':x.kind==='today'?'오늘 · Today':'Day '+x.day)+'</div></div>';}).join('')+'</div>';
 V.innerHTML=h;bindBig();window.__loopN=L.length;if(sv.p>=2)$('.lplist').classList.add('lphide');   /* came back during a sound-only round: keep the text hidden */
 var card=$('.lpcard');
 function show(P,x,i){$$('.lpp').forEach(function(e){e.classList.toggle('now',+e.dataset.k===LOOPP.indexOf(P));});$$('.lpi').forEach(function(e){e.classList.toggle('now',+e.dataset.i===i);if(+e.dataset.i===i&&P.txt>0&&window.deCenter)window.deCenter(e);});
  $('.lpst').textContent=P.ko+' · '+P.en+' — '+(i+1)+' / '+L.length;$('.lpko').textContent=P.txt>=2?x.ko:'';$('.lpen').textContent=P.txt>=1?x.en:'';$('.lphid').hidden=P.txt>0;$('.lplist').classList.toggle('lphide',P.txt===0);}   /* sound-only passes: no text anywhere on screen */
 function run(p,i,tok){if(tok!==REVT)return;if(i>=L.length){p++;i=0;}
  if(p>=LOOPP.length){localStorage.setItem(key,JSON.stringify({date:today(),done:1}));$('.lpst').textContent='✓ 오늘 루프 끝! · Done for today';$('.lpko').textContent='';$('.lpen').textContent='';$('.lphid').hidden=true;$('.lplist').classList.remove('lphide');window.__loopDone=1;return;}
  localStorage.setItem(key,JSON.stringify({date:today(),p:p,i:i}));var P=LOOPP[p],x=L[i],rep=0;show(P,x,i);
  function one(){if(tok!==REVT)return;window.__loopLog=(window.__loopLog||[]).concat([[p,i,x.src?(x.src.split('/').slice(-2).join('/')+P.s):'tts',P.r,P.txt]]);
   var after=function(){if(tok!==REVT)return;rep++;if(rep<P.x){setTimeout(one,700);return;}chime(function(){run(p,i+1,tok);});};
   if(!x.src){if(window.deTR)window.deTR.say(x.en,'en',P.r>1?1.05:P.s?0.8:0.95,after);else after();return;}
   dePlay(x.src+P.s+'.mp3',{mode:P.s?'slow':'single',rate:P.r,label:'🎧 '+(p+1)+'/4 · '+(i+1)+'/'+L.length,btn:$('.lpgo'),cards:[card],starts:[0],onend:after});
   var iv=setInterval(function(){if(tok!==REVT){clearInterval(iv);return;}if(window.__playErr){clearInterval(iv);window.__playErr=null;after();}else if(!document.querySelector('.lpgo.act')&&!window.__loopBusy)clearInterval(iv);},500);}
  one();} $$('.lpgo').forEach(function(b){b.onclick=function(){var tok=++REVT,r=b.dataset.r==='1';run(r?sv.p:0,r?sv.i:0,tok);};});}
function home(){var p=prog(),t=todayDay(),td=day(t);
 var h=top('오늘의 영어','<div class="streak">'+streak()+'</div>')+'<div id="dramahero" class="dramaslot"></div>';setTimeout(function(){window.deDramaSlot&&window.deDramaSlot(t,'dramahero');},0);
 if(window.callScreen&&window.deTR&&window.deTR.url())h+='<div class="callhero"><a class="callmain" href="#/call/'+t+'"><b>🎙 AI와 실시간 영어 대화</b><span>Talk with AI in real time · DAY '+t+' '+esc(td.title_ko)+'</span><em id="hcq">무료 · 가입 없음 · 결제 없음</em></a><a class="callfree" href="#/call/free">💬 아무 주제로 대화 · Any topic</a><a class="callfree" href="../aitalk/index.html?app=1">🗣 네 명 중 골라 말하기 · Pick a partner</a></div>';
 if(window.deTR&&window.deTR.url())h+='<a class="trtop" href="#/tr">🗣 바로 통역 · Live interpreter<span>한국어 ↔ English · 누르고 바로 말하세요 · Tap and speak</span></a>';
 var rv=localStorage.getItem('de100revskip')===today()?[]:reviewItems();window.__revN=rv.length;
 if(rv.length)h+='<div class="card revcard"><b class="inst">🔁 오늘 복습 '+rv.length+'개</b>'+rv.map(function(x){return '<div class="rv"><div class="en">'+esc(x.en)+'</div><div class="n2">'+esc(x.ko)+' · '+(x.star?'⭐ 내가 저장한 문장 · Saved':'Day '+x.day)+'</div></div>';}).join('')+
  '<button id="revgo" class="go">▶ 복습 듣기 (2번씩)</button><button id="revskip" class="nolink">건너뛰기</button></div>';
 var allDone=D.every(function(d){return p.done[d.id];});   /* end state: every Day in the app is done */
 if(allDone)h+='<div class="card todaycard"><div class="k">✓ '+bookOf(t)+'권 완주 · Book '+bookOf(t)+' complete</div><div class="big">🎉 모든 Day를 끝냈어요 · All Days done</div><a class="go" href="#/bookdone/'+bookOf(t)+'">완주 화면 보기 · See it</a></div>';else
 h+='<div class="card todaycard"><div class="k">오늘 · DAY '+t+'</div><div class="big">'+esc(td.title_ko)+'</div><div class="n2">'+esc(td.title_en)+'</div><a class="go" href="#/day/'+t+'">시작하기 ▶ · Start</a></div>';
 if(window.CMAP)h+='<a class="go cmlink" href="#/map">🗺 전체 지도 · Course map<small>지금 어디쯤인지 보기 · Where am I?</small></a>';
 h+='<a class="go lplink" href="#/loop">🎧 매일 듣기 루프 · Daily listen loop<small>오늘 + 지난 Day 문장을 4번, 글자를 줄여 가며 · Today + earlier Days, 4 rounds</small></a>';
 if(window.LISTEN)h+=window.LISTEN.map(function(L){return '<a class="go lsgo" href="'+esc(L.url)+'" download>🎧 듣기 전용 파일 (출퇴근용) · Listen-only · '+esc(L.t)+'<small>한국어 1번 + 영어 3번, 그다음 영어만 3번 · Day마다 챕터'+(L.mb?' · '+L.mb+' MB':'')+'</small></a>';}).join('');
 if(window.TREND&&window.TREND.why)h+='<a class="go whygo" href="#/why">🤔 왜 안 들렸을까요? · Why you didn\'t hear it<small>영어 소리가 달라지는 4가지 · 4 ways English sounds change</small></a>';
 if(window.TREND&&window.TREND.pairs)h+='<a class="go prgo" href="#/pairs">🔀 헷갈리는 짝 · Tricky pairs<small>Are you / Do you 같은 첫 덩어리 고르기 · Pick the right start</small></a>';
 if(window.REPLY&&window.REPLY.length)h+='<a class="go rpgo" href="#/reply">💬 짧게 대답하기 · Short replies<small>질문 듣고 먼저 대답해 보기 · Hear a question, answer first</small></a>';
 h+='<div class="card"><button id="remgo" class="big2">⏰ 매일 알림 받기 · Daily reminder</button><div id="rempick" hidden><p class="inst">언제 알려 드릴까요?</p><button class="big2 remh" data-h="7">아침 7시 · 7 AM</button><button class="big2 remh" data-h="12">낮 12시 · 12 PM</button><button class="big2 remh" data-h="21">저녁 9시 · 9 PM</button></div><div id="remst" class="n2"></div></div>';
 h+='<div class="card"><b>⬇ 지하철·차에서도 듣기</b><p class="n2">인터넷이 없어도 들을 수 있게 미리 내려받아요. (대화 연습·AI·음성 인식은 인터넷이 필요해요.)</p><button id="week" class="big2">이번 주 7일 내려받기 · Download this week</button> <span id="wkst" class="n2"></span><div id="use" class="n2"></div></div>';
 if(window.CKS&&window.CKS[0])h+='<div class="card"><b>🗣 말하기 점검</b><a class="go" href="#/ck/0">📘 1권 시작 점검 (Day 0)</a>'+(window.CKS[30]?'<a class="go" href="#/ck/30">📘 1권 30일 점검 · Day 30 check</a>':'')+(window.CKS[31]?'<a class="go" href="#/ck/31">📗 2권 시작 점검 (Day 31)</a>':'')+(window.CKS[65]?'<a class="go" href="#/ck/65">📗 2권 마무리 점검 (Day 65)</a>':'')+'</div>';
 /* Day list per printed book: 'Day N' = the book's chapter */
 var BOOKS=[[1,30,'📘 웰컴 잉글리시 1권'],[31,65,'📗 웰컴 잉글리시 2권'],[66,100,'📙 웰컴 잉글리시 3권']];
 h+=BOOKS.map(function(b){var L=D.filter(function(d){return d.id>=b[0]&&d.id<=b[1];});if(!L.length)return '';
  return '<h2 class="bookh">'+b[2]+' · Day '+L[0].id+'–'+L[L.length-1].id+'</h2><ol class="days">'+L.map(function(d){return '<li><a href="#/day/'+d.id+'" class="'+(p.done[d.id]?'done':'')+(d.id===t?' now':'')+'"><span class="dn"><small>Day</small>'+d.id+'</span><span class="dt">'+esc(d.title_ko)+'</span><span class="mk" data-dl="'+d.id+'"></span>'+(p.done[d.id]?'<span class="ck">✓</span>':'')+'</a></li>';}).join('')+'</ol>';}).join('');
 h+='<p class="n2 center"><a href="#/install">설치 안내</a> · <a href="../index.html?list">웹 목록</a></p>';
 h+=settingsCard();V.innerHTML=h;bindSettings();if(window.deCallQuota&&$('#hcq'))window.deCallQuota($('#hcq'));
 bindBig();if($('#revgo')){$('#revgo').onclick=function(){playReview(rv,$('#revgo'));};$('#revskip').onclick=function(){localStorage.setItem('de100revskip',today());route();};}
 $('#remgo').onclick=function(){$('#rempick').hidden=false;$('#remgo').hidden=true;};$$('.remh').forEach(function(b){b.onclick=function(){remind(+b.dataset.h);};});usage($('#use'));
 D.forEach(function(d){has(d.id).then(function(x){if(x){var m=$('[data-dl="'+d.id+'"]');if(m)m.textContent='⬇';}});});
 $('#week').onclick=function(){var b=this,ids=[];for(var k=0;k<7;k++)if(day(t+k))ids.push(t+k);b.disabled=true;var i=0;
  (function nx(){if(i>=ids.length){$('#wkst').textContent='완료! '+ids.length+'일치를 받았어요.';b.disabled=false;usage($('#use'));home.refresh&&home.refresh();return;}
   var n=ids[i++];download(n,function(s){$('#wkst').textContent='Day '+n+' '+s;}).then(nx);})();};}
function lfOn(){try{return localStorage.getItem('de100lf')!=='0';}catch(e){return true;}}
function lfBlank(en){en=String(en);var SW=/^(about|after|again|also|been|before|being|could|didn't|does|doesn't|don't|from|have|having|here|into|just|like|many|more|most|much|must|over|really|should|some|such|than|that|their|them|then|there|these|they|this|those|very|want|were|what|when|where|which|while|will|with|would|your|yours|you're|i'm|it's|that's|can't|won't|isn't|aren't)$/i,w=en.match(/[A-Za-z']+/g)||[],b='';w.forEach(function(x){if(x.length>=4&&x.indexOf("'")<0&&x.toLowerCase()===x&&!SW.test(x)&&x.length>b.length)b=x;});if(!b)w.forEach(function(x){if(x.length>=3&&x.indexOf("'")<0&&!SW.test(x)&&x.length>b.length)b=x;});if(!b)w.forEach(function(x){if(x.length>b.length)b=x;});var re=/[A-Za-z']+/g,m;while(b&&(m=re.exec(en))){if(m[0]===b)return en.slice(0,m.index)+'＿＿＿'+en.slice(m.index+b.length);}return en;}
function dayScreen(n){var d=day(n);if(!d){location.hash='#/';return;}
 var h=top('DAY '+n+' · '+d.title_ko,esc(d.title_en),['#/','오늘 · Today'])+'<div id="dramaslot" class="dramaslot"></div>';setTimeout(function(){window.deDramaSlot&&window.deDramaSlot(n);},0);
 h+='<div class="card ten"><b>🎧 오늘의 10분</b>'+(d.shadow_all&&d.shadow_all.length?'<button class="sajump2" id="sajump">📚 모든 예문 · All sentences<small>책의 모든 문장 + 더 말해 보기 · Every book sentence + more practice</small></button>':'')+'<div class="tenb">'+
  '<button class="big2 top2" data-trk="shadow">▶ 쉐도잉 · Shadowing</button><button class="big2 top2" data-trk="x3all">🔁 3번씩 듣기 · Listen 3 times</button><button class="big2" data-trk="dlg">💬 대화 듣기 · Dialogue</button><a class="big2 spgo" href="#/speak/'+n+'">🗣 한국어 보고 말하기 · Speak from Korean</a><button class="big2" data-trk="all">🔁 전체 듣기 · Play all</button>'+
  '</div>'+
  '<p class="drive">🚗 운전 중에는 <b>듣기·따라 말하기만</b> 하세요. 화면은 보지 마세요.</p>'+
  '<label class="bg"><input type="checkbox" id="bg"'+(S.bg?' checked':'')+'> 화면이 꺼져도 계속 듣기</label><label class="bg"><input type="checkbox" id="lftog"'+(lfOn()?' checked':'')+'> 👂 먼저 듣고 글자 보기 · Listen before reading</label>'+(isIOS&&standalone?'<p class="n2">아이폰 홈 화면 앱에서 화면이 꺼질 때 소리가 멈추면, Safari에서 열어 들으세요.</p>':'')+'</div>';
 h+='<div class="card dlc"><b>⬇ 이 날 내려받기</b> <span class="n2">약 '+d.mb+' MB</span><div><button id="dl" class="big2">내려받기 · Download</button> <button id="rm" hidden>지우기 · Delete</button> <span id="dlst" class="n2"></span></div></div>';
 if(d.check&&d.check.length)h=h.replace('<div class="card ten">','<a class="go ckgo" href="#/check/'+n+'">🗣 말하기 점검</a><div class="card ten">');
 if(d.gf)h=h.replace('<div class="card ten">',function(){return '<div class="card gfcard"><b class="inst">⏱ 10초 먼저 맞혀 보기 · Guess first</b><p class="n2">오늘 드라마의 한 줄을 글자 없이 들어요. 무슨 뜻일까요? · Hear one line from today\'s drama, no text. What does it mean?</p><button class="go gfgo">▶ 듣기 · Play</button><span class="gft n2"></span><div class="gfch"></div><div class="gfrev"></div></div><div class="card ten">';});
 h=h.replace('<div class="card ten">',function(){var bt={};try{bt=JSON.parse(localStorage.getItem('de100test')||'{}')||{};}catch(e){}return '<a class="go tsgo" href="#/test/'+n+'">🧪 시험 보기 · Test me'+(bt[n]!=null?'<small>최고 · Best '+bt[n]+' / 6</small>':'<small>힌트 없이 6문제 · 6 questions, no hints</small>')+'</a><div class="card ten">';});
 h+='<div class="card acts">'+(window.TALKS&&window.TALKS[n]?'<a class="go aigo" href="#/ai/'+n+'">AI와 대화 · Talk with AI</a>':'')+(window.deTR&&window.deTR.url()?'<a class="go trgo" href="#/tr/'+n+'">🗣 바로 통역 · Live interpreter</a>':'')+(d.talk?'<a class="go" id="talkgo" href="#/talk/'+n+'">🗣 대화 연습 · Talk practice</a>':'')+
  '<button id="stuckgo" class="help">🙋 막혔을 때 · When stuck</button></div>';
  (function(){var at=-1;['<a class="go ckgo"','<div class="card gfcard"','<a class="go tsgo"','<div class="card ten">'].forEach(function(m){var i=h.indexOf(m);if(i>=0&&(at<0||i<at))at=i;});   /* one guided path on top, the other buttons under 'More' */
   if(at>=0)h=h.slice(0,at)+cmChip(n)+(window.MYTALK&&window.MYTALK[n]?'<a class="go mtlink" href="#/mytalk/'+n+'">⏱ 나의 1분 말하기 · My 1-minute talk<small>복습 Day · 내 이야기를 영어로 · Your own story in English</small></a>':'')+'<div id="pathslot"></div>'+swLine(n)+ceCard(n)+'<details class="card more"><summary>➕ 더 보기 · More</summary>'+h.slice(at)+'</details>';})();
 h+='<h2>오늘의 문장 '+d.sentences.length+'</h2>'+d.sentences.map(function(s,i){var k='s'+('0'+(i+1)).slice(-2);
  return '<div class="card sent'+(lfOn()?' lf':'')+'" data-n="'+(i+1)+'"><div class="en big">'+(i+1)+'. '+esc(s.en)+'</div><div class="ko">'+esc(s.ko)+'</div>'+(s.fs?'<div class="n2 fsw">💡 '+esc(s.fs)+'</div>':'')+
   (s.blocks.length?'<div class="chips">'+s.blocks.map(function(b){return '<span class="ch"><b>'+esc(b.en)+'</b><i>'+esc(b.ko)+'</i></span>';}).join('')+'</div>':'')+
   '<div class="lfq" hidden></div><div class="lfst n2" hidden></div><div class="sb"><button data-lf="'+k+'" class="lfb">👂 먼저 듣기 · Listen first</button><button class="lfshow">👀 글자 보기 · Show text</button><button data-one="'+k+'">▶ 듣기 · Play</button><button data-one="'+k+'_slow" data-slow="1">🐢 천천히 · Slower</button>'+(d.a[k+'_x3']?'<button data-x3="'+k+'">🔁 3번 · 3 times</button>':'')+(d.a[k+'_chunks']?'<button data-ck="'+k+'">✂ 끊어 · In parts</button>':'')+'</div></div>';}).join('');
 if(d.fd&&d.fd.length)h+='<h2>🧩 틀 하나, 끝만 바꾸기 · One frame, many endings</h2><p class="n2">앞부분(틀)은 그대로, 끝만 바꿔 말해요. 먼저 듣고, 그다음 따라 말해요. · Keep the frame, change only the ending. Listen first, then say it.</p>'+d.fd.map(function(F,i){return '<div class="card fdcard" data-i="'+i+'"><div class="fdchip big">'+esc(F.chip)+' …</div><div class="n2">'+esc(F.chip_ko)+'</div><button class="go fdgo">▶ 틀 연습 시작 · Start</button><div class="fdbox"></div></div>';}).join('');
 h+=csCard(d);
 if(d.ol&&d.ol.length)h+='<h2>🪜 오늘의 순서 · Word order</h2><p class="n2">뼈대(누가+한다)에 한 덩어리씩 오른쪽으로 붙여요. 소리 먼저, 그다음 순서. · Start with who + do, then add one chunk at a time to the right.</p>'+d.ol.map(function(L,i){return '<div class="card olcard" data-i="'+i+'"><div class="ko">'+esc(L.ko)+'</div><button class="go olgo">▶ 한 단계씩 쌓기 · Build it step by step</button><div class="olbox"></div></div>';}).join('');
 if(window.shadowAll&&d.shadow_all&&d.shadow_all.length)h+='<div id="saroot"></div>';
 if(d.dialogue.lines.length)h+='<h2>대화 · '+esc(d.dialogue.setting_ko)+'</h2><button class="big2" data-trk="dlg">💬 대화 전체 듣기 · Whole dialogue</button>'+d.dialogue.lines.map(function(l,i){return '<div class="card ln" data-k="dlg_'+('0'+(i+1)).slice(-2)+'"><div class="who">'+esc(l.speaker)+'</div><div class="en">'+esc(l.en)+'</div><div class="ko n2">'+esc(l.ko)+'</div></div>';}).join('');
 if(d.gf)h+='<div class="card rpcold"><b class="inst">🔁 처음 들은 그 소리, 다시 · Now you hear more</b><p class="n2">오늘 맨 처음 글자 없이 들었던 한 줄이에요. 이제 더 들리나요? · The line you heard first today, with no text. Can you hear more now?</p><button class="go rpcgo">▶ 다시 듣기 · Play again</button></div>';
 h+=(d.my?'<details class="card mycard"><summary>🗣 내 하루를 영어로 · My day in English (1분)</summary><p class="n2">녹음 없이 소리 내어 1분 말해 보세요. 정답은 없어요. · Say it out loud for 1 minute. No recording, no right answer.</p><div class="myp"></div></details>':'')+'<button id="fin" class="big2 fin">✓ 오늘 공부 끝! · Done for today</button>'+repBox(n,d);
 V.innerHTML=h;bindBig();repBind(n,d);gfBind(d);myBind(d);csBind(d);pathBind(n,d);ceBind(n);var rc=$('.rpcgo');if(rc&&d.gf)rc.onclick=function(){window.__coldAgain=(window.__coldAgain||0)+1;dePlay(d.gf.a+'d.mp3',{btn:rc});};var dir=AU+did(n)+'/';
 if($('#saroot'))window.shadowAll($('#saroot'),d,{clip:function(k,slow){var c=d.a&&d.a[k+(slow?'_slow':'')];return c?dir+k+(slow?'_slow':'')+'.mp3':null;}});   /* recorded clips replace the phone voice once rendered (meta key sa_S_I) */
 var Q=['shadow','dlg','quiz'];
 function trk(k,btn){var cards=(k==='shadow'||k==='x3all')?$$('.sent'):k==='dlg'?$$('.ln'):[];window.deNext=function(){var i=Q.indexOf(k);if(i>=0&&i<Q.length-1)trk(Q[i+1]);};
  dePlay(dir+k+'.mp3',{nextSeek:k==='x3all',keep:k==='x3all',mode:k==='x3all'?'x3all':k==='shadow'?'shadow':k==='dlg'?'dlg':k==='quiz'?'quiz':'seq',label:{shadow:'🎧 쉐도잉',dlg:'💬 대화 듣기 · Dialogue',quiz:'🗣 말해 보기',all:'🔁 전체 듣기 · Play all',x3all:'🔁 3번씩 듣기 · Listen 3 times'}[k],starts:d.a[k]||[],total:cards.length,btn:btn,cards:cards});markDay();}
 $$('[data-trk]').forEach(function(b){b.onclick=function(){if(b.classList.contains('act')){stopAll();return;}trk(b.dataset.trk,b);};});
 $$('[data-one]').forEach(function(b){b.onclick=function(){if(b.classList.contains('act')){stopAll();return;}dePlay(dir+b.dataset.one+'.mp3',{mode:b.dataset.slow?'slow':'single',btn:b,cards:[b.closest('.sent')],starts:[0]});markDay();};});
 /* 🧩 frame drill (TOP10 #4): the frame alone first, then endings short -> long; the frame chip stays, only the tail changes; listen first, then say it */
 /* last step (batch3 #6): say your own version - prompt + 10 s pause, no recording */
function fdOwn(card,F){var box=card.querySelector('.fdbox'),t=10;window.__fdOwn=(window.__fdOwn||0)+1;
 box.innerHTML='<div class="ko">🗣 이제 내 이야기로 · Your own version</div><div class="fdline"><span class="fdchip">'+esc(F.chip)+'</span> <b>… ?</b></div><p class="n2">같은 틀에 내 끝을 붙여 소리 내어 말해 보세요. 정답은 없어요. · Use the same frame with your own ending. Say it out loud.</p><div class="myt fdot">⏱ '+t+'</div><div class="olrow"><button class="go fdnx">✓ 끝! 처음부터 · Done, again</button></div>';
 var el=box.querySelector('.fdot'),tm=setInterval(function(){t--;el.textContent=t>0?'⏱ '+t:'✓ 잘했어요! · Well done!';if(t<=0)clearInterval(tm);},1000);
 box.querySelector('.fdnx').onclick=function(){clearInterval(tm);card.__own=0;fdRun(card,F,-1);};}
function fdRun(card,F,i){var box=card.querySelector('.fdbox'),it=i<0?null:F.items[i],src=i<0?F.aa:it.a,btn,seq=[src+'_slow.mp3',src+'.mp3'],k=0;window.__fdStep=i;
  box.innerHTML=(i<0?'<div class="fdann"><div class="ko">'+esc(F.ako)+'</div><div class="fdchip big">'+esc(F.aen)+'</div><div class="n2">틀만 먼저 들어요 · The frame alone</div></div>':
   '<div class="n2">'+(i+1)+' / '+F.items.length+'</div><div class="ko">'+esc(it.ko)+'</div><div class="fdline"><span class="fdchip">'+esc(F.chip)+'</span> <span class="fdtail" hidden>'+esc(it.t)+'</span></div><div class="fdsay" hidden>🗣 이제 따라 말해 보세요 · Now say it</div>')+
   '<div class="olrow"><button class="big2 fdre">🔁 다시 듣기 · Again</button><button class="go fdnx">'+(i<0?'시작 ▶ · Start':i<F.items.length-1?'다음 ▶ · Next':'✓ 끝! 처음부터 · Done, again')+'</button></div>';
  btn=box.querySelector('.fdre');
  function done(){var t=box.querySelector('.fdtail'),s=box.querySelector('.fdsay');if(t)t.hidden=false;if(s)s.hidden=false;window.__fdShown=(window.__fdShown||0)+1;}
  function go(){if(k>=seq.length){done();return;}var s=seq[k++];window.__fdPlays=(window.__fdPlays||[]).concat([s.split('/').slice(-1)[0]]);window.__playErr=null;
   dePlay(s,{mode:k===1?'slow':'single',btn:btn,cards:[card],starts:[0],onend:function(){setTimeout(go,350);}});
   var iv=setInterval(function(){if(window.__playErr){clearInterval(iv);done();}else if(!btn.classList.contains('act'))clearInterval(iv);},400);}
  btn.onclick=function(){if(btn.classList.contains('act')){stopAll();return;}k=0;go();};
  box.querySelector('.fdnx').onclick=function(){stopAll();if(i===F.items.length-1&&!card.__own){card.__own=1;fdOwn(card,F);return;}card.__own=0;fdRun(card,F,i<F.items.length-1?i+1:-1);};
  go();}
 $$('.fdgo').forEach(function(b){b.onclick=function(){var c=b.closest('.fdcard');b.hidden=true;fdRun(c,d.fd[+c.dataset.i],-1);markDay();};});
 /* 🪜 오늘의 순서 (TOP10 #3): one chunk at a time to the right; sound first (slow, natural, natural), then the English-order strip and the Korean-order strip with arrows */
 var OLN={WHO:'누가',DO:'한다',WHAT:'무엇을',WHERE:'어디서',HOW:'어떻게',WHEN:'언제',WHY:'왜'};
 function olChips(arr,add,last){return arr.map(function(c,i){return '<span class="olc ol-'+c[1]+(add&&c[1]===add&&last(i)?' olnew':'')+'"><b>'+esc(c[0])+'</b><small>'+(OLN[c[1]]||c[1])+'</small></span>';}).join('');}
 function olArrows(box,ar){var sv=box.querySelector('svg.olar');if(!sv)return;var R=box.getBoundingClientRect(),E=box.querySelectorAll('.olen .olc'),K=box.querySelectorAll('.olko .olc'),h='';
  ar.forEach(function(p){var a=E[p[0]],b=K[p[1]];if(!a||!b)return;var r1=a.getBoundingClientRect(),r2=b.getBoundingClientRect(),x1=r1.left+r1.width/2-R.left,y1=r1.bottom-R.top,x2=r2.left+r2.width/2-R.left,y2=r2.top-R.top;
   h+='<line x1="'+x1.toFixed(1)+'" y1="'+(y1+1).toFixed(1)+'" x2="'+x2.toFixed(1)+'" y2="'+(y2-3).toFixed(1)+'" marker-end="url(#olah)"/>';});
  sv.setAttribute('width',R.width);sv.setAttribute('height',R.height);sv.innerHTML='<defs><marker id="olah" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z"/></marker></defs>'+h;}
 /* ladder colour blocks (batch3 #3): START block = who + the word that fixes the order; the rest = core/end block */
 function olBlocks(E,html){var n=0;while(n<E.length&&E[n][1]==='WHO')n++;if(n<E.length)n++;var parts=html.split('</span>').filter(function(x){return x;}).map(function(x){return x+'</span>';});
  if(parts.length!==E.length||n>=E.length)return '<span class="olblk olbs" data-l="START">'+html+'</span>';
  return '<span class="olblk olbs" data-l="START">'+parts.slice(0,n).join('')+'</span><span class="olblk olbe" data-l="END">'+parts.slice(n).join('')+'</span>';}
 function olStep(card,L,j){var S=L.steps[j],box=card.querySelector('.olbox'),last=j===L.steps.length-1;window.__olStep=j;
  box.innerHTML=(L.hint&&j===0?'<p class="olhint">💡 '+esc(L.hint)+'</p>':'')+'<div class="n2">'+(j+1)+' / '+L.steps.length+(S.add?' · ➕ '+(OLN[S.add]||S.add):' · 뼈대 · Core')+'</div><div class="olstat">👂 소리 먼저 · Listen first (천천히 → 보통 ×2)</div>'+
   '<div class="olstrips" hidden><svg class="olar" aria-hidden="true"></svg><div class="ollab">영어 순서 · English order</div><div class="olen">'+olBlocks(S.e,olChips(S.e,S.add,function(i){return i===S.e.length-1||S.e.slice(i+1).every(function(c){return c[1]!==S.add;});}))+'</div><div class="ollab">한국어 순서 · Korean order</div><div class="olko">'+olChips(S.k,S.add,function(){return true;})+'</div></div>'+
   '<div class="olrow"><button class="big2 olre">🔁 다시 듣기 · Again</button><button class="go olnx">'+(last?'✓ 완성! 처음부터 · Done, again':'다음 단계 ▶ · Next step')+'</button></div>';
  var st=box.querySelector('.olstat'),sp=box.querySelector('.olstrips'),seq=[S.a+'_slow.mp3',S.a+'.mp3',S.a+'.mp3'],i=0,btn=box.querySelector('.olre');
  function show(){st.textContent=last?'✓ 오늘의 문장 완성 · The Day sentence':'✓ 순서를 보세요 · See the order';sp.hidden=false;olArrows(sp,S.ar);setTimeout(function(){if(!sp.hidden)olArrows(sp,S.ar);},650);window.__olShown=(window.__olShown||0)+1;}
  function go(){if(i>=seq.length){show();return;}var s=seq[i++];window.__olPlays=(window.__olPlays||[]).concat([s.split('/').slice(-2).join('/')]);window.__playErr=null;
   dePlay(s,{mode:i===1?'slow':'single',btn:btn,cards:[card],starts:[0],onend:function(){setTimeout(go,350);}});
   var iv=setInterval(function(){if(window.__playErr){clearInterval(iv);show();}else if(!btn.classList.contains('act'))clearInterval(iv);},400);}
  btn.onclick=function(){if(btn.classList.contains('act')){stopAll();return;}i=0;go();};
  box.querySelector('.olnx').onclick=function(){stopAll();olStep(card,L,last?0:j+1);};
  go();}
 $$('.olgo').forEach(function(b){b.onclick=function(){var c=b.closest('.olcard');b.hidden=true;olStep(c,d.ol[+c.dataset.i],0);markDay();};});
 window.addEventListener('resize',function(){$$('.olcard .olstrips').forEach(function(sp){if(sp.hidden)return;var c=sp.closest('.olcard'),L=d.ol[+c.dataset.i];olArrows(sp,L.steps[window.__olStep||0].ar);});});
 $$('.lfshow').forEach(function(b){b.onclick=function(){b.closest('.sent').classList.remove('lf');};});
 var lt=$('#lftog');if(lt)lt.onchange=function(){try{localStorage.setItem('de100lf',lt.checked?'1':'0');}catch(e){}$$('.sent').forEach(function(c){c.classList.toggle('lf',lt.checked);});};
 /* 👂 listen first: 3 plays with no text (2nd shows the line with one word missing), then slow, then in parts, then the text */
 $$('[data-lf]').forEach(function(b){b.onclick=function(){if(b.classList.contains('act')){stopAll();return;}var k=b.dataset.lf,c=b.closest('.sent'),q=c.querySelector('.lfq'),st=c.querySelector('.lfst'),s=d.sentences[+c.dataset.n-1];c.classList.add('lf');
  var steps=[[k,'single','① 글자 없이 듣기 · Just listen (1/3)',0],[k,'single','② 빈칸에 들어갈 말은? · Catch the missing word (2/3)',1],[k,'single','③ 한 번 더 · Once more (3/3)',0],[k+'_slow','slow','④ 천천히 · Slowly',0]];
  if(d.a[k+'_chunks'])steps.push([k+'_chunks','chunk','⑤ 끊어서 · In parts',0]);
  var i=0;function reveal(t){q.hidden=true;st.textContent=t;c.classList.remove('lf');}
  function go(){if(i>=steps.length){reveal('✓ 이제 글자를 보세요 · Now read it');window.__lfDone=(window.__lfDone||0)+1;return;}
   var x=steps[i++];st.hidden=false;st.textContent=x[2];q.hidden=!x[3];if(x[3])q.textContent=lfBlank(s.en);
   var o={mode:x[1],btn:b,cards:[c],starts:[0],onend:function(){setTimeout(go,400);}};if(x[1]==='chunk'){o.starts=d.a[k+'_chunks'];o.total=o.starts.length;o.chunks=$$('.ch',c);o.cards=[];}
   window.__lfSteps=(window.__lfSteps||[]).concat([x[0]]);window.__playErr=null;dePlay(dir+x[0]+'.mp3',o);
   /* the player sets __playErr on a failed start AND on a later media 'error' (then stops); watch for it for the whole clip */
   var iv=setInterval(function(){if(window.__playErr){clearInterval(iv);if(!b.classList.contains('act')){reveal('⚠ 소리를 못 틀었어요. 글자로 보세요 · Could not play; here is the text');window.__lfErr=(window.__lfErr||0)+1;}}else if(!b.classList.contains('act'))clearInterval(iv);},400);}
  go();markDay();};});
 $$('[data-x3]').forEach(function(b){b.onclick=function(){if(b.classList.contains('act')){stopAll();return;}var k=b.dataset.x3;dePlay(dir+k+'_x3.mp3',{mode:'x3',starts:d.a[k+'_x3'],total:3,unit:'번',btn:b,cards:[b.closest('.sent')]});markDay();};});
 $$('[data-ck]').forEach(function(b){b.onclick=function(){if(b.classList.contains('act')){stopAll();return;}var k=b.dataset.ck,c=b.closest('.sent');dePlay(dir+k+'_chunks.mp3',{mode:'chunk',starts:d.a[k+'_chunks'],total:(d.a[k+'_chunks']||[]).length,btn:b,chunks:$$('.ch',c)});markDay();};});
 $$('.ln').forEach(function(l){l.onclick=function(){dePlay(dir+l.dataset.k+'.mp3',{mode:'single',cards:[l],starts:[0]});};});
 $('#bg').onchange=function(){setBg(this.checked);};
 if($('#sajump'))$('#sajump').onclick=function(){var r=$('#saroot');if(r)r.scrollIntoView({behavior:'smooth'});};
 V.addEventListener('click',function(e){var b=e.target.closest('[data-trk],[data-one],[data-x3],[data-ck],.ln');if(!b||navigator.onLine||isDl)return;
  e.stopPropagation();e.preventDefault();var t=$('#offnote');if(!t){t=document.createElement('div');t.id='offnote';t.className='card warn';V.insertBefore(t,V.children[1]);}
  t.textContent='지금은 인터넷이 없어요. 이 날을 먼저 「내려받기」 해 두면 인터넷 없이도 들을 수 있어요.';window.scrollTo(0,0);},true);
 var isDl=false;function dlstate(){has(n).then(function(x){isDl=x;if(!$('#dl'))return;$('#dl').textContent=x?'다시 내려받기 · Download again':'내려받기 · Download';$('#rm').hidden=!x;$('#dlst').textContent=x?'✓ 내려받았어요 (인터넷 없이 듣기 가능)':'';});}
 $('#dl').onclick=function(){var b=this;b.disabled=true;download(n,function(s){$('#dlst').textContent=s;}).then(function(){b.disabled=false;dlstate();});};
 $('#rm').onclick=function(){remove(n).then(dlstate);};dlstate();
 $('#stuckgo').onclick=function(){window.openStuck();};
 var tg=$('#talkgo');if(tg&&!SR&&standalone&&isIOS){tg.href='../talk/'+did(n)+'.html';tg.target='_blank';tg.insertAdjacentHTML('afterend','<p class="n2" id="sfnote">아이폰 홈 화면 앱에서는 음성 인식이 안 돼서, 대화 연습은 Safari에서 열려요.</p>');}
 $('#fin').onclick=function(){var p=prog();p.done[n]=today();saveProg(p);markDay();this.textContent='✓ 잘했어요! 내일 또 만나요 · Great job!';bookCheck(n);};}
function talkScreen(n,step){var t=window.TALKS[n];if(!t){location.hash='#/day/'+n;return;}
 if(!SR&&standalone&&isIOS){V.innerHTML=top('대화 연습','',['#/day/'+n,'Day '+n+' · 뒤로'])+'<div class="card warn">아이폰 홈 화면 앱에서는 음성 인식이 안 돼요. <a href="../talk/'+did(n)+'.html" target="_blank">Safari에서 대화 연습 열기 ▶</a></div>';return;}
 V.innerHTML=top('대화 연습 · DAY '+n,'',['#/day/'+n,'Day '+n+' · 뒤로'])+'<div class="talkwrap">'+t.html+'</div>';window.TALK=t.data;window.initTalk();
 var steps=[].slice.call(document.querySelectorAll('.tstep')).map(function(s){return s.dataset.k;}),li=document.querySelectorAll('#prog li');
 if(step==='ai'&&li.length)li[li.length-1].click();
 if(step==='go'&&li.length){if(window.__aiLive&&window.__aiLive()){li[steps.indexOf('ai')].click();}else{li[steps.indexOf('rp')].click();}}}
function aiScreen(n){if(!window.TALKS||!window.TALKS[n]){location.replace('#/day/'+n);return;}   /* only this Day's own scene, never another Day's */
 location.replace('#/talk/'+n+'/go');}
/* ---------- recording (speaking check, check-ups) ---------- */
var RC={mr:null,t:0};
function startRec(cb,max){if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia||!window.MediaRecorder){cb(null,'norec');return;}
 navigator.mediaDevices.getUserMedia({audio:true}).then(function(st){var ch=[],mr=new MediaRecorder(st);RC.mr=mr;
  mr.ondataavailable=function(e){if(e.data&&e.data.size)ch.push(e.data);};
  mr.onstop=function(){st.getTracks().forEach(function(t){t.stop();});clearTimeout(RC.t);RC.mr=null;cb(new Blob(ch,{type:mr.mimeType||'audio/mp4'}));};
  mr.start();RC.t=setTimeout(function(){if(mr.state==='recording')mr.stop();},max||20000);},function(){cb(null,'denied');});}
function stopRec(){if(RC.mr&&RC.mr.state==='recording')RC.mr.stop();}
function recBtn(b,max,done){var on=false;b.onclick=function(){if(on){stopRec();return;}try{stopAll();}catch(e){}on=true;b.dataset.l=b.dataset.l||b.textContent;b.textContent='■ 녹음 끝 · Stop';b.classList.add('on');
 startRec(function(blob,err){on=false;b.classList.remove('on');b.textContent=err?b.dataset.l:'🎤 다시 녹음하기 · Record again';done(blob,err);},max);};}
function idb(){return new Promise(function(res,rej){var r=indexedDB.open('de100rec',1);r.onupgradeneeded=function(){r.result.createObjectStore('r');};r.onsuccess=function(){res(r.result);};r.onerror=function(){rej(r.error);};});}
function idbPut(k,v){return idb().then(function(db){return new Promise(function(res){var t=db.transaction('r','readwrite');t.objectStore('r').put(v,k);t.oncomplete=function(){res(true);};t.onerror=function(){res(false);};});}).catch(function(){return false;});}
function idbGet(k){return idb().then(function(db){return new Promise(function(res){var q=db.transaction('r').objectStore('r').get(k);q.onsuccess=function(){res(q.result||null);};q.onerror=function(){res(null);};});}).catch(function(){return null;});}
var NOREC='녹음이 안 되면, 소리 내어 말한 뒤 「👀 영어 보기」를 누르세요.';
/* 🧪 Test me (trend #5): quiz only, no hints. 6 questions from the Day: listen -> pick the meaning (sound only), and Korean -> tap the English chunks in order. Best score kept on the phone. */
function testScreen(n){var d=day(n);if(!d||!d.sentences||d.sentences.length<4){location.hash='#/day/'+n;return;}
 var S=d.sentences.map(function(s,i){return {i:i,en:s.en,ko:s.ko,blocks:(s.blocks||[]).map(function(b){return b.en;}),a:'../audio/'+did(n)+'/s'+('0'+(i+1)).slice(-2)+'.mp3'};});
 function shuf(x){x=x.slice();for(var k=x.length-1;k>0;k--){var j=Math.floor(Math.random()*(k+1)),t=x[k];x[k]=x[j];x[j]=t;}return x;}
 var pool=shuf(S),Q=[];pool.forEach(function(s){if(Q.length>=6)return;var t=(Q.length%2===0)?'listen':'order';if(t==='order'&&s.blocks.length<3)t='listen';Q.push({t:t,s:s});});
 var qi=0,score=0,miss=[];window.__tsQ=Q.map(function(q){return q.t;});
 function head(){return top('🧪 시험 보기 · Test me','DAY '+n+' · '+esc(d.title_ko),['#/day/'+n,'Day '+n+' · 뒤로'])+'<p class="n2 tsnote">힌트 없이 풀어요 · No hints. '+(qi+1)+' / '+Q.length+'</p>';}
 function next(ok,q){if(ok)score++;else miss.push(q.s);qi++;window.__tsScore=score;if(qi>=Q.length)end();else ask();}
 function ask(){var q=Q[qi],s=q.s;window.__tsCur=q.t;
  if(q.t==='listen'){var opts=shuf([s].concat(shuf(S.filter(function(x){return x!==s;})).slice(0,2)));
   V.innerHTML=head()+'<div class="card tsc"><b class="inst">👂 듣고 뜻을 고르세요 · Listen, then pick the meaning</b><button class="big2 tsplay">🔊 듣기 · Play</button>'+opts.map(function(o){return '<button class="big2 tsopt" data-ok="'+(o===s?1:0)+'">'+esc(o.ko)+'</button>';}).join('')+'<div class="tsres"></div></div>';
   var pb=$('.tsplay'),pl=function(){dePlay(s.a,{label:'🧪 '+(qi+1)+' / '+Q.length,btn:pb});window.__tsPlays=(window.__tsPlays||0)+1;};pb.onclick=pl;pl();
   $$('.tsopt').forEach(function(b){b.onclick=function(){if($('.tsc').classList.contains('done'))return;$('.tsc').classList.add('done');var ok=b.dataset.ok==='1';
    $$('.tsopt').forEach(function(x){x.classList.add(x.dataset.ok==='1'?'tsright':'tsdim');});if(!ok)b.classList.add('tswrong');
    $('.tsres').innerHTML='<div class="en1">'+esc(s.en)+'</div><button class="go tsnx">'+(ok?'⭕ 맞아요!':'❌ 다시 봐요')+' · 다음 ▶</button>';$('.tsnx').onclick=function(){stopAll();next(ok,q);};};});}
  else{var bl=s.blocks,got=[];
   V.innerHTML=head()+'<div class="card tsc"><b class="inst">🧩 영어 순서대로 누르세요 · Tap the English in order</b><div class="ko1">'+esc(s.ko)+'</div><div class="tsline"></div><div class="tschips">'+shuf(bl.map(function(t,k){return {t:t,k:k};})).map(function(o){return '<button class="tschip" data-k="'+o.k+'">'+esc(o.t)+'</button>';}).join('')+'</div><div class="tsres"></div></div>';
   $$('.tschip').forEach(function(c){c.onclick=function(){if(c.disabled)return;c.disabled=true;got.push(+c.dataset.k);$('.tsline').insertAdjacentHTML('beforeend','<span class="tsw">'+esc(c.textContent)+'</span> ');
    if(got.length===bl.length){var ok=got.every(function(k,ix){return k===ix||bl[k]===bl[ix];});$('.tsc').classList.add('done');
     $('.tsres').innerHTML='<div class="en1">'+(ok?'⭕ ':'❌ ')+esc(s.en)+'</div><button class="go tsnx">다음 ▶ · Next</button>';
     dePlay(s.a,{label:'🔊 '+esc(s.en),btn:$('.tsnx')});$('.tsnx').onclick=function(){stopAll();next(ok,q);};}};});}}
 function end(){var key='de100test',b={};try{b=JSON.parse(localStorage.getItem(key)||'{}')||{};}catch(e){}if(!(b[n]>=score))b[n]=score;try{localStorage.setItem(key,JSON.stringify(b));}catch(e){}
  V.innerHTML=top('🧪 시험 결과 · Result','DAY '+n,['#/day/'+n,'Day '+n+' · 뒤로'])+'<div class="card tsc"><div class="big tsscore">'+score+' / '+Q.length+'</div><p class="n2">최고 점수 · Best: '+b[n]+' / '+Q.length+'</p>'+
   (miss.length?'<b class="inst">다시 볼 문장 · Look again</b>'+miss.map(function(s){return '<div class="rv"><div class="en">'+esc(s.en)+'</div><div class="n2">'+esc(s.ko)+'</div></div>';}).join(''):'<p class="inst">🎉 모두 맞았어요! · All correct!</p>')+
   '<button class="go tsagain">🔁 다시 시험 · Test again</button><a class="nolink" href="#/day/'+n+'">← Day '+n+'</a></div>';window.__tsDone=1;
  $('.tsagain').onclick=function(){testScreen(n);window.scrollTo(0,0);};}
 ask();}
/* ✏️ Report a mistake (trend #11): a note saved on this phone + a text the learner can copy and send by any messenger. No server, no address, no personal data. */
function repList(){try{return JSON.parse(localStorage.getItem('de100rep')||'[]')||[];}catch(e){return [];}}
function repBox(n,d){var L=repList().filter(function(r){return r.day===n;});
 return '<details class="card repc"><summary>✏️ 틀린 곳 알리기 · Report a mistake'+(L.length?' ('+L.length+')':'')+'</summary>'+
  '<p class="n2">이상한 문장·소리·번역을 적어 두세요. 휴대폰에만 저장돼요. 「복사」를 눌러 문자·카톡으로 보내 주실 수 있어요. · Saved only on this phone. Copy it and send it by any messenger.</p>'+
  '<select class="repw"><option value="">어디요? · Where?</option>'+d.sentences.map(function(s,i){return '<option value="s'+(i+1)+'">'+(i+1)+'. '+esc(s.en)+'</option>';}).join('')+'<option value="drama">드라마 · Drama</option><option value="audio">소리 · Audio</option><option value="other">기타 · Other</option></select>'+
  '<textarea class="repn" rows="3" maxlength="400" placeholder="무엇이 이상한가요? · What looks wrong?"></textarea>'+
  '<button class="big2 repsave">💾 저장 · Save</button><div class="repst n2"></div><div class="repls"></div></details>';}
function repText(r){return '[Welcome English 100] v'+r.v+' · Day '+r.day+' · '+r.where+(r.en?' ("'+r.en+'")':'')+' — '+r.note;}
function repBind(n,d){var box=$('.repc');if(!box)return;
 function paint(){var L=repList().filter(function(r){return r.day===n;});box.querySelector('.repls').innerHTML=L.map(function(r){return '<div class="rv repi" data-t="'+r.t+'"><div class="n2">'+esc(repText(r))+'</div><button class="sbtn repcp">📋 복사 · Copy</button> <button class="sbtn repdel">🗑 지우기 · Delete</button></div>';}).join('');
  [].forEach.call(box.querySelectorAll('.repcp'),function(b){b.onclick=function(){var r=repList().filter(function(x){return String(x.t)===b.parentNode.dataset.t;})[0];if(!r)return;var t=repText(r);window.__repCopied=t;
   (navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(t):Promise.reject()).then(function(){b.textContent='✓ 복사했어요 · Copied';},function(){var ta=document.createElement('textarea');ta.value=t;document.body.appendChild(ta);ta.select();try{document.execCommand('copy');b.textContent='✓ 복사했어요 · Copied';}catch(e){}ta.remove();});};});
  [].forEach.call(box.querySelectorAll('.repdel'),function(b){b.onclick=function(){var t=b.parentNode.dataset.t;localStorage.setItem('de100rep',JSON.stringify(repList().filter(function(x){return String(x.t)!==t;})));paint();};});}
 box.querySelector('.repsave').onclick=function(){var w=box.querySelector('.repw').value,note=box.querySelector('.repn').value.trim(),st=box.querySelector('.repst');
  if(!note){st.textContent='무엇이 이상한지 적어 주세요 · Please write what looks wrong.';return;}
  var en=/^s\d+$/.test(w)?d.sentences[+w.slice(1)-1].en:'';var L=repList();L.push({t:Date.now(),day:n,where:w||'other',en:en,note:note.slice(0,400),v:window.APPV||''});
  try{localStorage.setItem('de100rep',JSON.stringify(L.slice(-50)));}catch(e){}box.querySelector('.repn').value='';st.textContent='✓ 저장했어요. 「복사」를 눌러 보내 주세요 · Saved. Tap Copy to send it.';window.__repSaved=(window.__repSaved||0)+1;paint();};
 paint();}
/* ⏱ Guess first (trend #2): today's drama line played cold - pick the meaning in 10 s - then text + slow sound. Sound first. */
function gfBind(d){var G=d.gf,box=$('.gfcard');if(!G||!box)return;var order=[0,1,2].sort(function(){return Math.random()-.5;}),tm=null,done=false;
 box.querySelector('.gfch').innerHTML=order.map(function(k){return '<button class="big2 gfo" data-k="'+k+'" disabled>'+esc(G.ch[k])+'</button>';}).join('');
 function reveal(k){if(done)return;done=true;clearInterval(tm);var ok=k===G.ok;window.__gfAns=ok?'right':(k==null?'time':'wrong');
  $$('.gfo').forEach(function(b){b.disabled=true;b.classList.add(+b.dataset.k===G.ok?'tsright':'tsdim');if(k!=null&&+b.dataset.k===k&&!ok)b.classList.add('tswrong');});
  box.querySelector('.gfrev').innerHTML='<div class="n2">'+(ok?'⭕ 맞아요! · Right!':k==null?'⏱ 시간 끝 · Time\'s up':'❌ 아쉬워요 · Not quite')+'</div><div class="en1">'+esc(G.who?G.who+': ':'')+esc(G.en)+'</div><div class="n2">'+esc(G.ko)+'</div><button class="big2 gfslow">🐢 천천히 듣기 · Slow</button>';
  box.querySelector('.gfslow').onclick=function(){dePlay(G.a+'s.mp3',{mode:'slow',btn:box.querySelector('.gfslow')});};}
 var go=box.querySelector('.gfgo');go.onclick=function(){if(done){return;}window.__gfPlays=(window.__gfPlays||0)+1;dePlay(G.a+'d.mp3',{label:'⏱ 먼저 맞혀 보기',btn:go,onend:function(){
   $$('.gfo').forEach(function(b){b.disabled=false;});if(tm)return;var t=10,bar=box.querySelector('.gft');bar.textContent='⏱ '+t;tm=setInterval(function(){t--;bar.textContent='⏱ '+t;if(t<=0)reveal(null);},1000);}});};
 $$('.gfo').forEach(function(b){b.onclick=function(){reveal(+b.dataset.k);};});}
/* 🗣 My day in English (trend #7): 3 prompts, 60 s timer, no recording; model answer only after trying */
function myBind(d){var box=$('.mycard');if(!box||!d.my)return;var i=0,tm=null;
 function show(){clearInterval(tm);var P=d.my[i];box.querySelector('.myp').innerHTML='<div class="n2">'+(i+1)+' / '+d.my.length+'</div><div class="ko1">'+esc(P.ko)+'</div><div class="myt">⏱ 60</div><button class="big2 mygo">▶ 1분 말하기 시작 · Start 1 minute</button><div class="mym" hidden><div class="n2">예시 · Example</div><div class="en1">'+esc(P.en)+'</div></div>'+
  '<button class="big2 mynx">'+(i<d.my.length-1?'다음 질문 · Next ▶':'✓ 끝 · Done')+'</button>';
  box.querySelector('.mygo').onclick=function(){var t=60,el=box.querySelector('.myt');this.disabled=true;window.__myRun=(window.__myRun||0)+1;tm=setInterval(function(){t--;el.textContent='⏱ '+t;if(t<=0){clearInterval(tm);el.textContent='✓ 잘했어요! · Well done!';box.querySelector('.mym').hidden=false;}},1000);
   setTimeout(function(){var m=box.querySelector('.mym');if(m)m.hidden=false;},15000);};
  box.querySelector('.mynx').onclick=function(){clearInterval(tm);if(i<d.my.length-1){i++;show();}else{box.querySelector('.myp').innerHTML='<p class="inst">🎉 오늘도 영어로 말했어요! · You spoke English today!</p>';window.__myDone=1;}};}
 show();}
/* 🧱 START + END chunk sets (trend #3): pick one start + one end, say your own line (no audio, no grammar terms) */
function csBind(d){var box=$('.cscard');if(!box||!d.cs)return;var s=null,e=null,out=box.querySelector('.csout');
 function upd(){$$('.cscard .csc').forEach(function(b){b.classList.toggle('act',(b.dataset.g==='s'&&+b.dataset.i===s)||(b.dataset.g==='e'&&+b.dataset.i===e));});
  if(s!=null&&e!=null){window.__csPick=d.cs.s[s][0]+' … '+d.cs.e[e][0];out.innerHTML='🗣 <b>'+esc(d.cs.s[s][0])+'</b> … <b>'+esc(d.cs.e[e][0])+'</b> — 소리 내어 말해 보세요 · Say it out loud';}else out.textContent='';}
 $$('.cscard .csc').forEach(function(b){b.onclick=function(){var i=+b.dataset.i;if(b.dataset.g==='s')s=(s===i?null:i);else e=(e===i?null:i);upd();};});}
function csCard(d){if(!d.cs)return '';var ch=function(g,L){return L.map(function(x,i){return '<button class="csc" data-g="'+g+'" data-i="'+i+'">'+esc(x[0])+(x[1]?'<small>'+esc(x[1])+'</small>':'')+'</button>';}).join('');};
 return '<div class="card cscard"><b class="inst">🧱 앞 덩어리 + 끝 덩어리 · START + END</b><p class="n2">앞에서 하나, 끝에서 하나 골라 내 문장을 만들어 말해 보세요. · Pick one START and one END, then say your own line.</p><div class="ollab">START</div><div class="csrow">'+ch('s',d.cs.s)+'</div><div class="ollab">END</div><div class="csrow">'+ch('e',d.cs.e)+'</div><div class="csout n2"></div></div>';}
/* 🤔 Why you didn't hear it (trend #6): sound first - text and sound hints only after listening */
function whyScreen(){var W=(window.TREND||{}).why;var h=top('🤔 '+(W?W.t:'왜 안 들렸을까요?'),W?W.te:'',['#/','홈 · Home']);if(!W){V.innerHTML=h+'<p class="n2">준비 중이에요.</p>';bindBig();return;}
 h+='<p>'+esc(W.lead)+'</p><p class="n2">'+esc(W.leade)+'</p><div class="card whycard"><b class="inst">🎧 한 문장으로 해 보기 · Try it with one line</b><div class="whybox"></div></div><h2>소리가 달라지는 4가지 · 4 ways the sound changes</h2>'+
  W.reasons.map(function(r,i){return '<div class="card whyr" data-i="'+i+'"><b>'+(i+1)+'. '+esc(r.ko)+'</b><button class="big2 whyrp">▶ 먼저 듣기 · Listen first</button><div class="whyrv" hidden><div class="en1">'+esc(r.en)+'</div><div class="n2">🔈 '+esc(r.h)+' · '+esc(r.eko)+'</div><p class="n2">'+esc(r.rule)+'</p></div></div>';}).join('')+
  '<div class="card"><p><b>'+esc(W.promise)+'</b></p><p class="n2">'+esc(W.promisee)+'</p>'+(W.each?'<p class="n2">'+esc(W.each)+'</p>':'')+'</div>';
 V.innerHTML=h;bindBig();var box=$('.whybox'),i=0,heard={};
 function rep(src,n,btn,done){var k=0;(function one(){dePlay(src,{btn:btn,onend:function(){k++;if(k<n)setTimeout(one,1600);else if(done)done();}});})();}
 function step(){var S=W.steps[i],last=i===W.steps.length-1;window.__whyStep=i;
  var body='<div class="n2">'+(i+1)+' / '+W.steps.length+'</div><p><b>'+esc(S.ko)+'</b><br><span class="n2">'+esc(S.en)+'</span></p>';
  if(S.show)body+='<div class="en1">'+esc(S.show)+'</div>';
  if(i>=2)body+='<div class="whybl">'+W.blocks.map(function(b,j){return '<button class="big2 whyb" data-j="'+j+'">▶ '+esc(b.en)+(heard[j]?'<small>🔈 '+esc(b.h)+'</small>':'')+'</button>';}).join('')+'</div>';
  if(S.au)body+='<button class="go whyp">▶ '+(S.au==='slow_full'?'🐢 한 단어씩 · Word by word':/_x3$/.test(S.au)?'🔁 3번 듣고 따라 말하기 · 3 times':'듣기 · Play')+'</button>';
  if(i>=1)body+='<div class="ko1">'+esc(W.ko)+'</div>';
  body+='<div class="whyhint n2" hidden>💡 '+esc(W.hint)+'</div><div class="olrow">'+(i?'<button class="big2 whyback">◀ 이전 · Back</button>':'')+(last?'':'<button class="go whynx">다음 ▶ · Next</button>')+'</div>';
  box.innerHTML=body;var pb=box.querySelector('.whyp');
  if(pb)pb.onclick=function(){var a=S.au;if(a==='natural'||a==='joined')dePlay(W.a+'.mp3',{btn:pb,onend:function(){if(last){box.querySelector('.whyhint').hidden=false;window.__whyHint=1;}}});
   else if(a==='slow_full')dePlay(W.a+'_slow.mp3',{btn:pb,mode:'slow'});else if(a==='block1_x3')rep(W.blocks[0].a+'.mp3',3,pb);else if(a==='block2_x3')rep(W.blocks[1].a+'.mp3',3,pb);};
  $$('.whyb').forEach(function(b){b.onclick=function(){var j=+b.dataset.j;dePlay(W.blocks[j].a+'.mp3',{btn:b,onend:function(){if(!heard[j]){heard[j]=1;step();}}});};});
  var nx=box.querySelector('.whynx');if(nx)nx.onclick=function(){i++;step();};var bk=box.querySelector('.whyback');if(bk)bk.onclick=function(){i--;step();};}
 step();
 $$('.whyr').forEach(function(c){var b=c.querySelector('.whyrp'),R=W.reasons[+c.dataset.i];b.onclick=function(){dePlay(R.a+'.mp3',{btn:b,onend:function(){c.querySelector('.whyrv').hidden=false;}});};});}
/* 🔀 Confusable pairs (trend #4): Korean cue -> tap the right start -> say the whole line -> model */
function pairsScreen(si,pi){var P=(window.TREND||{}).pairs||[];var h=top('🔀 헷갈리는 짝 · Tricky pairs','',['#/','홈 · Home']);
 if(si==null||!P[si]){h+='<p class="n2">한국말을 보고 첫 덩어리를 고른 뒤, 문장 전체를 말해 보세요. 그다음 원어민 소리를 들어요. · See the Korean, pick the right start, say the whole line, then hear the model.</p>'+P.map(function(S,i){return '<h2>'+esc(S.t)+'</h2>'+S.pairs.map(function(p,j){return '<a class="go" href="#/pairs/'+i+'/'+j+'">'+esc(p.a)+' / '+esc(p.b)+' <small>('+p.items.length+')</small></a>';}).join('');}).join('');V.innerHTML=h;bindBig();return;}
 var S=P[si],p=S.pairs[pi]||S.pairs[0],k=0,score=0;h+='<h2>'+esc(p.a)+' / '+esc(p.b)+'</h2><div class="card prcard"><div class="prbox"></div></div><a class="nolink" href="#/pairs">← 다른 짝 · Other pairs</a>';V.innerHTML=h;bindBig();var box=$('.prbox');
 function run(){var it=p.items[k];window.__prStep=k;
  box.innerHTML='<div class="n2">'+(k+1)+' / '+p.items.length+'</div><div class="ko1">'+esc(it.ko)+'</div><div class="olrow"><button class="big2 pro" data-v="a">'+esc(p.a)+' …</button><button class="big2 pro" data-v="b">'+esc(p.b)+' …</button></div><div class="prrev"></div>';
  $$('.pro').forEach(function(b){b.onclick=function(){if(box.querySelector('.prrev').innerHTML)return;var ok=b.dataset.v===it.ans;if(ok)score++;window.__prAns=ok?'right':'wrong';
   $$('.pro').forEach(function(x){x.disabled=true;x.classList.add(x.dataset.v===it.ans?'tsright':'tsdim');});if(!ok)b.classList.add('tswrong');
   box.querySelector('.prrev').innerHTML='<div class="n2">'+(ok?'⭕ 맞아요! · Right!':'❌ 아쉬워요 · Not quite')+' — '+esc(p.rule)+'</div><p class="inst">🗣 문장 전체를 소리 내어 말해 보세요 · Say the whole line out loud</p><button class="go prm">▶ 원어민 소리 · Hear the model</button><div class="prmv" hidden><div class="en1">'+esc(it.en)+'</div>'+(it.r?'<div class="n2">↩ '+esc(it.r)+'</div>':'')+'<button class="big2 prslow">🐢 천천히 · Slower</button><button class="go prnx">'+(k<p.items.length-1?'다음 ▶ · Next':'✓ 끝 · Done')+'</button></div>';
   var m=box.querySelector('.prm');m.onclick=function(){dePlay(it.au+'.mp3',{btn:m,onend:function(){box.querySelector('.prmv').hidden=false;}});};
   box.querySelector('.prslow').onclick=function(){dePlay(it.au+'_slow.mp3',{mode:'slow',btn:this});};
   box.querySelector('.prnx').onclick=function(){if(k<p.items.length-1){k++;run();}else{window.__prDone=score;box.innerHTML='<p class="inst">🎉 '+score+' / '+p.items.length+' · 잘했어요! · Well done!</p><button class="go prag">🔁 다시 · Again</button>';box.querySelector('.prag').onclick=function(){k=0;score=0;run();};}};};});}
 run();}
function checkScreen(n,i){var d=day(n);if(!d||!d.check||!d.check.length){location.hash='#/day/'+n;return;}i=i||0;var it=d.check[i],mine=null,last=i>=d.check.length-1;
 V.innerHTML=top('말하기 점검 · DAY '+n,'',['#/day/'+n,'Day '+n+' · 뒤로'])+'<div class="card ckc"><div class="k">'+(i+1)+' / '+d.check.length+'</div><p class="inst">한국어를 보고 영어로 말해 보세요.</p><div class="ko1">'+esc(it.ko)+'</div>'+
  '<button id="rec" class="big2 recb">🎤 녹음하기</button><button id="cmp" class="big2" hidden>▶ 내 목소리 → 원어민 소리</button><button id="hint" class="big2">💡 첫 단어 힌트 · First words</button><div id="hnt" class="en1" hidden>'+esc(it.en.split(' ').slice(0,2).join(' '))+' …</div><button id="see" class="big2">👀 영어 보기</button><div id="ans" class="en1" hidden>'+esc(it.en)+'</div><p id="again" class="n2" hidden>🔁 한 번 더 말해 보세요. 이번엔 끝에 시간 표현을 붙여서 (today · every day · yesterday · tomorrow 중 맞는 것). · Say it again, and add a time phrase at the end.</p><div id="rst" class="n2"></div>'+
  '<button id="nx" class="go">'+(last?'점검 끝 ✓':'다음 문장 ▶')+'</button></div>';
 recBtn($('#rec'),20000,function(b,err){if(err||!b||!b.size){$('#rst').textContent=NOREC;return;}if(mine)URL.revokeObjectURL(mine);mine=URL.createObjectURL(b);$('#cmp').hidden=false;window.__ckRec=(window.__ckRec||0)+1;});
 $('#cmp').onclick=function(){$('#ans').hidden=false;dePlay(mine,{label:'🎙 내 목소리',btn:$('#cmp'),onend:function(){dePlay(it.audio,{label:'🔊 원어민',btn:$('#cmp')});}});};
 $('#hint').onclick=function(){$('#hnt').hidden=false;window.__ckHint=(window.__ckHint||0)+1;};
 $('#see').onclick=function(){$('#ans').hidden=false;$('#again').hidden=false;};
 $('#nx').onclick=function(){if(last){var p=prog();p.done[n]=today();saveProg(p);location.hash='#/day/'+n;}else{checkScreen(n,i+1);window.scrollTo(0,0);}};}
function ckScreen(k,i){var C=(window.CKS||{})[k];if(!C||!C.topics.length){location.hash='#/';return;}i=i||0;var it=C.topics[i],last=i>=C.topics.length-1,mine=null;
 V.innerHTML=top(C.title_ko||'말하기 점검','',['#/','오늘 · Today'])+'<div class="card ckc"><div class="k">'+(i+1)+' / '+C.topics.length+'</div><p class="inst">주제를 보고 1분 동안 영어로 말해 보세요.</p><div class="ko1">'+esc(it.ko)+'</div><div class="n2">'+esc(it.en_hint||'')+'</div>'+
  '<button id="rec" class="big2 recb">🎤 1분 말하기 · Speak 1 min</button><button id="mine" class="big2" hidden>▶ 내 목소리 듣기 · My recording</button><button id="old" class="big2" hidden>▶ Day 0 때 내 목소리</button><div id="rst" class="n2"></div>'+
  '<button id="nx" class="go">'+(last?'점검 끝 ✓':'다음 주제 · Next topic ▶')+'</button></div>';
 var key='ck'+k+'_'+i;
 recBtn($('#rec'),60000,function(b,err){if(err||!b||!b.size){$('#rst').textContent='녹음이 안 되면, 소리 내어 1분 말해 보세요.';return;}mine=URL.createObjectURL(b);$('#mine').hidden=false;idbPut(key,b).then(function(ok){window.__ckSaved=ok;});});
 $('#mine').onclick=function(){if(mine)dePlay(mine,{label:'🎙 내 목소리',btn:$('#mine')});};
 if(k>0)idbGet('ck0_'+i).then(function(b){if(b&&$('#old')){$('#old').hidden=false;$('#old').onclick=function(){dePlay(URL.createObjectURL(b),{label:'🎙 Day 0 내 목소리',btn:$('#old')});};}});
 $('#nx').onclick=function(){if(last)location.hash='#/';else{ckScreen(k,i+1);window.scrollTo(0,0);}};}
/* 🧭 TODAY'S PATH: drama -> listen first -> shadow -> ladder -> speak -> test -> replay the cold clip -> Done (set automatically). One big Next button. */
function pathBind(n,d){var slot=$('#pathslot');if(!slot)return;var K='de100path',all={};try{all=JSON.parse(localStorage.getItem(K)||'{}')||{};}catch(e){}var st=all[n]||{};
 function clk(sel){var b=$(sel);if(!b)return false;b.click();var c=b.closest('.card');if(c&&window.deCenter)window.deCenter(c);return true;}
 var P=[{k:'drama',ko:'🎬 진짜 속도 드라마',en:'Real-speed drama',go:function(){return clk('#dramaslot .dhplay');}},
  {k:'listen',ko:'👂 먼저 듣기',en:'Listen first',go:function(){return clk('.sent .lfb');}},
  {k:'shadow',ko:'🎧 쉐도잉',en:'Shadowing',go:function(){return clk('[data-trk="shadow"]');}},
  {k:'ladder',ko:'🪜 순서 쌓기',en:'Word order',go:function(){return clk('.olcard .olgo');},on:!!(d.ol&&d.ol.length)},
  {k:'speak',ko:'🗣 한국어 보고 말하기',en:'Speak from Korean',go:function(){location.hash='#/speak/'+n;return true;}},
  {k:'test',ko:'🧪 시험 보기',en:'Test me',go:function(){location.hash='#/test/'+n;return true;},on:!!(d.sentences&&d.sentences.length>=4)},
  {k:'cold',ko:'🔁 처음 그 소리 다시',en:'Replay the first clip',go:function(){return clk('.rpcgo');},on:!!d.gf}].filter(function(s){return s.on!==false;});
 function save(){all[n]=st;localStorage.setItem(K,JSON.stringify(all));}
 function finish(){var p=prog();if(!p.done[n]){p.done[n]=today();saveProg(p);}markDay();var f=$('#fin');if(f)f.textContent='✓ 잘했어요! 내일 또 만나요 · Great job!';window.__pathDone=n;bookCheck(n);}
 function paint(){var nx=null;P.forEach(function(s){if(!nx&&!st[s.k])nx=s;});
  slot.innerHTML='<div class="card path"><b class="inst">🧭 오늘의 길 · Today\'s path</b><ol class="pathl">'+P.map(function(s){return '<li class="'+(st[s.k]?'done':s===nx?'nowp':'')+'">'+(st[s.k]?'✓ ':'')+esc(s.ko)+' <small>'+esc(s.en)+'</small></li>';}).join('')+'</ol>'+
   (nx?'<button class="go pathgo">▶ 다음: '+esc(nx.ko)+' · Next: '+esc(nx.en)+'</button>':'<p class="inst">✓ 오늘 길 끝! · Path done for today</p>')+'</div>';
  window.__pathNext=nx?nx.k:null;
  var g=slot.querySelector('.pathgo');if(g)g.onclick=function(){st[nx.k]=1;save();var ok=false;try{ok=nx.go();}catch(e){}window.__pathRan=nx.k+(ok?'':':skip');if(P.every(function(s){return st[s.k];}))finish();if(location.hash.indexOf('#/day/')===0)paint();};}
 if(P.every(function(s){return st[s.k];}))finish();paint();}
/* 🗺 COURSE MAP (grammarflow M1): 100 Days as one growing tree (data/appendix/course_map.json) + 'you are here' chip + print page */
function cmDay(n){var c=window.CMAP;return c&&c.days?c.days[('00'+n).slice(-3)]:null;}
function cmChip(n){var c=window.CMAP,x=cmDay(n);if(!x)return '';
 if(x.checkpoint){var cp=c.checkpoints.filter(function(p){return p.day===n;})[0];return '<a class="cmchip" href="#/map">🗺 '+esc(cp?cp.label_ko:'복습')+(cp?' · Day '+cp.covers_days[0]+'–'+cp.covers_days[1]+' 다시 · Review':'')+'</a>';}
 var b=c.branches.filter(function(y){return y.id===x.branch;})[0];return b?'<a class="cmchip" href="#/map/'+esc(b.id)+'">🗺 '+esc(b.name_ko)+' · Day '+x.k+' / '+x.of+'</a>':'';}
function mapScreen(focus){var c=window.CMAP;if(!c){location.replace('#/');return;}var p=prog(),t=todayDay(),have={};D.forEach(function(d){have[d.id]=1;});window.__mapN=c.branches.length;
 function chip(n){var cls=(p.done[n]?'done':'')+(n===t?' now':'');return have[n]?'<a class="cmd '+cls+'" href="#/day/'+n+'">'+n+(p.done[n]?'✓':'')+'</a>':'<span class="cmd off">'+n+'</span>';}
 var h=top('🗺 전체 지도 · Course map','',['#/','오늘 · Today'])+'<p class="n2 center">100일이 한 그루 나무처럼 자라요. 가지마다 같은 말하기 방법이에요. · 100 Days, one growing tree.</p><button class="big2 cmprint">🖨 벽에 붙일 지도 인쇄 · Print the wall map</button>';
 h+=c.branches.map(function(b){var e=b.example;return '<div class="card cmb'+(b.id===focus?' cmfocus':'')+'" id="cm-'+esc(b.id)+'"><b class="inst">🌿 '+esc(b.name_ko)+'</b><div class="n2 cmsub">'+esc(b.sub_ko||'')+'</div>'+
  '<div class="cmdays">'+b.days.map(chip).join('')+'</div>'+(e?'<div class="cmex"><div class="en">'+esc(e.en)+'</div><div class="n2">'+esc(e.ko)+' · Day '+e.day+'</div>'+(e.blocks?'<div class="cmblk">'+e.blocks.map(function(k){return '<span class="cmk"><b>'+esc(k.en)+'</b><small>'+esc(k.ko)+'</small></span>';}).join('')+'</div>':'')+'</div>':'')+'</div>';}).join('');
 h+='<div class="card cmcp"><b class="inst">🏁 복습 Day · Checkpoints</b>'+c.checkpoints.map(function(q){return '<div class="cmq">'+chip(q.day)+' '+esc(q.label_ko)+' <small>Day '+q.covers_days[0]+'–'+q.covers_days[1]+'</small></div>';}).join('')+'</div>';
 V.innerHTML=h;top0();var pb=$('.cmprint');if(pb)pb.onclick=function(){window.print();};if(focus){var f=document.getElementById('cm-'+focus);if(f)setTimeout(function(){f.scrollIntoView({block:'start'});},50);}}
function top0(){try{window.scrollTo(0,0);}catch(e){}}
/* 🐢→🏃 CAREFUL -> EVERYDAY (sec10, data/appendix/careful_everyday.json): one sentence per Day said carefully (slow clip) then at everyday speed (normal clip); notes in words. 한글 도움 (ko_sound) hidden until a listen, behind a button, obeys the off setting (data has it in Books 1-2 only). */
function ceCard(n){var x=window.CAREV&&window.CAREV[n];if(!x)return '';var k=x.sentence_no-(n-1)*12;if(!(k>=1&&k<=12))return '';x.k=k;
 return '<div class="card cecard"><b class="inst">🐢→🏃 또박또박, 그다음 평소 속도 · Careful, then everyday</b><div class="en">'+esc(x.focus_en||x.en)+'</div>'+
  '<button class="big2 ceplay" data-w="c">🐢 또박또박 · Careful</button><div class="n2">'+esc(x.careful_ko||'')+'</div>'+
  '<button class="big2 ceplay" data-w="e">🏃 평소 속도 · Everyday</button><div class="n2">'+esc(x.everyday_ko||'')+'</div><div class="cehk"></div></div>';}
function ceBind(n){var x=window.CAREV&&window.CAREV[n],c=$('.cecard');if(!x||!c||!x.k)return;var dir=AU+did(n)+'/s'+('0'+x.k).slice(-2);
 function heard(){window.__ceHeard=n;if(!x.ko_sound||(window.deHK&&!window.deHK.on())||c.querySelector('.hkb'))return;var w=c.querySelector('.cehk');
  w.innerHTML='<button class="nolink hkb">🔤 한글 도움 · Sound help</button><div class="cehks" hidden><span class="hk">🔈 '+esc(x.ko_sound)+'</span>'+(x.ko_sound_notes||[]).map(function(t){return '<div class="n2">✱ '+esc(t)+'</div>';}).join('')+'</div>';
  w.querySelector('.hkb').onclick=function(){var s=w.querySelector('.cehks');s.hidden=!s.hidden;};}
 c.querySelectorAll('.ceplay').forEach(function(b){b.onclick=function(){var slow=b.dataset.w==='c',src=dir+(slow?'_slow':'')+'.mp3';
  if(window.dePlay)window.dePlay(src,{mode:slow?'slow':'single',label:slow?'🐢 또박또박':'🏃 평소 속도',btn:b,onend:heard});else{var a=new Audio(src);a.onended=heard;a.play();}};});}
/* ↗ EASY VERB + SMALL WORD (grammarflow S1, data/appendix/small_words.json): one line per Day (Days 31-99) + the direction card (#/small) */
function swLine(n){var S=window.SMALLW,x=S&&S.days&&S.days[n];if(!x)return '';
 return '<div class="card swl"><b class="inst">↗ 쉬운 동사 + 작은 말 · Easy verb + small word</b><div class="swp">'+esc(x.phrasal)+(x.power_verb?' <small class="n2">('+esc(x.power_verb)+' + '+esc(String(x.phrasal).split(' ').slice(1).join(' '))+')</small>':'')+'</div><div class="en">'+esc(x.en)+'</div><div class="n2">'+esc(x.ko)+'</div><a class="nolink swgo" href="#/small">🧭 작은 말 방향 카드 · Direction card</a></div>';}
function smallScreen(){var c=window.SMALLW&&window.SMALLW.card;if(!c){location.replace('#/');return;}var ar={up:'⬆',down:'⬇',out:'↗',in:'↘',on:'📌',off:'↘',back:'↩',over:'⤴',away:'➡',around:'🔄'};
 V.innerHTML=top('🧭 '+esc(c.title_ko),'Small words give direction',['javascript:history.back()','뒤로 · Back'])+'<div class="card"><p>'+esc(c.rule_ko)+'</p>'+(c.note_ko?'<p class="n2">'+esc(c.note_ko)+'</p>':'')+'</div>'+
  '<div class="swgrid">'+c.items.map(function(i){return '<div class="card swi"><div class="swa" aria-hidden="true">'+(ar[i.word]||'➜')+'</div><b class="swp">'+esc(i.word)+'</b><div class="n2">'+esc(i.meaning_ko)+'</div><div class="en">'+(i.examples_en||[]).map(esc).join(' · ')+'</div></div>';}).join('')+'</div>';top0();}
/* ⏱ MY 1-MINUTE TALK (grammarflow M2, data/appendix/my_talk.json): review Days only. Cue by cue (Korean cue -> think -> English hint -> 'I said it' reveals model EN + KO together), then the whole talk from the Korean cues with a timer. No recording. model_ko is never shown before the learner has spoken. */
function mtName(s){return String(s||'').replace(/\{NAME\}/g,'Jiwoo');}
function myTalkScreen(n,step){var T=window.MYTALK&&window.MYTALK[n];if(!T||!T.cues||!T.cues.length){location.replace('#/day/'+n);return;}var C=T.cues,tok=++REVT;step=+step||0;
 var sec=/2\s*min/.test(T.target_length||'')?120:60;window.__mtStep=step;
 function later(f,ms){setTimeout(function(){if(tok===REVT)f();},ms);}
 var h=top('⏱ 나의 1분 말하기 · My 1-minute talk','Day '+n+' · '+esc(T.target_length||'1 min'),['#/day/'+n,'Day '+n]);
 if(step<C.length){var c=C[step];
  h+='<div class="card mtc"><div class="k">'+(step+1)+' / '+C.length+'</div><div class="big mtcue">'+esc(c.cue_ko)+'</div><p class="n2 mtwait">🤔 생각하고 영어로 말해 보세요… · Think, then say it in English…</p><div class="mthint" hidden>💡 '+esc(mtName(c.hint_en))+'</div>'+
   '<button class="go mtsaid">🗣 말했어요 · I said it</button><div class="mtmodel" hidden><div class="en">'+esc(mtName(c.model_en))+'</div><div class="n2">'+esc(c.model_ko||'')+'</div><button class="go mtnext">'+(step+1<C.length?'다음 · Next ▶':'이제 한 번에 말하기 · Now the whole talk ▶')+'</button></div></div>';
  V.innerHTML=h;top0();later(function(){var x=$('.mthint');if(x)x.hidden=false;var w=$('.mtwait');if(w)w.textContent='💡 힌트로 시작해 보세요 · Start with the hint';},5000);
  $('.mtsaid').onclick=function(){this.hidden=true;$('.mtmodel').hidden=false;$('.mthint').hidden=false;window.__mtRevealed=step;};
  $('.mtnext').onclick=function(){location.hash='#/mytalk/'+n+'/'+(step+1);};return;}
 h+='<div class="card mtc"><b class="inst">🎤 이제 처음부터 끝까지 말해 보세요 · Now say the whole talk</b><ol class="mtall">'+C.map(function(c){return '<li>'+esc(c.cue_ko)+'</li>';}).join('')+'</ol>'+
  (T.add_own_ko?'<p class="inst">➕ '+esc(T.add_own_ko)+'</p>':'')+'<div class="mttime big" id="mttime">'+(sec/60)+':00</div><button class="go mtgo">▶ '+(sec/60)+'분 시작 · Start '+(sec/60)+' min</button>'+
  '<button class="big2 mtshow">📖 모범 말하기 보기 · Show the model talk</button><div class="mtmodels" hidden>'+C.map(function(c){return '<p><span class="en">'+esc(mtName(c.model_en))+'</span><br><small class="n2">'+esc(c.model_ko||'')+'</small></p>';}).join('')+'</div></div>';
 V.innerHTML=h;top0();var left=sec,run=false;
 function tick(){if(tok!==REVT||!run)return;left--;var t=$('#mttime');if(t)t.textContent=Math.floor(left/60)+':'+('0'+left%60).slice(-2);if(left<=0){run=false;if(t)t.textContent='⏰ 시간 끝! 잘했어요 · Time! Well done';window.__mtDone=n;try{markDay();}catch(e){}var g=$('.mtgo');if(g){g.textContent='🔁 다시 · Again';g.disabled=false;}return;}later(tick,1000);}
 $('.mtgo').onclick=function(){left=sec;run=true;this.disabled=true;window.__mtRun=1;later(tick,1000);};
 $('.mtshow').onclick=function(){var m=$('.mtmodels');m.hidden=!m.hidden;};}
/* 🗣 SPEAK FROM KOREAN: Korean card -> 4 s -> hint (first words) -> English answer -> say it again (+ a time phrase); optional my voice vs native. Korean clip = chime now, Korean voice later (same file name). */
function speakScreen(n,i){var d=day(n);if(!d||!d.sentences||!d.sentences.length){location.hash='#/day/'+n;return;}i=i||0;var S=d.sentences,s=S[i],last=i>=S.length-1,k='s'+('0'+(i+1)).slice(-2),dir=AU+did(n)+'/',tok=++REVT,mine=null;
 var w=String(s.en).split(/\s+/),hint=w.slice(0,w.length>=5?2:1).join(' ')+' …',TP=['today','this morning','tonight','this week','every day','on Sunday'];
 V.innerHTML=top('🗣 한국어 보고 영어로 · Speak from Korean','DAY '+n+' · '+esc(d.title_ko),['#/day/'+n,'Day '+n+' · 뒤로'])+'<p class="n2">'+(i+1)+' / '+S.length+' · 한국어를 보고 먼저 영어로 말해 보세요. 그다음 힌트, 그다음 정답을 들어요. · Say it in English first; then a hint, then the answer.</p>'+
  '<div class="card spk"><div class="ko1 spko">'+esc(s.ko)+'</div><div class="myt spt"></div><div class="big sphint" hidden>💡 '+esc(hint)+'</div><div class="en big spen" hidden>'+esc(s.en)+'</div><div class="n2 spagain" hidden>🗣 한 번 더 말해 보세요. 시간 말을 붙여도 좋아요 · Say it again, maybe with a time: '+TP.map(esc).join(' / ')+'</div>'+
  '<div class="olrow"><button class="big2 spre">🔁 정답 다시 · Answer again</button><button id="sprec" class="big2 recb">🎤 내 목소리 · Record me</button><button id="spmine" class="big2" hidden>▶ 내 목소리 · My voice</button></div>'+
  '<div class="olrow"><button class="go spnx">'+(last?'✓ 끝! · Done':'다음 ▶ · Next')+'</button></div></div>';
 var T=$('.spt');function alive(){return tok===REVT;}
 function count(sec,label,cb){var t=sec;T.textContent='⏱ '+t+' · '+label;var iv=setInterval(function(){if(!alive()){clearInterval(iv);return;}t--;if(t>0)T.textContent='⏱ '+t+' · '+label;else{clearInterval(iv);T.textContent='';cb();}},1000);}
 function answer(){if(!alive())return;$('.spen').hidden=false;window.__spkAns=(window.__spkAns||0)+1;
  dePlay(dir+k+'.mp3',{label:'🗣 '+(i+1)+' / '+S.length,btn:$('.spre'),cards:[$('.spk')],starts:[0],onend:function(){if(!alive())return;$('.spagain').hidden=false;count(5,'다시 말해 보세요 · Say it again',function(){});}});}
 function step2(){if(!alive())return;$('.sphint').hidden=false;window.__spkHint=(window.__spkHint||0)+1;count(3,'힌트 보고 말해 보세요 · Use the hint',answer);}
 function step1(){if(!alive())return;count(4,'영어로 말해 보세요 · Say it in English',step2);}
 if(d.a&&d.a[k+'_ko'])dePlay(dir+k+'_ko.mp3',{label:'🗣 '+(i+1)+' / '+S.length,onend:step1});else step1();
 $('.spre').onclick=function(){if($('.spre').classList.contains('act')){stopAll();return;}$('.spen').hidden=false;dePlay(dir+k+'.mp3',{btn:$('.spre'),cards:[$('.spk')],starts:[0]});};
 recBtn($('#sprec'),15000,function(b,err){if(err||!b||!b.size)return;mine=URL.createObjectURL(b);$('#spmine').hidden=false;});
 $('#spmine').onclick=function(){if(mine)dePlay(mine,{label:'🎙 내 목소리 · My voice',btn:$('#spmine'),onend:function(){if(alive())dePlay(dir+k+'.mp3',{label:'🎧 원어민 · Native',btn:$('.spre')});}});};
 $('.spnx').onclick=function(){stopAll();var p={};try{p=JSON.parse(localStorage.getItem('de100speak')||'{}')||{};}catch(e){}p[n]=Math.max(p[n]||0,i+1);localStorage.setItem('de100speak',JSON.stringify(p));markDay();
  if(last){location.hash='#/day/'+n;}else{speakScreen(n,i+1);window.scrollTo(0,0);}};}
/* ---------- optional install bar (never a gate) ---------- */
function ibar(){var b=document.getElementById('ibar');var dis=+localStorage.getItem('de100ibarx')||0;
 if(standalone||localStorage.getItem('de100inst')||(dis&&Date.now()-dis<2*864e5)||location.hash.indexOf('#/install')===0||location.hash.indexOf('#/reply')===0){if(b)b.remove();return;}   /* replies drill: the sticky bar would cover the question line */
 if(b)return;b=document.createElement('div');b.id='ibar';b.innerHTML='<button id="ibtn">📲 바탕화면에 두기 · 핸드폰에 저장</button><button id="ix" aria-label="닫기">✕</button>';document.body.insertBefore(b,document.body.firstChild);
 $('#ibtn').onclick=function(){if(deferred){var dp=deferred;deferred=null;dp.prompt();(dp.userChoice||Promise.resolve({})).then(function(c){window.__instChoice=c&&c.outcome;if(c&&c.outcome==='accepted')installed();});}else location.hash='#/install';};
 $('#ix').onclick=function(){localStorage.setItem('de100ibarx',String(Date.now()));b.remove();};}
function installed(){localStorage.setItem('de100inst','1');var b=document.getElementById('ibar');if(b)b.remove();if(document.getElementById('idone'))return;
 var m=document.createElement('div');m.id='idone';m.textContent='설치됐어요! 바탕화면의 「웰컴영어」를 누르세요';document.body.insertBefore(m,document.body.firstChild);setTimeout(function(){m.remove();},10000);}
window.addEventListener('appinstalled',installed);
function lsGet(k){try{return localStorage.getItem(k);}catch(e){return null;}}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-inst]');if(!b)return;if(deferred){var dp=deferred;deferred=null;dp.prompt();(dp.userChoice||Promise.resolve({})).then(function(c){if(c&&c.outcome==='accepted')installed();});}else location.hash='#/install';});
function install(){var ua=navigator.userAgent,inapp=/KAKAOTALK|NAVER\(|NAVER|Instagram|FBAN|FBAV|Line\/|DaumApps|; wv\)/i.test(ua),android=/Android/i.test(ua),samsung=/SamsungBrowser/i.test(ua),iosOther=isIOS&&/CriOS|FxiOS|EdgiOS/.test(ua);
 var ph=function(lines,hi,arrow){return '<div class="phone"><div class="scr">'+lines.map(function(l,i){return '<div class="row'+(i===hi?' hi':'')+'">'+l+'</div>';}).join('')+'</div>'+(arrow?'<div class="arw">'+arrow+'</div>':'')+'</div>';};
 var h=top('바탕화면에 두기','',['#/','오늘 · Today']),g,kind;
 if(!standalone)h+='<div class="instlead">📲 핸드폰에 앱 저장하기<span>아래대로 한 번만 누르면 바탕화면에 「웰컴영어」가 생겨요</span></div>';
 if(standalone){g='<div class="card okc">✓ 이미 바탕화면에 있어요.</div>';kind='done';}
 else if(deferred){g='<button class="go instbtn">📲 바탕화면에 두기</button>';kind='prompt';}
 else if(android&&inapp){kind='android_inapp';g='<div class="card">'+ph(['카카오톡 안에서 열린 화면','',''],0)+'<p class="inst">아래 버튼을 눌러 크롬으로 여세요.</p><a class="go" id="chromego" href="intent://'+location.host+location.pathname+'#Intent;scheme=https;package=com.android.chrome;end">크롬으로 열기</a></div>';}
 else if(isIOS&&(inapp||iosOther)){kind='ios_inapp';g='<div class="card">'+ph(['','','⋯  (메뉴)'],2,'⬇')+'<p class="inst">아래 메뉴(⋯)에서 「Safari로 열기」를 누르세요.</p></div>';}
 else if(isIOS){kind='ios_safari';g='<div class="card">'+ph(['웰컴 잉글리시 100','','◁   ▷   [⬆]   📖   ⧉'],2,'⬇ 공유 버튼')+'<p class="inst">① 아래 가운데 공유 버튼 [⬆]을 누르세요.<br>② 「홈 화면에 추가」를 누르세요.</p></div>';}
 else if(samsung){kind='samsung';g='<div class="card">'+ph(['웰컴 잉글리시 100','','◁   ▷   ⌂   ☆   ≡'],2,'⬇ 메뉴 ≡')+'<p class="inst">① 아래 오른쪽 메뉴 ≡ 를 누르세요.<br>② 「현재 페이지 추가」 → 「홈 화면」을 누르세요.</p></div>';}
 else if(android){kind='chrome';g='<div class="card">'+ph(['주소창                ⋮','',''],0,'⬆ 메뉴 ⋮')+'<p class="inst">① 오른쪽 위 메뉴 ⋮ 를 누르세요.<br>② 「홈 화면에 추가」 또는 「앱 설치」를 누르세요.</p></div>';}
 else{kind='other';g='<div class="card"><p class="inst">휴대폰 카메라로 책의 QR을 찍어 여세요.</p></div>';}
 V.innerHTML=h+g+'<a class="nolink" href="#/">설치 없이 바로 쓰기</a>';window.__instKind=kind;
 $$('.instbtn').forEach(function(b){b.onclick=function(){if(deferred){var dp=deferred;deferred=null;dp.prompt();(dp.userChoice||Promise.resolve({})).then(function(c){if(c&&c.outcome==='accepted'){installed();location.hash='#/';}});}};});}
/* ---------- router ---------- */
(function(){var y=0;window.addEventListener('scroll',function(){var f=document.getElementById('trfab');if(!f)return;var n=window.scrollY;if(n>y+8)f.classList.add('away');else if(n<y-8)f.classList.remove('away');y=n;},{passive:true});})();   /* hides while scrolling down, so it never sits on lesson buttons while reading */
function trfab(r){var f=document.getElementById('trfab');if(!(window.deTR&&window.deTR.url())||r==='tr'||r==='call'||r==='loop'){if(f)f.hidden=true;   /* loop: a listen-only drill; the floating button sat on its buttons */
 document.body.classList.remove('hasfab');return;}
 if(!f){f=document.createElement('a');f.id='trfab';f.textContent='🗣 통역 · Translate';document.body.appendChild(f);}
 var m=location.hash.match(/^#\/(?:day|talk|ai|check)\/(\d+)/);f.href=m?'#/tr/'+m[1]:'#/tr';f.hidden=false;document.body.classList.add('hasfab');
 /* home: the big 「바로 통역」 card is already on screen - keep the floating copy tucked away until that card scrolls off, so it never sits on 「시작하기」 */
 if(window.__fabIO)window.__fabIO.disconnect();f.classList.remove('dup');var tb=document.querySelector('#view a.trtop');
 if(tb&&window.IntersectionObserver){f.classList.add('dup');window.__fabIO=new IntersectionObserver(function(es){f.classList.toggle('dup',es[0].isIntersecting||es[0].boundingClientRect.top>0);});window.__fabIO.observe(tb);}}
/* ---------- 18+ gate for every Gemini feature (AI talk, interpreter, Prepare, hints): stored on this phone only, no birth date ---------- */
var AGEQ='AI 대화·통역은 만 18세 이상만 쓸 수 있어요. · AI talk and the interpreter are for adults (18+) only.';
function ageOK(){return localStorage.getItem('de100age')==='y';}
function ageNo(){return localStorage.getItem('de100age')==='n';}
function ageSync(){document.documentElement.classList.toggle('noai',ageNo());}
ageSync();
function ageGate(yes,no){if(document.querySelector('.ageov'))return;var o=document.createElement('div');o.className='privov ageov';
 o.innerHTML='<div class="privbox"><b>🔞 '+esc(AGEQ)+'</b><p class="n2">생년월일은 묻지 않아요. 선택은 이 휴대폰에만 저장돼요. · We do not ask for your birth date; your choice stays on this phone.</p>'+
  '<button class="go" data-a="y">네, 만 18세 이상이에요 · I am 18 or older</button><button class="big2" data-a="n">아니요 · No</button></div>';
 document.body.appendChild(o);window.__ageShown=(window.__ageShown||0)+1;
 o.onclick=function(e){var b=e.target.closest('[data-a]');if(!b)return;localStorage.setItem('de100age',b.dataset.a);ageSync();o.remove();if(b.dataset.a==='y')yes&&yes();else{no&&no();ageNoNote();}};}
function ageNoNote(){var o=document.createElement('div');o.className='privov';o.innerHTML='<div class="privbox"><b>알겠어요 · Okay</b><p>AI 대화·통역 버튼은 이 휴대폰에서 숨겼어요. 나머지 공부(듣기·쉐도잉·말해 보기·대화 연습)는 누구나 무료로 쓸 수 있어요. · AI buttons are hidden on this phone. Everything else in the app is free for everyone.</p><button class="go">확인 · OK</button></div>';
 document.body.appendChild(o);o.querySelector('button').onclick=function(){o.remove();};}
/* the stuck helper's 「번역」 also uses the AI translator */
if(window.deTR&&window.deTR.translate){var trO=window.deTR.translate;window.deTR.translate=function(){var me=this,ar=arguments;if(ageOK())return trO.apply(me,ar);
 return new Promise(function(res,rej){var no=function(){rej(new Error(AGEQ));};if(ageNo()){ageNoNote();return no();}ageGate(function(){trO.apply(me,ar).then(res,rej);},no);});};}
function aiRoute(h){return (h[0]==='call'&&h[1])||(h[0]==='ai'&&h[1])||(h[0]==='talk'&&h[1]&&h[2]==='go')||h[0]==='tr';}
/* the talk screen's 「대화 시작」 (AI) button */
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('#aistart');if(!b||ageOK())return;e.stopImmediatePropagation();e.preventDefault();if(ageNo()){ageNoNote();return;}ageGate(function(){b.click();});},true);
/* free-AI privacy notice: first use of the AI talk or the interpreter, then a small ⓘ in the header */
var PRIV='무료 AI라 대화 내용이 서비스 개선을 위해 검토될 수 있어요. 이름·전화번호·주소 같은 개인정보는 말하지 마세요. AI 대화·통역은 만 18세 이상만 쓸 수 있어요. 📷 글자 찍어 번역: 사진 속 글자가 구글 AI로 보내져요. 개인정보(주민번호·통장 등)가 있는 사진은 찍지 마세요. 사진은 저장하지 않아요. · This free AI may be reviewed to improve the service; do not share personal details. AI talk and the interpreter are for adults (18+) only. Scan text: the photo is sent to Google AI and not saved; do not photograph personal data.';
function privShow(){var o=document.createElement('div');o.className='privov';o.innerHTML='<div class="privbox"><b>ⓘ 알려 드려요 · Please note</b><p>'+esc(PRIV)+'</p><button class="go">확인 · OK</button></div>';document.body.appendChild(o);o.querySelector('button').onclick=function(){localStorage.setItem('de100priv','1');o.remove();};window.__privShown=(window.__privShown||0)+1;}
function privNote(h){if(!((h[0]==='talk'&&h[1])||h[0]==='tr'||(h[0]==='call'&&h[1])))return;setTimeout(function(){var hd=document.querySelector('#view .atop');if(hd&&!hd.querySelector('.privi')){var b=document.createElement('button');b.className='privi';b.setAttribute('aria-label','개인정보 안내 · Privacy note');b.textContent='ⓘ';b.onclick=privShow;hd.appendChild(b);}
 if(localStorage.getItem('de100priv')!=='1'&&!document.querySelector('.privov'))privShow();},50);}
function route(){try{stopAll();}catch(e){}try{window.deCallStop&&window.deCallStop();}catch(e){}try{window.deDramaStop&&window.deDramaStop();}catch(e){}stopRec();window.deNext=null;var h=location.hash.replace(/^#\/?/,'').split('/');
 if(aiRoute(h)&&!ageOK()){if(ageNo()){location.replace('#/');setTimeout(ageNoNote,100);return;}var back=h[0]==='tr'?'#/':(h[1]?'#/day/'+h[1]:'#/');home();ageGate(function(){route();},function(){location.replace(back);});return;}
 if(h[0]==='day'&&h[1])dayScreen(+h[1]);else if(h[0]==='talk'&&h[1])talkScreen(+h[1],h[2]);else if(h[0]==='drama'&&h[1]&&window.dramaScreen)window.dramaScreen(V,+h[1],'#/day/'+h[1],h[2]);else if(h[0]==='call'&&h[1]&&window.callScreen)window.callScreen(V,h[1]==='free'?0:+h[1],h[1]==='free','#/'+(h[1]==='free'?'':'day/'+h[1]));else if(h[0]==='speak'&&h[1])speakScreen(+h[1]);else if(h[0]==='bookdone'&&h[1])bookScreen(+h[1]);else if(h[0]==='map')mapScreen(h[1]);else if(h[0]==='small')smallScreen();else if(h[0]==='mytalk'&&h[1])myTalkScreen(+h[1],h[2]);else if(h[0]==='ai'&&h[1])aiScreen(+h[1]);else if(h[0]==='check'&&h[1])checkScreen(+h[1]);else if(h[0]==='test'&&h[1])testScreen(+h[1]);else if(h[0]==='why')whyScreen();else if(h[0]==='pairs')pairsScreen(h[1]!=null&&h[1]!==''?+h[1]:null,+(h[2]||0));else if(h[0]==='ck'&&h[1])ckScreen(+h[1]);else if(h[0]==='loop')loopScreen();else if(h[0]==='reply')replyScreen(h[1]!=null&&h[1]!==''?+h[1]:null);else if(h[0]==='install')install();else if(h[0]==='tr'&&window.interpScreen)window.interpScreen(V,h[1]==='prep'?'#/tr':h[1]?'#/day/'+h[1]:'#/',h[1]==='prep'?'prep':null);else home();privNote(h);
 ibar();trfab(h[0]);
 window.scrollTo(0,0);window.__route=location.hash||'#/';}
window.addEventListener('hashchange',route);route();bkPersist(null);
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').then(function(r){window.__swReg=1;}).catch(function(e){window.__swErr=String(e);});
window.__appReady=1;
window.ageOK=ageOK;window.ageNo=ageNo;window.ageGate=ageGate;})();
