// O app foi para /app/. Este arquivo só desliga o service worker antigo da raiz,
// para quem tinha o app instalado no endereço principal passar a ver o site novo.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.registration.unregister()));
