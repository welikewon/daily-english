/* Welcome English 2 (Days 31-65) — 「오늘 할 일」 = the 20-minute 8-step Day.
   Storage (this phone only): we2_prog (steps done), we2_notes (내 영어 노트), we2_set (slow / name). Book-1 keys de100* are never written here; 바로 통역 (tr.html, the book-1 interpreter) keeps its own de100* keys and reads the shared 18+ answer (de100age). */
(function(){var GEN=window.WE2_ED==='general';
var W=window.WE2||{titles:[],days:{}},V=document.getElementById('view');
var STEPS=[['소리 먼저','글자 없이 오늘 드라마 듣기',2],['소리 원리','오늘의 소리 변화 하나',2],['어순 칸','색깔 칸 · 꼴 바꾸기 · 칸 늘리기',4],['덩어리 따라 말하기','0.85배 → 원래 빠르기 · 녹음 비교',3],
 ['3초 말하기','한국어 보고 3초 안에 영어로',3],['대화 → 영어로만','뜻과 함께 → 영어로만 다시',2],['내 이야기','한국어 → 내 영어 → AI 한 줄과 견주기 → 다시',2],['귀로만 복습','1·3·7·14일 전 문장, 귀로만',2]];
var REV=[1,3,7,14,21];
function $(s,r){return (r||document).querySelector(s);}function $$(s,r){return [].slice.call((r||document).querySelectorAll(s));}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function ld(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v;}catch(e){return d;}}function sv(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
function today(o){var d=new Date();d.setDate(d.getDate()+(o||0));return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2);}
function addDays(s,n){var p=s.split('-'),d=new Date(+p[0],+p[1]-1,+p[2]+n);return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2);}
var SET=ld('we2_set',{slow:false});
try{if(W.ai_url)localStorage.setItem('we2_ai_url',W.ai_url);}catch(e){}
/* 바로 통역 lives on its own page (tr.html) so the book-1 interpreter keeps its own look; hidden when this phone answered 「No」 to 18+ */
function trHref(){return 'tr.html'+(GEN?'?ed=general':'')+'#/tr';}
function aiNo(){try{return localStorage.getItem('de100age')==='n';}catch(e){return false;}}
function trCard(){return aiNo()?'':'<a class="card trcard" href="'+trHref()+'"><b>🗣 바로 통역</b><span>한국어 ↔ English · 누르고 바로 말하세요</span><small>📷 글자 찍어 번역 · 👥 마주 보기 · 📖 자주 쓰는 말 · 📝 말할 내용 준비</small></a>';}
function trFab(){var f=document.getElementById('trfab'),h=location.hash||'#/';if(aiNo()){if(f)f.hidden=true;document.body.classList.remove('hasfab');return;}if(!f){f=document.createElement('a');f.id='trfab';f.textContent='🗣 통역';document.body.appendChild(f);}f.href=trHref();f.hidden=(h==='#/'||h==='#'||h==='#/more'||!!(window.WE2T3&&WE2T3.owns(h)));document.body.classList.toggle('hasfab',!f.hidden);}
/* adult mode (어른 모드, sample 12/18): bigger text and buttons (about 1.3x) + slower sound (0.85x); one switch in 더 하기, off by default */
function adultApply(){try{document.documentElement.classList.toggle('adult',!!SET.adult);}catch(e){}}adultApply();
function baseRate(){return (SET.slow||SET.adult)?0.85:1;}
/* ---------- sound: one player for the whole app; native speed (1.0) unless 천천히 is on ---------- */
var A=null,QID=0,SEQ=0;   /* QID: the one sound now playing; SEQ: a running list (stop() ends both) */
function stopAudio(){QID++;if(A){try{A.pause();}catch(e){}}A=null;try{speechSynthesis.cancel();}catch(e){}}
function stop(){SEQ++;stopAudio();clearInterval(window.__we2tm);if(window.WE2T)WE2T.stop();}
/* female -> male repeat (12/19): a book sentence clip sNN.mp3 is followed, 0.8 s later, by the same sentence in a US male voice (sNN_m.mp3) when the build linked one */
var MALE={};Object.keys(W.days).forEach(function(d){(W.days[d].sentences||[]).forEach(function(s){if(s.a&&s.m)MALE[s.a]=s.m;});});
function play(src,rate,cb){var m=src&&MALE[src];if(!m)return play1(src,rate,cb);play1(src,rate,function(ok){var q=QID;setTimeout(function(){if(q!==QID)return;play1(m,rate,function(){cb&&cb(ok);});},800);});}
function play1(src,rate,cb){stopAudio();var my=QID;if(!src){cb&&cb(false);return;}A=new Audio(src);A.playbackRate=rate||baseRate();A.preservesPitch=true;
 A.onended=function(){if(my===QID)cb&&cb(true);};A.onerror=function(){if(my===QID)cb&&cb(false);};A.play().catch(function(){if(my===QID)cb&&cb(false);});window.__we2Plays=(window.__we2Plays||0)+1;}
/* seq: items are 'src' or {src, en, rate, gap}; an item with no recording is read by the phone's American voice */
function seq(list,gap,each,done){stop();var tok=++SEQ,i=0;(function nx(){if(tok!==SEQ)return;if(i>=list.length){done&&done();return;}var k=i++;each&&each(k);
 var x=list[k],o=typeof x==='string'?{src:x}:(x||{}),after=function(){if(tok!==SEQ)return;setTimeout(nx,o.gap||gap||400);};
 if(o.src)play(o.src,o.rate,after);else if(o.en)sayUS(o.en,after,o.rate);else after();})();}
