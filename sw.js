// Le nom du cache. Changer cette valeur déclenchera la mise à jour du service worker.
const CACHE_NAME = 'zero-net-calculator-v4';

// La liste des fichiers essentiels de l'application à mettre en cache lors de l'installation.
// Les ressources externes (CDN, images) seront mises en cache dynamiquement lors de leur première récupération.
const urlsToCache = [
  // Coquille de l'application
  '/',
  '/index.html',
  '/manifest.json',

  // Scripts de l'application
  '/index.tsx',
  '/App.tsx',
  '/types.ts',
  '/constants/tariffs.ts',
  '/services/feeCalculator.ts',
  '/components/CalculatorForm.tsx',
  '/components/ResultCard.tsx',
  '/components/SplashScreen.tsx',
  '/components/HistoryCard.tsx',
  '/utils/formatting.ts',

  // Les images et les dépendances externes seront mises en cache lors de la première utilisation
  // par le gestionnaire d'événements fetch.
];

// Événement d'installation : ouvre un cache et y ajoute les fichiers principaux de l'application.
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('Cache ouvert et mise en cache des ressources de base');
        return cache.addAll(urlsToCache);
      })
  );
});

// Événement de récupération (fetch) : sert les ressources depuis le cache en priorité (stratégie "cache-first").
// Si une ressource n'est pas dans le cache, elle est récupérée depuis le réseau,
// mise en cache pour les futures utilisations, puis retournée à l'application.
self.addEventListener('fetch', (event) => {
  // Nous ne mettons en cache que les requêtes GET.
  if (event.request.method !== 'GET') {
    return;
  }

  event.respondWith((async () => {
    // 1. Essayer de trouver la réponse dans le cache.
    const cachedResponse = await caches.match(event.request);
    if (cachedResponse) {
      return cachedResponse;
    }

    // 2. Si non trouvée, récupérer depuis le réseau.
    try {
      const networkResponse = await fetch(event.request);

      // Cloner la réponse car une réponse est un flux et ne peut être consommée qu'une seule fois.
      const responseToCache = networkResponse.clone();
      
      // Ouvrir le cache et y ajouter la nouvelle réponse.
      const cache = await caches.open(CACHE_NAME);
      await cache.put(event.request, responseToCache);
      
      // Retourner la réponse du réseau à l'application.
      return networkResponse;
    } catch (error) {
      // Gérer les erreurs de réseau (ex: mode hors ligne).
      console.error('[Service Worker] Échec de la récupération sur le réseau :', error);
      // L'erreur se propagera au navigateur, qui affichera la page d'erreur hors ligne par défaut.
      throw error;
    }
  })());
});


// Événement d'activation : nettoie les anciens caches inutilisés.
self.addEventListener('activate', (event) => {
  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            console.log('Suppression de l\'ancien cache :', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});
