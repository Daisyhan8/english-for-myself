const SHELL = 'efm-shell-courses-v5';
const AUDIO = 'efm-audio-neural-v1';
const ASSETS = [
  './', 'index.html', 'assessments.js', 'app.js?v=long-press', 'manifest.json',
  'journal-icon.png', 'icon192.png', 'cover.jpg', 'library.html', 'writing.html',
  'grammar.html', 'grammar-archive.html', 'voice.html', 'audio/index.js',
  'lessons/core.js', 'lessons/core-cases.js', 'lessons/core-readers.js', 'lessons/core-checks.js', 'lessons/core-ui.js', 'lessons/course.css',
  'lessons/grammar.js', 'lessons/grammar-01.js', 'lessons/grammar-02.js',
  'lessons/grammar-03.js', 'lessons/grammar-04.js', 'lessons/studio.css',
  'recitation/store.js', 'recitation/learning.js', 'recitation/content.js',
  'recitation/audio-index.js', 'recitation/ui.js', 'recitation/style.css', 'lessons/voice.js', 'lessons/voice-settings.js'
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(SHELL).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys
    .filter(key => key.startsWith('efm-') && !key.startsWith('efm-audio-') && key !== SHELL)
    .map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || url.origin !== self.location.origin) return;
  // The player turns downloaded responses into object URLs for offline seeking.
  if (url.pathname.endsWith('.mp3')) {
    if (!event.request.headers.has('Range') && event.request.cache !== 'no-store') {
      event.respondWith(caches.open(AUDIO).then(cache => cache.match(event.request))
        .then(response => response || fetch(event.request)));
    }
    return;
  }
  event.respondWith(fetch(event.request).catch(async () => {
    const cache = await caches.open(SHELL);
    return await cache.match(event.request, {ignoreSearch: true})
      || (event.request.mode === 'navigate' ? await cache.match('./index.html') : Response.error());
  }));
});
