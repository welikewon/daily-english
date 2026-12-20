/* app 2 · tools from the book-1 app, now in app 2.
   Home 「도구」 row · 📚 모든 예문 쉐도잉 (#/all/N, book-2 sentences) · 📒 내 노트 「▶ 복습 듣기 (2번씩)」 · ⏰ 매일 알림 (.ics) ·
   가 글자 크기 3단계 · ✏️ 틀린 곳 알리기 (on each step) · 🔥 연속 일수 · in-app browser (카카오톡 등) guide.
   app 2 calls WE2T.route / WE2T.after from its router. Phone-only keys: we2_fs, we2_reports, we2_remind, we2_ibarx. */
(function(){
var W=window.WE2||{days:{}},GEN=window.WE2_ED==='general',Q=GEN?'?ed=general':'';
function $(s,r){return (r||document).querySelector(s);}function $$(s,r){return [].slice.call((r||document).querySelectorAll(s));}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function ld(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v;}catch(e){return d;}}function sv(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
function dstr(d){return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2);}
function aiNo(){try{return localStorage.getItem('de100age')==='n';}catch(e){return false;}}
function days(){return Object.keys(W.days||{}).map(Number).sort(function(a,b){return a-b;});}
/* ---------- sound (own player; app 2's router calls WE2T.stop on every screen change) ---------- */
var A=new Audio(),SEQ=0;A.preload='none';A.setAttribute('playsinline','');
function rate(){var s=ld('we2_set',{});return (s.slow||s.adult)?0.85:1;}
function stop(){SEQ++;try{A.pause();}catch(e){}try{speechSynthesis.cancel();}catch(e){}}
function play(src,en,r,cb){var my=SEQ;var done=false,fin=function(){if(done||my!==SEQ)return;done=true;cb&&cb();};
 if(src){A.src=src;A.playbackRate=r||rate();A.onended=fin;A.onerror=function(){speak(en,r,fin);};var p=A.play();if(p&&p.catch)p.catch(function(){speak(en,r,fin);});}else speak(en,r,fin);}
function speak(t,r,cb){var ss=window.speechSynthesis;if(!ss||!t){setTimeout(function(){cb&&cb();},300);return;}ss.cancel();var u=new SpeechSynthesisUtterance(t);u.lang='en-US';var v=(ss.getVoices()||[]).filter(function(x){return /^en[-_]US/i.test(x.lang);});if(v[0])u.voice=v[0];u.rate=r||rate();u.onend=function(){cb&&cb();};u.onerror=u.onend;ss.speak(u);}
/* ---------- 🔥 연속 일수: a day counts when any step of any Day was finished that day (we2_prog keeps the date) ---------- */
function studyDates(){var p=ld('we2_prog',{}),s={};Object.keys(p).forEach(function(n){Object.keys(p[n]||{}).forEach(function(k){var d=p[n][k];if(typeof d==='string')s[d]=1;});});return s;}
function streakHTML(){var s=studyDates(),n=0,x=new Date();if(!s[dstr(x)])x.setDate(x.getDate()-1);while(s[dstr(x)]){n++;x.setDate(x.getDate()-1);}
 var dots='',d=new Date();for(var k=13;k>=0;k--){var y=new Date(d);y.setDate(d.getDate()-k);dots+='<i class="'+(s[dstr(y)]?'on':'')+'"></i>';}
 return '<div class="card streak2"><b>🔥 '+n+'일 연속</b><span class="sub"> · 최근 2주</span><div class="dots2">'+dots+'</div></div>';}
/* ---------- home 「도구」 row ---------- */
/* home: 6 big tiles + 「도구 더 보기」; every tool is on #/tools and in 더 하기 */
function trTile(){return aiNo()?'':'<a class="tool" href="tr.html'+Q+'#/tr">🗣<b>바로 통역</b><small>Interpreter</small></a>';}
function aiTile(n){return aiNo()?'':'<a class="tool" href="tools.html'+Q+'#/call/'+(n<=55?n:'free')+'">🎙<b>AI 대화</b><small>'+(n<=55?'Day '+n+' 장면':'아무 주제로')+'</small></a>';}
function homeTiles(){var n=curDay();return '<div class="card tools2"><h2>🧰 도구</h2><div class="toolg">'+trTile()+aiTile(n)+
 '<a class="tool" href="tools.html'+Q+'#/stuck">🙋<b>막혔을 때</b><small>When stuck</small></a><a class="tool" href="#/loop">🎧<b>듣기 루프</b><small>4번 돌기</small></a>'+
 '<a class="tool" href="#/test/'+n+'">🧪<b>시험 보기</b><small>Day '+n+'</small></a><a class="tool" href="#/offline">⬇<b>소리 내려받기</b><small>인터넷 없이</small></a>'+
 '<a class="tool tmore" href="#/tools">🧰<b>도구 더 보기</b><small>모든 도구</small></a></div></div>';}
function toolsAllHTML(){var n=curDay();return '<div class="toolg">'+trTile()+aiTile(n)+(aiNo()||n>55?'':'<a class="tool" href="tools.html'+Q+'#/call/free">💬<b>AI와 아무 주제로</b><small>Any topic</small></a>')+
 '<a class="tool" href="tools.html'+Q+'#/stuck">🙋<b>막혔을 때</b><small>When stuck</small></a><a class="tool" href="#/loop">🎧<b>듣기 루프</b><small>4번 돌기</small></a><a class="tool" href="#/test/'+n+'">🧪<b>시험 보기</b><small>Day '+n+'</small></a>'+
 '<a class="tool" href="#/all/'+n+'">📚<b>모든 예문 쉐도잉</b><small>Day '+n+'</small></a>'+(window.WE2T3?WE2T3.tiles(n):'')+
 '<a class="tool" href="#/offline">⬇<b>소리 내려받기</b><small>인터넷 없이</small></a><a class="tool" href="#/remind">⏰<b>매일 알림</b><small>Reminder</small></a></div>';}
function toolsScr(V,ui){ui.top('🧰 모든 도구','#/');ui.nav('home');V.innerHTML='<div class="card"><h1>🧰 모든 도구</h1><p class="sub">오늘 Day '+curDay()+'에 맞춘 도구예요. 더 하기에도 같은 목록이 있어요.</p>'+toolsAllHTML()+'</div>';return true;}
function curDay(){var p=ld('we2_prog',{}),L=days();for(var i=0;i<L.length;i++){var k=Object.keys(p[L[i]]||{}).length;if(k<8)return L[i];}return L[L.length-1]||31;}
/* ---------- 📚 모든 예문 쉐도잉 (book-1 shadowall.js idea, book-2 sentences): ▶ 처음부터 쉐도잉 · 🔁 3번씩 · 🐢 · ⭐ ---------- */
function allScr(V,n,ui){var D=W.days[n];if(!D)return false;ui.top('Day '+n+' · 모든 예문','#/');ui.nav('home');var L=D.sentences||[],L2=days(),i=L2.indexOf(n);
 V.innerHTML='<div class="card"><p class="sub">'+esc(D.toc||'')+'</p><h1>📚 모든 예문 쉐도잉</h1><p class="sub">원어민 소리를 듣고 바로 따라 말해요. 문장마다 말할 시간을 줘요. · Listen, then say it right after.</p>'+
  '<div class="tog"><button type="button" class="btn" id="shgo">▶ 처음부터 쉐도잉</button><button type="button" class="btn" id="sh3">🔁 3번씩 듣기</button><button type="button" class="btn" id="shst">■ 멈추기</button></div>'+
  '<p class="sub" id="shs"></p></div><div class="card" id="shl">'+L.map(function(s,j){return '<div class="line" data-j="'+j+'"><div class="en">'+(j+1)+'. '+esc(s.en)+'</div><div class="ko">'+esc(s.ko)+'</div><button type="button" class="btn sm shp" data-j="'+j+'">▶ 듣기</button> <button type="button" class="btn sm shs" data-j="'+j+'">🐢 천천히</button> <button type="button" class="btn sm shk" data-j="'+j+'">⭐ 노트에</button></div>';}).join('')+'</div>'+
  '<div class="card"><div class="tog">'+(i>0?'<a class="btn" href="#/all/'+L2[i-1]+'">‹ Day '+L2[i-1]+'</a>':'')+(i<L2.length-1?'<a class="btn" href="#/all/'+L2[i+1]+'">Day '+L2[i+1]+' ›</a>':'')+'</div></div>';
 function mark(j){$$('#shl .line').forEach(function(x){x.classList.toggle('now',+x.dataset.j===j);});var el=$('#shl .line[data-j="'+j+'"]');if(el&&el.scrollIntoView)el.scrollIntoView({block:'center',behavior:'smooth'});}
 function run(times){stop();var my=SEQ,j=0,t=0;(function nx(){if(my!==SEQ)return;if(j>=L.length){$('#shs').textContent='✓ 끝! 잘했어요.';mark(-1);return;}var s=L[j];mark(j);$('#shs').textContent=(j+1)+' / '+L.length+(times>1?' · '+(t+1)+'번째':'')+' — 이제 따라 말해 보세요';
  var t0=Date.now();play(s.a,s.en,null,function(){if(my!==SEQ)return;var gap=Math.min(6000,Math.max(1500,(Date.now()-t0)*1.1));setTimeout(function(){if(my!==SEQ)return;t++;if(t>=times){t=0;j++;}nx();},gap);});})();}
 $('#shgo').onclick=function(){run(1);};$('#sh3').onclick=function(){run(3);};$('#shst').onclick=function(){stop();$('#shs').textContent='';mark(-1);};
 $$('.shp').forEach(function(b){b.onclick=function(){stop();var s=L[+b.dataset.j];play(s.a,s.en);};});
 $$('.shs').forEach(function(b){b.onclick=function(){stop();var s=L[+b.dataset.j];play(s.a,s.en,0.75);};});
 $$('.shk').forEach(function(b){b.onclick=function(){var s=L[+b.dataset.j];var N=ld('we2_notes',[]);if(!N.some(function(x){return x.en===s.en;})){N.push({en:s.en,ko:s.ko||'',from:'Day '+n+' 예문',added:dstr(new Date()),a:s.a||''});sv('we2_notes',N);}b.textContent='⭐ 넣었어요';b.disabled=true;};});
 return true;}
/* ---------- 📒 내 노트: ▶ 복습 듣기 (2번씩); the book recording when the note has one or the sentence is a book sentence, else the phone voice ---------- */
var AIDX=null;function audioOf(x){if(x.a)return x.a;if(!AIDX){AIDX={};Object.keys(W.days||{}).forEach(function(k){(W.days[k].sentences||[]).forEach(function(s){if(s.a&&!AIDX[s.en])AIDX[s.en]=s.a;});});}return AIDX[x.en]||'';}
function notesAfter(V){var due=[];try{var N=ld('we2_notes',[]);due=N;}catch(e){}if(!due.length||$('#nlisten'))return;
 var c=document.createElement('div');c.className='card';c.innerHTML='<button type="button" class="btn" id="nlisten">▶ 복습 듣기 (2번씩)</button><p class="sub" id="nlst">저장한 문장을 2번씩 들려 드려요. 한국어 뜻을 먼저 보고 말해 본 뒤 들으세요.</p>';V.insertBefore(c,V.firstChild);
 $('#nlisten').onclick=function(){var b=this;if(b.dataset.on){stop();b.dataset.on='';b.textContent='▶ 복습 듣기 (2번씩)';return;}b.dataset.on='1';b.textContent='■ 멈추기';
  var L=ld('we2_notes',[]).slice().reverse(),j=0,t=0;stop();var my=SEQ;(function nx(){if(my!==SEQ)return;if(j>=L.length){b.dataset.on='';b.textContent='▶ 복습 듣기 (2번씩)';$('#nlst').textContent='✓ 끝!';return;}
   var x=L[j];$('#nlst').textContent=(j+1)+' / '+L.length+' · '+x.ko;play(audioOf(x),x.en,null,function(){if(my!==SEQ)return;setTimeout(function(){t++;if(t>=2){t=0;j++;}nx();},1600);});})();};}
/* ---------- ⏰ 매일 알림 (.ics; the calendar app does the reminding) ---------- */
function icsFor(h){var now=new Date(),st=new Date();st.setHours(h,0,0,0);if(st<now)st.setDate(st.getDate()+1);
 var z=function(n){return ('0'+n).slice(-2);},loc=st.getFullYear()+z(st.getMonth()+1)+z(st.getDate())+'T'+z(h)+'0000',stamp=now.toISOString().replace(/[-:]/g,'').replace(/\.\d+/,''),url=new URL(GEN?'index_general.html':'./',location.href).href;
 return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//welcome-english//app2//KO','CALSCALE:GREGORIAN','BEGIN:VEVENT','UID:we2-daily-'+h+'@welcome-english','DTSTAMP:'+stamp,'DTSTART:'+loc,'DURATION:PT20M','RRULE:FREQ=DAILY',
  'SUMMARY:웰컴영어 2 · 오늘 할 일','DESCRIPTION:오늘의 영어 20분: '+url,'URL:'+url,'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:웰컴영어 2 · 오늘 할 일','TRIGGER:PT0M','END:VALARM','END:VEVENT','END:VCALENDAR'].join('\r\n')+'\r\n';}
