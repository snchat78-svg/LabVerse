import assert from "node:assert/strict";
import {appendFile} from "node:fs/promises";
import {chromium} from "playwright";

const BASE_URL = process.env.LABVERSE_PREVIEW_URL ?? "http://127.0.0.1:4174/";
const SAMPLE_COUNT = 3;
const LONG_TASK_SETTLE_MS = 500;
const MOBILE_PROFILE = {
  label: "synthetic Android-sized mobile profile (not a physical-device benchmark)",
  viewport: {width: 360, height: 800},
  deviceScaleFactor: 2.625,
  cpuThrottle: "4x",
  network: "Fast 3G preset: 150 ms latency, 1.6 Mbps down, 750 Kbps up",
  browserCache: "disabled in each fresh measurement context"
};

function median(values) {
  const sorted = values.filter(Number.isFinite).sort((a, b) => a - b);
  if (!sorted.length) return null;
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[middle] : Math.round((sorted[middle - 1] + sorted[middle]) / 2);
}

function installLongTaskObserver() {
  window.__labverseLongTasks = [];
  window.__labverseLongTaskSupported = false;
  try {
    const supported = PerformanceObserver.supportedEntryTypes || [];
    window.__labverseLongTaskSupported = supported.includes("longtask");
    if (!window.__labverseLongTaskSupported) return;
    const observer = new PerformanceObserver(list => {
      for (const entry of list.getEntries()) {
        window.__labverseLongTasks.push({
          startTime: entry.startTime,
          duration: entry.duration,
          name: entry.name
        });
      }
    });
    observer.observe({type: "longtask", buffered: true});
  } catch {
    window.__labverseLongTaskSupported = false;
  }
}

function installLongAnimationFrameObserver() {
  window.__labverseLongAnimationFrames = [];
  window.__labverseLongAnimationFrameSupported = false;
  try {
    const supported = PerformanceObserver.supportedEntryTypes || [];
    window.__labverseLongAnimationFrameSupported = supported.includes("long-animation-frame");
    if (!window.__labverseLongAnimationFrameSupported) return;
    const observer = new PerformanceObserver(list => {
      for (const entry of list.getEntries()) {
        window.__labverseLongAnimationFrames.push({
          startTime: entry.startTime,
          duration: entry.duration,
          blockingDuration: Number.isFinite(entry.blockingDuration) ? entry.blockingDuration : null,
          scripts: Array.from(entry.scripts || []).map(script => ({
            startTime: script.startTime,
            executionStart: Number.isFinite(script.executionStart) ? script.executionStart : null,
            duration: script.duration,
            forcedStyleAndLayoutDuration: Number.isFinite(script.forcedStyleAndLayoutDuration)
              ? script.forcedStyleAndLayoutDuration
              : null,
            pauseDuration: Number.isFinite(script.pauseDuration) ? script.pauseDuration : null,
            sourceURL: script.sourceURL || null,
            sourceFunctionName: script.sourceFunctionName || null,
            invoker: script.invoker || null,
            invokerType: script.invokerType || null
          }))
        });
      }
    });
    observer.observe({type: "long-animation-frame", buffered: true});
  } catch {
    window.__labverseLongAnimationFrameSupported = false;
  }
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
  await page.addInitScript(installLongTaskObserver);
  await page.addInitScript(installLongAnimationFrameObserver);
  return {context, page};
}

async function beginInteraction(page) {
  const support = await page.evaluate(() => {
    window.__labverseInteractionStartMs = performance.now();
    return {
      longTasks: window.__labverseLongTaskSupported === true,
      longAnimationFrames: window.__labverseLongAnimationFrameSupported === true
    };
  });
  assert.ok(support.longTasks, "Chromium must expose the Long Tasks PerformanceObserver entry type as the fallback");
  return support;
}

