import assert from "node:assert/strict";
import {appendFile} from "node:fs/promises";
import {chromium} from "playwright";

const BASE_URL = process.env.LABVERSE_PROFILE_URL ?? "http://127.0.0.1:4175/";
const SAMPLE_COUNT = 3;
const SETTLE_MS = 250;
const MOBILE = {
  viewport: {width: 360, height: 800},
  deviceScaleFactor: 2.625,
  cpuThrottle: 4,
  cacheDisabled: true
};

function median(values) {
  const sorted = values.filter(Number.isFinite).sort((a, b) => a - b);
  if (!sorted.length) return null;
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2;
}

async function createSession(browser) {
  const context = await browser.newContext({
    viewport: MOBILE.viewport,
    screen: MOBILE.viewport,
    deviceScaleFactor: MOBILE.deviceScaleFactor,
    isMobile: true,
    hasTouch: true,
    userAgent: "Mozilla/5.0 (Linux; Android 12; Pixel 4a) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Mobile Safari/537.36"
  });
  const page = await context.newPage();
  const cdp = await context.newCDPSession(page);
  await cdp.send("Network.enable");
  await cdp.send("Emulation.setCPUThrottlingRate", {rate: MOBILE.cpuThrottle});
  await cdp.send("Network.setCacheDisabled", {cacheDisabled: MOBILE.cacheDisabled});
  return {context, page};
}

async function waitForHome(page) {
  const response = await page.goto(BASE_URL, {waitUntil: "load", timeout: 90000});
  assert.equal(response?.status(), 200, "Vite diagnostic server must return HTTP 200");
  await page.locator(".hero-row h1").waitFor({state: "visible", timeout: 60000});
  await page.waitForFunction(() => Array.isArray(window.__labverseReactCommits),
    null, {timeout: 30000});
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

async function beginCapture(page) {
  return page.evaluate(() => {
    const commits = window.__labverseReactCommits || [];
    const startTime = performance.now();
    window.__labverseReactCapture = {startTime, startIndex: commits.length};
    return startTime;
  });
}

async function finishCapture(page, name, sampleNumber, startedAt) {
  const readyAt = await page.evaluate(() => performance.now());
  await page.waitForTimeout(SETTLE_MS);
  const result = await page.evaluate(({scenario, sample, start, ready, settle}) => {
    const capture = window.__labverseReactCapture;
    const commits = (window.__labverseReactCommits || []).slice(capture?.startIndex ?? 0)
      .filter(item => item.commitTime >= start && item.commitTime <= ready + settle);
    const round = value => Math.round(value * 100) / 100;
    return {
      scenario,
      sample,
      tapToReadyMs: round(ready - start),
      profilerCommitCount: commits.length,
      actualDurationTotalMs: round(commits.reduce((sum, item) => sum + item.actualDuration, 0)),
      actualDurationMaxMs: round(commits.reduce((max, item) => Math.max(max, item.actualDuration), 0)),
      baseDurationMaxMs: round(commits.reduce((max, item) => Math.max(max, item.baseDuration), 0)),
      commits: commits.map(item => ({
        id: item.id,
        phase: item.phase,
        actualDurationMs: round(item.actualDuration),
        baseDurationMs: round(item.baseDuration),
        commitOffsetMs: round(item.commitTime - start)
      }))
    };
  }, {scenario: name, sample: sampleNumber, start: startedAt, ready: readyAt, settle: SETTLE_MS});
  assert.ok(result.profilerCommitCount > 0,
    name + " must produce at least one React Profiler commit in the interaction window");
  return result;
}

async function measureScenario(browser, name, subject, workspace) {
  const samples = [];
  for (let index = 0; index < SAMPLE_COUNT; index += 1) {
    const {context, page} = await createSession(browser);
    try {
      await waitForHome(page);
      let startedAt;
      if (workspace === "catalogue") {
        startedAt = await beginCapture(page);
        await openSubjectCatalogue(page, subject);
      } else {
        await openSubjectCatalogue(page, subject);
        startedAt = await beginCapture(page);
        await page.getByRole("group", {name: "LabVerse workspaces"})
          .getByRole("button", {name: "Scientific Analysis"})
          .tap({timeout: 30000});
        await page.locator(".analysis-workspace h2").waitFor({state: "visible", timeout: 30000});
        await page.locator("#observation-notebook-title").waitFor({state: "visible", timeout: 60000});
        await page.locator(".analysis-workspace .analysis-state strong").waitFor({state: "visible", timeout: 30000});
        if (subject !== "Physics") {
          assert.equal(await page.locator(".analysis-workspace > section.panel").count(), 0,
            subject + " Analysis must not mount Physics calculator panels");
        }
      }
      }
      samples.push(await finishCapture(page, name, index + 1, startedAt));
    } finally {
      await context.close();
    }
  }
  const medianOf = key => median(samples.map(sample => sample[key]));
  return {
    sampleCount: samples.length,
    median: {
      tapToReadyMs: medianOf("tapToReadyMs"),
      profilerCommitCount: medianOf("profilerCommitCount"),
      actualDurationTotalMs: medianOf("actualDurationTotalMs"),
      actualDurationMaxMs: medianOf("actualDurationMaxMs"),
      baseDurationMaxMs: medianOf("baseDurationMaxMs")
    },
    samples
  };
}

async function main() {
  const browser = await chromium.launch({headless: true});
  const results = {};
  try {
    for (const subject of ["Physics", "Chemistry", "Biology"]) {
      results[subject + " catalogue"] = await measureScenario(
        browser, subject + " catalogue", subject, "catalogue"
      );
    }
    for (const subject of ["Physics", "Chemistry", "Biology"]) {
      results[subject + " Scientific Analysis"] = await measureScenario(
        browser, subject + " Scientific Analysis", subject, "analysis"
      );
    }
  } finally {
    await browser.close();
  }

  const report = {
    schemaVersion: 1,
    diagnosticOnly: true,
    measuredAtUtc: new Date().toISOString(),
    environment: "Vite development server with React Profiler enabled; not production latency or bundle-size evidence.",
    profile: MOBILE,
    settleWindowMs: SETTLE_MS,
    scenarios: results
  };
  console.log("LABVERSE_REACT_RENDER_ATTRIBUTION=" + JSON.stringify(report));
  console.log("React Profiler source-level attribution completed; no performance budgets or product behavior changed.");

  if (process.env.GITHUB_STEP_SUMMARY) {
    const rows = [
      "## LabVerse React render attribution (diagnostic-only)",
      "",
      "Vite development build; React Profiler enabled. This identifies render-phase work and must not be interpreted as production latency.",
      "",
      "| Scenario | Tap-to-ready median | React commits (median) | Actual render total (median) | Longest actual render (median) | Base duration max (median) |",
      "|---|---:|---:|---:|---:|---:|"
    ];
    for (const [name, result] of Object.entries(results)) {
      rows.push("| " + name + " | " + result.median.tapToReadyMs + " ms | " +
        result.median.profilerCommitCount + " | " + result.median.actualDurationTotalMs + " ms | " +
        result.median.actualDurationMaxMs + " ms | " + result.median.baseDurationMaxMs + " ms |");
    }
    rows.push("", "Full per-commit details are available in the LABVERSE_REACT_RENDER_ATTRIBUTION JSON job log.");
    await appendFile(process.env.GITHUB_STEP_SUMMARY, rows.join("\n") + "\n\n");
  }
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
