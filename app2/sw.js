/* app 2 moved into the one app: this worker clears its old cache and removes itself */
self.addEventListener('install',function(){self.skipWaiting();});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(K){return Promise.all(K.filter(function(k){return /we2|app2/i.test(k);}).map(function(k){return caches.delete(k);}));}).then(function(){return self.registration.unregister();}).then(function(){return self.clients.matchAll();}).then(function(C){C.forEach(function(c){try{c.navigate(c.url);}catch(e){}});}));});