var NOVOICE=0;function noVoice(){NOVOICE=1;var sb=$('#sb');if(sb&&!$('.nv',sb))sb.insertAdjacentHTML('afterbegin','<p class="note nv">이 휴대폰에서는 미국 목소리를 낼 수 없어요. 「글 보기」를 눌러 눈으로 읽어 보세요.</p>');}
function sayUS(t,cb,rate){var ss=window.speechSynthesis;if(!ss||typeof SpeechSynthesisUtterance==='undefined'){noVoice();setTimeout(function(){cb&&cb();},200);return;}stopAudio();var my=QID,u=new SpeechSynthesisUtterance(t);u.lang='en-US';var v=(ss.getVoices()||[]).filter(function(x){return /^en[-_]US/i.test(x.lang);});if(v[0])u.voice=v[0];u.rate=rate||baseRate();u.onend=function(){if(my===QID)cb&&cb();};u.onerror=u.onend;ss.speak(u);}
function say(src,en,rate,cb){if(src)play(src,rate,cb);else sayUS(en,cb,rate);}   /* recording if we have it, else the phone's American voice */
var TTSNOTE='<p class="note">원어민 소리를 준비하고 있어요. 그동안 ▶는 휴대폰 미국 목소리로 들려 드려요.</p>';
/* ---------- progress + notes ---------- */
function prog(){return ld('we2_prog',{});}
function stepDone(n,s){var p=prog();p[n]=p[n]||{};p[n][s]=today();sv('we2_prog',p);}
function doneCount(n){var p=prog()[n]||{};return Object.keys(p).length;}
function notes(){return ld('we2_notes',[]);}
function addNote(en,ko,from){var L=notes();if(L.some(function(x){return x.en===en;}))return false;L.push({en:en,ko:ko||'',from:from||'',added:today()});sv('we2_notes',L);return true;}
/* due = the latest review day (added + 1/3/7/14/21) has come and the note was not reviewed on or after it; a missed day carries over */
function lastDue(x){var t=today(),best='';REV.forEach(function(r){var d=addDays(x.added,r);if(d<=t&&d>best)best=d;});return best;}
function dueNotes(){return notes().filter(function(x){var d=lastDue(x);return d&&!(x.rev&&x.rev>=d);});}
function markRev(en){var L=notes(),t=today(),ch=false;L.forEach(function(x){if(x.en===en&&x.rev!==t){x.rev=t;ch=true;}});if(ch)sv('we2_notes',L);}
function noteBtn(en,ko,from){return '<button class="btn sm nb" data-en="'+esc(en)+'" data-ko="'+esc(ko)+'" data-from="'+esc(from)+'">⭐ 내 노트에 저장</button>';}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.nb');if(!b)return;var ok=addNote(b.dataset.en,b.dataset.ko,b.dataset.from);b.textContent=ok?'✓ 저장했어요 (1·3·7·14·21일 뒤 복습)':'✓ 이미 노트에 있어요';b.disabled=true;});
function blocks(bs){return (bs||[]).map(function(b){return '<span class="blk s-'+esc(b.slot)+'">'+esc(b.en)+'<small>'+esc(b.ko||'')+'</small></span>';}).join('');}
function stressed(c){if(!c.st||!c.st.length)return esc(c.e);return c.st.map(function(w){return w[1]?'<b class="str">'+esc(w[0])+'</b>':esc(w[0]);}).join(' ').replace(/ ([.,!?;:])/g,'$1');}
function hl(L){var t=esc(L.en);(L.red||[]).forEach(function(r){t=t.replace(esc(r.w),'<span class="red">'+esc(r.w)+'</span>');});return t;}
/* ---------- screens ---------- */
function top(t,back){$('#ttl').textContent=t;var b=$('#back');b.hidden=!back;if(back)b.href=back;}
function nav(t){$$('.bottom a').forEach(function(a){a.classList.toggle('on',a.dataset.t===t);});}
function cur(){var ks=Object.keys(W.days).map(Number).sort(function(a,b){return a-b;});for(var i=0;i<ks.length;i++)if(doneCount(ks[i])<8)return ks[i];return ks[ks.length-1]||31;}
function home(){top('웰컴 잉글리시 2');nav('home');var n=cur(),D=W.days[n],c=doneCount(n),due=dueNotes().length;
 V.innerHTML='<div class="card"><p class="sub">오늘 할 일 · 약 20분</p><h1>'+esc(D.toc)+'</h1><div class="bar"><i style="width:'+(c/8*100)+'%"></i></div><p class="sub">'+c+' / 8 단계</p>'+
  '<a class="go" href="#/day/'+n+'/'+Math.min(c+1,8)+'">'+(c===0?'▶ 1단계부터 시작':c<8?'▶ '+(c+1)+'단계 이어서':'✓ 오늘 끝! 다시 보기')+'</a>'+stepList(n)+'</div>'+trCard()+
  (D.teacher?'<div class="card"><h2>👩‍🏫 선생님과 말하기</h2><p class="sub">한국어 뜻을 듣고 3초 동안 영어로 말해 보세요. 그다음 원어민 두 사람(여자 → 남자)이 들려줘요. 약 '+Math.round(D.teacher.dur/60)+'분</p><button type="button" class="btn" id="tch">▶ 선생님과 말하기</button></div>':'')+(W.keep&&W.keep.length?'<div class="card"><h2>🎧 켜 두기</h2><p class="sub">집안일하면서 켜 두는 긴 듣기예요. 5일씩 묶었어요.</p><a class="btn" href="#/keep">켜 두기 목록</a></div>':'')+
  (aiNo()?'':'<div class="card"><h2>🗣 AI와 영어로 말하기</h2><p class="sub">네 명 중 한 명을 골라 공항부터 대화해요.</p><a class="btn" href="../aitalk/index.html?app=2'+(GEN?'&ed=general':'')+'">대화 상대 고르기</a></div>')+
  (due?'<div class="card"><h2>📒 오늘 복습할 내 문장 '+due+'개</h2><a class="btn" href="#/notes">복습하기</a></div>':'');
 var tb=$('#tch');if(tb)tb.onclick=function(){if(tb.dataset.on){stop();tb.dataset.on='';tb.textContent='▶ 선생님과 말하기';return;}tb.dataset.on='1';tb.textContent='■ 멈추기';play(D.teacher.src,null,function(){tb.dataset.on='';tb.textContent='▶ 선생님과 말하기';});};}
function stepList(n){var p=prog()[n]||{};return '<ol class="steps">'+STEPS.map(function(s,i){var k=i+1;return '<li class="'+(p[k]?'done':'')+'"><a href="#/day/'+n+'/'+k+'"><span class="num">'+(p[k]?'✓':k)+'</span><span><b>'+esc(s[0])+'</b><br><span class="sub">'+esc(s[1])+'</span></span><span class="min">'+s[2]+'분</span></a></li>';}).join('')+'</ol>';}
function stepFrame(n,k,body){var D=W.days[n],s=STEPS[k-1];top('Day '+n+' · '+k+'/8',k>1?'#/day/'+n+'/'+(k-1):'#/');nav('home');
 V.innerHTML='<p class="sub">'+esc(D.toc)+'</p><h1>'+k+'. '+esc(s[0])+'</h1><p class="sub">'+esc(s[1])+' · 약 '+s[2]+'분</p>'+
  '<div class="tog"><button type="button" id="slowt" aria-pressed="'+!!SET.slow+'">🐢 천천히 '+(SET.slow?'켜짐':'꺼짐')+'</button></div><div id="sb">'+body+'</div>'+
  '<button class="go" id="next">'+(k<8?'✓ 이 단계 끝 → '+(k+1)+'단계':'✓ 오늘 공부 끝')+'</button>';
 $('#slowt').onclick=function(){SET.slow=!SET.slow;sv('we2_set',SET);this.setAttribute('aria-pressed',SET.slow);this.textContent='🐢 천천히 '+(SET.slow?'켜짐':'꺼짐');if(A)A.playbackRate=baseRate();};
 $('#next').onclick=function(){stop();stepDone(n,k);location.hash=k<8?'#/day/'+n+'/'+(k+1):'#/done/'+n;};}
