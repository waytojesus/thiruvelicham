const CACHE_NAME = "thiruvelicham-v4";

const APP_FILES = [
    "./",
    "./index.html",
    "./style.css",
    "./app.js",
    "./manifest.json",

    "./icons/icon-180.png",
    "./icons/icon-192.png",
    "./icons/icon-512.png",

    "./fonts/Manjari-Regular.ttf",
    "./fonts/Manjari-Bold.ttf",

    "./images/infant-jesus.webp",
    "./images/nativity/nativity-base.webp",
    "./images/nativity/christmas-card.webp",

    "./audio/christmas-music.mp3",

    ...Array.from({ length: 24 }, (_, i) =>
        "./images/nativity/gifts/day-" +
        String(i + 1).padStart(2, "0") + ".webp"
    ),

    ...Array.from({ length: 25 }, (_, i) =>
        "./audio/prayer-" +
        String(i + 1).padStart(2, "0") + ".mp3"
    )
];

self.addEventListener("install", event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(APP_FILES))
            .then(() => self.skipWaiting())
    );
});

self.addEventListener("activate", event => {
    event.waitUntil(
        caches.keys()
            .then(keys => Promise.all(
                keys
                    .filter(key =>
                        key.startsWith("thiruvelicham-") &&
                        key !== CACHE_NAME
                    )
                    .map(key => caches.delete(key))
            ))
            .then(() => self.clients.claim())
    );
});

self.addEventListener("fetch", event => {
    const request = event.request;

    if (
        request.method !== "GET" ||
        new URL(request.url).origin !== self.location.origin
    ) {
        return;
    }

    event.respondWith((async () => {
        const cache = await caches.open(CACHE_NAME);

        const cached = await cache.match(request, {
            ignoreSearch: true
        });

        if (cached) {
            const range = request.headers.get("range");

            if (range) {
                const match = /^bytes=(\d*)-(\d*)$/.exec(range);

                if (match) {
                    const data = await cached.arrayBuffer();
                    const size = data.byteLength;

                    const start = match[1]
                        ? Number(match[1])
                        : Math.max(0, size - Number(match[2]));

                    const end = match[1] && match[2]
                        ? Math.min(Number(match[2]), size - 1)
                        : size - 1;

                    if (start >= size || start > end) {
                        return new Response(null, {
                            status: 416,
                            headers: {
                                "Content-Range": `bytes */${size}`
                            }
                        });
                    }

                    return new Response(
                        data.slice(start, end + 1),
                        {
                            status: 206,
                            headers: {
                                "Content-Type":
                                    cached.headers.get("Content-Type") ||
                                    "audio/mpeg",
                                "Content-Range":
                                    `bytes ${start}-${end}/${size}`,
                                "Content-Length":
                                    String(end - start + 1),
                                "Accept-Ranges": "bytes"
                            }
                        }
                    );
                }
            }

            return cached;
        }

        try {
            return await fetch(request);
        } catch (error) {
            if (request.mode === "navigate") {
                const page = await cache.match("./index.html");
                if (page) return page;
            }

            return Response.error();
        }
    })());
});
