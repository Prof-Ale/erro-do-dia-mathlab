// Erro do Dia MathLab: offline depois da primeira visita.
// Trocar a versão aqui e nos ?v= do index.html a cada publicação.
var CACHE = "erro-do-dia-mathlab-v1.0.0";
var ARQUIVOS = [
  "./",
  "./index.html",
  "./styles.css?v=1.0.0",
  "./desafios.js?v=1.0.0",
  "./app.js?v=1.0.0",
  "./manifest.webmanifest",
  "./icon.svg",
];

self.addEventListener("install", function (evento) {
  evento.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return cache.addAll(ARQUIVOS);
    }),
  );
  self.skipWaiting();
});

self.addEventListener("activate", function (evento) {
  evento.waitUntil(
    caches.keys().then(function (chaves) {
      return Promise.all(
        chaves
          .filter(function (chave) {
            return chave !== CACHE;
          })
          .map(function (chave) {
            return caches.delete(chave);
          }),
      );
    }),
  );
  self.clients.claim();
});

self.addEventListener("fetch", function (evento) {
  if (evento.request.method !== "GET") return;
  evento.respondWith(
    caches.match(evento.request, { ignoreSearch: false }).then(function (guardado) {
      if (guardado) return guardado;
      return fetch(evento.request).then(function (resposta) {
        var copia = resposta.clone();
        caches.open(CACHE).then(function (cache) {
          cache.put(evento.request, copia);
        });
        return resposta;
      });
    }),
  );
});