function capToggles(){return '<div class="tog"><button type="button" class="te" aria-pressed="false">글 보기</button><button type="button" class="tk" aria-pressed="false">뜻 보기</button></div>';}
function bindCaps(root){var te=$('.te',root),tk=$('.tk',root);function f(b,sel){var on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on);$$(sel,root).forEach(function(x){x.classList.toggle('hid',!on);});}
 te.onclick=function(){f(te,'.en');};tk.onclick=function(){f(tk,'.ko');};}
var S={};
/* 1 소리 먼저 */
S[1]=function(n,D){var L=D.drama.lines,none=L.every(function(x){return !x.d;});stepFrame(n,1,'<div class="card"><p>'+esc(D.drama.setting)+'</p>'+(none?'<p class="note">이 드라마의 원어민 소리는 지금 만들고 있어요. 그동안 휴대폰 미국 목소리로 들려 드려요.</p>':L.some(function(x){return !x.d;})?'<p class="note">원어민 소리가 준비 중인 줄은 휴대폰 미국 목소리로 들려 드려요.</p>':'')+'<p class="sub">처음엔 글자 없이 들어요. 다 알아듣지 않아도 괜찮아요. 미국 사람 실제 빠르기예요.</p>'+
  '<button class="go" id="pall">▶ 처음부터 끝까지 듣기</button><button class="btn" id="pst" hidden>■ 멈추기</button><p id="pos" class="big"></p>'+capToggles()+
  L.map(function(x,i){return '<div class="line'+(x.me?' me':'')+'" id="l'+i+'"><span class="who">'+esc(x.who)+'</span><div class="en hid">'+hl(x)+'</div><div class="ko hid">'+esc(x.ko)+'</div><button class="btn sm pl" data-i="'+i+'">▶ 이 줄</button></div>';}).join('')+'</div>');
 bindCaps($('#sb'));$('#pall').onclick=function(){$('#pst').hidden=false;seq(L.map(function(x){return {src:x.d,en:x.en,rate:x.d?0:1};}),350,function(k){$('#pos').textContent=(k+1)+' / '+L.length;},function(){$('#pst').hidden=true;if(NOVOICE&&L.some(function(x){return !x.d;})){$('#pos').textContent='소리 없이 끝났어요. 「글 보기」로 읽어 보세요.';return;}$('#pos').textContent='✓ 끝까지 들었어요';window.__we2Step1=1;});};
 $('#pst').onclick=function(){stop();this.hidden=true;};$$('.pl').forEach(function(b){b.onclick=function(){var x=L[+b.dataset.i];say(x.d,x.en,x.d?0:1);};});};
/* 2 소리 원리 */
S[2]=function(n,D){var seen={},used={},pts=[];D.drama.lines.forEach(function(L){if(used[L.n])return;(L.pts||[]).some(function(p,j){if(seen[p.c]||pts.length>=5||!(L.red||[])[j])return false;seen[p.c]=1;used[L.n]=1;
  pts.push({p:p,L:{en:L.en,red:[L.red[j]],d:L.d,s:L.s,n_:L.n_}});return true;});});   /* one example per kind of sound change, each from a different line, only that spot marked */
 stepFrame(n,2,'<div class="card"><h2>오늘의 소리: '+esc(D.sound.focus)+'</h2>'+D.sound.items.map(function(x,i){return '<div class="line"><div class="en">'+esc(x.en)+'</div><div class="ko">'+(x.hint_ko?esc(x.hint_ko)+' · ':'')+esc(x.rule_ko)+'</div>'+'<button class="btn sm sa" data-a="'+esc(x.a||'')+'" data-en="'+esc(x.en)+'">▶ 듣기</button>'+'</div>';}).join('')+'</div>'+
 '<div class="card"><h2>드라마에서 들린 소리 변화</h2>'+pts.map(function(o,i){return '<div class="line"><span class="lab">'+esc(o.p.c)+'</span> <b>'+esc(o.p.l)+'</b><div class="ko">'+esc(o.p.y)+'</div><div class="en">'+hl(o.L)+'</div><div class="row"><button class="btn sm pd" data-i="'+i+'" data-k="s">🐢 천천히</button><button class="btn sm pd" data-i="'+i+'" data-k="d">🎬 실제 빠르기</button></div></div>';}).join('')+'</div>');
 $$('.sa').forEach(function(b){b.onclick=function(){say(b.dataset.a,b.dataset.en);};});$$('.pd').forEach(function(b){b.onclick=function(){var L=pts[+b.dataset.i].L,sl=b.dataset.k==='s';say(sl?L.s:L.d,L.en,sl?(L.s?0:0.75):(L.d?0:1));};});
 if(D.sound.items.some(function(x){return !x.a;})||pts.some(function(o){return !o.L.d;}))$('#sb').insertAdjacentHTML('afterbegin',TTSNOTE);};
