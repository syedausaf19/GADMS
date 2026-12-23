// GADMS service worker v43: versioned static assets (js/css with ?v=, images,
// fonts) cache-first so repeat browsing does not wait on the network; HTML and
// everything else network-first with cache fallback. Old caches are deleted on
// activate and open pages reload once so the new version is what the customer sees.
const CACHE = "gadms-v43";
self.addEventListener("install", (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(["/","/index.html","/dashboard.html","/projects.html","/play.html","/maker.html","/designer.html","/apps.html","/builder.html","/publishing.html","/monetisation.html","/licence.html","/characters.html","/graphics.html","/collab.html","/gadms-ui.css?v=gadms43","/gadms-ui.js?v=gadms43","/gadms-v8.js?v=gadms43","/gadms.js?v=gadms43","/gadms-depth.js?v=gadms43","/gadms-top5.js?v=gadms43","/audit-fix.css?v=gadms43","/gadms-v27.css?v=gadms43","/gadms-v27.js?v=gadms43","/owner-theme.js?v=gadms43","/micro-fix.js?v=gadms43","/gadms-v7.js?v=gadms43","/lang.js?v=gadms43","/gadms-v41.js?v=gadms43","/manifest.json","/icon-gadms-192.png","/icon-gadms-512.png","/favicon.ico"]).catch(() => {})).then(() => self.skipWaiting())); });
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((keys) => {
    const hadOld = keys.some((k) => k !== CACHE);
    return Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
      .then(() => self.clients.claim())
      .then(() => { if (hadOld) return self.clients.matchAll({ type: "window" })
        .then((cs) => cs.forEach((c) => c.navigate(c.url))); });
  }));
});
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== self.location.origin) return;
  const isStatic = url.pathname !== "/sw.js" &&
    (/\.(png|jpg|jpeg|gif|svg|webp|ico|woff2?)$/.test(url.pathname) ||
     (/\.(js|css)$/.test(url.pathname) && /[?&]v=/.test(url.search)));
  if (isStatic) {
    e.respondWith(caches.open(CACHE).then((cache) =>
      cache.match(e.request).then((hit) => hit || fetch(e.request).then((res) => {
        if (res.ok) cache.put(e.request, res.clone());
        return res;
      }))));
    return;
  }
  e.respondWith(fetch(e.request).then((res) => {
    if (res.ok) { const copy = res.clone();
      caches.open(CACHE).then((cache) => cache.put(e.request, copy)).catch(() => {}); }
    return res;
  }).catch(() => caches.match(e.request)));
});
