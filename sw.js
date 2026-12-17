/* Service worker: l'app funziona anche senza connessione.
   Se cambi index.html, aumenta il numero di versione qui sotto. */
var CACHE='valigia-v1';
var SHELL=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(SHELL);}).then(function(){return self.skipWaiting();}));
});
self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(keys){
    return Promise.all(keys.filter(function(k){return k!==CACHE;}).map(function(k){return caches.delete(k);}));
  }).then(function(){return self.clients.claim();}));
});
self.addEventListener('fetch',function(e){
  var req=e.request;
  if(req.method!=='GET')return;
  var url=new URL(req.url);
  var sameOrigin=url.origin===location.origin;
  var fonts=/(^|\.)fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if(!sameOrigin&&!fonts)return;
  /* prima la rete (così gli aggiornamenti arrivano), poi la copia salvata */
  e.respondWith(
    fetch(req).then(function(res){
      if(res&&(res.ok||res.type==='opaque')){var copy=res.clone();caches.open(CACHE).then(function(c){c.put(req,copy);});}
      return res;
    }).catch(function(){
      return caches.match(req).then(function(hit){return hit||caches.match('index.html');});
    })
  );
});