/* 3 어순 칸 */
S[3]=function(n,D){var O=D.order,g=0;stepFrame(n,3,'<div class="card"><h2>① 칸 늘리기</h2><p class="sub">기본 문장에 칸을 하나씩 더해요. 영어는 「누가 → 한다 → 무엇 → 어디 → 언제」 순서예요.</p><div id="grow"></div><button class="btn sm" id="gnext">+ 칸 하나 더</button></div>'+
 '<div class="card"><h2>② '+(D.is_review?'지난 Day 꼴 모아 보기 ('+O.three.length+'개)':O.three.length+'형: 같은 꼴, 여러 모양')+'</h2>'+O.three.map(function(t){return '<div class="line"><b>'+esc(t.frame)+'</b>'+(t.from?' <small>Day '+t.from+'</small>':'')+' <span class="ko">'+esc(t.frame_ko)+'</span><div>'+blocks(t.blocks)+'</div><div class="ko">'+esc(t.ko)+'</div>'+'<button class="btn sm sa" data-a="'+esc(t.a||'')+'" data-en="'+esc(t.en)+'">▶ 듣기</button></div>';}).join('')+'</div>'+
 '<div class="card"><h2>③ 짧은 문장 + 연결 말 + 짧은 문장</h2><div>'+blocks(O.join.a)+'</div><div class="big">+ '+esc(O.join.connector)+' +</div><div>'+blocks(O.join.b)+'</div><p class="sub">→ 하나로</p><div>'+blocks(O.join.joined)+'</div></div>'+
 '<div class="card"><h2>④ 해 보기</h2>'+O.lets_try.map(function(t,i){return '<div class="line"><div class="ko">'+esc(t.ko)+'</div><button class="btn sm lt" data-i="'+i+'">영어 순서 보기</button><div class="lta hid">'+blocks(t.blocks)+'</div></div>';}).join('')+'</div>'+loopsCard(D));
 function gr(){$('#grow').innerHTML=O.grow.slice(0,g+1).map(function(b){return '<div>'+blocks(b)+'</div>';}).join('');$('#gnext').hidden=g>=O.grow.length-1;}gr();$('#gnext').onclick=function(){g++;gr();};
 $$('.sa').forEach(function(b){b.onclick=function(){say(b.dataset.a,b.dataset.en);};});$$('.lt').forEach(function(b){b.onclick=function(){b.nextElementSibling.classList.remove('hid');b.hidden=true;};});loopsBind(D);};
/* 다시 시작하는 영어 읽기 (restart reading guide, sample): letters -> sounds -> words -> our own Day sentences; Hangul help hidden unless switched on */
function mk(w){return esc(w).replace(/(th|Th|f|F|v|V)/g,'<u class="mk">$1</u>');}
function restart(){var X=window.WE2_RESTART;top('다시 읽기','#/');nav('restart');if(!X){V.innerHTML='<div class="card"><p class="note">준비 중이에요.</p></div>';return;}var hg=!!SET.hg;
 V.innerHTML='<h1>'+esc(X.title)+'</h1>'+X.intro.map(function(p){return '<p class="sub">'+esc(p)+'</p>';}).join('')+
 '<div class="tog"><button type="button" id="hgt" aria-pressed="'+hg+'">한글 소리 도움 '+(hg?'켜짐':'꺼짐')+'</button></div>'+
 '<div class="card"><h2>입 모양이 다른 소리</h2><p class="sub">이 다섯 소리는 한국어에 없어요. 낱말 속 f·v·th에는 밑줄을 쳤어요.</p>'+Object.keys(X.marks).map(function(k){return '<div class="line"><b class="mkb">'+esc(k)+'</b> '+esc(X.marks[k])+'</div>';}).join('')+'</div>'+
 '<div class="card"><h2>① 글자와 첫소리</h2><p class="sub">글자를 누르면 낱말을 들려줘요.</p><div class="abc">'+X.letters.map(function(L){return '<button type="button" class="abt" data-w="'+esc(L.w)+'"><b>'+esc(L.U)+esc(L.l)+'</b>'+(L.m?'<i class="mkb">'+esc(L.m)+'</i>':'')+'<span>'+mk(L.w)+'</span><small class="hg'+(hg?'':' hid')+'">'+esc(L.k)+'</small></button>';}).join('')+'</div></div>'+
 '<div class="card"><h2>② 짧은 모음 다섯</h2>'+X.vowels.map(function(v){return '<div class="line"><b class="big">'+esc(v[0])+'</b> <small class="hg'+(hg?'':' hid')+'">'+esc(v[1])+'</small> '+v[2].map(function(w){return '<button type="button" class="btn sm wd" data-w="'+esc(w)+'">'+mk(w)+'</button>';}).join(' ')+'</div>';}).join('')+'</div>'+
 '<div class="card"><h2>③ 두 글자가 한 소리</h2>'+X.pairs.map(function(v){return '<div class="line"><b class="big">'+mk(v[0])+'</b> <small class="hg'+(hg?'':' hid')+'">'+esc(v[1])+'</small> '+v[2].map(function(w){return '<button type="button" class="btn sm wd" data-w="'+esc(w)+'">'+mk(w)+'</button>';}).join(' ')+'</div>';}).join('')+'</div>'+
 '<div class="card"><h2>④ 우리 책 문장 읽기</h2><p class="sub">낱말을 하나씩 눌러 읽고, ▶로 문장 전체를 들어 보세요.</p>'+X.sent.map(function(s,i){return '<div class="line"><div>'+s.en.split(' ').map(function(w){return '<button type="button" class="btn sm wd" data-w="'+esc(w.replace(/[.,?!]/g,''))+'">'+mk(w)+'</button>';}).join(' ')+'</div><div class="ko">'+esc(s.ko)+' <small>(Day '+s.day+')</small></div><button type="button" class="btn sm sa" data-a="'+esc(s.a)+'" data-en="'+esc(s.en)+'">▶ 문장 듣기</button></div>';}).join('')+'</div>';
 $$('.abt,.wd').forEach(function(b){b.onclick=function(){sayUS(b.dataset.w);};});$$('.sa').forEach(function(b){b.onclick=function(){say(b.dataset.a,b.dataset.en);};});
 $('#hgt').onclick=function(){SET.hg=!SET.hg;sv('we2_set',SET);var on=!!SET.hg;this.setAttribute('aria-pressed',on);this.textContent='한글 소리 도움 '+(on?'켜짐':'꺼짐');$$('.hg').forEach(function(x){x.classList.toggle('hid',!on);});};}
