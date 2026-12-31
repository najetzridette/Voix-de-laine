/* Le site marche aussi sans connexion : on prend la version en ligne si elle répond, sinon celle gardée sur l'appareil. */
const CACHE = "voix-de-laine-16";
const FICHIERS = ["./", "index.html", "style.css", "manifest.webmanifest", "favicon.ico", "favicon-32.png", "icone-192.png",
  ...["mots", "cartes", "histoires", "coach", "questions", "feuilleton", "oral", "sons", "voix", "laine", "pratique", "recits", "roles", "app"].map((f) => `${f}.js`),
  ...[300, 400, 600].map((g) => `livvic-latin-${g}-normal.woff2`)];
self.addEventListener("install", (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FICHIERS)).then(() => self.skipWaiting())));
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x.startsWith("voix-de-laine") && x !== CACHE).map((x) => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then((r) => { if (r.ok) { const copie = r.clone(); e.waitUntil(caches.open(CACHE).then((c) => c.put(e.request, copie))); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true }).then((r) => r || Response.error())));
});
