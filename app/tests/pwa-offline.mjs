import {chromium} from "playwright";
import assert from "node:assert/strict";
async function main() {
  const browser = await chromium.launch({headless:true});
  const context = await browser.newContext();
  const page = await context.newPage();
  try {
    await page.goto("http://127.0.0.1:4174/",{waitUntil:"networkidle"});
    await page.locator(".hero-row h1").waitFor();
    assert.equal(await page.locator("html").getAttribute("lang"), "en",
      "the learner-facing application language must remain English");
    const notebookLoadedOnDashboard = await page.evaluate(() =>
      performance.getEntriesByType("resource").some(resource => /ObservationNotebook-[^/]+\.js(?:\?|$)/.test(resource.name))
    );
    assert.equal(notebookLoadedOnDashboard,false,"Observation Notebook must stay out of the initial dashboard download");

    // The notebook is an analysis-only capability; load it when the learner
    // enters Scientific Analysis, then return to the dashboard before offline checks.
    await page.getByRole("button",{name:/Scientific Analysis/}).click();
    await page.locator(".subject-nav.physics").click();
    await page.locator(".analysis-workspace").waitFor();
    await page.waitForFunction(() =>
      performance.getEntriesByType("resource").some(resource => /ObservationNotebook-[^/]+\.js(?:\?|$)/.test(resource.name))
    );
    await page.locator(".brand").click();
    await page.locator(".hero-row h1").waitFor();
    assert.equal(await page.locator('link[rel="manifest"]').getAttribute("href"),"./manifest.webmanifest");
    const manifest = await page.evaluate(async () => { const response=await fetch("./manifest.webmanifest"); if(!response.ok) throw new Error("manifest fetch failed"); return response.json(); });
    assert.equal(manifest.name,"LabVerse — Scientific Workspace");
    assert.equal(manifest.lang,"en","the installed PWA must declare English as its language");
    assert.equal(manifest.display,"standalone");
    assert.equal(manifest.start_url,"./");
    assert.ok(manifest.icons.some(icon => icon.src === "./icon.svg"));
    await page.evaluate(async () => { await navigator.serviceWorker.ready; });
    await page.reload({waitUntil:"networkidle"});
    assert.equal(await page.evaluate(() => Boolean(navigator.serviceWorker.controller)),true,"the installed worker must control the production app");
    const cached = await page.evaluate(async () => {
      const name=(await caches.keys()).find(item => item.startsWith("labverse-shell-"));
      if(!name) return {name:null,paths:[]};
      const cache=await caches.open(name);
      return {name,paths:(await cache.keys()).map(request => new URL(request.url).pathname)};
    });
    assert.ok(cached.name,"versioned app-shell cache should exist");
    assert.ok(cached.paths.some(path => path.endsWith("/index.html")));
    assert.ok(cached.paths.some(path => path.includes("/assets/") && path.endsWith(".js")),"deferred JS chunks must be cached");
    assert.ok(cached.paths.some(path => path.includes("/assets/") && path.endsWith(".css")),"production CSS must be cached");
    await context.setOffline(true);
    await page.reload({waitUntil:"domcontentloaded"});
    await page.locator(".hero-row h1").waitFor();
    await page.locator(".offline-notice").waitFor();
    assert.match(await page.locator(".offline-notice").innerText(),/Offline mode/);
    await page.locator(".subject-card.violet").click();
    await page.getByRole("heading",{name:"Physics Lab"}).waitFor();
    assert.match(await page.locator(".offline-notice").innerText(),/Saved work stays on this device/);

    // The learner must be able to record and recover raw observations while
    // fully offline, not merely reopen the cached application shell.
    await page.locator('.workspace-tabs button', {hasText:"Scientific Analysis"}).click();
    await page.getByRole("heading", {name:"Observation notebook"}).waitFor();
    await page.locator("#observation-label").fill("Offline observation");
    await page.locator("#observation-value").fill("18.4");
    await page.locator("#observation-unit").fill("cm");
    await page.locator("#observation-notes").fill("Recorded without a network connection.");
    await page.getByRole("button", {name:"Add raw observation"}).click();
    await page.locator(".observation-record").waitFor();
    await page.getByText(/Observations saved locally on this device/i).waitFor();
    const offlineNotebook = await page.evaluate(() =>
      JSON.parse(localStorage.getItem("labverse.observation-notebook.v1.physics") || "null")
    );
    assert.equal(offlineNotebook?.subject, "physics");
    assert.equal(offlineNotebook?.records?.length, 1);
    assert.equal(offlineNotebook.records[0].label, "Offline observation");
    assert.equal(offlineNotebook.records[0].value, "18.4");
    assert.equal(offlineNotebook.records[0].unit, "cm");

    // Reload the offline application and prove the local record is restored.
    await page.reload({waitUntil:"domcontentloaded"});
    await page.locator(".hero-row h1").waitFor();
    await page.locator(".offline-notice").waitFor();
    await page.locator(".subject-card.violet").click();
    await page.getByRole("heading",{name:"Physics Lab"}).waitFor();
    await page.locator('.workspace-tabs button', {hasText:"Scientific Analysis"}).click();
    await page.locator(".observation-record").waitFor();
    assert.equal(await page.locator(".observation-record").count(), 1);
    const restoredObservation = await page.locator(".observation-record").innerText();
    assert.ok(restoredObservation.includes("Offline observation"));
    assert.ok(restoredObservation.includes("18.4 cm"));

    await page.locator(".back-button").click();

    // Candidate workbench drafts must also survive an offline browser reload.
    // This stores catalogue identity + instance identity, not a simulated 3D object.
    await page.locator(".subject-card.violet").click();
    await page.getByRole("heading",{name:"Physics Lab"}).waitFor();
    await page.locator(".workspace-tabs button", {hasText:"Virtual Experiment Lab"}).click();
    await page.locator(".content-grid .search").first().fill("Vernier caliper");
    const vernierItem = page.locator(".item").filter({
      has:page.locator("strong", {hasText:/^Vernier caliper$/})
    });
    await vernierItem.click();
    await page.locator(".detail-panel").getByRole("button", {name:/Add (selected item as candidate placeholder|Vernier Caliper 3D model to workbench)/}).click();
    await page.getByText("Setup saved on this device").waitFor();
    const savedWorkbench = await page.evaluate(() =>
      JSON.parse(localStorage.getItem("labverse.virtual-workbench.v1.physics") || "null")
    );
    assert.equal(savedWorkbench?.schemaVersion, 1);
    assert.equal(savedWorkbench?.subject, "physics");
    assert.equal(savedWorkbench?.entries?.length, 1);
    assert.equal(savedWorkbench.entries[0].sourceItemId, "NCERT-PHY-KIT-003");
    assert.ok(savedWorkbench.entries[0].instanceId.startsWith("NCERT-PHY-KIT-003::"));

    await page.reload({waitUntil:"domcontentloaded"});
    await page.locator(".hero-row h1").waitFor();
    await page.locator(".offline-notice").waitFor();
    await page.locator(".subject-card.violet").click();
    await page.getByRole("heading",{name:"Physics Lab"}).waitFor();
    await page.locator(".workspace-tabs button", {hasText:"Virtual Experiment Lab"}).click();
    await page.locator(".bench-item").waitFor();
    assert.equal(await page.locator(".bench-item").count(), 1);
    const restoredWorkbench = await page.evaluate(() =>
      JSON.parse(localStorage.getItem("labverse.virtual-workbench.v1.physics") || "null")
    );
    assert.equal(restoredWorkbench.entries[0].instanceId, savedWorkbench.entries[0].instanceId);
    assert.equal(await page.locator(".bench-item").getAttribute("data-source-id"), "NCERT-PHY-KIT-003");
    await page.locator(".back-button").click();

    await page.locator(".subject-card.amber").click();
    await page.getByRole("heading",{name:"Chemistry Lab"}).waitFor();
    await page.locator(".workspace-tabs button", {hasText:"Virtual Experiment Lab"}).click();
    assert.equal(await page.locator(".bench-item").count(), 0,
      "Chemistry must not inherit the Physics draft during offline use");
    await page.getByText("No saved setup for this subject").waitFor();
    await page.locator(".back-button").click();
    await page.locator(".subject-card.amber").click();
    await page.getByRole("heading",{name:"Chemistry Lab"}).waitFor();
    await page.locator(".back-button").click();
    await page.locator(".subject-card.teal").click();
    await page.getByRole("heading",{name:"Biology Lab"}).waitFor();

    // Research Studio's schema-v7 planning draft must remain usable
    // and recoverable offline, including blank instrument declarations and validation-dataset defaults.
    await page.locator(".workspace-tabs button", {hasText:"Research Studio"}).click();
    await page.locator(".research-workspace").waitFor();
    const offlineResearchQuestion = "Can a student-entered light-intensity observation be recorded offline?";
    await page.locator(".research-workspace textarea").nth(0).fill(offlineResearchQuestion);
    await page.getByText(/Draft saved locally on this device/i).waitFor();
    await page.getByRole("button", {name:"Preview research draft"}).click();
    await page.getByText("Research draft preview ready").waitFor();
    const savedResearchDraft = await page.evaluate(() =>
      JSON.parse(localStorage.getItem("labverse.research-studio.draft.v1") || "null")
    );
    assert.equal(savedResearchDraft?.schemaVersion, 7, "offline drafts must use the current Research Studio schema");
    assert.equal(savedResearchDraft?.draft?.validationDatasetId, "");
    assert.equal(savedResearchDraft?.draft?.validationDatasetIndependenceConfirmed, false);
    assert.equal(savedResearchDraft?.draft?.frozenCandidate, null);
    assert.equal(savedResearchDraft?.draft?.validationDataset?.origin, "LEARNER_ENTERED");
    assert.deepEqual(savedResearchDraft?.draft?.validationDataset?.pairs, []);
    for (const field of [
      "xInstrumentName", "xInstrumentUncertainty", "xInstrumentReference",
      "yInstrumentName", "yInstrumentUncertainty", "yInstrumentReference"
    ]) assert.equal(savedResearchDraft?.draft?.dataset?.[field], "");
    assert.equal(savedResearchDraft?.draft?.dataset?.xVariableDefinition, "");
    assert.equal(savedResearchDraft?.draft?.dataset?.yVariableDefinition, "");
    assert.equal(savedResearchDraft?.draft?.question, offlineResearchQuestion);
    assert.ok(Number.isFinite(Date.parse(savedResearchDraft.savedAt)));

    await page.reload({waitUntil:"domcontentloaded"});
    await page.locator(".hero-row h1").waitFor();
    await page.locator(".offline-notice").waitFor();
    await page.locator(".subject-card.teal").click();
    await page.getByRole("heading",{name:"Biology Lab"}).waitFor();
    await page.locator(".workspace-tabs button", {hasText:"Research Studio"}).click();
    await page.locator(".research-workspace").waitFor();
    assert.equal(await page.locator(".research-workspace textarea").nth(0).inputValue(), offlineResearchQuestion);
    assert.equal(await page.locator(".research-storage-status").innerText(),
      "Draft saved locally on this device. It is not uploaded or synced.");
    assert.match(await page.locator(".research-protocol-section .protocol-safety-boundary").first().innerText(), /qualified external review is still required/i);

    // A fresh query makes this a cache miss for the navigation request.
    // The worker must recover the cached index.html instead of a network page.
    const fallbackResponse = await page.goto("http://127.0.0.1:4174/?offline-navigation-check=1",{waitUntil:"domcontentloaded"});
    assert.equal(fallbackResponse?.status(),200,"uncached offline navigation should fall back to the cached app shell");
    await page.locator(".hero-row h1").waitFor();
    await page.locator(".offline-notice").waitFor();

    // Connection-state UI must recover as soon as the browser reports online,
    // and reappear if the connection is lost again.
    await context.setOffline(false);
    await page.locator(".offline-notice").waitFor({state:"detached"});
    await context.setOffline(true);
    await page.locator(".offline-notice").waitFor({state:"visible"});

    console.log("PWA acceptance: manifest, versioned precache, offline reload, offline notebook, workbench and Research Studio save/recovery, Physics/Chemistry workbench isolation, connection-state transitions, all three subject catalogues and uncached-navigation fallback PASS.");
  } finally {
    await context.setOffline(false).catch(() => {});
    await browser.close();
  }
}
main().catch(error => { console.error(error); process.exitCode=1; });
