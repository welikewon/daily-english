/* app 2 · 바로 통역 page. The interpreter itself is the book-1 file (../app/interp.js + ../app/live.js, one copy for both apps).
   This file only gives it what the book-1 app normally gives: the AI address, the 18+ gate, the privacy note, the text-size buttons,
   the way back to app 2, and ⭐ 복습에 넣기 -> app 2 「내 노트」. Everything stays on this phone. */
(function(){
var GEN=/[?&]ed=general/.test(location.search),HOME=GEN?'index_general.html#/':'index.html#/';
function lsG(k){try{return localStorage.getItem(k);}catch(e){return null;}}
function lsS(k,v){try{localStorage.setItem(k,v);}catch(e){}}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
/* AI address: app 2 keeps it when it starts (we2_ai_url); first open without it -> read it from the app 2 content file */
window.TALK_AI_URL=lsG('we2_ai_url')||'';
/* interp.js turns on real-time voice only when TALK(S).tutor.live is set (book 1 gets it from its content.js) */
window.TALK={tutor:{url:window.TALK_AI_URL,live:true}};
window.stopAll=function(){try{speechSynthesis.cancel();}catch(e){}};
/* 18+ gate and privacy note: same words and same phone-only keys as the book-1 app (an answer given in one app counts in both) */
var AGEQ='AI 대화·통역은 만 18세 이상만 쓸 수 있어요. · AI talk and the interpreter are for adults (18+) only.';
var PRIV='무료 AI라 대화 내용이 서비스 개선을 위해 검토될 수 있어요. 이름·전화번호·주소 같은 개인정보는 말하지 마세요. AI 대화·통역은 만 18세 이상만 쓸 수 있어요. 📷 글자 찍어 번역: 사진 속 글자가 구글 AI로 보내져요. 개인정보(주민번호·통장 등)가 있는 사진은 찍지 마세요. 사진은 저장하지 않아요. · This free AI may be reviewed to improve the service; do not share personal details. AI talk and the interpreter are for adults (18+) only. Scan text: the photo is sent to Google AI and not saved; do not photograph personal data.';
function ageOK(){return lsG('de100age')==='y';}
function ageNo(){return lsG('de100age')==='n';}
function ageGate(yes,no){if(document.querySelector('.ageov'))return;var o=document.createElement('div');o.className='privov ageov';
 o.innerHTML='<div class="privbox"><b>🔞 '+esc(AGEQ)+'</b><p class="n2">생년월일은 묻지 않아요. 선택은 이 휴대폰에만 저장돼요. · We do not ask for your birth date; your choice stays on this phone.</p>'+
  '<button class="go" data-a="y">네, 만 18세 이상이에요 · I am 18 or older</button><button class="big2" data-a="n">아니요 · No</button></div>';
 document.body.appendChild(o);
 o.onclick=function(e){var b=e.target.closest('[data-a]');if(!b)return;lsS('de100age',b.dataset.a);o.remove();if(b.dataset.a==='y')yes&&yes();else no&&no();};}
window.ageGate=ageGate;
function noteBox(title,text,ok){var o=document.createElement('div');o.className='privov';o.innerHTML='<div class="privbox"><b>'+title+'</b><p>'+esc(text)+'</p><button class="go">확인 · OK</button></div>';
 document.body.appendChild(o);o.querySelector('button').onclick=function(){o.remove();ok&&ok();};return o;}
function privShow(){noteBox('ⓘ 알려 드려요 · Please note',PRIV,function(){lsS('de100priv','1');});}
function privNote(){setTimeout(function(){var hd=document.querySelector('#view .atop');if(hd&&!hd.querySelector('.privi')){var b=document.createElement('button');b.className='privi';b.setAttribute('aria-label','개인정보 안내 · Privacy note');b.textContent='ⓘ';b.onclick=privShow;hd.appendChild(b);}
 if(lsG('de100priv')!=='1'&&!document.querySelector('.privov'))privShow();},50);}
/* 글자 크기 (the interpreter shows the book-1 picker): same key as the book-1 app */
function bigLv(){var v=lsG('de100big');return v==='2'?2:v==='1'?1:0;}
function bigSet(v){lsS('de100big',String(v));document.documentElement.classList.toggle('bigtext',v>0);document.documentElement.classList.toggle('bigtext2',v===2);}
bigSet(bigLv());
window.deBigBtn=function(){return '<div class="fsz" role="group"><span>글자 크기 · Text size</span><button class="fszb" data-big="0">A<small>보통</small></button><button class="fszb" data-big="1">A+<small>크게</small></button><button class="fszb" data-big="2">A++<small>더 크게</small></button></div>';};
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-big]');if(!b)return;var v=+b.dataset.big||0;if(v===bigLv())return;bigSet(v);try{window.dispatchEvent(new Event('resize'));}catch(x){}});
/* ⭐ 복습에 넣기 / 저장: the interpreter writes the book-1 list (de100star); copy each new one into app 2 「내 노트」 (we2_notes) */
function today(){var d=new Date();return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2);}
function toNotes(L){var N=[];try{N=JSON.parse(lsG('we2_notes')||'[]')||[];}catch(e){}var add=0;
 (L||[]).forEach(function(x){if(x&&x.en&&!N.some(function(y){return y.en===x.en;})){N.push({en:x.en,ko:x.ko||'',from:'바로 통역',added:today()});add++;}});
 if(add)lsS('we2_notes',JSON.stringify(N));return add;}
