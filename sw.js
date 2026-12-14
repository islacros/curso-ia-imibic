/*
 * Service worker: precarga toda la app y la sirve desde caché (rápido con wifi mala
 * y funcional sin red). En segundo plano revalida cada archivo y guarda la versión nueva.
 * Las llamadas a Supabase (otro origen) NO pasan por aquí: siempre van a la red.
 * Al publicar cambios, sube VERSION para forzar la renovación.
 */
const VERSION = 'imibic-aula-v6';
const ASSETS = [
  './', 'index.html', 'presentador.html', 'styles.css', 'config.js', 'sync.js',
  'content.js', 'demos.js', 'qr.js', 'app.js', 'presenter.js', 'manifest.webmanifest', 'icon.svg'
];

// Algunos hostings redirigen index.html → / ; una respuesta «redirigida» no puede servir
// una navegación, así que se guarda una copia limpia.
async function clean(res) {
  if (!res.redirected) return res;
  return new Response(await res.blob(), { status: res.status, statusText: res.statusText, headers: res.headers });
}

self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const cache = await caches.open(VERSION);
    await Promise.all(ASSETS.map(async (u) => {
      // 'no-cache': revalida con ETag (304, ~0,4 KB) en vez de volver a descargar lo que la
      // página acaba de bajar; si el archivo cambió, llega la versión nueva.
      const res = await fetch(new Request(u, { cache: 'no-cache' }));
      if (!res.ok) throw new Error('No se pudo precargar ' + u);
      await cache.put(u, await clean(res));
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // Supabase y enlaces externos: red directa

  e.respondWith((async () => {
    const cache = await caches.open(VERSION);
    const key = req.mode === 'navigate' ? (/presentador(\.html)?$/.test(url.pathname) ? 'presentador.html' : 'index.html') : req;
    const cached = await cache.match(key, { ignoreSearch: true });
    const network = fetch(req).then(async (res) => {
      if (res && res.ok && res.type === 'basic') await cache.put(key, await clean(res.clone()));
      return res;
    }).catch(() => null);
    if (cached) { e.waitUntil(network); return cached; }
    const res = await network;
    if (res) return req.mode === 'navigate' ? clean(res) : res;
    return new Response('Sin conexión y sin copia en caché.', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
  })());
});
