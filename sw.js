// يفتح الصفحة من الجهاز فوراً ثم يجدّدها في الخلفية
var C = 'shell-v1', F = ['./', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-180.png'];
self.addEventListener('install', function (e) { self.skipWaiting(); e.waitUntil(caches.open(C).then(function (c) { return c.addAll(F); })); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  var u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  var k = e.request.mode === 'navigate' ? './' : e.request;
  e.respondWith(caches.open(C).then(function (c) {
    return c.match(k).then(function (hit) {
      var net = fetch(e.request, { cache: 'no-cache' }).then(function (r) { if (r.ok) c.put(k, r.clone()); return r; });
      if (hit) { e.waitUntil(net.catch(function () {})); return hit; }
      return net;
    });
  }));
});
