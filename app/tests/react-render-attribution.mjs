import assert from "node:assert/strict";
import {appendFile, readFile} from "node:fs/promises";
import {basename, join, resolve} from "node:path";
import {createRequire} from "node:module";
import {chromium} from "playwright";

const require = createRequire(import.meta.url);
const {SourceMapConsumer} = require("source-map-js");
const SOURCE_MAP_DIR = process.env.LABVERSE_SOURCE_MAP_DIR
  ? resolve(process.cwd(), process.env.LABVERSE_SOURCE_MAP_DIR)
  : null;
const sourceMapCache = new Map();

const BASE_URL = process.env.LABVERSE_PROFILE_URL ?? "http://127.0.0.1:4175/";
const SAMPLE_COUNT = 3;
const SETTLE_MS = 250;
const REACT_PROFILER_ENABLED = process.env.LABVERSE_CPU_PROFILE_ONLY !== "1";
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
  return {context, page, cdp};
}

async function waitForHome(page) {
  const response = await page.goto(BASE_URL, {waitUntil: "load", timeout: 90000});
  assert.equal(response?.status(), 200, "Vite diagnostic server must return HTTP 200");
  await page.locator(".hero-row h1").waitFor({state: "visible", timeout: 60000});
  if (REACT_PROFILER_ENABLED) {
    await page.waitForFunction(() => Array.isArray(window.__labverseReactCommits),
      null, {timeout: 30000});
  }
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
    const derived = window.__labverseDerivedCalculations || [];
    const startTime = performance.now();
    window.__labverseReactCapture = {startTime, startIndex: commits.length, derivedStartIndex: derived.length};
    return startTime;
  });
}

async function startCpuSampling(cdp) {
  await cdp.send("Profiler.enable");
  await cdp.send("Profiler.setSamplingInterval", {interval: 1000});
  await cdp.send("Profiler.start");
}

async function loadSourceMapForUrl(url) {
  if (!SOURCE_MAP_DIR || !url || !url.startsWith("http")) return null;
  let filename;
  try {
    filename = basename(new URL(url).pathname) + ".map";
  } catch {
    return null;
  }
  if (!sourceMapCache.has(filename)) {
    sourceMapCache.set(filename, (async () => {
      try {
        const raw = await readFile(join(SOURCE_MAP_DIR, filename), "utf8");
        return new SourceMapConsumer(JSON.parse(raw));
      } catch {
        return null;
      }
    })());
  }
  return sourceMapCache.get(filename);
}

async function mapCpuProfileSources(summary) {
  if (!SOURCE_MAP_DIR) return summary;
  const topFrames = await Promise.all(summary.topFrames.map(async frame => {
    const consumer = await loadSourceMapForUrl(frame.url);
    if (!consumer || !Number.isFinite(frame.lineNumber)) return frame;
    const original = consumer.originalPositionFor({
      line: frame.lineNumber,
      column: Math.max(0, (frame.columnNumber ?? 1) - 1)
    });
    if (!original?.source || !Number.isFinite(original.line)) return frame;
    return {
      ...frame,
      originalSource: original.source,
      originalLine: original.line,
      originalColumn: original.column == null ? null : original.column + 1,
      originalName: original.name ?? null
    };
  }));
  return {...summary, sourceMapMappedFrameCount: topFrames.filter(frame => frame.originalSource).length, topFrames};
}

function summarizeCpuProfile(profile) {
  const nodes = new Map((profile.nodes || []).map(node => [node.id, node]));
  const frames = new Map();
  const sampleIds = profile.samples || [];
  const deltas = profile.timeDeltas || [];
  for (let index = 0; index < sampleIds.length; index += 1) {
    const node = nodes.get(sampleIds[index]);
    if (!node) continue;
    const callFrame = node.callFrame || {};
    const functionName = callFrame.functionName || "(anonymous)";
    const url = callFrame.url || "(native)";
    const lineNumber = Number.isInteger(callFrame.lineNumber) ? callFrame.lineNumber + 1 : null;
    const columnNumber = Number.isInteger(callFrame.columnNumber) ? callFrame.columnNumber + 1 : null;
    const key = [functionName, url, lineNumber, columnNumber].join("|");
    const current = frames.get(key) || {
      functionName, url, lineNumber, columnNumber, selfTimeMicroseconds: 0, sampleCount: 0
    };
    current.selfTimeMicroseconds += deltas[index] || 0;
    current.sampleCount += 1;
    frames.set(key, current);
  }
  const topFrames = [...frames.values()]
    .map(frame => ({...frame, selfTimeMs: Math.round(frame.selfTimeMicroseconds / 10) / 100}))
    .sort((left, right) => right.selfTimeMicroseconds - left.selfTimeMicroseconds)
    .slice(0, 15);
  return {
    sampleCount: sampleIds.length,
    sampledDurationMs: Math.round(deltas.reduce((sum, value) => sum + value, 0) / 10) / 100,
    intervalMicroseconds: 1000,
    topFrames
  };
}