/* 켜 두기 (leave-it-on): 5 Days per file; round 1 listen, round 2 say it aloud; chapter = Day */
function mmss(t){t=Math.round(t);return Math.floor(t/60)+':'+('0'+t%60).slice(-2);}
function keep(){top('켜 두기','#/');nav('more');var K=W.keep||[];
 V.innerHTML='<h1>🎧 켜 두기</h1><p class="sub">Day마다 두 바퀴예요. 첫째 바퀴는 편하게 듣고, 둘째 바퀴는 한국어를 듣고 먼저 영어로 소리 내어 말해 보세요.</p>'+(K.length?'':'<div class="card"><p class="note">준비 중이에요.</p></div>')+
 K.map(function(k,i){return '<div class="card"><h2>Day '+k.days[0]+'–'+k.days[1]+'</h2><p class="sub">전체 '+mmss(k.dur)+'</p><div class="row"><button type="button" class="btn sm kp" data-i="'+i+'" data-t="0">▶ 처음부터</button><button type="button" class="btn sm kst">■ 멈추기</button></div>'+
 k.ch.map(function(c){return '<button type="button" class="btn sm kp" data-i="'+i+'" data-t="'+c[1]+'">Day '+c[0]+' · '+mmss(c[1])+'</button>';}).join(' ')+'</div>';}).join('');
 $$('.kp').forEach(function(b){b.onclick=function(){var k=K[+b.dataset.i],t=+b.dataset.t;play(k.src,null,null);var a=A;if(a&&t){var go=function(){try{a.currentTime=t;}catch(e){}};if(a.readyState>0)go();else a.addEventListener('loadedmetadata',go);}};});
 $$('.kst').forEach(function(b){b.onclick=function(){stop();};});}
/* ⑤ one pattern, two loops (sample): same frame, only the WHERE word changes; loop 1 church, loop 2 mission trip / outings */
function loopsCard(D){var X=D.loops;if(!X)return '';return '<div class="card" id="loops"><h2>⑤ 한 꼴, 두 바퀴</h2><p class="sub"><b>'+esc(X.frame)+'</b> '+esc(X.frame_ko)+' — 어디(주황 칸)만 바꿔 가며 말해요.</p>'+
 X.loops.map(function(L,j){return '<h3>'+esc(L.title)+'</h3><button class="btn sm lp" data-j="'+j+'">▶ 차례로 듣고 따라 하기</button>'+L.lines.map(function(t){return '<div class="line"><div>'+blocks(t.blocks)+'</div><div class="ko">'+esc(t.ko)+'</div><button class="btn sm sa" data-a="'+esc(t.a||'')+'" data-en="'+esc(t.en)+'">▶ 듣기</button></div>';}).join('');}).join('')+'</div>';}
function loopsBind(D){var X=D.loops;if(!X)return;$$('.lp').forEach(function(b){b.onclick=function(){var L=X.loops[+b.dataset.j].lines,i=0,my=++SEQ;(function nx(){if(my!==SEQ||i>=L.length)return;var t=L[i++];say(t.a,t.en,null,function(){setTimeout(function(){if(my===SEQ)nx();},2500);});})();};});}
/* 4 덩어리 따라 말하기 (learner's lines from the drama) */
var REC=null;
S[4]=function(n,D){var L=D.drama.lines.filter(function(x){return x.me&&x.ch&&x.ch.length;}).slice(0,6);
 stepFrame(n,4,(L.length?'':'<div class="card"><p class="note">이 Day의 덩어리 연습은 곧 들어와요. 그동안 ⑥ 대화 문장을 소리 내어 따라 말해 보세요.</p></div>')+'<div class="card"><p class="sub">내(지우) 대사를 덩어리로 따라 말해요. 처음엔 0.85배, 다음엔 원래 빠르기. 노란 곳이 소리가 바뀌는 자리, <b class="str">굵고 밑에 점</b>이 힘주어 말하는 낱말이에요.</p></div>'+L.map(function(x,i){return '<div class="card"><div class="en">'+hl(x)+'</div><div class="ko">'+esc(x.ko)+'</div><div>'+x.ch.map(function(c){return '<span class="chip">'+stressed(c)+'</span>';}).join('')+'</div>'+
  '<div class="row"><button class="btn sm sh" data-i="'+i+'" data-r="0.85">① 0.85배 듣기</button><button class="btn sm sh" data-i="'+i+'" data-r="1">② 원래 빠르기</button></div>'+
  '<div class="row"><button class="btn sm rc" data-i="'+i+'">🎙 녹음</button><button class="btn sm mine" data-i="'+i+'" disabled>▶ 내 소리</button><button class="btn sm cmp" data-i="'+i+'" disabled>⇄ 원어민 → 나</button></div>'+noteBtn(x.en,x.ko,'Day '+n)+'</div>';}).join('')+
  '<p class="note">녹음은 이 휴대폰 안에서만 듣고 저장하지 않아요.</p>');
 var mine={};if(L.some(function(x){return !x.d;}))$('#sb').insertAdjacentHTML('afterbegin',TTSNOTE);$$('.sh').forEach(function(b){b.onclick=function(){var x=L[+b.dataset.i];say(x.d,x.en,+b.dataset.r);};});
 $$('.rc').forEach(function(b){b.onclick=function(){var i=+b.dataset.i;if(REC){REC.stop();return;}if(!navigator.mediaDevices||!window.MediaRecorder){b.textContent='이 휴대폰은 녹음이 안 돼요';return;}stop();
  navigator.mediaDevices.getUserMedia({audio:true}).then(function(st){var ch=[];REC=new MediaRecorder(st);REC.ondataavailable=function(e){ch.push(e.data);};REC.onstop=function(){st.getTracks().forEach(function(t){t.stop();});mine[i]=URL.createObjectURL(new Blob(ch,{type:REC.mimeType||'audio/webm'}));REC=null;b.textContent='🎙 다시 녹음';
   $$('.mine[data-i="'+i+'"],.cmp[data-i="'+i+'"]').forEach(function(x){x.disabled=false;});};REC.start();b.textContent='■ 녹음 끝내기';setTimeout(function(){if(REC&&REC.state==='recording')REC.stop();},12000);}).catch(function(){b.textContent='마이크를 허용해 주세요';});};});
 $$('.mine').forEach(function(b){b.onclick=function(){play(mine[+b.dataset.i],1);};});$$('.cmp').forEach(function(b){b.onclick=function(){var i=+b.dataset.i;seq([{src:L[i].d,en:L[i].en,rate:1},{src:mine[i],rate:1}],600);};});};
