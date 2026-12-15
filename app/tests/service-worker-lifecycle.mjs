import assert from "node:assert/strict";
import {createServer} from "node:http";
import {readFile} from "node:fs/promises";
import {chromium} from "playwright";

const workerTemplate = await readFile(new URL("../../dist/sw.js", import.meta.url), "utf8");
assert.ok(!workerTemplate.includes("skipWaiting"), "new workers must wait while clients of the active version remain open");

function replaceDeclaration(source, prefix, declaration, terminator = ";") {
  const start = source.indexOf(prefix);
  if (start < 0) throw new Error(`Missing worker declaration: ${prefix}`);
  const end = source.indexOf(terminator, start);
  if (end < 0) throw new Error(`Unterminated worker declaration: ${prefix}`);
  return source.slice(0, start) + declaration + source.slice(end + terminator.length);
}

function workerFor(cacheName, urls) {
  let source = replaceDeclaration(
    workerTemplate,
    "const CACHE_NAME = ",
    `const CACHE_NAME = ${JSON.stringify(cacheName)};`
  );
  source = replaceDeclaration(
    source,
    "const PRECACHE_URLS = ",
    `const PRECACHE_URLS = ${JSON.stringify(urls)};`,
    "];"
  );
  assert.ok(source.includes(`const CACHE_NAME = ${JSON.stringify(cacheName)};`));
  const declarationStart = source.indexOf("const PRECACHE_URLS = ");
  const declarationEnd = source.indexOf(";", declarationStart);
  assert.deepEqual(
    JSON.parse(source.slice(source.indexOf("=", declarationStart) + 1, declarationEnd).trim()),
    urls
  );
  return source;
}
const scripts = new Map([
  ["/app/sw-v1.js", workerFor("labverse-shell-v1", ["./", "./index.html", "./assets/old-lazy.js"])],
  ["/app/sw-failed.js", workerFor("labverse-shell-failed", ["./", "./index.html", "./__fail-precache__.js"])],
  ["/app/sw-v2.js", workerFor("labverse-shell-v2", ["./", "./index.html", "./assets/new-lazy.js"])]
]);

const server = createServer((request, response) => {
  const pathname = new URL(request.url ?? "/", "http://127.0.0.1").pathname;
  response.setHeader("Cache-Control", "no-store");
  if (scripts.has(pathname)) {
    response.writeHead(200, {"Content-Type":"text/javascript; charset=utf-8"});
    response.end(scripts.get(pathname));
    return;
  }
  if (pathname === "/app/__fail-precache__.js") {
    response.writeHead(404, {"Content-Type":"text/plain; charset=utf-8"});
    response.end("deliberate precache failure");
    return;
  }
  if (pathname === "/app/assets/old-lazy.js" || pathname === "/app/assets/new-lazy.js") {
    response.writeHead(200, {"Content-Type":"text/javascript; charset=utf-8"});
    response.end(pathname.endsWith("old-lazy.js") ? "old-lazy-chunk-v1" : "new-lazy-chunk-v2");
    return;
  }
  if (pathname === "/app/" || pathname === "/app/index.html" || pathname === "/monitor") {
    response.writeHead(200, {"Content-Type":"text/html; charset=utf-8"});
    response.end("<!doctype html><html><head><title>SW lifecycle fixture</title></head><body>LabVerse worker lifecycle fixture</body></html>");
    return;
  }
  response.writeHead(200, {"Content-Type":"text/plain; charset=utf-8"});
  response.end("fixture");
});