function remindScr(V,ui){ui.top('매일 알림','#/');ui.nav('more');var h0=ld('we2_remind',null);
 V.innerHTML='<div class="card"><h1>⏰ 매일 알림 받기</h1><p class="sub">언제 알려 드릴까요? 누르면 달력 파일이 열려요. 달력 앱에서 「추가」 또는 「저장」을 누르면 매일 그 시간에 알려 줘요.</p>'+
  [[7,'아침 7시'],[12,'낮 12시'],[21,'저녁 9시']].map(function(x){return '<button type="button" class="btn remh" data-h="'+x[0]+'">'+x[1]+'</button>';}).join('')+'<p class="sub" id="remst">'+(h0?'지금 설정: 매일 '+(h0===7?'아침 7시':h0===12?'낮 12시':'저녁 9시'):'')+'</p></div>';
 $$('.remh').forEach(function(b){b.onclick=function(){var h=+b.dataset.h,ics=icsFor(h);window.__ics=ics;var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([ics],{type:'text/calendar;charset=utf-8'}));a.download='웰컴영어2_알림.ics';document.body.appendChild(a);a.click();setTimeout(function(){a.remove();},1000);sv('we2_remind',h);
  $('#remst').textContent='달력 앱이 열리면 「추가」 또는 「저장」을 누르세요. 매일 '+(h===7?'아침 7시':h===12?'낮 12시':'저녁 9시')+'에 알려 줘요.';};});return true;}
