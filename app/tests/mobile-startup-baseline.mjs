import assert from "node:assert/strict";
import {appendFile} from "node:fs/promises";
import {chromium} from "playwright";

const BASE_URL = process.env.LABVERSE_PREVIEW_URL ?? "http://127.0.0.1:4174/";
// Cold-start medians use five fresh contexts to reduce single-run timing noise.
const SAMPLE_COUNT = 5;
const MOBILE_PROFILE = {
  label: "synthetic Android-sized mobile profile (not a physical-device benchmark)",
  viewport: {width: 360, height: 800},
  deviceScaleFactor: 2.625,
  cpuThrottle: "4x",
  network: "Fast 3G preset: 150 ms latency, 1.6 Mbps down, 750 Kbps up",
  browserCache: "disabled for each cold-start sample"
};

function median(values) {
  const sorted = values.filter(Number.isFinite).sort((a, b) => a - b);
  if (!sorted.length) return null;
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[middle] : Math.round((sorted[middle - 1] + sorted[middle]) / 2);
}

function installPaintObservers() {
  window.__labversePaintMetrics = {fcpMs: null, lcpMs: null};
  try {
    const paintObserver = new PerformanceObserver(list => {
      for (const entry of list.getEntries()) {
        if (entry.name === "first-contentful-paint") {
          window.__labversePaintMetrics.fcpMs = entry.startTime;
        }
      }
    });
    paintObserver.observe({type: "paint", buffered: true});
  } catch {}
  try {
    const lcpObserver = new PerformanceObserver(list => {
      const entries = list.getEntries();
      const latest = entries[entries.length - 1];
      if (latest) window.__labversePaintMetrics.lcpMs = latest.startTime;
    });
    lcpObserver.observe({type: "largest-contentful-paint", buffered: true});
  } catch {}
}

async function createMobileSession(browser) {
  const context = await browser.newContext({
    viewport: MOBILE_PROFILE.viewport,
    screen: MOBILE_PROFILE.viewport,
    deviceScaleFactor: MOBILE_PROFILE.deviceScaleFactor,
    isMobile: true,
    hasTouch: true,
    userAgent: "Mozilla/5.0 (Linux; Android 12; Pixel 4a) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Mobile Safari/537.36"
  });
  const page = await context.newPage();
  const cdp = await context.newCDPSession(page);
  await cdp.send("Network.enable");
  await cdp.send("Emulation.setCPUThrottlingRate", {rate: 4});
  await cdp.send("Network.emulateNetworkConditions", {
    offline: false,
    latency: 150,
    downloadThroughput: 1600 * 1024 / 8,
    uploadThroughput: 750 * 1024 / 8,
    connectionType: "cellular3g"
  });
  await cdp.send("Network.setCacheDisabled", {cacheDisabled: true});
  await page.addInitScript(installPaintObservers);
  return {context, page};
}

async function captureMetrics(page, uiReadyMs) {
  const metrics = await page.evaluate(() => {
    const round = value => Number.isFinite(value) ? Math.round(value) : null;
    const precise = value => Number.isFinite(value) ? Number(value.toFixed(3)) : null;
    const elapsedBetweenMarks = (startName, endName) => {
      const start = performance.getEntriesByName(startName).slice(-1)[0]?.startTime;
      const end = performance.getEntriesByName(endName).slice(-1)[0]?.startTime;
      return Number.isFinite(start) && Number.isFinite(end) ? precise(end - start) : null;
    };
    const navigation = performance.getEntriesByType("navigation")[0];
    const resources = performance.getEntriesByType("resource");
    const javascript = resources.filter(item => /\.js(?:\?|$)/i.test(item.name));
    const stylesheets = resources.filter(item => /\.css(?:\?|$)/i.test(item.name));
    const bytes = items => items.reduce((sum, item) => sum + (item.encodedBodySize || 0), 0);
    return {
      responseStartMs: round(navigation?.responseStart),
      domInteractiveMs: round(navigation?.domInteractive),
      domContentLoadedMs: round(navigation?.domContentLoadedEventEnd),
      loadEventEndMs: round(navigation?.loadEventEnd),
      fcpMs: round(window.__labversePaintMetrics?.fcpMs),
      lcpMs: round(window.__labversePaintMetrics?.lcpMs),
      jsResourceCount: javascript.length,
      jsEncodedBytes: bytes(javascript),
      cssResourceCount: stylesheets.length,
      cssEncodedBytes: bytes(stylesheets),
      appModuleEvaluationMs: elapsedBetweenMarks("labverse:AppModuleEvaluation:start", "labverse:AppModuleEvaluation:end"),
      cabinetDisplayOrderInitMs: elapsedBetweenMarks("labverse:Stockroom.CabinetDisplayOrderInit:start", "labverse:Stockroom.CabinetDisplayOrderInit:end")
    };
  });
  return {...metrics, uiReadyMs};
}

