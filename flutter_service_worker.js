'use strict';
const MANIFEST = 'fissa-web-1.0.23-38-r2-manifest';
const TEMP = 'fissa-web-1.0.23-38-r2-temp';
const CACHE_NAME = 'fissa-web-1.0.23-38-r2-cache';

const RESOURCES = {"_redirects": "5f52dbefcf63c9f677ace09fcf8bc7d8",
"assets/AssetManifest.bin": "26edecfe6778bb54e96a885cadbf375a",
"assets/AssetManifest.bin.json": "4cb4f317b5cc436f32274ce7d5334c81",
"assets/AssetManifest.json": "6bdf45dc5e66d1294f30bfb76a0213fb",
"assets/FontManifest.json": "cf9e855be2a0fd1566eafa3fafd5bd55",
"assets/NOTICES": "5155e77f5cab0fd1d24162c67ae46a9b",
"assets/assets/fonts/IBMPlexSansArabic-Bold.ttf": "2e56c2f3563a1cd2b4264ecfca7d4f5a",
"assets/assets/fonts/IBMPlexSansArabic-Medium.ttf": "8ec2dc1fde6b217025b23890422f1e70",
"assets/assets/fonts/IBMPlexSansArabic-Regular.ttf": "f36223390481fdcdd0f763436b39c63a",
"assets/assets/fonts/IBMPlexSansArabic-SemiBold.ttf": "ab61f0dde312b4f0b8b11ada99026373",
"assets/assets/icons/avatar_female.png": "9f675221fbf989c93aad537368e844e2",
"assets/assets/icons/avatar_male.png": "148b804ea91c622e747653d589a7a2e2",
"assets/assets/icons/clock_history.png": "5eb2a940e2eddbff4282a893c26e8565",
"assets/assets/icons/food_delivery.png": "8edd92d5d1fbcb48fb14fcb7716b123b",
"assets/assets/icons/hub_marker.png": "d7b8648f5c50cd2c70c248bcc0a4dd64",
"assets/assets/icons/nav_home.png": "d988d3bf7319184493fadba7d371fb79",
"assets/assets/icons/nav_offers.png": "5bbbe1b38c4f30c2e125f74b3a0cdd3b",
"assets/assets/icons/nav_orders.png": "fc48c8b772ff01adf5b639bf0d20250c",
"assets/assets/icons/nav_profile.png": "6592d3efcc4a0f6253447f79eaecf526",
"assets/assets/icons/nav_wallet.png": "e63f63f1149ec322e877cd5a6e303b89",
"assets/assets/icons/notification.png": "b9d774486548f112a4d6953d2647cb7a",
"assets/assets/icons/office_marker.png": "6675ed35c04026b5a262b4554bee812c",
"assets/assets/icons/qadhyan.png": "509d634324615be101d5cf179056553e",
"assets/assets/icons/receive_parcel.png": "6cf72f13ab3aa833ba758579c739a270",
"assets/assets/icons/rides.png": "ff186f3945f319164efbc3d14f0bc2d7",
"assets/assets/icons/search.png": "30f9a78c8b9dadf4b3fd7bbcb0d8b90b",
"assets/assets/icons/send_parcel.png": "ffd4237dfb271e1705edc21d8d61cb1c",
"assets/assets/icons/settings.png": "7fc9944592c56123ca1f92ab3ae6ea40",
"assets/assets/icons/shopping.png": "e1a51053d0cacf91134e6222f5588316",
"assets/assets/icons/star_rating.png": "a87e71d8ddb6ddb4fed96023ca3853ed",
"assets/assets/icons/support.png": "d06910c6b321363f1443a65517ba5caf",
"assets/assets/icons/user_pin.png": "43ff644a2080552b8e3eb3d384356136",
"assets/assets/images/bolt_logo.png": "ab0964fd9bd64b60d6bad0ceaf3fe3ef",
"assets/fonts/MaterialIcons-Regular.otf": "3b0f54e3f5614c6748a46d1f4cc35399",
"assets/packages/flutter_map/lib/assets/flutter_map_logo.png": "208d63cc917af9713fc9572bd5c09362",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"canvaskit/canvaskit.js": "26eef3024dbc64886b7f48e1b6fb05cf",
"canvaskit/canvaskit.js.symbols": "efc2cd87d1ff6c586b7d4c7083063a40",
"canvaskit/canvaskit.wasm": "e7602c687313cfac5f495c5eac2fb324",
"canvaskit/chromium/canvaskit.js": "b7ba6d908089f706772b2007c37e6da4",
"canvaskit/chromium/canvaskit.js.symbols": "e115ddcfad5f5b98a90e389433606502",
"canvaskit/chromium/canvaskit.wasm": "ea5ab288728f7200f398f60089048b48",
"canvaskit/skwasm.js": "ac0f73826b925320a1e9b0d3fd7da61c",
"canvaskit/skwasm.js.symbols": "96263e00e3c9bd9cd878ead867c04f3c",
"canvaskit/skwasm.wasm": "828c26a0b1cc8eb1adacbdd0c5e8bcfa",
"canvaskit/skwasm.worker.js": "89990e8c92bcb123999aa81f7e203b1c",
"favicon.png": "695676f3af06c3f732de25ed2be6ed8b",
"flutter.js": "4b2350e14c6650ba82871f60906437ea",
"flutter_bootstrap.js": "26ca9a64d29fd1eb2fa0e2650dcc92d7",
"icons/Icon-192.png": "fbdef0563e48f3f40694e66fecaa4453",
"icons/Icon-512.png": "69239bde6317a1204f36f18a147cc74e",
"icons/Icon-maskable-192.png": "f9bf7f7db8369901ba47b20566e83bb0",
"icons/Icon-maskable-512.png": "5d52bdbbb5ffbb186dc37f7381c2d2a5",
"index.html": "0d1ad5a99f0c33d4f39e3a65a10632ca",
"/": "0d1ad5a99f0c33d4f39e3a65a10632ca",
"main.dart.js": "e644c644876ca6cd8e7098325812e983",
"manifest.json": "97335298c7858d5a22ba8c3007255a61",
"version.json": "b444400439ba74153a6f0fc418d8ff4f"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
// [fissa] purge-old-caches
      // كاشات flutter القديمة (بلا وسم) تتنحّى باش ما تبقاش صفحة قديمة محبوسة.
      try {
        var oldNames = await caches.keys();
        for (var oi = 0; oi < oldNames.length; oi++) {
          var on = oldNames[oi];
          if ((on === 'flutter-app-cache' || on === 'flutter-temp-cache' || on === 'flutter-app-manifest') && on !== CACHE_NAME && on !== TEMP && on !== MANIFEST) {
            await caches.delete(on);
          }
        }
      } catch (e) {}
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
