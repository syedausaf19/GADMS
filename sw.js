// GADMS service worker v14: network-first, cache only offline fallback.
const CACHE = "gadms-v14";
self.addEventListener("install", (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(["/","/index.html","/dashboard.html","/projects.html","/play.html","/apps.html","/builder.html","/publishing.html","/monetisation.html","/licence.html","/characters.html","/graphics.html","/collab.html","/gadms-ui.css?v=gadms14","/gadms-ui.js?v=gadms14","/gadms-v8.js?v=gadms14","/gadms.js?v=gadms14","/lang.js?v=gadms14","/manifest.json","/icon-gadms-192.png","/icon-gadms-512.png","/favicon.ico"]).catch(() => {})).then(() => self.skipWaiting())); });
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((keys) => { const hadOld = keys.some((k) => k !== CACHE); return Promise.all(keys.map((k) => caches.delete(k))).then(() => self.clients.claim()).then(() => { if (hadOld) return self.clients.matchAll({type:"window"}).then((cs) => cs.forEach((c) => c.navigate(c.url))); }); }));
});
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== self.location.origin) return;
  e.respondWith(fetch(e.request).then((r) => { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)).catch(() => {}); return r; }).catch(() => caches.match(e.request)));
});
