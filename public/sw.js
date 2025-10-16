// Service Worker for caching static assets
const CACHE_NAME = 'tripsee-v1';
const STATIC_ASSETS = [
  '/',
  '/assets/logo.png',
  '/assets/flaticon.png',
  '/icons/Bali.png',
  '/icons/Veitnam.png',
  '/icons/Singapore.png',
  '/icons/Thailand.png',
  '/icons/malaysia.png',
  '/icons/Dubai.png',
  '/icons/Maldives.png',
  '/icons/Andaman.png'
];

// Install event - cache static assets
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        return cache.addAll(STATIC_ASSETS);
      })
      .catch((error) => {
        console.log('Service Worker install failed:', error);
      })
  );
});

// Fetch event - serve from cache when available
self.addEventListener('fetch', (event) => {
  // Skip caching for Next.js development assets
  if (event.request.url.includes('/_next/static/') || 
      event.request.url.includes('/_next/webpack-hmr') ||
      event.request.url.includes('localhost:3000')) {
    return;
  }
  
  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        // Return cached version or fetch from network
        return response || fetch(event.request).catch(() => {
          // Return a fallback response if fetch fails
          return new Response('Network error', { status: 408 });
        });
      })
  );
});

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});