/* ---------- 가 글자 크기 3단계 (어른 모드와 따로; 둘 다 켜면 더 커져요) ---------- */
function fsLv(){var v=ld('we2_fs',0);return v===2?2:v===1?1:0;}
function fsApply(){var v=fsLv();document.documentElement.classList.toggle('fs1',v===1);document.documentElement.classList.toggle('fs2',v===2);}fsApply();
function moreAfter(V){if($('#fsz2'))return;var c=document.createElement('div');c.className='card';c.id='fsz2';
 var ta=document.createElement('div');ta.className='card tools2';ta.id='moretools';ta.innerHTML='<h2>🧰 모든 도구</h2>'+toolsAllHTML();
 c.innerHTML='<h2>가 글자 크기</h2><div class="tog fsz2">'+['보통','크게','더 크게'].map(function(t,i){return '<button type="button" class="btn" data-fs="'+i+'" aria-pressed="'+(fsLv()===i)+'">'+['A','A+','A++'][i]+' '+t+'</button>';}).join('')+'</div>'+
  '<p class="sub"><a href="#/remind">⏰ 매일 알림 받기</a> · <a href="#/offline">⬇ 소리 내려받기</a> · <a href="tools.html'+Q+'#/stuck">🙋 막혔을 때</a></p>';
 var first=V.querySelector('.card:not(.trcard)');V.insertBefore(c,first?first.nextSibling:null);V.insertBefore(ta,c);
 $$('[data-fs]',c).forEach(function(b){b.onclick=function(){sv('we2_fs',+b.dataset.fs);fsApply();$$('[data-fs]',c).forEach(function(x){x.setAttribute('aria-pressed',String(x===b));});};});}
