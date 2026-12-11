const C='ss-v1',F=['index.html','manifest.webmanifest','assets/images/studyspace-moon-background.webp','assets/icons/icon.svg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F))));
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request))));
