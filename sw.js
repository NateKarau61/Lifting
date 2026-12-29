// Network first, saved copy when offline
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request, {cache: 'no-cache'}).then(res => {
      const copy = res.clone();
      if (res.ok) caches.open('lifts').then(c => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match(e.request))
  );
});