/* 5 3초 말하기 */
S[5]=function(n,D){var P=D.speak,i=0,tm=null;stepFrame(n,5,'<div class="card" id="sp"></div>');
 function card(){clearInterval(tm);if(i>=P.length){$('#sp').innerHTML='<p class="big">🎉 '+P.length+'문장 끝!</p><button class="btn" id="again">다시 하기</button>';$('#again').onclick=function(){i=0;card();};window.__we2Speak=1;return;}
  var x=P[i],t=3;$('#sp').innerHTML='<p class="sub">'+(i+1)+' / '+P.length+' · 한국어를 보고 3초 안에 영어로 말해 보세요.</p><p class="big">'+esc(x.ko)+'</p><p class="cd" id="cd">3</p><div id="ans" class="hid"><p class="en big">'+esc(x.en)+'</p>'+(x.a?'':'<p class="note">원어민 소리 준비 중 — 휴대폰 미국 목소리로 들려 드려요</p>')+'<button class="btn sm" id="rep">▶ 다시 듣기</button>'+noteBtn(x.en,x.ko,'Day '+n)+'<button class="go" id="nx">다음 →</button></div><button class="btn" id="skip">바로 답 보기</button>';
  function show(){clearInterval(tm);$('#cd').hidden=true;$('#skip').hidden=true;$('#ans').classList.remove('hid');var go=function(){if(x.a)play(x.a);else sayUS(x.en);};go();$('#rep').onclick=go;$('#nx').onclick=function(){i++;card();};}
  tm=window.__we2tm=setInterval(function(){if(!document.getElementById('cd')){clearInterval(tm);return;}t--;if(t<=0)show();else $('#cd').textContent=t;},1000);$('#skip').onclick=show;}
 card();};
/* 6 대화 → 영어로만 */
S[6]=function(n,D){var L=D.dialogue.lines;stepFrame(n,6,'<div class="card"><p>'+esc(D.dialogue.setting)+'</p><div class="tog"><button type="button" id="dm1" aria-pressed="true">① 뜻과 함께</button><button type="button" id="dm2" aria-pressed="false">② 영어로만</button></div>'+
 '<button class="go" id="dall">▶ 대화 전체 듣기</button>'+L.map(function(x,i){return '<div class="line'+(x.me?' me':'')+'"><span class="who">'+esc(x.who)+(x.me?' (나)':'')+'</span><div class="en">'+esc(x.en)+'</div><div class="ko dk">'+esc(x.ko)+'</div><button class="btn sm dl" data-i="'+i+'">▶</button></div>';}).join('')+'</div>'+
 '<div class="card"><h2>실제로 말해 보기</h2><p class="sub">'+esc((D.real_talk||{}).who_ko||'')+'</p><p class="en">A: '+esc((D.real_talk||{}).say_en||'')+'</p><p class="en">B: '+esc((D.real_talk||{}).reply_en||'')+'</p><p class="en">A: '+esc((D.real_talk||{}).follow_en||'')+'</p><p class="ko">못 알아들었을 때: '+esc((D.real_talk||{}).repair_en||'')+'</p></div>');
 function one(i){var x=L[i];if(x.a)play(x.a);else sayUS(x.en);}
 $$('.dl').forEach(function(b){b.onclick=function(){one(+b.dataset.i);};});
 $('#dm1').onclick=function(){this.setAttribute('aria-pressed',true);$('#dm2').setAttribute('aria-pressed',false);$$('.dk').forEach(function(k){k.classList.remove('hid');});};
 $('#dm2').onclick=function(){this.setAttribute('aria-pressed',true);$('#dm1').setAttribute('aria-pressed',false);$$('.dk').forEach(function(k){k.classList.add('hid');});};
 $('#dall').onclick=function(){seq(L.map(function(x){return {src:x.a,en:x.en};}),500);};};
/* 7 내 이야기: Korean -> my English -> AI's own English line for the Korean (a translation, not a correction) -> compare -> chunk drill -> retry */
function words(s){return (s||'').replace(/[.,!?]/g,' ').toLowerCase().split(/\s+/).filter(Boolean);}
function diffLine(mine,fixed){var a=words(mine),b=words(fixed),i,ok={},out=[];a.forEach(function(w){ok[w]=(ok[w]||0)+1;});
 fixed.split(/\s+/).forEach(function(t){var w=t.replace(/[.,!?]/g,'').toLowerCase();if(ok[w]){ok[w]--;out.push(esc(t));}else out.push('<span class="add">'+esc(t)+'</span>');});
 var gone=a.filter(function(w){var c=b.indexOf(w);if(c<0)return true;b.splice(c,1);return false;});return out.join(' ')+(gone.length?'<br><span class="note">뺀 말: <span class="del">'+gone.map(esc).join(' ')+'</span></span>':'');}
function chunks(s){return s.split(/(?=\b(?:but|and|so|because|when|in|at|on|to|every|with|for)\b)|,\s*/i).map(function(x){return x.trim();}).filter(Boolean);}
function aiFix(ko,en){var U=W.ai_url;if(!U)return Promise.reject();var dev='';try{dev=localStorage.getItem('de100dev')||'';}catch(e){}
 var ctl=window.AbortController?new AbortController():null,tm=setTimeout(function(){if(ctl)ctl.abort();},9000);
 return fetch(U.replace(/\/$/,'')+'/translate',{method:'POST',headers:{'Content-Type':'application/json'},signal:ctl?ctl.signal:undefined,body:JSON.stringify({dev:dev||'we2',text:ko,from:'ko',to:'en'})})
  .then(function(r){clearTimeout(tm);return r.json();}).then(function(j){if(!j||!j.translation)throw 0;return j.translation;});}