await new Promise((resolve, reject) => {
  server.once("error", reject);
  server.listen(0, "127.0.0.1", resolve);
});
const address = server.address();
assert.ok(address && typeof address === "object");
const origin = `http://127.0.0.1:${address.port}`;
const browser = await chromium.launch({headless:true});
const context = await browser.newContext();
let page;
try {
  page = await context.newPage();
  await page.goto(origin + "/app/", {waitUntil:"domcontentloaded"});

  await page.evaluate(async () => {
    await navigator.serviceWorker.register("/app/sw-v1.js", {scope:"/app/"});
    await navigator.serviceWorker.ready;
  });
  await page.waitForFunction(() =>
    navigator.serviceWorker.controller?.scriptURL.endsWith("/app/sw-v1.js")
  );

  const initialCache = await page.evaluate(async () => {
    const cache = await caches.open("labverse-shell-v1");
    const response = await cache.match("/app/assets/old-lazy.js");
    return {active: (await navigator.serviceWorker.getRegistration("/app/"))?.active?.scriptURL, oldChunk: response ? await response.text() : null};
  });
  assert.ok(initialCache.active?.endsWith("/app/sw-v1.js"), "v1 must be the active worker before updates");
  assert.equal(initialCache.oldChunk, "old-lazy-chunk-v1", "the old worker must have its hashed lazy chunk cached");

  // A failed precache must reject installation, keep v1 active, and remove
  // the incomplete v3 cache instead of displacing the last working version.
  const failedUpdate = await page.evaluate(async () => {
    const registration = await navigator.serviceWorker.getRegistration("/app/");
    const expectedScript = new URL("/app/sw-failed.js", location.href).href;
    const statePromise = new Promise((resolve, reject) => {
      const timeout = setTimeout(() => reject(new Error("failed update never reached redundant state")), 15000);
      registration.addEventListener("updatefound", () => {
        const worker = registration.installing;
        if (!worker || worker.scriptURL !== expectedScript) {
          clearTimeout(timeout);
          reject(new Error("updatefound did not expose the expected failed worker"));
          return;
        }
        const inspect = () => {
          if (worker.state === "redundant") {
            clearTimeout(timeout);
            resolve(worker.state);
          }
        };
        worker.addEventListener("statechange", inspect);
        inspect();
      }, {once:true});
    });
    await navigator.serviceWorker.register("/app/sw-failed.js", {scope:"/app/"});
    const state = await statePromise;
    return {
      state,
      active: registration.active?.scriptURL ?? null,
      waiting: registration.waiting?.scriptURL ?? null,
      cacheNames: await caches.keys()
    };
  });
  assert.equal(failedUpdate.state, "redundant", "the worker with a failed precache must become redundant");
  assert.ok(failedUpdate.active?.endsWith("/app/sw-v1.js"), "failed precache must leave the current worker active");
  assert.equal(failedUpdate.waiting, null, "failed precache must not leave a waiting worker");
  assert.ok(failedUpdate.cacheNames.includes("labverse-shell-v1"), "the previous cache must survive a failed update");
  assert.ok(!failedUpdate.cacheNames.includes("labverse-shell-failed"), "the incomplete cache must be deleted after precache failure");

  // While v2 waits for existing clients, an old open tab remains controlled
  // by v1 and can still import its old content-hashed chunk while offline.
  const successfulUpdate = await page.evaluate(async () => {
    const registration = await navigator.serviceWorker.getRegistration("/app/");
    const expectedScript = new URL("/app/sw-v2.js", location.href).href;
    const statePromise = new Promise((resolve, reject) => {
      const timeout = setTimeout(() => reject(new Error("v2 update never reached installed state")), 15000);
      registration.addEventListener("updatefound", () => {
        const worker = registration.installing;
        if (!worker || worker.scriptURL !== expectedScript) {
          clearTimeout(timeout);
          reject(new Error("updatefound did not expose the expected v2 worker"));
          return;
        }
        const inspect = () => {
          if (["installed", "activated"].includes(worker.state)) {
            clearTimeout(timeout);
            resolve(worker.state);
          } else if (worker.state === "redundant") {
            clearTimeout(timeout);
            reject(new Error("v2 update became redundant before installation"));
          }
        };
        worker.addEventListener("statechange", inspect);
        inspect();
      }, {once:true});
    });
    await navigator.serviceWorker.register("/app/sw-v2.js", {scope:"/app/"});
    const state = await statePromise;
    return {
      state,
      active: registration.active?.scriptURL ?? null,
      waiting: registration.waiting?.scriptURL ?? null,
      cacheNames: await caches.keys()
    };
  });
  assert.equal(successfulUpdate.state, "installed", "v2 must wait in the installed state while the v1 page remains open");
  assert.ok(successfulUpdate.active?.endsWith("/app/sw-v1.js"), "v1 must remain active for already-open tabs");
  assert.ok(successfulUpdate.waiting?.endsWith("/app/sw-v2.js"), "v2 must be waiting rather than taking over open tabs");
  assert.ok(successfulUpdate.cacheNames.includes("labverse-shell-v1"), "the v1 cache must remain available while v2 waits");

  await context.setOffline(true);
  const oldChunkWhileWaiting = await page.evaluate(async () => {
    const response = await fetch("/app/assets/old-lazy.js");
    return {status:response.status, body:await response.text(), controller:navigator.serviceWorker.controller?.scriptURL ?? null};
  });
  assert.equal(oldChunkWhileWaiting.status, 200, "an already-open v1 tab must still load its old lazy chunk offline");
  assert.equal(oldChunkWhileWaiting.body, "old-lazy-chunk-v1");
  assert.ok(oldChunkWhileWaiting.controller?.endsWith("/app/sw-v1.js"), "the open tab must remain controlled by v1 while v2 waits");
  await context.setOffline(false);

  // Once the last v1-controlled page closes, the browser may activate v2 and
  // remove v1's cache. A fresh page must then be controlled by v2.
  await page.close();
  const monitor = await context.newPage();
  await monitor.goto(origin + "/monitor", {waitUntil:"domcontentloaded"});
  const activated = await monitor.evaluate(async () => {
    const registration = await navigator.serviceWorker.getRegistration(location.origin + "/app/");
    const deadline = Date.now() + 15000;
    let cacheNames = await caches.keys();
    while (Date.now() < deadline) {
      cacheNames = await caches.keys();
      const active = registration?.active?.scriptURL ?? null;
      if (
        active?.endsWith("/app/sw-v2.js")
        && cacheNames.includes("labverse-shell-v2")
        && !cacheNames.includes("labverse-shell-v1")
      ) {
        return {active, cacheNames, cacheCleanupConfirmed:true};
      }
      await new Promise(resolve => setTimeout(resolve, 50));
    }
    return {
      active:registration?.active?.scriptURL ?? null,
      cacheNames:await caches.keys(),
      cacheCleanupConfirmed:false
    };
  });
  assert.ok(activated.cacheCleanupConfirmed, `v2 activation/cache cleanup did not finish: ${JSON.stringify(activated)}`);
  assert.ok(activated.active?.endsWith("/app/sw-v2.js"), "v2 must become active after old clients close");
  assert.ok(activated.cacheNames.includes("labverse-shell-v2"), "the activated v2 cache must remain");
  assert.ok(!activated.cacheNames.includes("labverse-shell-v1"), `old version cache must be removed after activation: ${JSON.stringify(activated.cacheNames)}`);
  await monitor.close();

  page = await context.newPage();
  await page.goto(origin + "/app/", {waitUntil:"domcontentloaded"});
  await page.waitForFunction(() =>
    navigator.serviceWorker.controller?.scriptURL.endsWith("/app/sw-v2.js")
  );
  await context.setOffline(true);
  const newChunk = await page.evaluate(async () => {
    const response = await fetch("/app/assets/new-lazy.js");
    return {status:response.status, body:await response.text()};
  });
  assert.equal(newChunk.status, 200, "the current lazy chunk must remain available offline after update");
  assert.equal(newChunk.body, "new-lazy-chunk-v2");
  console.log("Service-worker lifecycle: failed-precache rollback, old-tab lazy-chunk continuity, deferred activation and post-activation cache cleanup PASS.");
} finally {
  await context.setOffline(false).catch(() => {});
  await browser.close();
  await new Promise(resolve => server.close(resolve));
}