async function finishInteraction(page, scenario, sampleIndex) {
  const readyAt = await page.evaluate(() => performance.now());
  await page.waitForTimeout(LONG_TASK_SETTLE_MS);
  return page.evaluate(({scenarioName, sampleNumber, readyTime, settleMs}) => {
    const round = value => Number.isFinite(value) ? Math.round(value * 10) / 10 : null;
    const startedAt = window.__labverseInteractionStartMs;
    const entries = (window.__labverseLongTasks || []).filter(entry =>
      entry.startTime >= startedAt && entry.startTime <= readyTime + settleMs
    );
    const totalDuration = entries.reduce((sum, entry) => sum + entry.duration, 0);
    const loafEntries = (window.__labverseLongAnimationFrames || []).filter(entry =>
      entry.startTime >= startedAt && entry.startTime <= readyTime + settleMs
    );
    const loafTotalDuration = loafEntries.reduce((sum, entry) => sum + entry.duration, 0);
    const loafBlockingDuration = loafEntries.reduce((sum, entry) => sum + (entry.blockingDuration || 0), 0);
    const scriptEntries = performance.getEntriesByType("resource").filter(entry => {
      const path = new URL(entry.name).pathname;
      return entry.startTime >= startedAt && entry.startTime <= readyTime + settleMs && /\.m?js$/i.test(path);
    });
    return {
      scenario: scenarioName,
      sample: sampleNumber,
      tapToViewReadyMs: round(readyTime - startedAt),
      longTaskObservationWindowMs: round(readyTime - startedAt + settleMs),
      observerSupport: {
        longTasks: window.__labverseLongTaskSupported === true,
        longAnimationFrames: window.__labverseLongAnimationFrameSupported === true
      },
      mainThreadLongTaskCount: entries.length,
      mainThreadLongTaskTotalMs: round(totalDuration),
      mainThreadLongTaskMaxMs: round(entries.reduce((max, entry) => Math.max(max, entry.duration), 0)),
      mainThreadLongAnimationFrameCount: loafEntries.length,
      mainThreadLongAnimationFrameTotalMs: round(loafTotalDuration),
      mainThreadLongAnimationFrameBlockingTotalMs: round(loafBlockingDuration),
      mainThreadLongAnimationFrameMaxMs: round(loafEntries.reduce((max, entry) => Math.max(max, entry.duration), 0)),
      longAnimationFrameEntries: loafEntries.map(entry => ({
        offsetFromTapMs: round(entry.startTime - startedAt),
        durationMs: round(entry.duration),
        blockingDurationMs: round(entry.blockingDuration),
        scripts: entry.scripts.map(script => ({
          offsetFromTapMs: Number.isFinite(script.startTime) ? round(script.startTime - startedAt) : null,
          executionStartOffsetFromTapMs: Number.isFinite(script.executionStart)
            ? round(script.executionStart - startedAt)
            : null,
          durationMs: round(script.duration),
          forcedStyleAndLayoutDurationMs: round(script.forcedStyleAndLayoutDuration),
          pauseDurationMs: round(script.pauseDuration),
          sourceURL: script.sourceURL,
          sourceFunctionName: script.sourceFunctionName,
          invoker: script.invoker,
          invokerType: script.invokerType
        }))
      })),
      longTaskEntries: entries.map(entry => ({
        offsetFromTapMs: round(entry.startTime - startedAt),
        durationMs: round(entry.duration),
        name: entry.name,
        attribution: Array.from(entry.attribution || []).map(item => ({
          name: item.name || null,
          containerType: item.containerType || null,
          containerName: item.containerName || null,
          containerId: item.containerId || null,
          source: item.src || null
        }))
      })),
      scriptRequests: scriptEntries.map(entry => ({
        file: new URL(entry.name).pathname.split("/").pop(),
        initiatorType: entry.initiatorType,
        durationMs: round(entry.duration),
        encodedBytes: entry.encodedBodySize || 0,
        decodedBytes: entry.decodedBodySize || 0
      })),
      scriptRequestCount: scriptEntries.length,
      scriptEncodedBytes: scriptEntries.reduce((sum, entry) => sum + (entry.encodedBodySize || 0), 0),
      scriptDecodedBytes: scriptEntries.reduce((sum, entry) => sum + (entry.decodedBodySize || 0), 0)
    };
  }, {
    scenarioName: scenario,
    sampleNumber: sampleIndex + 1,
    readyTime: readyAt,
    settleMs: LONG_TASK_SETTLE_MS
  });
}

async function measureScenario(browser, scenario, preparePage, openAndWait) {
  const samples = [];
  for (let index = 0; index < SAMPLE_COUNT; index += 1) {
    const {context, page} = await createMobileSession(browser);
    try {
      const response = await page.goto(BASE_URL, {waitUntil: "load", timeout: 90000});
      assert.equal(response?.status(), 200, "dashboard must return HTTP 200");
      await page.locator(".hero-row h1").waitFor({state: "visible", timeout: 30000});
      await preparePage(page);
      await beginInteraction(page);
      await openAndWait(page);
      samples.push(await finishInteraction(page, scenario, index));
    } finally {
      await context.close();
    }
  }
  const medianOf = key => median(samples.map(sample => sample[key]));
  return {
    sampleCount: samples.length,
    median: {
      tapToViewReadyMs: medianOf("tapToViewReadyMs"),
      mainThreadLongTaskCount: medianOf("mainThreadLongTaskCount"),
      mainThreadLongTaskTotalMs: medianOf("mainThreadLongTaskTotalMs"),
      mainThreadLongTaskMaxMs: medianOf("mainThreadLongTaskMaxMs"),
      mainThreadLongAnimationFrameCount: medianOf("mainThreadLongAnimationFrameCount"),
      mainThreadLongAnimationFrameTotalMs: medianOf("mainThreadLongAnimationFrameTotalMs"),
      mainThreadLongAnimationFrameBlockingTotalMs: medianOf("mainThreadLongAnimationFrameBlockingTotalMs"),
      mainThreadLongAnimationFrameMaxMs: medianOf("mainThreadLongAnimationFrameMaxMs"),
      scriptRequestCount: medianOf("scriptRequestCount"),
      scriptEncodedBytes: medianOf("scriptEncodedBytes"),
      scriptDecodedBytes: medianOf("scriptDecodedBytes")
    },
    samples
  };
}