function summarizeCpuProfiles(samples) {
  const frameKeys = [...new Set(samples.flatMap(sample => sample.cpuProfile.topFrames.map(frame =>
    [frame.functionName, frame.url, frame.lineNumber, frame.columnNumber].join("|"))))];
  const topFrames = frameKeys.map(key => {
    const [functionName, url, lineText, columnText] = key.split("|");
    const times = samples.map(sample => {
      const found = sample.cpuProfile.topFrames.find(frame =>
        [frame.functionName, frame.url, frame.lineNumber, frame.columnNumber].join("|") === key);
      return found?.selfTimeMs ?? 0;
    });
    const mappedFrame = samples.flatMap(sample => sample.cpuProfile.topFrames).find(frame =>
      [frame.functionName, frame.url, frame.lineNumber, frame.columnNumber].join("|") === key && frame.originalSource);
    return {
      functionName, url,
      lineNumber: lineText === "null" ? null : Number(lineText),
      columnNumber: columnText === "null" ? null : Number(columnText),
      originalSource: mappedFrame?.originalSource ?? null,
      originalLine: mappedFrame?.originalLine ?? null,
      originalColumn: mappedFrame?.originalColumn ?? null,
      originalName: mappedFrame?.originalName ?? null,
      medianSelfTimeMs: median(times)
    };
  }).sort((left, right) => (right.medianSelfTimeMs ?? 0) - (left.medianSelfTimeMs ?? 0)).slice(0, 12);
  return {
    medianSampledDurationMs: median(samples.map(sample => sample.cpuProfile.sampledDurationMs)),
    medianSampleCount: median(samples.map(sample => sample.cpuProfile.sampleCount)),
    intervalMicroseconds: 1000,
    sourceMapMappedFrameCount: topFrames.filter(frame => frame.originalSource).length,
    topFrames
  };
}