S[7]=function(n,D){var st=D.story||{};stepFrame(n,7,'<div class="card"><p>'+esc(st.prompt_ko)+'</p><p class="sub">예: '+esc(st.example_en)+'</p>'+
 '<p><b>① 한국어로 먼저</b></p><textarea id="mko" placeholder="예) 예전엔 '+(GEN?'회사':'교회')+'까지 걸어 다녔는데, 지금은 버스를 타요."></textarea><p><b>② 내 영어로</b></p><textarea id="men" placeholder="I used to ..."></textarea>'+
 '<p class="note">AI는 내 영어를 고치는 게 아니라, 내가 쓴 한국어를 새로 영어로 옮겨요. 내 문장과 달라도 틀린 게 아닐 수 있어요.</p>'+
 '<p class="note">🔒 고치기 위해 쓴 문장이 인터넷 서버로 보내져요. 이름·전화번호·주소는 쓰지 마세요.</p>'+
 '<button class="go" id="fix">✏ AI가 옮긴 한 줄과 견주어 보기</button><div id="fo"></div></div>');
 $('#fix').onclick=function(){var ko=$('#mko').value.trim(),en=$('#men').value.trim(),o=$('#fo');if(!ko){o.innerHTML='<p class="note">한국어로 먼저 한 줄 써 주세요.</p>';return;}o.innerHTML='<p>⏳ AI가 옮기는 중…</p>';
  aiFix(ko,en).then(function(f){o.innerHTML='<div class="fix"><b>AI가 옮긴 한 줄</b>'+(en?' <span class="note">(내 문장과 다른 곳 표시)</span>':'')+'<br><span class="en">'+(en?diffLine(en,f):esc(f))+'</span></div>'+
   '<p class="sub">③ 덩어리로 말해 보기</p><div>'+chunks(f).map(function(c){return '<button class="chip ck">'+esc(c)+'</button>';}).join('')+'</div>'+
   '<div class="row"><button class="btn sm" id="fp">▶ 전체 듣기</button><button class="btn sm" id="rt">④ 다시 말하기 🎤</button></div><p id="heard" class="note"></p>'+noteBtn(f,ko,'Day '+n+' 내 이야기');
   $$('.ck').forEach(function(b){b.onclick=function(){sayUS(b.textContent);};});$('#fp').onclick=function(){sayUS(f);};
   $('#rt').onclick=function(){var R=window.SpeechRecognition||window.webkitSpeechRecognition;if(!R){$('#heard').textContent='이 휴대폰은 말 알아듣기가 안 돼요. 소리 내어 한 번 말해 보세요.';return;}
    var r=new R();r.lang='en-US';r.onresult=function(e){var h=e.results[0][0].transcript,a=words(h),b=words(f),hit=b.filter(function(w){return a.indexOf(w)>=0;}).length;$('#heard').innerHTML='들린 말: '+esc(h)+'<br>'+(hit/b.length>=0.8?'<span class="ok">✓ 잘했어요!</span>':'한 번 더 해 볼까요? ('+hit+'/'+b.length+' 단어)');};r.start();$('#heard').textContent='듣는 중…';};})
  .catch(function(){o.innerHTML='<p class="note">지금은 AI 한 줄을 받을 수 없어요(인터넷 확인). 예문을 보고 내 문장을 다시 말해 보세요.</p>';});};};
/* 8 귀로만 복습 */
S[8]=function(n,D){var R=D.review,due=dueNotes();stepFrame(n,8,'<div class="card"><p class="sub">화면을 보지 않아도 돼요. 한국어 뜻 → 말할 틈(3초) → 미국 목소리 영어 두 번.</p><button class="go" id="ego">▶ 귀로만 시작</button><button class="btn" id="est" hidden>■ 멈추기</button><p id="eko" class="big"></p><p id="een" class="en big hid"></p>'+
 '<p class="rv">'+R.length+'문장 (Day '+R.map(function(x){return x.from;}).filter(function(v,i,a){return a.indexOf(v)===i;}).join(' · ')+')'+(due.length?' + 내 노트 '+due.length+'문장':'')+'</p></div>');
 var list=R.map(function(x){return {ko:x.ko,en:x.en,a:x.a};}).concat(due.map(function(x){return {ko:x.ko,en:x.en,a:null,note:1};})),i=0,my;
 $('#ego').onclick=function(){$('#est').hidden=false;stop();var tok=++SEQ;i=0;(function nx(){if(tok!==SEQ)return;if(i>=list.length){$('#eko').textContent='✓ 복습 끝';$('#een').classList.add('hid');$('#est').hidden=true;window.__we2Ears=1;return;}
  var x=list[i++];if(x.note)markRev(x.en);$('#eko').textContent=x.ko;$('#een').classList.add('hid');$('#een').textContent=x.en;setTimeout(function(){if(tok!==SEQ)return;$('#een').classList.remove('hid');
   var two=function(k){if(tok!==SEQ)return;if(k>=(MALE[x.a]?1:2)){setTimeout(nx,900);return;}say(x.a,x.en,1,function(){if(tok!==SEQ)return;setTimeout(function(){two(k+1);},700);});};two(0);},3000);})();};
 $('#est').onclick=function(){stop();this.hidden=true;};};
function done(n){top('Day '+n+' 끝','#/');nav('home');V.innerHTML='<div class="card"><p class="big">🎉 오늘 20분 끝!</p><p>'+esc(W.days[n].toc)+'</p>'+(aiNo()?'':'<a class="go" href="../aitalk/index.html?app=2'+(GEN?'&ed=general':'')+'">🗣 AI와 더 말해 보기</a>')+'<a class="btn" href="#/">홈으로</a></div>';}
function index(){top('장면 목차','#/');nav('index');var ready=W.days;
 V.innerHTML='<div class="card idx"><p class="sub">필요한 장면부터 시작할 수 있어요.</p>'+W.titles.map(function(t){var r=ready[t.n];return r?'<a href="#/day/'+t.n+'/1"><b>Day '+t.n+' – '+esc(t.title)+'</b>'+(t.principle?' <small>('+esc(t.principle)+')</small>':'')+(doneCount(t.n)?' <small class="ok">'+doneCount(t.n)+'/8</small>':'')+'</a>':
  '<a class="soon" aria-disabled="true">Day '+t.n+' – '+esc(t.title)+(t.principle?' <small>('+esc(t.principle)+')</small>':'')+' <small>· 준비 중</small></a>';}).join('')+'</div>';}
function notesScr(){top('내 영어 노트','#/');nav('notes');var L=notes(),due=dueNotes();
 V.innerHTML='<div class="card"><p class="sub">저장한 문장은 1·3·7·14·21일 뒤에 다시 나와요. 한국어를 보고 먼저 말한 뒤 눌러 확인하세요.</p><h2>오늘 복습 '+due.length+'개</h2>'+(due.length?due.map(cardN).join(''):'<p class="note">오늘 복습할 문장이 없어요.</p>')+'</div>'+
  '<div class="card"><h2>전체 '+L.length+'개</h2>'+(L.length?L.slice().reverse().map(cardN).join(''):'<p class="note">공부하다가 ⭐ 를 누르면 여기에 모여요.</p>')+'</div>';
 $$('.nrev').forEach(function(b){b.onclick=function(){b.previousElementSibling.classList.remove('hid');markRev(b.dataset.en);sayUS(b.dataset.en);b.textContent='▶ 다시 듣기';};});}