async function openSubjectCatalogue(page, subject) {
  await page.getByRole("button", {name: new RegExp("Open " + subject + " Lab")}).tap({timeout: 30000});
  await page.getByRole("heading", {level: 1, name: subject + " Lab"}).waitFor({state: "visible", timeout: 30000});
  await page.locator(".subject-view .inventory-sheet .item-list button").first().waitFor({
    state: "attached",
    timeout: 30000
  });
  await page.locator(".subject-view .workspace-tabs").waitFor({state: "attached", timeout: 30000});
}

async function main() {
  const browser = await chromium.launch({headless: true});
  const results = {};
  try {
    for (const subject of ["Physics", "Chemistry", "Biology"]) {
      results[subject + " catalogue"] = await measureScenario(
        browser,
        subject + " catalogue",
        async () => {},
        page => openSubjectCatalogue(page, subject)
      );
    }

    results["First Scientific Analysis view (Physics; no worksheet selected)"] = await measureScenario(
      browser,
      "First Scientific Analysis view (Physics; no worksheet selected)",
      page => openSubjectCatalogue(page, "Physics"),
      async page => {
        await page.getByRole("group", {name: "LabVerse workspaces"})
          .getByRole("button", {name: "Scientific Analysis"})
          .tap({timeout: 30000});
        await page.locator(".analysis-workspace h2").waitFor({state: "visible", timeout: 30000});
        await page.getByRole("combobox", {name: "Choose a Physics practical or activity"})
          .waitFor({state: "visible", timeout: 30000});
        await page.locator("#observation-notebook-title").waitFor({state: "visible", timeout: 60000});
        await page.locator(".analysis-workspace .analysis-state strong").waitFor({state: "visible", timeout: 30000});
        assert.equal(await page.locator(".analysis-workspace [id$='-calculator-title']").count(), 0,
          "no Physics calculator should mount before a practical is selected");
      }
    );

    for (const subject of ["Chemistry", "Biology"]) {
      results["First Scientific Analysis view (" + subject + ")"] = await measureScenario(
        browser,
        "First Scientific Analysis view (" + subject + ")",
        page => openSubjectCatalogue(page, subject),
        async page => {
          await page.getByRole("group", {name: "LabVerse workspaces"})
            .getByRole("button", {name: "Scientific Analysis"})
            .tap({timeout: 30000});
          await page.locator(".analysis-workspace h2").waitFor({state: "visible", timeout: 30000});
          await page.locator("#observation-notebook-title").waitFor({state: "visible", timeout: 60000});
          await page.locator(".analysis-workspace .analysis-state strong").waitFor({state: "visible", timeout: 30000});
          assert.equal(await page.locator(".analysis-workspace > section.panel").count(), 0,
            subject + " Analysis must not mount Physics calculator panels");
          assert.equal(await page.getByRole("combobox", {name: "Choose a Physics practical or activity"}).count(), 0,
            subject + " Analysis must not show the Physics-only worksheet selector");
        }
      );
    }

    results["First selected Physics worksheet (Vernier caliper)"] = await measureScenario(
      browser,
      "First selected Physics worksheet (Vernier caliper)",
      async page => {
        await openSubjectCatalogue(page, "Physics");
        await page.getByRole("group", {name: "LabVerse workspaces"})
          .getByRole("button", {name: "Scientific Analysis"})
          .tap({timeout: 30000});
        await page.getByRole("combobox", {name: "Choose a Physics practical or activity"})
          .waitFor({state: "visible", timeout: 30000});
        await page.locator("#observation-notebook-title").waitFor({state: "visible", timeout: 60000});
      },
      async page => {
        await page.getByRole("combobox", {name: "Choose a Physics practical or activity"})
          .selectOption("RBSE-XI-PHY-EXP-01");
        await page.locator("#vernier-calculator-title").waitFor({state: "visible", timeout: 60000});
        assert.equal(await page.locator(".analysis-workspace [id$='-calculator-title']").count(), 1,
          "only the selected Vernier worksheet should be mounted");
      }
    );
  } finally {
    await browser.close();
  }

  const allSamples = Object.values(results).flatMap(result => result.samples);
  const supportCount = key => ({
    supportedSamples: allSamples.filter(sample => sample.observerSupport[key]).length,
    unsupportedSamples: allSamples.filter(sample => !sample.observerSupport[key]).length
  });
  const report = {
    schemaVersion: 4,
    measurementOnly: true,
    measuredAtUtc: new Date().toISOString(),
    profile: MOBILE_PROFILE,
    observerSupport: {
      longTasks: supportCount("longTasks"),
      longAnimationFrames: supportCount("longAnimationFrames")
    },
    longTaskDefinition: "Long Tasks API entries; each entry represents a main-thread task longer than 50 ms and remains the fallback when Long Animation Frames is unavailable.",
    longAnimationFrameDefinition: "Long Animation Frames API entries; each entry represents a rendering frame delayed beyond 50 ms. Where supported, frame duration, blockingDuration and contributing script attribution are captured.",
    observationWindow: "From tap start through 500 ms after the target view became ready.",
    scenarios: results,
    resourceTiming: "JavaScript requests are captured from tap start through 500 ms after view-ready; encoded/decoded sizes are Resource Timing values. Long Tasks attribution is retained. Where supported, Long Animation Frames records include frame duration/blockingDuration and script sourceURL, sourceFunctionName, invoker, invokerType and duration. Chemistry/Biology Analysis scenarios measure whether ObservationNotebook is requested and confirm Physics-only calculator panels stay absent.",
    interpretation: "Synthetic Chromium mobile emulation only; not a physical Android device benchmark. LoAF support is reported explicitly; absence of LoAF entries is not treated as proof that no expensive work occurred. No pass/fail performance thresholds were applied."
  };

  console.log("LABVERSE_MOBILE_INTERACTION_BASELINE=" + JSON.stringify(report));
  console.log("Measurement-only mobile interaction baseline completed. No performance budgets were applied.");

  if (process.env.GITHUB_STEP_SUMMARY) {
    const rows = [
      "## LabVerse synthetic mobile interaction baseline",
      "",
      "Profile: 360×800 viewport, DPR 2.625, 4× CPU throttling, Fast 3G (150 ms / 1.6 Mbps down / 750 Kbps up), browser cache disabled in fresh contexts.",
      "",
      "Long Tasks API remains the fallback. Long Animation Frames is feature-detected per sample; when supported it records >50 ms frame duration, blockingDuration and contributing script attribution. Observation continues for 500 ms after the target view becomes ready.",
      "",
      "| View | Tap-to-ready median | Long tasks (median) | Long-task total | Long-task max | LoAF supported | LoAF frames (median) | LoAF duration (median) | LoAF blocking (median) | JS requests (median) | JS encoded bytes (median) |",
      "|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|"
    ];
    for (const [name, result] of Object.entries(results)) {
      rows.push(
        "| " + name + " | " + result.median.tapToViewReadyMs + " ms | " +
        result.median.mainThreadLongTaskCount + " | " +
        result.median.mainThreadLongTaskTotalMs + " ms | " +
        result.median.mainThreadLongTaskMaxMs + " ms | " +
        (result.samples.every(sample => sample.observerSupport.longAnimationFrames) ? "yes" : "no/partial") + " | " +
        result.median.mainThreadLongAnimationFrameCount + " | " +
        result.median.mainThreadLongAnimationFrameTotalMs + " ms | " +
        result.median.mainThreadLongAnimationFrameBlockingTotalMs + " ms | " +
        result.median.scriptRequestCount + " | " +
        result.median.scriptEncodedBytes + " |"
      );
    }
    rows.push(
      "",
      "",
      "Long Tasks API support: " + JSON.stringify(report.observerSupport.longTasks) +
        "; Long Animation Frames API support: " + JSON.stringify(report.observerSupport.longAnimationFrames) + ".",
      "LoAF script fields are preserved in the LABVERSE_MOBILE_INTERACTION_BASELINE JSON log for attribution review.",
      "No arbitrary performance budget was introduced. This is synthetic Chromium evidence, not a physical Android benchmark."
    );
    await appendFile(process.env.GITHUB_STEP_SUMMARY, rows.join("\n") + "\n\n");
  }
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