async function finishCapture(page, name, sampleNumber, startedAt, expectedProfileIds, cdp) {
  const readyAt = await page.evaluate(() => performance.now());
  await page.waitForTimeout(SETTLE_MS);
  const result = await page.evaluate(({scenario, sample, start, ready, settle}) => {
    const capture = window.__labverseReactCapture;
    const commits = (window.__labverseReactCommits || []).slice(capture?.startIndex ?? 0)
      .filter(item => item.commitTime >= start && item.commitTime <= ready + settle);
    const derivedEntries = (window.__labverseDerivedCalculations || []).slice(capture?.derivedStartIndex ?? 0)
      .filter(item => item.startTime >= start && item.startTime <= ready + settle);
    const derivedById = new Map();
    for (const item of derivedEntries) {
      const group = derivedById.get(item.id) || [];
      group.push(item);
      derivedById.set(item.id, group);
    }
    const derivedCalculationsById = Object.fromEntries([...derivedById.entries()].map(([id, entries]) => [id, {
      count: entries.length,
      totalDurationMs: Math.round(entries.reduce((sum, item) => sum + item.durationMs, 0) * 100) / 100,
      maxDurationMs: Math.round(entries.reduce((max, item) => Math.max(max, item.durationMs), 0) * 100) / 100
    }]));
    // Stage timings are nested inside CabinetCounts; exclude them from aggregate totals to avoid double counting.
    const topLevelDerivedEntries = derivedEntries.filter(item =>
      !item.id.startsWith("Stockroom.CabinetCounts.Stage.")
    );
    const round = value => Math.round(value * 100) / 100;
    const grouped = new Map();
    for (const item of commits) {
      const current = grouped.get(item.id) || [];
      current.push(item);
      grouped.set(item.id, current);
    }
    const profileById = Object.fromEntries([...grouped.entries()].map(([id, entries]) => [id, {
      commitCount: entries.length,
      actualDurationTotalMs: round(entries.reduce((sum, item) => sum + item.actualDuration, 0)),
      actualDurationMaxMs: round(entries.reduce((max, item) => Math.max(max, item.actualDuration), 0)),
      baseDurationMaxMs: round(entries.reduce((max, item) => Math.max(max, item.baseDuration), 0))
    }]));
    return {
      scenario,
      sample,
      tapToReadyMs: round(ready - start),
      profilerCommitCount: commits.length,
      profileById,
      derivedCalculationsById,
      derivedCalculationTotalMs: round(topLevelDerivedEntries.reduce((sum, item) => sum + item.durationMs, 0)),
      derivedCalculationMaxMs: round(topLevelDerivedEntries.reduce((max, item) => Math.max(max, item.durationMs), 0)),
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
  const stoppedProfile = await cdp.send("Profiler.stop");
  await cdp.send("Profiler.disable");
  result.cpuProfile = await mapCpuProfileSources(summarizeCpuProfile(stoppedProfile.profile));
  assert.ok(result.cpuProfile.sampleCount > 0, name + " must produce CPU profile samples");
  if (REACT_PROFILER_ENABLED) {
    assert.ok(result.profilerCommitCount > 0,
      name + " must produce at least one React Profiler commit in the interaction window");
    for (const profileId of expectedProfileIds) {
      assert.ok(result.profileById[profileId]?.commitCount > 0,
        name + " must produce a nested Profiler commit for " + profileId);
    }
  }
  return result;
}

function summarizeNestedProfiles(samples) {
  const ids = [...new Set(samples.flatMap(sample => Object.keys(sample.profileById)))];
  return Object.fromEntries(ids.map(id => [id, {
    commitCount: median(samples.map(sample => sample.profileById[id]?.commitCount ?? 0)),
    actualDurationTotalMs: median(samples.map(sample => sample.profileById[id]?.actualDurationTotalMs ?? 0)),
    actualDurationMaxMs: median(samples.map(sample => sample.profileById[id]?.actualDurationMaxMs ?? 0)),
    baseDurationMaxMs: median(samples.map(sample => sample.profileById[id]?.baseDurationMaxMs ?? 0))
  }]));
}

function summarizeDerivedCalculations(samples) {
  const ids = [...new Set(samples.flatMap(sample => Object.keys(sample.derivedCalculationsById)))];
  return Object.fromEntries(ids.map(id => [id, {
    count: median(samples.map(sample => sample.derivedCalculationsById[id]?.count ?? 0)),
    totalDurationMs: median(samples.map(sample => sample.derivedCalculationsById[id]?.totalDurationMs ?? 0)),
    maxDurationMs: median(samples.map(sample => sample.derivedCalculationsById[id]?.maxDurationMs ?? 0))
  }]));
}

async function measureScenario(browser, name, subject, workspace) {
  const samples = [];
  for (let index = 0; index < SAMPLE_COUNT; index += 1) {
    const {context, page, cdp} = await createSession(browser);
    try {
      await waitForHome(page);
      let startedAt;
      let expectedProfileIds;
      if (workspace === "catalogue") {
        startedAt = await beginCapture(page);
        await startCpuSampling(cdp);
        await openSubjectCatalogue(page, subject);
        expectedProfileIds = ["App.Shell", "App.Sidebar", "App.Main", "App.Topbar", "Subject.View", "Catalogue.InventoryPanel", "Catalogue.InventoryRows", "Catalogue.PracticalPanel", "Catalogue.PracticalRows"];
      } else {
        await openSubjectCatalogue(page, subject);
        startedAt = await beginCapture(page);
        await startCpuSampling(cdp);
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
        expectedProfileIds = ["App.Shell", "App.Sidebar", "App.Main", "App.Topbar", "Subject.View", "Catalogue.InventoryPanel", "Catalogue.InventoryRows", "Analysis.Workspace", "Analysis.ObservationNotebook"];
      }
      samples.push(await finishCapture(page, name, index + 1, startedAt, expectedProfileIds, cdp));
    } finally {
      await context.close();
    }
  }
  if (REACT_PROFILER_ENABLED && workspace === "catalogue") {
    for (const stageId of [
      "Stockroom.CabinetCounts.Stage.Aggregation",
      "Stockroom.CabinetCounts.Stage.Project"
    ]) {
      for (const sample of samples) {
        assert.ok(sample.derivedCalculationsById[stageId]?.count > 0,
          name + " must record the " + stageId + " diagnostic stage in development profiling");
        assert.equal(sample.derivedCalculationsById["Stockroom.CabinetCounts.Stage.Sort"]?.count ?? 0, 0,
          name + " must reuse the precomputed cabinet order instead of sorting during subject activation");
      }
    }
  }
  const medianOf = key => median(samples.map(sample => sample[key]));
  const profileIds = [...new Set(samples.flatMap(sample => Object.keys(sample.profileById)))];
  const nestedMedians = summarizeNestedProfiles(samples);
  const derivedMedians = summarizeDerivedCalculations(samples);
  const cpuMedians = summarizeCpuProfiles(samples);
  return {
    sampleCount: samples.length,
    median: {
      tapToReadyMs: medianOf("tapToReadyMs"),
      profilerCommitCount: medianOf("profilerCommitCount"),
      actualDurationTotalMs: medianOf("actualDurationTotalMs"),
      actualDurationMaxMs: medianOf("actualDurationMaxMs"),
      baseDurationMaxMs: medianOf("baseDurationMaxMs"),
      nestedProfiles: nestedMedians,
      derivedCalculationTotalMs: median(samples.map(sample => sample.derivedCalculationTotalMs)),
      derivedCalculationMaxMs: median(samples.map(sample => sample.derivedCalculationMaxMs)),
      derivedCalculations: derivedMedians,
      cpuProfile: cpuMedians
    },
    samples
  };
}

async function measureSelectedPhysicsWorksheet(browser) {
  const name = "Selected Physics worksheet (Vernier)";
  const samples = [];
  for (let index = 0; index < SAMPLE_COUNT; index += 1) {
    const {context, page, cdp} = await createSession(browser);
    try {
      await waitForHome(page);
      await openSubjectCatalogue(page, "Physics");
      await page.getByRole("group", {name: "LabVerse workspaces"})
        .getByRole("button", {name: "Scientific Analysis"})
        .tap({timeout: 30000});
      await page.getByRole("combobox", {name: "Choose a Physics practical or activity"})
        .waitFor({state: "visible", timeout: 30000});
      await page.locator("#observation-notebook-title").waitFor({state: "visible", timeout: 60000});
      const startedAt = await beginCapture(page);
      await startCpuSampling(cdp);
      await page.getByRole("combobox", {name: "Choose a Physics practical or activity"})
        .selectOption("RBSE-XI-PHY-EXP-01");
      await page.locator("#vernier-calculator-title").waitFor({state: "visible", timeout: 60000});
      assert.equal(await page.locator(".analysis-workspace [id$='-calculator-title']").count(), 1,
        "only the selected Vernier worksheet should be mounted");
      samples.push(await finishCapture(page, name, index + 1, startedAt, [
        "App.Shell", "App.Sidebar", "App.Main", "App.Topbar",
        "Subject.View", "Catalogue.InventoryPanel", "Catalogue.InventoryRows",
        "Analysis.Workspace", "Analysis.SelectedWorksheet", "Analysis.ObservationNotebook"
      ], cdp));
    } finally {
      await context.close();
    }
  }
  const medianOf = key => median(samples.map(sample => sample[key]));
  const profileIds = [...new Set(samples.flatMap(sample => Object.keys(sample.profileById)))];
  const nestedMedians = summarizeNestedProfiles(samples);
  const derivedMedians = summarizeDerivedCalculations(samples);
  const cpuMedians = summarizeCpuProfiles(samples);
  return {
    sampleCount: samples.length,
    median: {
      tapToReadyMs: medianOf("tapToReadyMs"),
      profilerCommitCount: medianOf("profilerCommitCount"),
      actualDurationTotalMs: medianOf("actualDurationTotalMs"),
      actualDurationMaxMs: medianOf("actualDurationMaxMs"),
      baseDurationMaxMs: medianOf("baseDurationMaxMs"),
      nestedProfiles: nestedMedians,
      derivedCalculationTotalMs: median(samples.map(sample => sample.derivedCalculationTotalMs)),
      derivedCalculationMaxMs: median(samples.map(sample => sample.derivedCalculationMaxMs)),
      derivedCalculations: derivedMedians,
      cpuProfile: cpuMedians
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
    results["Selected Physics worksheet (Vernier)"] = await measureSelectedPhysicsWorksheet(browser);
  } finally {
    await browser.close();
  }

  const report = {
    schemaVersion: 1,
    diagnosticOnly: true,
    measuredAtUtc: new Date().toISOString(),
    diagnosticMode: REACT_PROFILER_ENABLED ? "development React Profiler + CDP CPU sampling" : "production-preview CDP CPU sampling only",
    reactProfilerEnabled: REACT_PROFILER_ENABLED,
    environment: REACT_PROFILER_ENABLED
      ? "Vite development server with React Profiler, derived-calculation timers and CDP CPU sampling enabled; diagnostic only."
      : "Vite production preview; no development JSX transform or React Profiler instrumentation. CDP sampling still adds diagnostic overhead; not physical Android/APK latency.",
    cpuSampling: "Chrome DevTools Profiler sampled at 1,000 microseconds around each interaction. Sampling adds diagnostic overhead; interpret sampled self-time as call-stack evidence, not latency.",
    sourceMapDirectory: SOURCE_MAP_DIR,
    sourceMapFramesMapped: Object.values(results).reduce((sum, scenario) => sum + (scenario.median.cpuProfile.sourceMapMappedFrameCount ?? 0), 0),
    profile: MOBILE,
    settleWindowMs: SETTLE_MS,
    scenarios: results
  };
  console.log("LABVERSE_REACT_RENDER_ATTRIBUTION=" + JSON.stringify(report));
  console.log("React Profiler source-level attribution completed; no performance budgets or product behavior changed.");

  if (process.env.GITHUB_STEP_SUMMARY) {
    const rows = REACT_PROFILER_ENABLED ? [
      "## LabVerse React render attribution (development diagnostic only)",
      "",
      "Vite development build; React Profiler, derived calculation timers and CDP CPU sampling enabled. This is not production latency.",
      "",
      "| Scenario | Tap-to-ready | CPU sampled | Top sampled function | Derived total | Largest derived op | Shell | Sidebar | Main | Topbar | Subject view | Inventory panel | Practical panel | Analysis workspace | Notebook | Worksheet |",
      "|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|"
    ] : [
      "## LabVerse production-preview CPU profile (diagnostic-only)",
      "",
      "Production bundle served by Vite preview. Development React Profiler and development JSX transform are absent. CDP sampling adds overhead; sampled self-time is call-stack attribution, not latency.",
      "",
      "| Scenario | CPU sampled duration | Median sample count | Top sampled function | Top script URL | Source line |",
      "|---|---:|---:|---|---|---:|"
    ];
    for (const [name, result] of Object.entries(results)) {
      const cpuTop = result.median.cpuProfile.topFrames[0];
      if (!REACT_PROFILER_ENABLED) {
        const mappedTop = result.median.cpuProfile.topFrames.find(frame => frame.originalSource);
        const top = mappedTop ?? cpuTop;
        rows.push("| " + name + " | " +
          result.median.cpuProfile.medianSampledDurationMs + " ms | " +
          result.median.cpuProfile.medianSampleCount + " | " +
          (top?.functionName ?? "—") + " | " +
          (top?.originalSource ?? top?.url ?? "—") + " | " +
          (top?.originalLine ?? top?.lineNumber ?? "—") + " |");
        continue;
      }
      const p = result.median.nestedProfiles;
      const cell = id => p[id]?.actualDurationTotalMs == null ? "—" : p[id].actualDurationTotalMs + " ms";
      const cpuLabel = cpuTop ? cpuTop.functionName + " (" + cpuTop.url.split("/").pop() + ":" + (cpuTop.lineNumber ?? "?") + ")" : "—";
      rows.push("| " + name + " | " + result.median.tapToReadyMs + " ms | " +
        result.median.cpuProfile.medianSampledDurationMs + " ms | " + cpuLabel + " | " +
        result.median.derivedCalculationTotalMs + " ms | " + result.median.derivedCalculationMaxMs + " ms | " +
        cell("App.Shell") + " | " + cell("App.Sidebar") + " | " + cell("App.Main") + " | " + cell("App.Topbar") + " | " +
        cell("Subject.View") + " | " + cell("Catalogue.InventoryPanel") + " | " +
        cell("Catalogue.PracticalPanel") + " | " + cell("Analysis.Workspace") + " | " +
        cell("Analysis.ObservationNotebook") + " | " + cell("Analysis.SelectedWorksheet") + " |");
    }
    rows.push("", "Full sampled CPU self-time details are available in the LABVERSE_REACT_RENDER_ATTRIBUTION JSON job log under cpuProfile.topFrames.");
    rows.push("CDP CPU sampling interval: 1,000 microseconds. Sampling adds diagnostic overhead; use function/source locations for attribution only.");
    await appendFile(process.env.GITHUB_STEP_SUMMARY, rows.join("\n") + "\n\n");
  }
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
