// Interceptação das requisições para não fazer caching
self.addEventListener('fetch', function(event) {
    event.respondWith(
        fetch(event.request)
    );
});

// const CACHE_NAME = 'my-site-cache-v1';
// const urlsToCache = [
//     '/',
//     '/styles/main.css',
//     '/script/main.js',
//     '/images/logo.png'
// ];

// // Instalação do Service Worker e cache dos recursos
// self.addEventListener('install', function(event) {
//     event.waitUntil(
//         caches.open(CACHE_NAME)
//             .then(function(cache) {
//                 console.log('Cache aberto');
//                 return cache.addAll(urlsToCache);
//             })
//     );
// });

// // Interceptação das requisições para servir os recursos do cache
// self.addEventListener('fetch', function(event) {
//     event.respondWith(
//         caches.match(event.request)
//             .then(function(response) {
//                 if (response) {
//                     return response; // Se houver uma resposta no cache, retorna-a
//                 }
//                 return fetch(event.request); // Caso contrário, faz a requisição normal
//             })
//     );
// });

// // Atualização do Service Worker e remoção de caches antigos
// self.addEventListener('activate', function(event) {
//     const cacheWhitelist = [CACHE_NAME];
//     event.waitUntil(
//         caches.keys().then(function(cacheNames) {
//             return Promise.all(
//                 cacheNames.map(function(cacheName) {
//                     if (cacheWhitelist.indexOf(cacheName) === -1) {
//                         return caches.delete(cacheName);
//                     }
//                 })
//             );
//         })
//     );
// });
