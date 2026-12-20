/* app 2 · 도구 page: 🙋 막혔을 때 (#/stuck) and 💬 AI와 아무 주제로 대화 (#/call/free).
   The tools are the book-1 files (../app/stuck.js, call.js, talk.js, live.js, interp.js, content.js), one copy for both apps.
   This file gives them what the book-1 app gives: the AI address, the 18+ gate, the privacy note, and the way back to app 2. */
(function(){
var GEN=/[?&]ed=general/.test(location.search),Q=GEN?'?ed=general':'',HOME=GEN?'index_general.html#/':'index.html#/';
function lsG(k){try{return localStorage.getItem(k);}catch(e){return null;}}
function lsS(k,v){try{localStorage.setItem(k,v);}catch(e){}}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
window.TALK_AI_URL=lsG('we2_ai_url')||window.TALK_AI_URL||'';
/* general edition: the AI service picks its general (not church) scenes when a request says edition:'general'; the book-1 tools do not send it, so it is added here */
if(GEN){var f0=window.fetch;window.fetch=function(u,o){try{var s=typeof u==='string'?u:(u&&u.url)||'',base=String(window.TALK_AI_URL||'').replace(/\/$/,'');
  if(base&&s.indexOf(base)===0&&o&&typeof o.body==='string'){var b=JSON.parse(o.body);if(b&&typeof b==='object'&&!Array.isArray(b)&&!b.edition){b.edition='general';o=Object.assign({},o,{body:JSON.stringify(b)});}}}catch(e){}return f0.call(this,u,o);};
 if(window.STUCK)window.STUCK.lead_ko='외국인과 이야기하다 말이 막히면, 대화를 멈추지 말고 휴대폰 번역기의 대화 모드로 이어 가세요. 다시 통하면 그 문장을 내 입으로 말해 보면 돼요.';}
var AGEQ='AI 대화·통역은 만 18세 이상만 쓸 수 있어요. · AI talk and the interpreter are for adults (18+) only.';
var PRIV='무료 AI라 대화 내용이 서비스 개선을 위해 검토될 수 있어요. 이름·전화번호·주소 같은 개인정보는 말하지 마세요. AI 대화·통역은 만 18세 이상만 쓸 수 있어요. 📷 글자 찍어 번역: 사진 속 글자가 구글 AI로 보내져요. 개인정보(주민번호·통장 등)가 있는 사진은 찍지 마세요. 사진은 저장하지 않아요. · This free AI may be reviewed to improve the service; do not share personal details. AI talk and the interpreter are for adults (18+) only. Scan text: the photo is sent to Google AI and not saved; do not photograph personal data.';
function ageOK(){return lsG('de100age')==='y';}function ageNo(){return lsG('de100age')==='n';}
function box(title,text,btns){var o=document.createElement('div');o.className='privov';o.innerHTML='<div class="privbox"><b>'+title+'</b><p class="n2">'+esc(text)+'</p>'+btns+'</div>';document.body.appendChild(o);return o;}
function ageGate(yes,no){if(document.querySelector('.ageov'))return;var o=box('🔞 '+esc(AGEQ),'생년월일은 묻지 않아요. 선택은 이 휴대폰에만 저장돼요. · We do not ask for your birth date; your choice stays on this phone.','<button class="go" data-a="y">네, 만 18세 이상이에요 · I am 18 or older</button><button class="big2" data-a="n">아니요 · No</button>');o.classList.add('ageov');
 o.onclick=function(e){var b=e.target.closest('[data-a]');if(!b)return;lsS('de100age',b.dataset.a);o.remove();if(b.dataset.a==='y')yes&&yes();else no&&no();};}
window.ageGate=ageGate;
function noAI(){var o=box('알겠어요 · Okay','AI 대화·통역 버튼은 이 휴대폰에서 숨겼어요. 나머지 공부는 누구나 무료로 쓸 수 있어요. · AI buttons are hidden on this phone. Everything else is free for everyone.','<button class="go">확인 · OK</button>');o.querySelector('button').onclick=function(){location.href=HOME;};}
function privShow(){var o=box('ⓘ 알려 드려요 · Please note',PRIV,'<button class="go">확인 · OK</button>');o.querySelector('button').onclick=function(){lsS('de100priv','1');o.remove();};}
function privNote(){setTimeout(function(){var hd=document.querySelector('#view .atop');if(hd&&!hd.querySelector('.privi')){var b=document.createElement('button');b.className='privi';b.setAttribute('aria-label','개인정보 안내 · Privacy note');b.textContent='ⓘ';b.onclick=privShow;b.style.top='14px';b.style.bottom='auto';hd.appendChild(b);}
 if(lsG('de100priv')!=='1'&&!document.querySelector('.privov'))privShow();},50);}
/* the stuck helper's 「번역」 uses the AI translator: same gate as the book-1 app */
if(window.deTR&&window.deTR.translate){var trO=window.deTR.translate;window.deTR.translate=function(){var me=this,ar=arguments;if(ageOK())return trO.apply(me,ar);
 return new Promise(function(res,rej){if(ageNo()){rej(new Error(AGEQ));return;}ageGate(function(){trO.apply(me,ar).then(res,rej);},function(){rej(new Error(AGEQ));});});};}
/* links inside the book-1 tools that point at the book-1 interpreter go to the app 2 interpreter instead; closing the stuck panel goes back to app 2 */
function fix(){[].forEach.call(document.querySelectorAll('a[href]'),function(a){var h=a.getAttribute('href');if(/(^|\/)app\/#\/tr$|^#\/tr$/.test(h))a.setAttribute('href','tr.html'+Q+'#/tr');});
 var k=document.querySelector('#view .atop .k');if(k&&/웰컴 잉글리시 100/.test(k.textContent))k.textContent='웰컴 잉글리시 2';}
document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('#stuck .sclose')&&location.hash.indexOf('#/stuck')===0){setTimeout(function(){location.href=HOME;},0);}},true);
var V=document.getElementById('view');
function route(){var h=location.hash.replace(/^#\/?/,'').split('/');
 if(h[0]==='stuck'){V.innerHTML='<header class="atop"><a class="aback" href="'+HOME+'">← 뒤로 · Back</a><div class="k">웰컴 잉글리시 2</div><h1>🙋 막혔을 때 · When stuck</h1></header>';if(window.openStuck)window.openStuck();fix();return;}
 if(h[0]==='call'){if(!ageOK()){if(ageNo()){V.innerHTML='';noAI();return;}V.innerHTML='';ageGate(route,function(){location.href=HOME;});return;}
  if(!window.TALK_AI_URL){V.innerHTML='<div class="card warn">지금은 AI 대화를 쓸 수 없어요. · AI talk is not available.</div>';return;}
  var dn=parseInt(h[1],10);if(dn>=31&&dn<=55)window.callScreen(V,dn,false,HOME);else window.callScreen(V,0,true,HOME);fix();privNote();return;}
 location.replace('#/stuck');}
new MutationObserver(fix).observe(document.body,{childList:true,subtree:true});
window.addEventListener('hashchange',route);route();
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(function(){});
window.__toolsReady=1;
})();
