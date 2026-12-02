/* =========================================================
   sw.js · Service Worker (PWA)
   - Páginas: rede primeiro (conteúdo sempre atualizado),
     com cópia salva para abrir sem internet.
   - CSS, JS e imagens: resposta rápida do cache, atualizada
     em segundo plano.
   Ao publicar uma nova versão, aumente o número de VERSAO.
   ========================================================= */
var VERSAO = 'ama-v3';
var ESSENCIAIS = [
  './', './index.html', './sobre.html', './noticias.html', './eventos.html', './galeria.html', './contato.html',
  './assets/css/base.css', './assets/css/components.css', './assets/css/pages.css',
  './assets/js/data/seed.js', './assets/js/core/store.js', './assets/js/core/utils.js',
  './assets/js/core/layout.js', './assets/js/core/components.js',
  './assets/js/pages/home.js', './assets/js/pages/sobre.js', './assets/js/pages/noticias.js',
  './assets/js/pages/eventos.js', './assets/js/pages/galeria.js', './assets/js/pages/contato.js',
  './assets/img/logo-ama.png', './assets/img/hero-comunidade.svg', './assets/img/minha-toca.webp', './assets/img/minha-toca.jpg',
  './favicon.png', './manifest.webmanifest'
];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSAO).then(function (c) { return c.addAll(ESSENCIAIS); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (nomes) {
    return Promise.all(nomes.filter(function (n) { return n !== VERSAO; }).map(function (n) { return caches.delete(n); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;

  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then(function (res) {
      var copia = res.clone();
      caches.open(VERSAO).then(function (c) { c.put(req, copia); });
      return res;
    }).catch(function () {
      return caches.match(req, { ignoreSearch: true }).then(function (r) { return r || caches.match('./index.html'); });
    }));
    return;
  }

  e.respondWith(caches.match(req).then(function (cache) {
    var rede = fetch(req).then(function (res) {
      if (res.ok) { var copia = res.clone(); caches.open(VERSAO).then(function (c) { c.put(req, copia); }); }
      return res;
    }).catch(function () { return cache; });
    return cache || rede;
  }));
});
