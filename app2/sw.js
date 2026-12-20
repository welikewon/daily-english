/* app 2 offline shell. Cache names start with we2-shell- so the 업그레이드 button can drop them (progress lives in localStorage, never here). */
var V='we2-shell-20261220c',SHELL=['./','index.html','app2.js','app2.css','content2.js','manifest.webmanifest','index_general.html','content2_general.js','manifest_general.webmanifest','../shared/upgrade.js','loops2.js','restart2.js'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(V).then(function(c){return c.addAll(SHELL.map(function(u){return new Request(u,{cache:'reload'});}));}).then(function(){return self.skipWaiting();}));});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k.indexOf('we2-shell-')===0&&k!==V;}).map(function(k){return caches.delete(k);}));}).then(function(){return self.clients.claim();}));});
self.addEventListener('fetch',function(e){var r=e.request;if(r.method!=='GET')return;var u=new URL(r.url);if(u.origin!==location.origin)return;
 if(r.mode==='navigate'){var pg=/index_general\.html$/.test(u.pathname)?'index_general.html':'index.html';e.respondWith(fetch(r).catch(function(){return caches.match(pg);}));return;}
 e.respondWith(caches.match(r,{ignoreSearch:true}).then(function(h){return h||fetch(r);}));});
