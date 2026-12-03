'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"version.json": "8f233f1fc61f0ba929ad807f34dd32ea",
"privacy.html": "9e7d91b9ab077b0311c50f32b0184948",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"assets/shaders/stretch_effect.frag": "40d68efbbf360632f614c731219e95f0",
"assets/assets/audio/unit_week_month_season/tuesday.mp3": "f4415fbd09bb7a380770a20b3ba30cb0",
"assets/assets/audio/unit_week_month_season/february.mp3": "1d049ed1124fd60a3929ae11189d57ea",
"assets/assets/audio/unit_week_month_season/june.mp3": "d8e828365add29c1a3d8a4592f16caf8",
"assets/assets/audio/unit_week_month_season/friday.mp3": "d6055d6f958866a86373f9530db59bd5",
"assets/assets/audio/unit_week_month_season/april.mp3": "94fe1a642ed7335ecb2a9f81323f45c3",
"assets/assets/audio/unit_week_month_season/september.mp3": "fa4af7b57122a22bf7d5848a5fb02b8e",
"assets/assets/audio/unit_week_month_season/october.mp3": "37884e92340a5163dd0b86ae38cb0b27",
"assets/assets/audio/unit_week_month_season/spring.mp3": "e6422add44f0898298d4230206d24cc7",
"assets/assets/audio/unit_week_month_season/august.mp3": "fd5855d19211c9169bd4a1c228fe928c",
"assets/assets/audio/unit_week_month_season/sunday.mp3": "05ccd0e1700fea96e885d4e9aff603de",
"assets/assets/audio/unit_week_month_season/autumn.mp3": "14016d6f0283bf802943214f30ce8bcb",
"assets/assets/audio/unit_week_month_season/march.mp3": "27b95387eda376512e7621af09f3d337",
"assets/assets/audio/unit_week_month_season/summer.mp3": "5355a22d5d023c7c8e8a7510e55c69b5",
"assets/assets/audio/unit_week_month_season/november.mp3": "5c24e65e2d6684677c9d358d40d15baa",
"assets/assets/audio/unit_week_month_season/january.mp3": "c190124b01c8cfed50e90d4f9d8ea319",
"assets/assets/audio/unit_week_month_season/wednesday.mp3": "cecd855efe84a2343560564bd55795d9",
"assets/assets/audio/unit_week_month_season/monday.mp3": "91a99659f4d43f9c60ce01c72c605fdd",
"assets/assets/audio/unit_week_month_season/thursday.mp3": "02f2e412f552bf92b9d2c6eb7f8f710a",
"assets/assets/audio/unit_week_month_season/july.mp3": "3ca7beac36c44309033b41e9c69aa06f",
"assets/assets/audio/unit_week_month_season/may.mp3": "0c19667a1e8a5f43897899265fedcad4",
"assets/assets/audio/unit_week_month_season/winter.mp3": "68f2daa79d2792ed881f3c0d31c78d51",
"assets/assets/audio/unit_week_month_season/december.mp3": "22b397f2732af179ed0c79726434edac",
"assets/assets/audio/unit_week_month_season/saturday.mp3": "35969e215d6bfae87cad5e6657d340a0",
"assets/assets/sounds/correct.mp3": "8fcbe0cb25d1ac84cc3c880d9600cc0d",
"assets/assets/sounds/wrong.mp3": "51b21b37fa10cc7b69beefa2e0ae7437",
"assets/fonts/MaterialIcons-Regular.otf": "1c06e9a3ba3ac1aa51548dba9e570b16",
"assets/AssetManifest.bin.json": "fc28e1ebf1ca36bd258db489a4ec92ee",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
"assets/FontManifest.json": "dc3d03800ccca4601324923c0b1d6d57",
"assets/AssetManifest.bin": "cc809d3b4ab8af0dfac67ee588c69349",
"assets/NOTICES": "fb60fa61cbcc2ab967b1928cffa0171b",
"flutter.js": "24bc71911b75b5f8135c949e27a2984e",
"main.dart.js": "1f70cbd2088f9e1fdb396b4439126dde",
"index.html": "f7a4e39240dab40e7213b3d34117bd11",
"/": "f7a4e39240dab40e7213b3d34117bd11",
"icons/Icon-maskable-192.png": "10c39d7c2f3b3a86efcbf2989ce84259",
"icons/Icon-192.png": "10c39d7c2f3b3a86efcbf2989ce84259",
"icons/Icon-maskable-512.png": "05d70f1360903768ebf041c5126f8ea4",
"icons/Icon-512.png": "05d70f1360903768ebf041c5126f8ea4",
"favicon.png": "2f0b12c75f2f0fa2d7b5543ef0303802",
"flutter_bootstrap.js": "23c7117c3611cc52b8deaa79c704dbc1",
"canvaskit/skwasm_heavy.js": "740d43a6b8240ef9e23eed8c48840da4",
"canvaskit/canvaskit.js.symbols": "a3c9f77715b642d0437d9c275caba91e",
"canvaskit/canvaskit.wasm": "9b6a7830bf26959b200594729d73538e",
"canvaskit/skwasm.js.symbols": "3a4aadf4e8141f284bd524976b1d6bdc",
"canvaskit/skwasm.wasm": "7e5f3afdd3b0747a1fd4517cea239898",
"canvaskit/skwasm.js": "8060d46e9a4901ca9991edd3a26be4f0",
"canvaskit/skwasm_heavy.wasm": "b0be7910760d205ea4e011458df6ee01",
"canvaskit/skwasm_heavy.js.symbols": "0755b4fb399918388d71b59ad390b055",
"canvaskit/chromium/canvaskit.js.symbols": "e2d09f0e434bc118bf67dae526737d07",
"canvaskit/chromium/canvaskit.wasm": "a726e3f75a84fcdf495a15817c63a35d",
"canvaskit/chromium/canvaskit.js": "a80c765aaa8af8645c9fb1aae53f9abf",
"canvaskit/canvaskit.js": "8331fe38e66b3a898c4f37648aaf7ee2",
"support.html": "eb497476a94981e656b5aed197ac0154",
"manifest.json": "a81436d5fd971701a153412264391a31"};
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
