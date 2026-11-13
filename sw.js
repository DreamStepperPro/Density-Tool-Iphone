// sw.js - The Night Shift Advantage Service Worker (Network First)
const CACHE_NAME = 'dsi-advantage-v2';
const ASSETS_TO_CACHE = [
    './',
    './index.html',
    './styles.css',
    './utils.js',
    './portionBrain.js',
    './adminCenter.js',
    './shiftHistory.js',
    './operatorUI.js',
    './machineSettings.js',
    './app.js',
    './translations.js',
    './comms.js',
    './supervisor.js',
    './processMetrics.js',
    './yield.js',
    './downtime.js',
    './profiler.js',
    './manifest.json'
];

// Install: Force the new worker to take over immediately
self.addEventListener('install', (event) => {
    self.skipWaiting();
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS_TO_CACHE))
    );
});

// Activate: Delete old caches
self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((cacheNames) => {
            return Promise.all(
                cacheNames.map((cache) => {
                    if (cache !== CACHE_NAME) return caches.delete(cache);
                })
            );
        })
    );
});

// Fetch: NETWORK FIRST, Fallback to Cache
self.addEventListener('fetch', (event) => {
    if (event.request.method !== 'GET') { return; }
    event.respondWith(
        fetch(event.request).then((networkResponse) => {
            return caches.open(CACHE_NAME).then((cache) => {
                cache.put(event.request, networkResponse.clone());
                return networkResponse;
            });
        }).catch(() => {
            return caches.match(event.request);
        })
    );
});
