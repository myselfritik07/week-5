const CACHE_NAME = 'ae-static-v1'
const ASSETS = [
  '/',
  '/index.html',
]

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  )
})

self.addEventListener('fetch', (e) => {
  const req = e.request
  if (req.method !== 'GET') return

  e.respondWith(
    caches.match(req).then((cached) => cached || fetch(req).then((res) => {
      const resClone = res.clone()
      caches.open(CACHE_NAME).then((cache) => cache.put(req, resClone))
      return res
    })).catch(() => caches.match('/index.html'))
  )
})