function summarize(samples) {
  const keys = [
    "uiReadyMs", "responseStartMs", "domInteractiveMs", "domContentLoadedMs",
    "loadEventEndMs", "fcpMs", "lcpMs", "jsResourceCount", "jsEncodedBytes",
    "cssResourceCount", "cssEncodedBytes", "appModuleEvaluationMs", "cabinetDisplayOrderInitMs"
  ];
  return Object.fromEntries(keys.map(key => [key, median(samples.map(sample => sample[key]))]));
}

async function main() {
  const browser = await chromium.launch({headless: true});
  const coldSamples = [];
  const coldStartUrl = new URL(BASE_URL);
  coldStartUrl.searchParams.set("labverse-module-init-profile", "1");
  let offlineResume;
  try {
    for (let index = 0; index < SAMPLE_COUNT; index += 1) {
      const {context, page} = await createMobileSession(browser);
      try {
        const startedAt = Date.now();
        const response = await page.goto(coldStartUrl.href, {waitUntil: "load", timeout: 90000});
        assert.equal(response?.status(), 200, "cold mobile preview must return HTTP 200");
        await page.locator(".hero-row h1").waitFor({timeout: 30000});
        await page.waitForTimeout(200);
        const sample = await captureMetrics(page, Date.now() - startedAt);
        assert.ok(Number.isFinite(sample.appModuleEvaluationMs),
          "cold-start sample must capture App.tsx module-body evaluation");
        assert.ok(Number.isFinite(sample.cabinetDisplayOrderInitMs),
          "cold-start sample must capture cabinet display-order initialization");
        assert.ok(sample.cabinetDisplayOrderInitMs <= sample.appModuleEvaluationMs,
          "cabinet display-order initialization must be contained within App.tsx module-body evaluation");
        coldSamples.push(sample);
      } finally {
        await context.close();
      }
    }

    // Warm the production app and its service-worker cache, then measure a
    // fresh offline navigation on the same mobile-emulated tab/profile.
    const {context, page} = await createMobileSession(browser);
    try {
      const warmStartedAt = Date.now();
      const warmResponse = await page.goto(BASE_URL, {waitUntil: "load", timeout: 90000});
      assert.equal(warmResponse?.status(), 200, "online warm-up must return HTTP 200");
      await page.locator(".hero-row h1").waitFor({timeout: 30000});
      await page.evaluate(async () => { await navigator.serviceWorker.ready; });
      await page.reload({waitUntil: "load"});
      await page.waitForFunction(() => Boolean(navigator.serviceWorker.controller), null, {timeout: 30000});

      const cacheState = await page.evaluate(async () => {
        const names = await caches.keys();
        const shellName = names.find(name => name.startsWith("labverse-shell-"));
        if (!shellName) return {shellName: null, entryCount: 0, javascriptCount: 0};
        const cache = await caches.open(shellName);
        const requests = await cache.keys();
        return {
          shellName,
          entryCount: requests.length,
          javascriptCount: requests.filter(request => /\.js(?:\?|$)/i.test(request.url)).length
        };
      });
      assert.ok(cacheState.shellName, "offline-resume measurement requires an installed app-shell cache");
      assert.ok(cacheState.javascriptCount > 0, "offline-resume measurement requires cached JavaScript");

      const offlineUrl = new URL(BASE_URL);
      offlineUrl.searchParams.set("mobile-offline-resume-baseline", "1");
      offlineUrl.searchParams.set("labverse-module-init-profile", "1");
      await context.setOffline(true);
      const resumeStartedAt = Date.now();
      const offlineResponse = await page.goto(offlineUrl.href, {waitUntil: "domcontentloaded", timeout: 30000});
      assert.equal(offlineResponse?.status(), 200, "offline resume navigation must use the cached app shell");
      await page.locator(".hero-row h1").waitFor({timeout: 30000});
      await page.locator(".offline-notice").waitFor({timeout: 10000});
      await page.waitForTimeout(200);
      offlineResume = {
        ...(await captureMetrics(page, Date.now() - resumeStartedAt)),
        responseStatus: offlineResponse.status(),
        cacheEntryCount: cacheState.entryCount,
        cachedJavaScriptCount: cacheState.javascriptCount,
        onlineWarmupMs: Date.now() - warmStartedAt,
        interpretation: "offline browser navigation/reopen; not a native Android background-process resume"
      };
    } finally {
      await context.close();
    }
  } finally {
    await browser.close();
  }

  const report = {
    schemaVersion: 1,
    measurementOnly: true,
    measuredAtUtc: new Date().toISOString(),
    profile: MOBILE_PROFILE,
    coldStart: {
      sampleCount: coldSamples.length,
      median: summarize(coldSamples),
      samples: coldSamples
    },
    offlineResume
  };
  const json = JSON.stringify(report);
  console.log("LABVERSE_MOBILE_STARTUP_BASELINE=" + json);
  console.log("Measurement-only baseline completed. No performance thresholds or budgets were applied.");

  if (process.env.GITHUB_STEP_SUMMARY) {
    const cold = report.coldStart.median;
    const rows = [
      "## LabVerse synthetic mobile startup baseline",
      "",
      "Profile: 360×800 viewport, DPR 2.625, 4× CPU throttling, Fast 3G (150 ms / 1.6 Mbps down / 750 Kbps up).",
      "",
      "| Metric | Cold-start median (" + SAMPLE_COUNT + " samples) | Offline resume |",
      "|---|---:|---:|",
      "| App UI ready | " + cold.uiReadyMs + " ms | " + offlineResume.uiReadyMs + " ms |",
      "| First Contentful Paint | " + cold.fcpMs + " ms | " + offlineResume.fcpMs + " ms |",
      "| Largest Contentful Paint | " + cold.lcpMs + " ms | " + offlineResume.lcpMs + " ms |",
      "| DOM content loaded | " + cold.domContentLoadedMs + " ms | " + offlineResume.domContentLoadedMs + " ms |",
      "| JavaScript encoded bytes | " + cold.jsEncodedBytes + " | " + offlineResume.jsEncodedBytes + " |",
      "| CSS encoded bytes | " + cold.cssEncodedBytes + " | " + offlineResume.cssEncodedBytes + " |",
      "| App.tsx module-body initialization | " + cold.appModuleEvaluationMs + " ms | " + offlineResume.appModuleEvaluationMs + " ms |",
      "| Cabinet display-order precomputation | " + cold.cabinetDisplayOrderInitMs + " ms | " + offlineResume.cabinetDisplayOrderInitMs + " ms |",
      "| Cached shell entries before offline reopen | — | " + offlineResume.cacheEntryCount + " |",
      "",
      "Module timings are opt-in User Timing measurements; App.tsx module-body timing excludes evaluation of its imported dependencies.",
      "",
      "This is a synthetic Chromium profile, not a physical-device benchmark. No pass/fail performance budget is inferred from this baseline."
    ].join("\n");
    await appendFile(process.env.GITHUB_STEP_SUMMARY, rows + "\n\n");
  }
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
