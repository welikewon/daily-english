/* 업그레이드 · Upgrade — shared by app 1 (/app/) and app 2 (/app2/).
   One tap: read ../version.json -> remember its notes -> delete this app folder's SHELL cache only
   (offline Day downloads and every localStorage key = progress, notes, settings are kept) ->
   unregister this app's offline script (SW) -> reload from the network. After the reload the new
   shell installs itself, and a card shows 「새 기능이 들어왔습니다」 with the notes list. */
(function(){
var PK='we_upg_pending';
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function shellPrefix(app){return app==='2'?'we2-shell-':'de100-shell-';}
function vjson(){return fetch('../version.json?t='+Date.now(),{cache:'no-store'}).then(function(r){if(!r.ok)throw 0;return r.json();});}
function notesOf(j,app){var a=(j&&j['notes_app'+app+'_ko'])||(j&&j.notes_ko)||[];return a.slice(0,8);}
/* run(app, j?, statusEl?) — j = version.json if the caller already has it */
function run(app,j,st){
  app=String(app||'1');
  if(st)st.innerHTML='<p>⏳ 새 버전을 받는 중… · Getting the new version…</p>';
  var p=j?Promise.resolve(j):vjson().catch(function(){return null;});
  return p.then(function(v){
    try{localStorage.setItem(PK,JSON.stringify({app:app,version:(v&&v.version)||'',date:(v&&v.date)||'',notes:notesOf(v,app),t:Date.now()}));}catch(e){}
    var jobs=[];
    /* only shell caches that hold THIS folder's index.html: the pastors (/app/) and general (/g/app/) editions share one origin and one prefix */
    var mine=new URL('index.html',location.href).href;
    if(window.caches)jobs.push(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k.indexOf(shellPrefix(app))===0;}).map(function(k){
      return caches.open(k).then(function(c){return c.match(mine,{ignoreSearch:true});}).then(function(hit){return hit?caches.delete(k):false;});}));}));
    if(navigator.serviceWorker&&navigator.serviceWorker.getRegistrations)jobs.push(navigator.serviceWorker.getRegistrations().then(function(rs){
      var here=new URL('./',location.href).href;return Promise.all(rs.filter(function(r){return r.scope===here;}).map(function(r){return r.unregister();}));}));
    return Promise.all(jobs).catch(function(){}).then(function(){window.__upgRan=(window.__upgRan||0)+1;
      var u=new URL(location.href);u.searchParams.set('upg',String(Date.now()));if(!window.__upgNoReload)location.replace(u.href);});
  });
}
/* after(app) — call once on start: shows the 「새 기능」 card after an upgrade, then forgets it */
function after(app){
  var raw=null;try{raw=localStorage.getItem(PK);}catch(e){}
  try{var u=new URL(location.href);if(u.searchParams.has('upg')){u.searchParams.delete('upg');history.replaceState(null,'',u.href);}}catch(e){}
  if(!raw)return false;var p;try{p=JSON.parse(raw);}catch(e){p=null;}
  try{localStorage.removeItem(PK);}catch(e){}
  if(!p||String(p.app)!==String(app||'1'))return false;
  var o=document.createElement('div');o.className='upgov';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');
  o.innerHTML='<div class="upgbox"><b>🎉 새 기능이 들어왔습니다</b><p class="upgv">'+esc(p.version)+(p.date?' · '+esc(p.date):'')+'</p>'+
   (p.notes&&p.notes.length?'<ul>'+p.notes.map(function(k){return '<li>'+esc(k)+'</li>';}).join('')+'</ul>':'<p>최신 버전으로 바뀌었어요.</p>')+
   '<p class="upgk">공부 기록 · 내 노트 · 설정은 그대로 있어요.</p><button type="button" class="upgok">확인</button></div>';
  document.body.appendChild(o);o.querySelector('.upgok').onclick=function(){o.remove();};window.__upgShown=(window.__upgShown||0)+1;return true;
}
/* minimal look, so both apps can use it without their own CSS */
var css='.upgov{position:fixed;inset:0;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;z-index:9999;padding:16px}'+
 '.upgbox{background:#fff;color:#1b2430;border-radius:16px;max-width:420px;width:100%;padding:20px 20px 16px;font-size:18px;line-height:1.5;box-shadow:0 8px 30px rgba(0,0,0,.3)}'+
 '.upgbox b{font-size:21px;display:block;margin-bottom:4px}.upgv{color:#5b6573;font-size:14px;margin:0 0 8px}.upgbox ul{margin:6px 0 8px;padding-left:22px}'+
 '.upgk{color:#2d6a3e;font-size:15px}.upgok{width:100%;min-height:48px;border:0;border-radius:12px;background:#1F3A5F;color:#fff;font-size:18px}'+
 'html.dark .upgbox{background:#1d2633;color:#eef2f7}';
var s=document.createElement('style');s.textContent=css;(document.head||document.documentElement).appendChild(s);
window.WEUpgrade={run:run,after:after,vjson:vjson};
})();