/* ---------- ✏️ 틀린 곳 알리기 (on each step screen; saved on this phone; 📋 복사 to send by any messenger) ---------- */
function reps(){return ld('we2_reports',[]);}
function repText(r){return '[Welcome English 2'+(GEN?' general':'')+'] Day '+r.day+' · '+r.step+'단계 · '+r.where+' — '+r.note;}
function stepAfter(V,n,k){if($('.repc2'))return;var D=W.days[n];if(!D)return;var c=document.createElement('details');c.className='card repc2';
 function paint(){var L=reps().filter(function(r){return r.day===n;});c.querySelector('.repls').innerHTML=L.map(function(r){return '<div class="line"><div class="sub">'+esc(repText(r))+'</div><button type="button" class="btn sm repcp" data-t="'+r.t+'">📋 복사</button> <button type="button" class="btn sm repdel" data-t="'+r.t+'">🗑 지우기</button></div>';}).join('');
  $$('.repcp',c).forEach(function(b){b.onclick=function(){var r=reps().filter(function(x){return String(x.t)===b.dataset.t;})[0];if(!r)return;var t=repText(r);(navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(t):Promise.reject()).then(function(){b.textContent='✓ 복사했어요';},function(){prompt('복사해 주세요',t);});};});
  $$('.repdel',c).forEach(function(b){b.onclick=function(){sv('we2_reports',reps().filter(function(x){return String(x.t)!==b.dataset.t;}));paint();};});}
 c.innerHTML='<summary>✏️ 틀린 곳 알리기</summary><p class="sub">이상한 문장·소리·뜻을 적어 두세요. 이 휴대폰에만 저장돼요. 「복사」를 눌러 문자·카톡으로 보내 주실 수 있어요.</p>'+
  '<select class="repw"><option value="">어디요?</option>'+(D.sentences||[]).map(function(s,i){return '<option value="'+esc((i+1)+'. '+s.en)+'">'+(i+1)+'. '+esc(s.en)+'</option>';}).join('')+'<option value="드라마">드라마</option><option value="소리">소리</option><option value="기타">기타</option></select>'+
  '<textarea class="repn" rows="3" maxlength="400" placeholder="무엇이 이상한가요?"></textarea><button type="button" class="btn repsave">💾 저장</button><p class="sub repst"></p><div class="repls"></div>';
 var nx=$('#next',V);V.insertBefore(c,nx?nx.nextSibling:null);paint();
 c.querySelector('.repsave').onclick=function(){var w=c.querySelector('.repw').value,t=c.querySelector('.repn').value.trim();if(!t){c.querySelector('.repst').textContent='무엇이 이상한지 적어 주세요.';return;}
  var L=reps();L.push({t:Date.now(),day:n,step:k,where:w||'기타',note:t});sv('we2_reports',L.slice(-100));c.querySelector('.repn').value='';c.querySelector('.repst').textContent='✓ 저장했어요. 「복사」를 눌러 보내 주세요.';paint();};}