function cardN(x){return '<div class="line"><div class="ko">'+esc(x.ko||'(뜻 없음)')+'</div><div class="en hid">'+esc(x.en)+'</div><button class="btn sm nrev" data-en="'+esc(x.en)+'">영어 보기 · 듣기</button><span class="note">'+esc(x.from)+' · '+esc(x.added)+'</span></div>';}
function more(){top('더 하기','#/');nav('more');V.innerHTML=trCard()+'<div class="card"><h2>👓 어른 모드</h2><p class="sub">글씨와 버튼을 크게, 소리를 조금 천천히(0.85배) 들려 드려요. 이 폰에만 기억돼요.</p><button type="button" class="btn" id="adultt" aria-pressed="'+!!SET.adult+'">어른 모드 '+(SET.adult?'켜짐':'꺼짐')+'</button></div>'+'<div class="card"><h2>1권 드라마</h2><p class="sub">1권의 드라마와 복습 카드는 1권 앱에서 볼 수 있어요. '+(aiNo()?'막혔을 때·모든 예문 같은 도구는':'통역·AI 대화·막혔을 때·모든 예문 같은 도구는')+' 이 앱의 「도구」(홈 · 도구 더 보기)에 있어요.</p><a class="btn" href="../app/">1권 앱 열기</a></div>'+
 (aiNo()?'':'<div class="card"><h2>🗣 AI와 말하기</h2><a class="btn" href="../aitalk/index.html?app=2'+(GEN?'&ed=general':'')+'">대화 상대 고르기</a></div>')+
 (GEN?'':'<div class="card"><h2>소그룹(구역·셀) 리더 화면</h2><p class="note">원하는 교회만 켜는 기능이에요. 준비 중.</p></div>');
 var at=$('#adultt');if(at)at.onclick=function(){SET.adult=!SET.adult;sv('we2_set',SET);adultApply();this.setAttribute('aria-pressed',!!SET.adult);this.textContent='어른 모드 '+(SET.adult?'켜짐':'꺼짐');if(A)A.playbackRate=baseRate();};}
function route(){var h0=location.hash||'#/';if(window.WE2T&&WE2T.owns(h0)){stop();window.scrollTo(0,0);setTimeout(trFab,0);if(WE2T.route(h0,V,{top:top,nav:nav}))return;}route0();if(window.WE2T)WE2T.after(h0,V);}
function route0(){stop();var h=location.hash||'#/',m;window.scrollTo(0,0);setTimeout(trFab,0);
 if((m=h.match(/^#\/day\/(\d+)\/(\d)$/))&&W.days[m[1]]&&S[m[2]])return S[m[2]](+m[1],W.days[m[1]]);
 if((m=h.match(/^#\/done\/(\d+)$/)))return done(+m[1]);if(h==='#/index')return index();if(h==='#/notes')return notesScr();if(h==='#/more')return more();if(h==='#/restart')return restart();if(h==='#/keep')return (W.keep&&W.keep.length)?keep():home();home();}
window.addEventListener('hashchange',route);route();
document.getElementById('upg').onclick=function(){if(window.WEUpgrade)WEUpgrade.run('2');else location.reload();};
if(window.WEUpgrade)WEUpgrade.after('2');
/* 홈 화면에 추가: Android/Chrome/Edge use the install prompt; iPhone/iPad Safari get a short guide (closing it is remembered). Hidden when already installed. */
var DIP=null,INSTALLED=false;
function standalone(){try{return (window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true;}catch(e){return false;}}
function isIOSSafari(){var u=navigator.userAgent||'';var ios=/iPhone|iPad|iPod/.test(u)||(/Macintosh/.test(u)&&navigator.maxTouchPoints>1);return ios&&/Safari/.test(u)&&!/CriOS|FxiOS|EdgiOS|OPiOS|KAKAOTALK|NAVER|Line\/|Instagram|FBAN|FBAV|DaumApps|whale/i.test(u);}
function lsGet(k){try{return localStorage.getItem(k);}catch(e){return null;}}
function lsSet(k,v){try{localStorage.setItem(k,v);}catch(e){}}
var SHARE_SVG='<svg class="shr" viewBox="0 0 24 24" width="26" height="26" aria-label="공유 버튼" role="img"><path d="M12 3v12M7.5 7.5 12 3l4.5 4.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M8 10H6a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-9a1 1 0 0 0-1-1h-2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
function onHome(){var h=location.hash;return h===''||h==='#'||h==='#/';}
function instCard(){var o=document.getElementById('inst');if(o)o.parentNode.removeChild(o);if(INSTALLED||standalone()||!onHome())return;var h='';
 if(DIP&&lsGet('we2_install_closed')!=='1')h='<div class="card inst" id="inst"><p class="big">📲 홈 화면에 넣어 두세요</p><p class="sub">한 번만 넣어 두면, 다음부터는 휴대폰 화면의 아이콘을 눌러 바로 열 수 있어요.</p><button type="button" class="go" id="instb">홈 화면에 추가</button><button type="button" class="instc" id="instc">닫기</button></div>';
 else if(isIOSSafari()&&lsGet('we2_ios_guide_closed')!=='1')h='<div class="card inst" id="inst"><p class="big">📲 홈 화면에 넣는 방법</p><p class="sub">아이폰·아이패드(사파리)에서는 이렇게 해 주세요.</p><ol class="inst-steps"><li>화면 아래쪽(아이패드는 위쪽)의 공유 버튼 '+SHARE_SVG+' 을 누르세요. 공유 버튼이 안 보이면 오른쪽 아래 「⋯」를 먼저 누르세요.</li><li>목록을 위로 올려 「홈 화면에 추가」를 누르세요.</li><li>오른쪽 위의 「추가」를 누르면 끝이에요.</li></ol><button type="button" class="go" id="instx">닫기</button></div>';
 if(!h)return;V.insertAdjacentHTML('afterbegin',h);
 var b=document.getElementById('instb');if(b)b.onclick=function(){var d=DIP;if(!d)return;DIP=null;try{d.prompt();}catch(e){}Promise.resolve(d.userChoice).then(function(r){if(r&&r.outcome==='accepted')INSTALLED=true;instCard();},function(){instCard();});};
 var cl=document.getElementById('instc');if(cl)cl.onclick=function(){lsSet('we2_install_closed','1');instCard();};
 var x=document.getElementById('instx');if(x)x.onclick=function(){lsSet('we2_ios_guide_closed','1');instCard();};}
var homeBase=home;home=function(){homeBase();instCard();};
window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();DIP=e;instCard();});
window.addEventListener('appinstalled',function(){INSTALLED=true;DIP=null;instCard();});
instCard();
if('serviceWorker' in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('sw.js').catch(function(){});
})();