var star0={};try{(JSON.parse(lsG('de100star')||'[]')||[]).forEach(function(x){star0[x.en]=1;});}catch(e){}
var setI=Storage.prototype.setItem;
Storage.prototype.setItem=function(k,v){setI.call(this,k,v);if(k==='de100star'&&this===window.localStorage){try{toNotes(JSON.parse(v).filter(function(x){return !star0[x.en];}));}catch(e){}}};
/* the header line says app 2, and the first 「←」 goes back to app 2 */
function brand(){var k=document.querySelector('#view .atop .k');if(k&&k.textContent!=='웰컴 잉글리시 2')k.textContent='웰컴 잉글리시 2';}
var V=null;
function route(){var h=location.hash.replace(/^#\/?/,'').split('/');
 if(h[0]!=='tr'){location.replace('#/tr');return;}
 if(!ageOK()){if(ageNo()){V.innerHTML='';noteBox('알겠어요 · Okay','AI 대화·통역 버튼은 이 휴대폰에서 숨겼어요. 나머지 공부는 누구나 무료로 쓸 수 있어요. · AI buttons are hidden on this phone. Everything else is free for everyone.',function(){location.href=HOME;});return;}
  V.innerHTML='';ageGate(route,function(){location.href=HOME;});return;}
 if(!window.TALK_AI_URL){fetch(GEN?'content2_general.js':'content2.js').then(function(r){return r.text();}).then(function(t){var m=t.match(/"ai_url":\s*"([^"]+)"/);if(m){window.TALK_AI_URL=m[1];window.TALK.tutor.url=m[1];lsS('we2_ai_url',m[1]);route();}}).catch(function(){});}
 try{window.stopAll();}catch(e){}
 if(h[1]==='prep')window.interpScreen(V,'#/tr','prep');else window.interpScreen(V,HOME,null);
 brand();privNote();window.scrollTo(0,0);window.__route=location.hash;}
window.we2TR={start:function(){V=document.getElementById('view');
 new MutationObserver(brand).observe(V,{childList:true,subtree:true});
 window.addEventListener('hashchange',route);route();
 if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(function(){});
 window.__trReady2=1;},toNotes:toNotes};
window.addEventListener('error',function(e){window.__jsErr=(window.__jsErr||[]).concat(String(e.message));});
})();