/* ---------- in-app browsers (카카오톡·네이버·인스타그램 등): 홈 화면 추가·마이크가 잘 안 돼요 → 다른 브라우저로 ---------- */
function ibar(){var u=navigator.userAgent||'',m=u.match(/KAKAOTALK|NAVER\(inapp|Instagram|FBAN|FBAV|Line\/|DaumApps|everytimeApp|band/i);if(!m||document.getElementById('ibar2'))return;
 var x=+ld('we2_ibarx',0);if(x&&Date.now()-x<2*864e5)return;var kakao=/KAKAOTALK/i.test(u),url=location.href;
 var b=document.createElement('div');b.id='ibar2';b.className='ibar2';
 b.innerHTML='<b>📲 크롬·사파리에서 열면 마이크·홈 화면 추가가 잘 돼요</b>'+(kakao?'<a class="btn" href="kakaotalk://web/openExternal?url='+encodeURIComponent(url)+'">다른 브라우저로 열기</a>':'<span>「⋮」 → 「다른 브라우저로 열기」</span>')+'<button type="button" class="btn" id="ibcopy">주소 복사</button><button type="button" class="ibx" id="ibx" aria-label="닫기">✕</button>';
 document.body.insertBefore(b,document.body.firstChild);
 $('#ibx').onclick=function(){sv('we2_ibarx',Date.now());b.remove();};
 $('#ibcopy').onclick=function(){var t=this;(navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(url):Promise.reject()).then(function(){t.textContent='✓ 복사했어요';},function(){prompt('주소를 복사해 주세요',url);});};}
/* ---------- hooks used by app 2 ---------- */
window.WE2T={stop:stop,play:play,seq:function(){return SEQ;},curDay:curDay,
 owns:function(h){return /^#\/(all\/\d+|remind|tools)$/.test(h)||!!(window.WE2T3&&WE2T3.owns(h));},
 route:function(h,V,ui){var m;if(window.WE2T3&&WE2T3.owns(h))return WE2T3.route(h,V,ui);if((m=h.match(/^#\/all\/(\d+)$/)))return allScr(V,+m[1],ui);if(h==='#/remind')return remindScr(V,ui);if(h==='#/tools')return toolsScr(V,ui);return false;},
 after:function(h,V){var m;try{if(h==='#/'||h===''||h==='#'){var tc=$('.trcard',V)||V.firstChild;var hc=$('.trcard',V);if(hc&&!aiNo()){tc=hc.previousSibling;hc.remove();}var d=document.createElement('div');d.innerHTML=streakHTML()+homeTiles();   /* inserted one by one after the same node, so this order ends as tiles, then streak */while(d.firstChild)V.insertBefore(d.firstChild,tc?tc.nextSibling:null);}
  else if(h==='#/notes')notesAfter(V);else if(h==='#/more')moreAfter(V);else if((m=h.match(/^#\/day\/(\d+)\/(\d)$/)))stepAfter(V,+m[1],+m[2]);}catch(e){window.__we2tErr=String(e);}}};
ibar();
})();
