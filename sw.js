// Necessário para o celular oferecer "Instalar". Não guarda dados de vocês. v2
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () {});
