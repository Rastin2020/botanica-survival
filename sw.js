// --- CONFIGURATION ---
const CACHE_NAME = 'botanica-cache-v1';

// The files we want to save to the user's hard drive immediately
const URLS_TO_CACHE = [
    './',
    './index.html',
    './style.css',
    './manifest.json'
];

// --- 1. INSTALL PHASE ---
// This runs the very first time the user visits the app.
// We open a cache and forcefully add all our core files to it.
self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => {
                console.log('Opened cache, saving core assets...');
                return cache.addAll(URLS_TO_CACHE);
            })
    );
});

// --- 2. ACTIVATE PHASE ---
// This runs when the Service Worker starts up.
// We use this to clean out any old versions of the cache if we updated the app.
self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((cacheNames) => {
            return Promise.all(
                cacheNames.map((cacheName) => {
                    if (cacheName !== CACHE_NAME) {
                        console.log('Deleting old cache:', cacheName);
                        return caches.delete(cacheName);
                    }
                })
            );
        })
    );
});

// --- 3. FETCH PHASE (The Magic Interceptor) ---
// Every single time the app asks for an image, a CSS file, or an API response, it goes through here.
self.addEventListener('fetch', (event) => {
    event.respondWith(
        caches.match(event.request)
            .then((response) => {
                // Cache hit! Return the file from the hard drive
                if (response) {
                    return response;
                }
                
                // Not in cache? Let the network try to fetch it normally
                return fetch(event.request);
            })
    );
});