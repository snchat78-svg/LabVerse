import { chromium } from "playwright";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

async function main() {
  const browser = await chromium.launch({headless:true,args:["--enable-webgl","--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"]});
  const errors = [];
  const results = [];
  try {
    const page = await browser.newPage({viewport:{width:1440,height:1000}});
    page.on("pageerror", error => errors.push(error.message));
    page.on("console", message => {
      if (message.type() === "error") errors.push(message.text());
    });

    await page.goto("http://127.0.0.1:4174/", {waitUntil:"networkidle"});
    await page.locator(".hero-row h1").waitFor();
    const skipLink = page.getByRole("link", {name:"Skip to main content"});
    assert.equal(await skipLink.count(), 1, "keyboard users must have a skip-navigation link");
    await page.keyboard.press("Tab");
    assert.equal(await skipLink.evaluate(element => document.activeElement === element), true,
      "the first keyboard stop must be the skip-navigation link");
    assert.ok(await skipLink.evaluate(element => element.getBoundingClientRect().top >= 0),
      "the skip-navigation link must become visible on focus");
    await skipLink.click();
    assert.equal(await page.evaluate(() => document.activeElement?.id), "main-content",
      "skip navigation must move focus to the main landmark");
    results.push("Keyboard skip-navigation and visible focus treatment");
    assert.match(await page.locator(".hero-row h1").innerText(), /Explore\. Experiment\.[\s\S]*Understand\./);
    assert.match(await page.locator(".stats").innerText(), /171/);
    assert.equal(await page.locator(".subject-card").count(), 3);
    results.push("React overview and three subjects");

    // Physics catalogue search and source detail
    const dashboardScriptUrls = await page.evaluate(() => performance.getEntriesByType("resource")
      .map(entry => entry.name).filter(url => /\/assets\/.*\.js(?:$|\?)/.test(url)));
    await page.locator(".subject-card.violet").click();
    await page.getByRole("heading", {name:"Physics Lab"}).waitFor();
    const physicsScriptUrls = await page.evaluate(() => performance.getEntriesByType("resource")
      .map(entry => entry.name).filter(url => /\/assets\/.*\.js(?:$|\?)/.test(url)));
    assert.ok(physicsScriptUrls.some(url => !dashboardScriptUrls.includes(url)),
      "opening Physics must fetch a new subject catalogue JavaScript chunk");
    results.push("Subject catalogue data loads on demand, after dashboard navigation");
    assert.equal(await page.getByRole("group", {name:"LabVerse workspaces"}).count(), 1,
      "workspace controls must use a group because they are not keyboard-managed tabs");
    assert.equal(await page.getByRole("button", {name:"Learning Lab", pressed:true}).count(), 1,
      "the current workspace must be announced as pressed");
    assert.equal(await page.getByRole("searchbox", {name:"Search Physics inventory"}).count(), 1,
      "inventory search must have a programmatic accessible name");
    assert.ok(await page.locator(".stockroom-shelf").count() > 1, "Physics stockroom must expose cabinet navigation");
    assert.match(await page.locator(".stockroom-heading").innerText(), /Browse the cabinets/);
    assert.match(await page.locator(".cabinet-review-note").innerText(), /pending subject-expert review/i);
    await page.getByRole("button", {name:/Measurement & Metrology/}).click();
    assert.ok(await page.locator(".item").count() >= 3, "measurement cabinet should show its catalogue contents");
    assert.ok(await page.getByRole("button", {name:/Alignment & Levelling/}).count() === 1, "alignment tools must have a dedicated cabinet");
    await page.getByRole("button", {name:/Alignment & Levelling/}).click();
    assert.equal(await page.locator(".item").count(), 2, "both alignment tools must be reachable from their cabinet");
    assert.match((await page.locator(".item").allInnerTexts()).join(" "), /Spirit level|Plumb line/);
    await page.getByRole("button", {name:/All stock/}).click();
    assert.equal(await page.locator(".inventory-filters select").nth(1).inputValue(), "all");
    assert.equal(await page.locator(".review-required-badge").count(), 2, "Physics must flag both disputed cabinets");
    assert.equal(await page.locator("#category-review-summary li").count(), 2, "Physics must show both unresolved category decisions");
    assert.match(await page.locator("#category-review-summary").innerText(), /Current shelf: Alignment & Levelling · desk-review alternative: Mechanics, Oscillations & Waves/);
    assert.match(await page.locator("#category-review-summary").innerText(), /Current shelf: Liquid Handling & Transfer · desk-review alternative: Fluids & Materials/);
    assert.match(await page.getByRole("button", {name:/Alignment & Levelling, review required for ALIGNMENT/}).innerText(), /Review required/);
    assert.match(await page.locator(".inventory-filters select").nth(1).locator('option[value="ALIGNMENT"]').innerText(), /Review required/);
    assert.equal(await page.locator(".item").count(), 105, "All stock must expose all Physics catalogue rows");
    results.push("Subject stockroom category cabinets and All stock navigation");
    const inventorySearch = page.locator(".content-grid .search").first();
    await inventorySearch.fill("Vernier caliper");
    const itemTypeSelect = page.locator(".inventory-filters select").nth(0);
    const categorySelect = page.locator(".inventory-filters select").nth(1);
    await itemTypeSelect.selectOption("apparatus");
    await categorySelect.selectOption("MEASUREMENT");
    assert.equal(await page.locator(".item").count(), 1);
    await itemTypeSelect.selectOption("reagent");
    assert.equal(await page.locator(".item").count(), 0);
    await itemTypeSelect.selectOption("apparatus");
    await categorySelect.selectOption("all");
    await page.getByRole("button", {name:/Vernier caliper/}).click();
    assert.match(await page.locator(".practical-panel .coverage-note").innerText(), /79\/80 tasks linked/);
    assert.match(await page.locator(".practical-panel .coverage-note").innerText(), /1 unmatched tasks/);
    results.push("Inventory type/category filters and source coverage");
    assert.match(await page.locator(".detail-panel").innerText(), /NCERT-PHY-KIT-003|Vernier caliper/);
    results.push("Physics inventory search and source detail");

    // Class filter affects practical count
    await page.locator(".class-select select").selectOption("XI");
    assert.match(await page.locator(".practical-panel .panel-head").innerText(), /41 tasks/);
    assert.equal(await page.locator(".task-list article").count(), 41);
    await page.getByRole("combobox", {name:"Filter practicals by group"}).selectOption("EXPERIMENT");
    assert.equal(await page.locator(".task-list article").count(), 17);
    await page.getByRole("combobox", {name:"Filter practicals by group"}).selectOption("all");
    results.push("Class and practical-group filter");

    // Practical -> candidate source item -> placeholder bench.
    const vernierTask = page.locator(".task-list .task").filter({hasText:"RBSE-XI-PHY-EXP-01"});
    await vernierTask.getByRole("button", {name:/Inspect mapped items/}).click();
    await vernierTask.locator(".mapped-item").filter({
      has:page.locator("strong", {hasText:/^Vernier caliper$/})
    }).click();
    assert.match(await page.locator(".detail-panel").innerText(), /NCERT-PHY-KIT-003/);
    await vernierTask.getByRole("button", {name:/Open candidate workbench with mapped items/}).click();
    assert.equal(await page.locator(".workspace-tabs button.active").innerText(), "Virtual Experiment Lab");
    assert.equal(await page.locator(".bench-item").count(), 2);
    const mappedVernierRow = page.locator('.bench-item[data-source-id="NCERT-PHY-KIT-003"]');
    const mappedBalanceRow = page.locator('.bench-item[data-source-id="NCERT-PHY-KIT-006"]');
    assert.equal(await mappedVernierRow.getAttribute("data-workbench-asset-status"), "PROCEDURAL_3D_AVAILABLE");
    assert.equal(await mappedVernierRow.getAttribute("data-workbench-asset-id"), "labverse.physics.vernier-caliper.procedural-webgl.v1");
    assert.equal(await mappedBalanceRow.getAttribute("data-workbench-asset-status"), "CANDIDATE_PLACEHOLDER");
    assert.equal(await mappedBalanceRow.getAttribute("data-workbench-asset-id"), null);
    assert.match(await page.locator(".bench-panel").innerText(), /CANDIDATE PLACEHOLDER/);
    const mappedVernier3d = page.locator('[data-testid="vernier-caliper-3d"]');
    await mappedVernier3d.waitFor();
    await page.waitForFunction(() =>
      document.querySelector('[data-testid="vernier-caliper-3d"]')?.getAttribute("data-renderer-state") === "ready",
      null, {timeout:10000}
    );
    const initialObjectX = await mappedVernier3d.getAttribute("data-object-x");
    assert.equal(initialObjectX, "0.00");
    const canvasBox = await mappedVernier3d.locator("canvas").boundingBox();
    assert.ok(canvasBox && canvasBox.width > 100 && canvasBox.height > 100, "Vernier model canvas must have a usable render area");
    await mappedVernier3d.getByRole("button", {name:"Move object"}).click();
    assert.equal(await mappedVernier3d.getAttribute("data-manipulation-mode"), "object");
    // Mode controls sit below the canvas and Playwright may scroll them into view.
    // Measure the input region after that scroll so the real mouse drag uses live viewport coordinates.
    const inputBox = await mappedVernier3d.locator(".vernier-3d-canvas-wrap").boundingBox();
    assert.ok(inputBox && inputBox.width > 100 && inputBox.height > 100, "Vernier scene input wrapper must have a usable hit area after mode selection");
    const pointerTarget = await page.evaluate(({x,y}) => {
      const target = document.elementFromPoint(x,y);
      return target?.closest(".vernier-3d-canvas-wrap") ? "scene-wrapper" : (target?.className?.toString() ?? "none");
    }, {x:inputBox.x + 90, y:inputBox.y + 110});
    assert.equal(pointerTarget, "scene-wrapper", "the scene wrapper must own the hit area above the WebGL canvas");
    await page.mouse.move(inputBox.x + 90, inputBox.y + 110);
    await page.mouse.down();
    await page.waitForFunction(() =>
      Number(document.querySelector('[data-testid="vernier-caliper-3d"]')?.getAttribute("data-pointer-down-count") ?? 0) > 0,
      null, {timeout:1500}
    );
    await page.mouse.move(inputBox.x + 120, inputBox.y + 126, {steps:3});
    await page.waitForFunction(() =>
      Number(document.querySelector('[data-testid="vernier-caliper-3d"]')?.getAttribute("data-pointer-move-count") ?? 0) > 0,
      null, {timeout:1500}
    );
    await page.mouse.up();
    await page.waitForFunction(() =>
      document.querySelector('[data-testid="vernier-caliper-3d"]')?.getAttribute("data-object-x") !== "0.00",
      null, {timeout:5000}
    );
    const movedObjectX = await mappedVernier3d.getAttribute("data-object-x");
    const movedObjectZ = await mappedVernier3d.getAttribute("data-object-z");
    assert.notEqual(movedObjectX, "0.00", "move mode must translate the instrument, not just its camera");
    assert.ok(Math.abs(Number(movedObjectX)) <= 0.3, "object movement must remain inside the bench X bound");
    assert.ok(Math.abs(Number(movedObjectZ)) <= 0.2, "object movement must remain inside the bench Z bound");
    const rotationControl = mappedVernier3d.locator('[data-testid="vernier-3d-object-rotation"]');
    await rotationControl.focus();
    for (let step = 0; step < 9; step += 1) await rotationControl.press("ArrowRight");
    await page.waitForFunction(() =>
      document.querySelector('[data-testid="vernier-caliper-3d"]')?.getAttribute("data-object-rotation-deg") === "45",
      null, {timeout:5000}
    );
    assert.equal(await mappedVernier3d.getAttribute("data-object-rotation-deg"), "45");
    await mappedVernier3d.getByRole("button", {name:"Rotate view"}).click();
    const cameraInputBox = await mappedVernier3d.locator(".vernier-3d-canvas-wrap").boundingBox();
    assert.ok(cameraInputBox && cameraInputBox.width > 100 && cameraInputBox.height > 100, "Camera orbit must use the current scene viewport bounds");
    const cameraYawBefore = await mappedVernier3d.getAttribute("data-camera-yaw");
    await page.mouse.move(cameraInputBox.x + 150, cameraInputBox.y + 100);
    await page.mouse.down();
    await page.mouse.move(cameraInputBox.x + 175, cameraInputBox.y + 100, {steps:3});
    await page.mouse.up();
    await page.waitForFunction(previous =>
      document.querySelector('[data-testid="vernier-caliper-3d"]')?.getAttribute("data-camera-yaw") !== previous,
      cameraYawBefore, {timeout:5000}
    );
    assert.equal(await mappedVernier3d.getAttribute("data-object-x"), movedObjectX, "camera orbit must not translate the instrument");
    await mappedVernier3d.getByRole("button", {name:"Reset object"}).click();
    assert.equal(await mappedVernier3d.getAttribute("data-object-x"), "0.00");
    assert.equal(await mappedVernier3d.getAttribute("data-object-z"), "0.00");
    assert.equal(await mappedVernier3d.getAttribute("data-object-rotation-deg"), "0");
    results.push("Vernier object move/rotate/reset controls are independent from camera orbit");
    // Unmount the canvas before separately testing HTML drag/drop.
    await page.locator(".bench-panel .clear-bench").click();
    assert.equal(await page.locator(".bench-item").count(), 0);
    results.push("Clearing the workbench unmounts the mapped Vernier model cleanly");
    // Desktop drag/drop now starts from an empty bench; repeated IDs stay unique.
    await page.locator(".content-grid .search").first().fill("Stopwatch with split timeout");
    const stopwatchItem = page.locator(".item").filter({has:page.locator("strong", {hasText:/^Stopwatch with split timeout$/})});
    await stopwatchItem.waitFor();
    assert.equal(await stopwatchItem.getAttribute("draggable"), "true");
    await stopwatchItem.dragTo(page.locator(".bench-panel"));
    assert.equal(await page.locator(".bench-item").count(), 1);
    assert.match(await page.locator(".bench-panel").innerText(), /Stopwatch with split timeout/);
    await stopwatchItem.dragTo(page.locator(".bench-panel"));
    assert.equal(await page.locator(".bench-item").count(), 1, "the same catalogue ID must not be duplicated");
    results.push("Virtual workbench desktop drag-and-drop and duplicate prevention");
    const stopwatchRows = page.locator('.bench-item[data-source-id="NCERT-PHY-KIT-009"]');
    assert.equal(await stopwatchRows.count(), 1);
    await stopwatchRows.getByRole("button", {name:"Add another instance of Stopwatch with split timeout"}).click();
    assert.equal(await page.locator(".bench-item").count(), 2);
    assert.equal(await stopwatchRows.count(), 2);
    assert.notEqual(
      await stopwatchRows.nth(0).getAttribute("data-instance-id"),
      await stopwatchRows.nth(1).getAttribute("data-instance-id")
    );
    results.push("Virtual workbench explicit copies have unique instance IDs and shared source provenance");
    await stopwatchRows.first().getByRole("button", {name:"Remove Stopwatch with split timeout instance 1 from workbench"}).click();
    assert.equal(await page.locator(".bench-item").count(), 1);
    assert.equal(await stopwatchRows.count(), 1);
    await stopwatchRows.getByRole("button", {name:"Remove Stopwatch with split timeout instance 1 from workbench"}).click();
    assert.equal(await page.locator(".bench-item").count(), 0);
    assert.equal(await stopwatchRows.count(), 0);
    results.push("Virtual workbench removes one repeated instance without deleting its sibling");

    // Candidate workbench drafts autosave by subject and rebuild items from current catalogue IDs.
    const clearBenchButton = page.locator(".bench-panel .clear-bench");
    if (await clearBenchButton.count()) await clearBenchButton.click();
    await page.locator(".content-grid .search").first().fill("Vernier caliper");
    const savedVernier = page.locator(".item").filter({has:page.locator("strong", {hasText:/^Vernier caliper$/})});
    await savedVernier.click();
    await page.locator(".detail-panel").getByRole("button", {name:/Add (selected item as candidate placeholder|Vernier Caliper 3D model to workbench)/}).click();
    await page.getByText("Setup saved on this device").waitFor();
    const persistedScene = page.locator('[data-testid="vernier-caliper-3d"]');
    await persistedScene.getByTestId("vernier-3d-jaw-position").focus();
    await persistedScene.getByTestId("vernier-3d-jaw-position").press("ArrowRight");
    await persistedScene.getByTestId("vernier-3d-object-rotation").focus();
    await persistedScene.getByTestId("vernier-3d-object-rotation").press("ArrowRight");
    await page.waitForFunction(() => {
      const draft = JSON.parse(window.localStorage.getItem("labverse.virtual-workbench.v1.physics") ?? "null");
      return draft?.schemaVersion === 2 && draft.entries?.[0]?.sampleDimensionMm === 12.5 &&
        draft.entries?.[0]?.sceneTransform?.rotationDeg === 5;
    });
    const savedBenchEnvelope = await page.evaluate(() => JSON.parse(window.localStorage.getItem("labverse.virtual-workbench.v1.physics") ?? "null"));
    assert.equal(savedBenchEnvelope.schemaVersion, 2);
    assert.equal(savedBenchEnvelope.subject, "physics");
    assert.equal(savedBenchEnvelope.entries.length, 1);
    assert.equal(savedBenchEnvelope.entries[0].sourceItemId, "NCERT-PHY-KIT-003");
    assert.deepEqual(savedBenchEnvelope.entries[0].sceneTransform,{x:0,z:0,rotationDeg:5});
    assert.equal(savedBenchEnvelope.entries[0].sampleDimensionMm,12.5);
    await page.reload();
    await page.locator(".subject-card.violet").click();
    await page.locator(".workspace-tabs button", {hasText:"Virtual Experiment Lab"}).click();
    assert.equal(await page.locator(".bench-item").count(), 1, "Physics candidate setup must restore after reload");
    assert.equal(await page.locator('.bench-item[data-source-id="NCERT-PHY-KIT-003"]').count(), 1);
    await page.locator('[data-testid="vernier-caliper-3d"]').waitFor();
    await page.waitForFunction(() => document.querySelector('[data-testid="vernier-caliper-3d"]')?.getAttribute("data-renderer-state") === "ready");
    assert.equal(await page.locator('[data-testid="vernier-caliper-3d"]').getAttribute("data-object-rotation-deg"),"5");
    assert.equal(await page.locator('[data-testid="vernier-3d-jaw-position"]').inputValue(),"12.5");
    assert.match(await page.locator(".bench-save-status").innerText(), /Setup saved on this device/);
    await page.locator(".back-button").click();
    await page.locator(".subject-card.amber").click();
    await page.locator(".workspace-tabs button", {hasText:"Virtual Experiment Lab"}).click();
    assert.equal(await page.locator(".bench-item").count(), 0, "Chemistry must not inherit the Physics candidate setup");
    assert.match(await page.locator(".bench-save-status").innerText(), /No saved setup for this subject/);
    // Existing schema-v1 drafts migrate to schema v2 with a safe model position.
    await page.evaluate(() => window.localStorage.setItem("labverse.virtual-workbench.v1.physics", JSON.stringify({
      schemaVersion:1,subject:"physics",savedAt:new Date().toISOString(),
      entries:[{instanceId:"NCERT-PHY-KIT-003::77",sourceItemId:"NCERT-PHY-KIT-003"}]
    })));
    await page.locator(".back-button").click();
    await page.locator(".subject-card.violet").click();
    await page.locator(".workspace-tabs button", {hasText:"Virtual Experiment Lab"}).click();
    await page.waitForFunction(() => JSON.parse(window.localStorage.getItem("labverse.virtual-workbench.v1.physics") ?? "null")?.schemaVersion === 2);
    const migratedBenchEnvelope = await page.evaluate(() => JSON.parse(window.localStorage.getItem("labverse.virtual-workbench.v1.physics") ?? "null"));
    assert.equal(migratedBenchEnvelope.entries[0].instanceId,"NCERT-PHY-KIT-003::77");
    assert.deepEqual(migratedBenchEnvelope.entries[0].sceneTransform,{x:0,z:0,rotationDeg:0});
    assert.equal(migratedBenchEnvelope.entries[0].sampleDimensionMm,12.4);
    assert.equal(await page.locator(".bench-item").count(),1,"Schema-v1 setup must restore through migration");
    await page.locator(".bench-panel .clear-bench").click();
    await page.getByText("No saved setup for this subject").waitFor();
    assert.equal(await page.evaluate(() => window.localStorage.getItem("labverse.virtual-workbench.v1.physics")), null,
      "Clear workbench must remove the persisted subject draft");

    await page.evaluate(() => window.localStorage.setItem("labverse.virtual-workbench.v1.physics", "{invalid json"));
    await page.locator(".back-button").click();
    await page.locator(".subject-card.violet").click();
    await page.locator(".workspace-tabs button", {hasText:"Virtual Experiment Lab"}).click();
    assert.equal(await page.locator(".bench-item").count(), 0, "Corrupted saved setups must never create catalogue items");
    assert.match(await page.locator(".bench-save-status").innerText(), /Saved setup was ignored because its data was invalid/);
    assert.equal(await page.evaluate(() => window.localStorage.getItem("labverse.virtual-workbench.v1.physics")), null,
      "Invalid saved setup must be removed after rejection");
    results.push("Subject-wise candidate workbench autosave, reload restore, isolation, clear and invalid-draft rejection");

    // An unmatched project stays visible with the reason; no false source match.
    await page.locator('.workspace-tabs button', {hasText:"Learning Lab"}).click();
    await page.locator(".practical-panel .search").fill("Fortin barometer");
    const fortinTask = page.locator(".task-list .task").filter({hasText:"RBSE-XI-PHY-PRJ-08"});
    await fortinTask.waitFor();
    assert.match(await fortinTask.innerText(), /No Fortin barometer or mercury barometer row appears/i);
    results.push("Unmatched Physics source gap disclosed");

    // Chemistry catalogue opens from the three-direction overview
    await page.locator(".back-button").click();
    await page.locator(".subject-card.amber").click();
    await page.getByRole("heading", {name:"Chemistry Lab"}).waitFor();
    assert.equal(await page.locator(".review-required-badge").count(), 0, "Chemistry has no desk-review proposal conflicts");
    await page.getByRole("button", {name:/Glassware & Volumetric Ware/}).click();
    assert.equal(await page.locator(".item").count(), 13, "Chemistry glassware cabinet should expose all 13 mapped rows");
    await page.getByRole("button", {name:/All stock/}).click();
    assert.equal(await page.locator(".item").count(), 177, "Chemistry All stock must expose apparatus plus reagent references");
    await page.locator(".content-grid .search").first().fill("Acetic acid");
    await page.locator(".item").filter({has:page.locator("strong", {hasText:/^Acetic acid$/})}).click();
    assert.match(await page.locator(".detail-panel").innerText(), /Reference only \/ no live use/i);

    // Biology school-managed reagent warning remains visible
    await page.locator(".back-button").click();
    await page.locator(".subject-card.teal").click();
    await page.getByRole("heading", {name:"Biology Lab"}).waitFor();
    assert.equal(await page.locator(".review-required-badge").count(), 2, "Biology must flag both disputed cabinets");
    assert.equal(await page.locator("#category-review-summary li").count(), 2, "Biology must show both unresolved category decisions");
    assert.match(await page.locator("#category-review-summary").innerText(), /Current shelf: Data & Recording · desk-review alternative: Visual Aids/);
    assert.match(await page.locator("#category-review-summary").innerText(), /Current shelf: Samples & Containers · desk-review alternative: Storage & Lab Support/);
    assert.match(await page.locator(".inventory-filters select").nth(1).locator('option[value="DATA_RECORDING"]').innerText(), /Review required/);
    await page.getByRole("button", {name:/Data & Recording/}).click();
    assert.equal(await page.locator(".item").count(), 1, "Biology data-recording cabinet should expose Graph Paper");
    assert.match((await page.locator(".item").allInnerTexts()).join(" "), /Graph Paper/);
    await page.getByRole("button", {name:/All stock/}).click();
    await page.getByRole("button", {name:/Samples & Containers/}).click();
    assert.equal(await page.locator(".item").count(), 1, "Biology sample-container cabinet should expose the Petri dish");
    assert.match((await page.locator(".item").allInnerTexts()).join(" "), /Petri Dish/);
    await page.getByRole("button", {name:/All stock/}).click();
    assert.equal(await page.locator(".item").count(), 233, "Biology All stock must expose all 233 catalogue and reagent-reference rows");
    const auditCoverage = page.locator(".visual-audit-coverage");
    assert.match(await auditCoverage.innerText(), /25 \/ 175 visually checked/i);
    assert.match(await auditCoverage.innerText(), /150 items remain OCR\/index-only/i);
    await page.locator(".content-grid .search").first().fill("Kit Box");
    await page.locator(".item").filter({has:page.locator("strong", {hasText:/^Kit Box$/})}).click();
    assert.match(await page.locator(".detail-panel").innerText(), /NOT VISUALLY CHECKED.*OCR\/index catalogue evidence only/i);
    await page.locator(".content-grid .search").first().fill("Mercury");
    await page.locator(".item").filter({has:page.locator("strong", {hasText:/^Mercury$/})}).click();
    assert.match(await page.locator(".detail-panel").innerText(), /school-managed reference \/ not supplied with kit/i);
    await page.locator(".content-grid .search").first().fill("Wire Gauze");
    await page.locator(".item").filter({has:page.locator("strong", {hasText:/^Wire Gauze$/})}).click();
    assert.match(await page.locator(".detail-panel").innerText(), /ASBESTOS HAZARD/i);
    assert.match(await page.locator(".detail-panel").innerText(), /asbestos centre/i);
    assert.match(await page.locator(".detail-panel").innerText(), /VISUALLY CHECKED in user-uploaded candidate.*PDF page 93/i);
    results.push("Biology asbestos wire-gauze warning visible");
    results.push("Biology with-microscope audit coverage and per-item visual status");
    await page.locator(".content-grid .search").first().fill("Spirit Lamp");
    await page.locator(".item").filter({has:page.locator("strong", {hasText:/^Spirit Lamp$/})}).click();
    assert.match(await page.locator(".detail-panel").innerText(), /OPEN-FLAME HAZARD/i);
    results.push("Biology open-flame spirit-lamp warning visible");
    await page.locator(".content-grid .search").first().fill("Scalpel");
    await page.locator(".item").filter({has:page.locator("strong", {hasText:/^Scalpel$/})}).click();
    assert.match(await page.locator(".detail-panel").innerText(), /SHARP TOOL/i);
    results.push("Biology sharp-tool scalpel warning visible");
    await page.locator(".content-grid .search").first().fill("Laboratory Thermometer");
    await page.locator(".item").filter({has:page.locator("strong", {hasText:/^Laboratory Thermometer$/})}).click();
    assert.match(await page.locator(".detail-panel").innerText(), /ALCOHOL-FILLED/i);
    results.push("Biology alcohol thermometer is distinguished from mercury");
    await page.locator(".content-grid .search").first().fill("Claw Hammer");
    await page.locator(".item").filter({has:page.locator("strong", {hasText:/^Claw Hammer with Handle$/})}).click();
    assert.match(await page.locator(".detail-panel").innerText(), /digital-only handling/i);
    results.push("Biology impact-tool hammer handling warning visible");
    await page.locator(".content-grid .search").first().fill("All-Pins");
    await page.locator(".item").filter({has:page.locator("strong", {hasText:/^All-Pins$/})}).click();
    assert.match(await page.locator(".detail-panel").innerText(), /Sharp points/i);
    results.push("Biology pointed pin hazard visible");
    await page.locator(".content-grid .search").first().fill("Test Tube");
    await page.locator(".item").filter({has:page.locator("strong", {hasText:/^Test Tube$/})}).click();
    assert.match(await page.locator(".detail-panel").innerText(), /Source quantity\s+12/);
    assert.match(await page.locator(".detail-panel").innerText(), /125 mm/);
    results.push("Biology test-tube dimensions and source quantity visible");
    await page.locator(".content-grid .search").first().fill("Glass Slide");
    await page.locator(".item").filter({has:page.locator("strong", {hasText:/^Glass Slide$/})}).click();
    assert.match(await page.locator(".detail-panel").innerText(), /2 packs of 50 slides \(100 total\)/);
    assert.match(await page.locator(".detail-panel").innerText(), /75 x 25 x 1 mm/);
    results.push("Biology glass-slide pack quantity and dimensions visible");
    results.push("Chemistry and Biology source/safety details");

    // The open-ended Biology project must remain unmatched until a teacher approves a topic and method.
    await page.locator('.workspace-tabs button', {hasText:"Learning Lab"}).click();
    await page.locator(".class-select select").selectOption("XII");
    await page.locator(".practical-panel .search").fill("Investigatory project");
    const biologyProject = page.locator(".task-list .task").filter({hasText:"RBSE-XII-BIO-PRJ-01"});
    await biologyProject.waitFor();
    assert.match(await biologyProject.innerText(), /no fixed title or apparatus list/i);
    assert.match(await biologyProject.innerText(), /0 candidate source item links/i);
    results.push("Unmatched Biology investigatory-project gap disclosed");

    // Virtual Experiment Lab: bench is visible, practical catalogue is not.
    await page.locator('.workspace-tabs button', {hasText:"Virtual Experiment Lab"}).click();
    assert.equal(await page.locator(".bench-panel").count(), 1);
    assert.equal(await page.locator(".practical-panel").count(), 0);
    assert.match(await page.locator(".bench-panel").innerText(), /Experiment workbench/);
    await page.locator(".detail-panel").getByRole("button", {name:/Add selected item as candidate placeholder/}).click();
    assert.equal(await page.locator(".bench-item").count(), 1);
    assert.match(await page.locator(".bench-panel").innerText(), /CANDIDATE PLACEHOLDER/);
    results.push("Virtual Experiment Lab candidate workbench");

    // Scientific Analysis must show readiness status, never fabricate results.
    await page.locator('.workspace-tabs button', {hasText:"Scientific Analysis"}).click();
    assert.match(await page.locator(".analysis-workspace").innerText(), /No validated scientific model connected/);
    assert.match(await page.locator(".analysis-workspace").innerText(), /No calculated or predicted result/);
    assert.equal(await page.locator(".bench-panel").count(), 0);
    results.push("Scientific Analysis NOT_MODELLED boundary");

    // Raw observations must be recorded as student-entered data, not model output.
    const notebookPage = await browser.newPage({viewport:{width:1280,height:900}});
    notebookPage.on("pageerror", error => errors.push(error.message));
    notebookPage.on("console", message => {
      if (message.type() === "error") errors.push(message.text());
    });
    await notebookPage.goto("http://127.0.0.1:4174/", {waitUntil:"networkidle"});
    await notebookPage.locator(".subject-card.violet").click();
    await notebookPage.locator(".class-select select").selectOption("XI");
    const notebookTask = notebookPage.locator(".task-list .task").filter({hasText:"RBSE-XI-PHY-EXP-01"});
    const notebookTaskTitle = await notebookTask.locator("strong").innerText();
    await notebookTask.getByRole("button", {name:/Inspect mapped items/}).click();
    await notebookPage.locator('.workspace-tabs button', {hasText:"Scientific Analysis"}).click();
    await notebookPage.getByRole("heading", {name:"Observation notebook"}).waitFor();
    const analysisTaskPicker = notebookPage.getByRole("combobox", {name:"Choose a Physics practical or activity"});
    assert.equal(await analysisTaskPicker.count(), 1, "Physics Analysis must let the learner choose one worksheet");
    await analysisTaskPicker.selectOption("");
    assert.equal(await notebookPage.locator(".analysis-workspace > section.panel").count(), 0,
      "clearing the practical selection must unmount every calculator worksheet");
    await analysisTaskPicker.selectOption("RBSE-XI-PHY-EXP-01");
    await notebookPage.getByRole("heading", {name:"Vernier Caliper Calculator"}).waitFor();
    assert.equal(await notebookPage.locator(".analysis-workspace > section.panel").count(), 1,
      "selecting EXP-01 must mount only its Vernier calculator");
    await analysisTaskPicker.selectOption("RBSE-XI-PHY-EXP-02");
    await notebookPage.getByRole("heading", {name:"Screw Gauge Calculator"}).waitFor();
    assert.equal(await notebookPage.locator("#vernier-calculator-title").count(), 0,
      "changing practical must unmount the previous worksheet");
    assert.equal(await notebookPage.locator("#screw-gauge-title").count(), 1,
      "selecting EXP-02 must mount its Screw Gauge worksheet");
    assert.equal(await notebookPage.locator(".analysis-workspace > section.panel").count(), 1,
      "changing practical must still leave only one calculator mounted");
    await analysisTaskPicker.selectOption("RBSE-XI-PHY-EXP-01");
    await notebookPage.getByRole("heading", {name:"Vernier Caliper Calculator"}).waitFor();
    assert.equal(await notebookPage.locator("#screw-gauge-title").count(), 0,
      "switching back to EXP-01 must unmount the Screw Gauge worksheet");
    assert.equal(await notebookPage.locator("#vernier-calculator-title").count(), 1);
    assert.equal(await notebookPage.locator(".analysis-workspace > section.panel").count(), 1);
    assert.equal(await notebookPage.locator("#observation-practical").inputValue(), "RBSE-XI-PHY-EXP-01");
    results.push("Scientific Analysis worksheet chooser mounts one selected calculator and preserves the Observation Notebook practical link");
    assert.equal(await notebookPage.locator("#observation-practical").inputValue(), "RBSE-XI-PHY-EXP-01");
    await notebookPage.locator("#observation-label").fill("Measured length");
    await notebookPage.locator("#observation-value").fill("12.5");
    await notebookPage.locator("#observation-unit").fill("cm");
    await notebookPage.locator("#observation-trial").fill("2");
    await notebookPage.locator("#observation-notes").fill("Room temperature; instrument zero checked by student.");
    await notebookPage.getByRole("button", {name:"Add raw observation"}).click();
    await notebookPage.locator(".observation-record").waitFor();
    await notebookPage.getByText(/Observations saved locally on this device/i).waitFor();
    const notebookEnvelope = await notebookPage.evaluate(() =>
      JSON.parse(localStorage.getItem("labverse.observation-notebook.v1.physics") || "null"));
    assert.equal(notebookEnvelope.schemaVersion, 1);
    assert.equal(notebookEnvelope.subject, "physics");
    assert.equal(notebookEnvelope.records.length, 1);
    assert.equal(notebookEnvelope.records[0].taskId, "RBSE-XI-PHY-EXP-01");
    assert.equal(notebookEnvelope.records[0].taskTitle, notebookTaskTitle);
    assert.equal(notebookEnvelope.records[0].label, "Measured length");
    assert.equal(notebookEnvelope.records[0].value, "12.5");
    assert.equal(notebookEnvelope.records[0].unit, "cm");
    assert.equal(notebookEnvelope.records[0].trial, 2);
    assert.equal(Number.isFinite(Date.parse(notebookEnvelope.records[0].recordedAt)), true);
    assert.match(await notebookPage.locator(".observation-boundary").innerText(), /No method validation.*practical approval/i);
    results.push("Observation notebook adds timestamped, subject/practical-linked raw readings without generating results");

    await notebookPage.reload({waitUntil:"networkidle"});
    await notebookPage.locator(".subject-card.violet").click();
    await notebookPage.locator('.workspace-tabs button', {hasText:"Scientific Analysis"}).click();
    await notebookPage.locator(".observation-record").waitFor();
    assert.equal(await notebookPage.locator(".observation-record").count(), 1);
    assert.match(await notebookPage.locator(".observation-record").innerText(), /Measured length[\s\S]*12\.5 cm/);
    const jsonDownloadPromise = notebookPage.waitForEvent("download");
    await notebookPage.locator(".observation-export-actions").getByRole("button", {name:"Export JSON"}).click();
    const jsonDownload = await jsonDownloadPromise;
    assert.match(jsonDownload.suggestedFilename(), /^labverse-observations-physics-\d{4}-\d{2}-\d{2}\.json$/);
    const jsonPath = await jsonDownload.path();
    assert.ok(jsonPath);
    const exportedNotebook = JSON.parse(await readFile(jsonPath, "utf8"));
    assert.equal(exportedNotebook.records[0].taskId, "RBSE-XI-PHY-EXP-01");
    const csvDownloadPromise = notebookPage.waitForEvent("download");
    await notebookPage.locator(".observation-export-actions").getByRole("button", {name:"Export CSV"}).click();
    const csvDownload = await csvDownloadPromise;
    assert.match(csvDownload.suggestedFilename(), /^labverse-observations-physics-\d{4}-\d{2}-\d{2}\.csv$/);
    const csvPath = await csvDownload.path();
    assert.ok(csvPath);
    const exportedCsv = await readFile(csvPath, "utf8");
    assert.match(exportedCsv, /Measured length/);
    assert.match(exportedCsv, /12\.5/);
    results.push("Observation notebook JSON and spreadsheet-ready CSV exports retain raw readings and practical provenance");

    await notebookPage.locator(".observation-record").getByRole("button", {name:"Delete observation Measured length"}).click();
    assert.equal(await notebookPage.locator(".observation-record").count(), 0);
    const observationImport = notebookPage.locator(".observation-import-input");
    await observationImport.setInputFiles(jsonPath);
    await notebookPage.locator(".observation-record").waitFor();
    assert.equal(await notebookPage.locator(".observation-record").count(), 1);
    await observationImport.setInputFiles({
      name:"unsupported-notebook.json", mimeType:"application/json",
      buffer:Buffer.from(JSON.stringify({
        schemaVersion:99, subject:"physics", savedAt:new Date().toISOString(), records:[]
      }))
    });
    await notebookPage.getByText(/Import rejected/i).waitFor();
    assert.equal(await notebookPage.locator(".observation-record").count(), 1,
      "invalid notebook import must not overwrite existing observations");
    const restoredNotebook = await notebookPage.evaluate(() =>
      JSON.parse(localStorage.getItem("labverse.observation-notebook.v1.physics") || "null"));
    assert.equal(restoredNotebook.records[0].taskId, "RBSE-XI-PHY-EXP-01");
    await notebookPage.setViewportSize({width:390,height:844});
    assert.equal(await notebookPage.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1), false,
      "the raw observation notebook must remain usable without horizontal overflow on mobile");
    assert.match(await notebookPage.locator(".analysis-workspace").innerText(), /No validated scientific model connected/);
    results.push("Observation notebook delete/import validation and mobile layout; science-model NOT_MODELLED boundary retained");

    await notebookPage.locator(".back-button").click();
    await notebookPage.locator(".subject-card.amber").click();
    await notebookPage.getByRole("heading", {name:"Chemistry Lab"}).waitFor();
    await notebookPage.locator('.workspace-tabs button', {hasText:"Scientific Analysis"}).click();
    await notebookPage.locator("#observation-notebook-title").waitFor();
    assert.equal(await notebookPage.locator(".observation-record").count(), 0,
      "Chemistry must load its own empty notebook, not Physics readings");
    await notebookPage.locator("#observation-label").fill("Colour appearance");
    await notebookPage.locator("#observation-value").fill("Amber");
    await notebookPage.locator("#observation-notes").fill("Student-entered qualitative note; no substance identification inferred.");
    await notebookPage.getByRole("button", {name:"Add raw observation"}).click();
    await notebookPage.getByText(/Observations saved locally on this device/i).waitFor();
    const chemistryEnvelope = await notebookPage.evaluate(() =>
      JSON.parse(localStorage.getItem("labverse.observation-notebook.v1.chemistry") || "null"));
    const physicsAfterChemistry = await notebookPage.evaluate(() =>
      JSON.parse(localStorage.getItem("labverse.observation-notebook.v1.physics") || "null"));
    assert.equal(chemistryEnvelope.subject, "chemistry");
    assert.equal(chemistryEnvelope.records.length, 1);
    assert.equal(chemistryEnvelope.records[0].label, "Colour appearance");
    assert.equal(physicsAfterChemistry.records.length, 1);
    assert.equal(physicsAfterChemistry.records[0].label, "Measured length");
    await notebookPage.locator(".observation-import-input").setInputFiles(jsonPath);
    await notebookPage.getByText(/Import rejected/i).waitFor();
    assert.equal(await notebookPage.locator(".observation-record").count(), 1,
      "Chemistry must reject a Physics notebook import without overwriting its own record");
    const chemistryJsonPromise = notebookPage.waitForEvent("download");
    await notebookPage.locator(".observation-export-actions").getByRole("button", {name:"Export JSON"}).click();
    const chemistryJsonDownload = await chemistryJsonPromise;
    const chemistryJsonPath = await chemistryJsonDownload.path();
    assert.ok(chemistryJsonPath);

    await notebookPage.locator(".back-button").click();
    await notebookPage.locator(".subject-card.teal").click();
    await notebookPage.getByRole("heading", {name:"Biology Lab"}).waitFor();
    await notebookPage.locator('.workspace-tabs button', {hasText:"Scientific Analysis"}).click();
    await notebookPage.locator("#observation-notebook-title").waitFor();
    assert.equal(await notebookPage.locator(".observation-record").count(), 0,
      "Biology must load its own empty notebook, not Physics or Chemistry readings");
    await notebookPage.locator("#observation-label").fill("Specimen appearance");
    await notebookPage.locator("#observation-value").fill("Brown");
    await notebookPage.locator("#observation-notes").fill("Student-entered visual description only.");
    await notebookPage.getByRole("button", {name:"Add raw observation"}).click();
    await notebookPage.getByText(/Observations saved locally on this device/i).waitFor();
    await notebookPage.locator(".observation-import-input").setInputFiles(chemistryJsonPath);
    await notebookPage.getByText(/Import rejected/i).waitFor();
    assert.equal(await notebookPage.locator(".observation-record").count(), 1,
      "Biology must reject a Chemistry notebook import without overwriting its own record");
    const subjectEnvelopes = await notebookPage.evaluate(() => Object.fromEntries(
      ["physics", "chemistry", "biology"].map(subject => [
        subject,
        JSON.parse(localStorage.getItem("labverse.observation-notebook.v1." + subject) || "null")
      ])
    ));
    assert.equal(subjectEnvelopes.biology.subject, "biology");
    assert.equal(subjectEnvelopes.biology.records.length, 1);
    assert.equal(subjectEnvelopes.chemistry.records.length, 1);
    assert.equal(subjectEnvelopes.physics.records.length, 1);

    await notebookPage.locator(".back-button").click();
    await notebookPage.locator(".subject-card.violet").click();
    await notebookPage.getByRole("heading", {name:"Physics Lab"}).waitFor();
    await notebookPage.locator('.workspace-tabs button', {hasText:"Scientific Analysis"}).click();
    await notebookPage.locator("#observation-notebook-title").waitFor();
    assert.equal(await notebookPage.locator(".observation-record").count(), 1,
      "returning to Physics must restore only its saved record");
    assert.match(await notebookPage.locator(".observation-record").innerText(), /Measured length[\s\S]*12\.5 cm/);
    assert.equal(await notebookPage.locator(".observation-record").getByText("Colour appearance").count(), 0);
    assert.equal(await notebookPage.locator(".observation-record").getByText("Specimen appearance").count(), 0);
    results.push("Observation Notebook subject isolation and persistence across Physics/Chemistry/Biology navigation");

    await notebookPage.close();

    // Descriptive analysis: group only matching practical + label + unit, without changing raw values.
    const analysisStatsPage = await browser.newPage({viewport:{width:1280,height:900}});
    analysisStatsPage.on("pageerror", error => errors.push(error.message));
    analysisStatsPage.on("console", message => {
      if (message.type() === "error") errors.push(message.text());
    });
    await analysisStatsPage.goto("http://127.0.0.1:4174/", {waitUntil:"networkidle"});
    await analysisStatsPage.locator(".subject-card.violet").click();
    await analysisStatsPage.locator(".class-select select").selectOption("XI");
    await analysisStatsPage.locator('.workspace-tabs button', {hasText:"Scientific Analysis"}).click();
    const statsTaskPicker = analysisStatsPage.getByRole("combobox", {name:"Choose a Physics practical or activity"});
    await statsTaskPicker.selectOption("RBSE-XI-PHY-EXP-01");

    const addNotebookReading = async ({label, value, unit = "", trial = ""}) => {
      await analysisStatsPage.locator("#observation-label").fill(label);
      await analysisStatsPage.locator("#observation-value").fill(value);
      await analysisStatsPage.locator("#observation-unit").fill(unit);
      await analysisStatsPage.locator("#observation-trial").fill(trial);
      await analysisStatsPage.getByRole("button", {name:"Add raw observation"}).click();
    };
    await addNotebookReading({label:"Repeated length", value:"12.4", unit:"cm", trial:"1"});
    await addNotebookReading({label:"Repeated length", value:"12.5", unit:"cm", trial:"2"});
    await addNotebookReading({label:"Repeated length", value:"12.6", unit:"cm", trial:"3"});
    await addNotebookReading({label:"Repeated length", value:"0.125", unit:"m", trial:"4"});
    await addNotebookReading({label:"Appearance", value:"cloudy"});
    await addNotebookReading({label:"Constant voltage", value:"5", unit:"V", trial:"1"});
    await addNotebookReading({label:"Constant voltage", value:"5", unit:"V", trial:"2"});
    await addNotebookReading({label:"Signed offset", value:"-2", unit:"°C", trial:"1"});
    await addNotebookReading({label:"Signed offset", value:"4", unit:"°C", trial:"2"});
    const centimetreSummary = analysisStatsPage.locator(".observation-analysis-group").filter({hasText:"Repeated length"}).filter({hasText:"cm"});
    assert.equal(await analysisStatsPage.locator(".observation-analysis-group").count(), 4,
      "the same label in cm and m must remain separate, and independent observation labels must have their own groups");
    assert.match(await centimetreSummary.innerText(), /3 numeric readings/);
    assert.match(await centimetreSummary.innerText(), /Mean[\s\S]*12.5 cm/);
    assert.match(await centimetreSummary.innerText(), /Median[\s\S]*12.5 cm/);
    assert.match(await centimetreSummary.innerText(), /Range[\s\S]*0.2 cm/);
    assert.match(await centimetreSummary.innerText(), /Sample standard deviation[\s\S]*0.1 cm/);
    const centimetreChart = centimetreSummary.locator("svg[role='img']");
    assert.equal(await centimetreChart.count(), 1,
      "two or more readings in the same exact-unit group must render a reading-sequence chart");
    assert.match(await centimetreChart.getAttribute("aria-label"), /oldest to newest.*cm/i);
    assert.equal(await centimetreChart.locator("circle").count(), 3,
      "the sequence chart must retain one plotted point per numeric reading");
    assert.deepEqual(await centimetreChart.locator("text[data-axis='y-tick-label']").allTextContents(), ["12.6", "12.5", "12.4"],
      "the vertical scale must show maximum, midpoint and minimum in the recorded unit");
    assert.equal(await centimetreChart.locator("line[data-axis='y-grid']").count(), 3);
    assert.equal(await centimetreChart.locator("text").filter({hasText:"Reading (cm)"}).count(), 1);
    assert.equal(await centimetreChart.locator("text").filter({hasText:"Recorded order"}).count(), 1);
    assert.match(await centimetreSummary.innerText(), /Recorded order only; points are not fitted/i);

    const constantSummary = analysisStatsPage.locator(".observation-analysis-group").filter({hasText:"Constant voltage"});
    const constantChart = constantSummary.locator("svg[role='img']");
    assert.equal(await constantChart.locator("circle").count(), 2);
    assert.equal(await constantChart.locator("line[data-axis='y-grid']").count(), 1,
      "identical readings must use one centred tick instead of dividing by a zero range");
    assert.deepEqual(await constantChart.locator("text[data-axis='y-tick-label']").allTextContents(), ["5"]);

    const signedSummary = analysisStatsPage.locator(".observation-analysis-group").filter({hasText:"Signed offset"});
    const signedChart = signedSummary.locator("svg[role='img']");
    assert.deepEqual(await signedChart.locator("text[data-axis='y-tick-label']").allTextContents(), ["4", "1", "-2"],
      "negative and positive readings must share a correctly labelled numeric scale");

    const metreSummary = analysisStatsPage.locator(".observation-analysis-group").filter({hasText:"1 numeric reading · m"});
    assert.match(await metreSummary.innerText(), /1 numeric reading/);
    assert.match(await metreSummary.innerText(), /Not available \(n < 2\)/);
    assert.equal(await metreSummary.locator("svg[role='img']").count(), 0,
      "a single reading must not imply a trend line");
    assert.match(await analysisStatsPage.locator(".observation-analysis-excluded").innerText(), /non-numeric entries excluded.*1/i);
    assert.equal(await analysisStatsPage.locator(".observation-record").count(), 9);
    assert.equal(await analysisStatsPage.locator(".observation-record").filter({hasText:"12.4 cm"}).count(), 1,
      "descriptive analysis must not alter original recorded values");
    await statsTaskPicker.selectOption("");
    assert.equal(await analysisStatsPage.locator(".observation-analysis-group").count(), 0,
      "clearing the practical selection must not mix task-linked readings into standalone analysis");
    assert.match(await analysisStatsPage.locator(".observation-analysis-scope").innerText(), /Standalone entries only/i);
    await statsTaskPicker.selectOption("RBSE-XI-PHY-EXP-01");
    await analysisStatsPage.setViewportSize({width:390,height:844});
    assert.equal(await analysisStatsPage.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1), false,
      "descriptive analysis must remain responsive on a phone viewport");
    await analysisStatsPage.waitForFunction(() => {
      const envelope = JSON.parse(window.localStorage.getItem("labverse.observation-notebook.v1.physics") || "null");
      return envelope?.records?.length === 9;
    }, null, {timeout:5000});
    const persistedAnalysisRecords = await analysisStatsPage.evaluate(() =>
      JSON.parse(localStorage.getItem("labverse.observation-notebook.v1.physics") || "null")
    );
    assert.equal(persistedAnalysisRecords.records.length, 9,
      "all nine raw observations must be persisted before reload");
    await analysisStatsPage.reload({waitUntil:"networkidle"});
    await analysisStatsPage.locator(".subject-card.violet").click();
    await analysisStatsPage.locator(".class-select select").selectOption("XI");
    await analysisStatsPage.locator('.workspace-tabs button', {hasText:"Scientific Analysis"}).click();
    const restoredStatsTaskPicker = analysisStatsPage.getByRole("combobox", {name:"Choose a Physics practical or activity"});
    await restoredStatsTaskPicker.waitFor({state:"visible"});
    await restoredStatsTaskPicker.selectOption("RBSE-XI-PHY-EXP-01");
    assert.equal(await restoredStatsTaskPicker.inputValue(), "RBSE-XI-PHY-EXP-01",
      "the restored analysis must be scoped to the previously recorded practical");
    await analysisStatsPage.waitForFunction(() =>
      document.querySelectorAll(".observation-analysis-group").length === 4,
      null, {timeout:5000}
    );
    assert.equal(await analysisStatsPage.locator(".observation-analysis-group").count(), 4,
      "descriptive summaries must rebuild from locally restored raw records");
    assert.equal(await analysisStatsPage.locator(".observation-record").count(), 9);
    results.push("Observation Notebook descriptive analysis: task/label/unit isolation, unit-labelled graph axes, constant and signed-value scales, mean, median, range, sample SD, qualitative exclusion, raw-value preservation, local restore and mobile layout");
    await analysisStatsPage.close();

    // Vernier calculator: least count, signed zero error, corrected readings and mean.
    const vernierPage = await browser.newPage({viewport:{width:1280,height:900}});
    vernierPage.on("pageerror", error => errors.push(error.message));
    vernierPage.on("console", message => {
      if (message.type() === "error") errors.push(message.text());
    });
    await vernierPage.goto("http://127.0.0.1:4174/", {waitUntil:"networkidle"});
    await vernierPage.locator(".subject-card.violet").click();
    await vernierPage.locator(".class-select select").selectOption("XI");
    const vernierPracticalCard = vernierPage.locator(".task-list .task").filter({hasText:"RBSE-XI-PHY-EXP-01"});
    await vernierPracticalCard.getByRole("button", {name:/Inspect mapped items/}).click();
    await vernierPage.locator('.workspace-tabs button', {hasText:"Scientific Analysis"}).click();
    await vernierPage.getByRole("heading", {name:"Vernier Caliper Calculator"}).waitFor();
    assert.equal(await vernierPage.locator("#vernier-main-division").inputValue(), "1");
    assert.equal(await vernierPage.locator("#vernier-division-count").inputValue(), "10");
    assert.match(await vernierPage.locator(".vernier-calibration-summary").innerText(), /0\.1 mm/);
    assert.match(await vernierPage.locator(".vernier-mean-result").innerText(), /0 \/ 3 valid readings/);
    const vernierRows = vernierPage.locator(".vernier-reading-table tbody tr");
    assert.equal(await vernierRows.count(), 3);
    for (const [index, coincidence] of [4,5,6].entries()) {
      await vernierRows.nth(index).locator('input[aria-label*="main scale reading"]').fill("12");
      await vernierRows.nth(index).locator('input[aria-label*="coinciding vernier division"]').fill(String(coincidence));
    }
    assert.match(await vernierRows.nth(0).innerText(), /0\.4 mm[\s\S]*12\.4 mm[\s\S]*12\.4 mm/);
    assert.match(await vernierPage.locator(".vernier-mean-result").innerText(), /12\.5 mm/);
    results.push("Vernier calculator example configuration: LC, main-scale reading, Vernier fraction and three-reading mean");

    await vernierPage.locator("#vernier-zero-direction").selectOption("positive");
    await vernierPage.locator("#vernier-zero-coincidence").fill("2");
    assert.match(await vernierPage.locator(".vernier-calibration-summary").innerText(), /\+0\.2 mm/);
    assert.match(await vernierPage.locator(".vernier-mean-result").innerText(), /12\.3 mm/);
    results.push("Vernier positive zero error is subtracted from every observed reading");

    await vernierPage.locator("#vernier-zero-direction").selectOption("negative");
    assert.match(await vernierPage.locator(".vernier-calibration-summary").innerText(), /-0\.2 mm/);
    assert.match(await vernierPage.locator(".vernier-mean-result").innerText(), /12\.7 mm/);
    results.push("Vernier negative zero error is subtracted with its sign and increases the corrected value");

    await vernierPage.locator("#vernier-unit").selectOption("cm");
    assert.equal(await vernierPage.locator("#vernier-main-division").inputValue(), "0.1");
    assert.equal(await vernierRows.nth(0).locator('input[aria-label*="main scale reading"]').inputValue(), "1.2");
    assert.match(await vernierPage.locator(".vernier-calibration-summary").innerText(), /0\.01 cm/);
    assert.match(await vernierPage.locator(".vernier-mean-result").innerText(), /1\.27 cm/);
    results.push("Vernier unit switch preserves physical scale values and recalculates in centimetres");

    await vernierRows.nth(0).locator('input[aria-label*="main scale reading"]').fill("1.25");
    assert.match(await vernierRows.nth(0).innerText(), /must fall on a main-scale division/i);
    await vernierRows.nth(0).locator('input[aria-label*="main scale reading"]').fill("1.2");
    await vernierRows.nth(1).locator('input[aria-label*="coinciding vernier division"]').fill("10");
    assert.match(await vernierRows.nth(1).innerText(), /must be an integer from 0 to 9/i);
    assert.match(await vernierPage.locator(".vernier-mean-result").innerText(), /2 \/ 3 valid readings/);
    await vernierRows.nth(1).locator('input[aria-label*="coinciding vernier division"]').fill("5");
    await vernierPage.setViewportSize({width:390,height:844});
    const vernierOverflow = await vernierPage.evaluate(() => ({
      pageWidth: document.documentElement.scrollWidth,
      viewportWidth: window.innerWidth,
      elements: Array.from(document.querySelectorAll("body *"))
        .map(element => {
          const rect = element.getBoundingClientRect();
          return {
            tag: element.tagName,
            className: typeof element.className === "string" ? element.className : "",
            id: element.id,
            left: Math.round(rect.left),
            right: Math.round(rect.right),
            width: Math.round(rect.width),
            scrollWidth: element.scrollWidth,
            clientWidth: element.clientWidth
          };
        })
        .filter(item => item.right > window.innerWidth + 1 || item.left < -1)
        .slice(-12),
      containers: [".main", ".subject-view", ".analysis-workspace", ".vernier-calculator", ".vernier-table-wrap", ".vernier-reading-table"]
        .map(selector => {
          const element = document.querySelector(selector);
          if (!element) return {selector, found:false};
          const rect = element.getBoundingClientRect();
          const style = getComputedStyle(element);
          return {
            selector,
            found:true,
            left: Math.round(rect.left),
            right: Math.round(rect.right),
            width: Math.round(rect.width),
            scrollWidth: element.scrollWidth,
            clientWidth: element.clientWidth,
            cssWidth: style.width,
            minWidth: style.minWidth,
            maxWidth: style.maxWidth,
            overflowX: style.overflowX,
            display: style.display,
            position: style.position
          };
        })
    }));
    assert.equal(vernierOverflow.pageWidth > vernierOverflow.viewportWidth + 1, false,
      `Vernier calculator must not create page-level horizontal overflow on a phone viewport: ${JSON.stringify(vernierOverflow)}`);
    assert.equal(await vernierRows.count(), 3);
    results.push("Vernier calculator rejects off-scale MSR/coincidence inputs and remains responsive on mobile");

    await vernierPage.getByRole("button", {name:"Save corrected result to Observation Notebook"}).click();
    await vernierPage.getByText(/Result and settings saved locally/i).waitFor();
    const transferredVernier = await vernierPage.evaluate(() =>
      JSON.parse(localStorage.getItem("labverse.observation-notebook.v1.physics") || "null"));
    assert.equal(transferredVernier.records.length, 1);
    assert.equal(transferredVernier.records[0].taskId, "RBSE-XI-PHY-EXP-01");
    assert.equal(transferredVernier.records[0].taskClass, "XI");
    assert.equal(transferredVernier.records[0].value, "1.27");
    assert.equal(transferredVernier.records[0].unit, "cm");
    assert.match(transferredVernier.records[0].notes, /Main-scale division: 0.1 cm/);
    assert.match(transferredVernier.records[0].notes, /signed zero error -0.02 cm/);
    assert.match(transferredVernier.records[0].notes, /MSR=1.2 cm/);
    results.push("Vernier corrected mean transfers to the XI practical notebook with scale setup, zero correction and individual readings");

    // First supported procedural WebGL apparatus: live jaw movement and simulated notebook transfer.
    await vernierPage.locator('.workspace-tabs button', {hasText:"Virtual Experiment Lab"}).click();
    await vernierPage.getByRole("button", {name:"Load Vernier Caliper 3D model"}).click();
    const vernier3d = vernierPage.locator('[data-testid="vernier-caliper-3d"]');
    await vernier3d.waitFor();
    await vernierPage.waitForFunction(() =>
      document.querySelector('[data-testid="vernier-caliper-3d"]')?.getAttribute("data-renderer-state") === "ready",
      null, {timeout:10000}
    );
    const vernierJawControl = vernier3d.getByTestId("vernier-3d-jaw-position");
    await vernierJawControl.focus();
    await vernierJawControl.press("ArrowRight");
    assert.match(await vernierPage.locator('[data-testid="vernier-3d-reading"]').innerText(), /^12\.5 mm$/);
    await vernierPage.getByRole("button", {name:"Record simulated reading to Observation Notebook"}).click();
    await vernierPage.getByRole("heading", {name:"Observation notebook"}).waitFor();
    await vernierPage.getByText(/Result and settings saved locally/i).waitFor();
    const vernier3dTransfer = await vernierPage.evaluate(() =>
      JSON.parse(localStorage.getItem("labverse.observation-notebook.v1.physics") || "null"));
    assert.equal(vernier3dTransfer.records.length, 2);
    const simulatedVernierRecord = vernier3dTransfer.records.find(record =>
      record.label === "Simulated sample dimension (Vernier caliper)");
    assert.ok(simulatedVernierRecord);
    assert.equal(simulatedVernierRecord.value, "12.5");
    assert.equal(simulatedVernierRecord.unit, "mm");
    assert.match(simulatedVernierRecord.notes, /SIMULATED OBSERVATION/);
    assert.match(simulatedVernierRecord.notes, /not a physical instrument reading/i);
    results.push("Interactive WebGL Vernier model, jaw-driven live calculation and explicitly simulated local notebook transfer");
    await vernierPage.close();

    // Screw Gauge calculator: pitch, least count, signed zero error and all three NCERT measurement uses.
    const screwPage = await browser.newPage({viewport:{width:1280,height:900}});
    screwPage.on("pageerror", error => errors.push(error.message));
    screwPage.on("console", message => {
      if (message.type() === "error") errors.push(message.text());
    });
    await screwPage.goto("http://127.0.0.1:4174/", {waitUntil:"networkidle"});
    await screwPage.locator(".subject-card.violet").click();
    await screwPage.locator(".class-select select").selectOption("XI");
    const screwPracticalCard = screwPage.locator(".task-list .task").filter({hasText:"RBSE-XI-PHY-EXP-02"});
    await screwPracticalCard.getByRole("button", {name:/Inspect mapped items/}).click();
    await screwPage.locator('.workspace-tabs button', {hasText:"Scientific Analysis"}).click();
    await screwPage.getByRole("heading", {name:"Screw Gauge Calculator"}).waitFor();
    assert.equal(await screwPage.locator("#screw-pitch-distance").inputValue(), "10");
    assert.equal(await screwPage.locator("#screw-complete-rotations").inputValue(), "10");
    assert.match(await screwPage.locator(".screw-calibration-summary").innerText(), /1 mm[\s\S]*0\.01 mm[\s\S]*0 mm/);
    const screwRows = screwPage.locator(".screw-reading-table tbody tr");
    assert.equal(await screwRows.count(), 8);
    for (let i=0;i<8;i++) {
      await screwRows.nth(i).locator('input[aria-label*="linear scale reading"]').fill("0");
      await screwRows.nth(i).locator('input[aria-label*="circular scale division"]').fill(String(30+i));
    }
    assert.match(await screwPage.locator(".screw-mean-result").innerText(), /0\.335 mm/);
    results.push("Screw Gauge pitch and least count: 10 mm / 10 turns / 100 circular divisions gives 1 mm pitch and 0.01 mm LC; four paired wire positions");

    await screwPage.locator("#screw-zero-direction").selectOption("positive");
    await screwPage.locator("#screw-zero-division").fill("2");
    assert.match(await screwPage.locator(".screw-calibration-summary").innerText(), /\+0\.02 mm/);
    assert.match(await screwPage.locator(".screw-mean-result").innerText(), /0\.315 mm/);
    results.push("Screw Gauge positive zero error is subtracted from paired wire-diameter readings");

    await screwPage.locator("#screw-zero-direction").selectOption("negative");
    await screwPage.locator("#screw-zero-division").fill("98");
    assert.match(await screwPage.locator(".screw-calibration-summary").innerText(), /-0\.02 mm/);
    assert.match(await screwPage.locator(".screw-mean-result").innerText(), /0\.355 mm/);
    results.push("Screw Gauge negative zero error uses the wrapped circular division count and is subtracted with its sign");

    await screwPage.locator("#screw-unit").selectOption("cm");
    assert.equal(await screwPage.locator("#screw-pitch-distance").inputValue(), "1");
    assert.equal(await screwPage.locator("#screw-linear-division").inputValue(), "0.1");
    assert.match(await screwPage.locator(".screw-calibration-summary").innerText(), /0\.001 cm/);
    assert.match(await screwPage.locator(".screw-mean-result").innerText(), /0\.0355 cm/);
    results.push("Screw Gauge unit conversion preserves physical values and recalculates least count in centimetres");
    await screwPage.locator("#screw-unit").selectOption("mm");

    await screwPage.locator("#screw-measurement-type").selectOption("sheet");
    let screwSheetRows = screwPage.locator(".screw-reading-table tbody tr");
    assert.equal(await screwSheetRows.count(), 5);
    for (let i=0;i<5;i++) {
      await screwSheetRows.nth(i).locator('input[aria-label*="linear scale reading"]').fill("1");
      await screwSheetRows.nth(i).locator('input[aria-label*="circular scale division"]').fill(String(i*10));
    }
    assert.match(await screwPage.locator(".screw-mean-result").innerText(), /1\.22 mm/);
    results.push("Screw Gauge sheet thickness uses five positions and the corrected mean");

    await screwPage.locator("#screw-measurement-type").selectOption("lamina");
    const screwLaminaRows = screwPage.locator(".screw-reading-table tbody tr");
    assert.equal(await screwLaminaRows.count(), 5);
    for (let i=0;i<5;i++) {
      await screwLaminaRows.nth(i).locator('input[aria-label*="linear scale reading"]').fill("1");
      await screwLaminaRows.nth(i).locator('input[aria-label*="circular scale division"]').fill(String(i*10));
    }
    await screwPage.locator("#screw-lamina-area").fill("250");
    assert.match(await screwPage.locator(".screw-volume-result").innerText(), /305 mm³/);
    results.push("Screw Gauge irregular lamina volume multiplies graph-paper area by corrected mean thickness");

    await screwLaminaRows.nth(0).locator('input[aria-label*="circular scale division"]').fill("100");
    assert.match(await screwLaminaRows.nth(0).innerText(), /circular division must be an integer from 0 to 99/i);
    await screwLaminaRows.nth(0).locator('input[aria-label*="circular scale division"]').fill("0");
    await screwPage.setViewportSize({width:390,height:844});
    assert.equal(await screwPage.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1), false,
      "Screw Gauge table must scroll internally without page-level mobile overflow");
    results.push("Screw Gauge rejects invalid circular divisions and remains responsive on a mobile viewport");

    await screwPage.getByRole("button", {name:"Save corrected result to Observation Notebook"}).click();
    await screwPage.getByText(/Result and settings saved locally/i).waitFor();
    const transferredScrew = await screwPage.evaluate(() =>
      JSON.parse(localStorage.getItem("labverse.observation-notebook.v1.physics") || "null"));
    assert.equal(transferredScrew.records.length, 2);
    assert.deepEqual(transferredScrew.records.map(record => record.taskId), ["RBSE-XI-PHY-EXP-02","RBSE-XI-PHY-EXP-02"]);
    assert.deepEqual(transferredScrew.records.map(record => record.value), ["1.22","305"]);
    assert.equal(transferredScrew.records[0].unit, "mm");
    assert.equal(transferredScrew.records[1].unit, "mm³");
    assert.match(transferredScrew.records[0].notes, /Pitch distance: 10 mm over 10 complete rotations/);
    assert.match(transferredScrew.records[0].notes, /signed zero error: -0.02 mm/);
    assert.match(transferredScrew.records[0].notes, /Graph-paper outline area: 250 mm²/);
    assert.match(transferredScrew.records[0].notes, /circular division=40/);
    results.push("Screw Gauge lamina transfer saves corrected thickness and volume with pitch, divisions, zero error, area and raw readings");
    await screwPage.close();


    // Spherometer: four paired sphere/plane readings, three-leg geometry and notebook transfer.
    const spherometerPage = await browser.newPage({viewport:{width:1280,height:900}});
    spherometerPage.on("pageerror", error => errors.push(error.message));
    spherometerPage.on("console", message => {
      if (message.type() === "error") errors.push(message.text());
    });
    await spherometerPage.goto("http://127.0.0.1:4174/", {waitUntil:"networkidle"});
    await spherometerPage.locator(".subject-card.violet").click();
    await spherometerPage.locator(".class-select select").selectOption("XI");
    const spherometerTask = spherometerPage.locator(".task-list .task").filter({hasText:"RBSE-XI-PHY-EXP-03"});
    await spherometerTask.getByRole("button", {name:/Inspect mapped items/}).click();
    await spherometerPage.locator('.workspace-tabs button', {hasText:"Scientific Analysis"}).click();
    await spherometerPage.getByRole("heading", {name:"Spherometer Calculator"}).waitFor();
    const spherometerCalibrationText = await spherometerPage.locator(".screw-calibration-summary").innerText();
    assert.ok(spherometerCalibrationText.includes("1 mm") && spherometerCalibrationText.includes("0.01 mm"));
    for (const [id,value] of [["#spherometer-leg-ab","30"],["#spherometer-leg-bc","30"],["#spherometer-leg-ca","30"]]) {
      await spherometerPage.locator(id).fill(value);
    }
    const spherometerRows = spherometerPage.locator(".spherometer-reading-table tbody tr");
    assert.equal(await spherometerRows.count(), 4);
    for (let i=1;i<=4;i++) {
      await spherometerPage.getByLabel("Spherical surface main scale reading "+i).fill("2");
      await spherometerPage.getByLabel("Spherical surface circular division "+i).fill("50");
      await spherometerPage.getByLabel("Spherical surface circular zero side "+i).selectOption("below");
      await spherometerPage.getByLabel("Plane reference main scale reading "+i).fill("1");
      await spherometerPage.getByLabel("Plane reference circular division "+i).fill("50");
      await spherometerPage.getByLabel("Plane reference circular zero side "+i).selectOption("below");
    }
    assert.match(await spherometerPage.locator(".spherometer-geometry-result").innerText(), /Mean leg spacing l: 30 mm/);
    const spherometerResultText = await spherometerPage.locator(".spherometer-mean-result").innerText();
    assert.match(spherometerResultText, /Mean sagitta h/);
    assert.match(spherometerResultText, /1 mm/);
    assert.match(spherometerResultText, /Radius of curvature R/);
    assert.ok(spherometerResultText.includes("150.5 mm"));
    assert.equal(await spherometerPage.getByRole("button", {name:"Save radius of curvature to Observation Notebook"}).isEnabled(), true);
    await spherometerPage.getByRole("button", {name:"Save radius of curvature to Observation Notebook"}).click();
    await spherometerPage.getByText(/Result and settings saved locally/i).waitFor({timeout:3000});
    const transferredSpherometer = await spherometerPage.evaluate(() =>
      JSON.parse(localStorage.getItem("labverse.observation-notebook.v1.physics") || "null"));
    assert.equal(transferredSpherometer.records[0].taskId, "RBSE-XI-PHY-EXP-03");
    assert.equal(transferredSpherometer.records[0].value, "150.5");
    assert.equal(transferredSpherometer.records[0].unit, "mm");
    assert.match(transferredSpherometer.records[0].notes, /Pitch distance: 1 mm over 1 complete rotations/);
    assert.match(transferredSpherometer.records[0].notes, /AB=30 mm; BC=30 mm; CA=30 mm/);
    assert.match(transferredSpherometer.records[0].notes, /direction=below/);
    assert.match(transferredSpherometer.records[0].notes, /Mean sagitta h: 1 mm/);
    assert.match(transferredSpherometer.records[0].notes, /Transfer source: Spherometer/);
    results.push("Spherometer calculates signed below-zero scale readings, mean sagitta and exact spherical-cap radius, then transfers all geometry and readings to the XI notebook");
    await spherometerPage.close();


    // Beam Balance: two objects, gram + milligram standard masses, three repeats each, atomic notebook transfer.
    const beamPage = await browser.newPage({viewport:{width:1280,height:900}});
    beamPage.on("pageerror", error => errors.push(error.message));
    beamPage.on("console", message => {
      if (message.type() === "error") errors.push(message.text());
    });
    await beamPage.goto("http://127.0.0.1:4174/", {waitUntil:"networkidle"});
    await beamPage.locator(".subject-card.violet").click();
    await beamPage.locator(".class-select select").selectOption("XI");
    const beamTask = beamPage.locator(".task-list .task").filter({hasText:"RBSE-XI-PHY-EXP-04"});
    await beamTask.getByRole("button", {name:/Inspect mapped items/}).click();
    await beamPage.locator('.workspace-tabs button', {hasText:"Scientific Analysis"}).click();
    await beamPage.getByRole("heading", {name:"Beam Balance — Mass of Two Objects"}).waitFor();
    assert.match(await beamPage.locator(".beam-balance-principle").innerText(), /m g x₁ = m₁ g x₂[\s\S]*m = m₁/);
    const beamTrials = [
      ["Object 1",100,250],["Object 1",100,260],["Object 1",100,240],
      ["Object 2",50,500],["Object 2",50,600],["Object 2",50,700]
    ];
    for(let i=0;i<3;i++){
      await beamPage.getByLabel("Object 1 gram standard masses trial "+(i+1)).fill(String(beamTrials[i][1]));
      await beamPage.getByLabel("Object 1 milligram standard masses trial "+(i+1)).fill(String(beamTrials[i][2]));
      await beamPage.getByLabel("Object 2 gram standard masses trial "+(i+1)).fill(String(beamTrials[i+3][1]));
      await beamPage.getByLabel("Object 2 milligram standard masses trial "+(i+1)).fill(String(beamTrials[i+3][2]));
    }
    assert.ok((await beamPage.locator("#beam-object-first-mean").innerText()).includes("100.25 g"));
    assert.ok((await beamPage.locator("#beam-object-second-mean").innerText()).includes("50.6 g"));
    assert.equal(await beamPage.getByRole("button",{name:"Save both object masses to Observation Notebook"}).isEnabled(),false);
    for(const label of [
      "Unloaded beam is horizontal.",
      "The two pans are at equal distances from the fulcrum.",
      "Gram and milligram standard-mass sets have been checked.",
      "Standard masses are handled with forceps, added largest first, and placed at the pan centre."
    ]) await beamPage.getByLabel(label).check();
    assert.equal(await beamPage.getByRole("button",{name:"Save both object masses to Observation Notebook"}).isEnabled(),true);
    await beamPage.getByRole("button",{name:"Save both object masses to Observation Notebook"}).click();
    await beamPage.getByText(/Result and settings saved locally/i).waitFor({timeout:3000});
    const transferredBeam = await beamPage.evaluate(()=>
      JSON.parse(localStorage.getItem("labverse.observation-notebook.v1.physics")||"null"));
    assert.equal(transferredBeam.records.length,2);
    assert.equal(transferredBeam.records[0].taskId,"RBSE-XI-PHY-EXP-04");
    assert.equal(transferredBeam.records[0].value,"100.25");
    assert.equal(transferredBeam.records[0].unit,"g");
    assert.equal(transferredBeam.records[1].taskId,"RBSE-XI-PHY-EXP-04");
    assert.equal(transferredBeam.records[1].value,"50.6");
    assert.match(transferredBeam.records[0].notes,/milligram standard masses=250 mg/);
    assert.match(transferredBeam.records[0].notes,/Equal pan distances from fulcrum: confirmed/);
    assert.match(transferredBeam.records[0].notes,/Trial 3:/);
    assert.match(transferredBeam.records[1].notes,/milligram standard masses=700 mg/);
    assert.match(transferredBeam.records[1].notes,/Transfer source: Beam Balance/);
    results.push("Beam Balance calculates means from three gram/milligram readings for each of two objects and atomically transfers both results plus setup checks/raw readings to the XI notebook");
    await beamPage.close();

    // Parallelogram Law: two independent force sets, graphical scale result, formula cross-check and notebook transfer.
    const parallelogramPage = await browser.newPage({viewport:{width:1280,height:900}});
    parallelogramPage.on("pageerror", error => errors.push(error.message));
    parallelogramPage.on("console", message => {
      if (message.type() === "error") errors.push(message.text());
    });
    await parallelogramPage.goto("http://127.0.0.1:4174/", {waitUntil:"networkidle"});
    await parallelogramPage.locator(".subject-card.violet").click();
    await parallelogramPage.locator(".class-select select").selectOption("XI");
    const parallelogramTask = parallelogramPage.locator(".task-list .task").filter({hasText:"RBSE-XI-PHY-EXP-05"});
    await parallelogramTask.getByRole("button", {name:/Inspect mapped items/}).click();
    await parallelogramPage.locator('.workspace-tabs button', {hasText:"Scientific Analysis"}).click();
    await parallelogramPage.getByRole("heading", {name:"Parallelogram Law — Weight of a Wooden Block"}).waitFor();
    assert.match(await parallelogramPage.locator(".parallelogram-principle").innerText(), /R = √\(P² \+ Q² \+ 2PQ cos θ\)/);
    const forceTrials = [
      {p:"0.5",q:"0.5",angle:"90",scale:"0.5",diagonal:"1.4",deviation:"2"},
      {p:"0.75",q:"0.5",angle:"90",scale:"0.5",diagonal:"1.8",deviation:"1"}
    ];
    for(let i=0;i<forceTrials.length;i++){
      const trial=i+1, row=forceTrials[i];
      await parallelogramPage.getByLabel("Force P including hanger trial "+trial).fill(row.p);
      await parallelogramPage.getByLabel("Force Q including hanger trial "+trial).fill(row.q);
      await parallelogramPage.getByLabel("Angle between P and Q trial "+trial).fill(row.angle);
      await parallelogramPage.getByLabel("Graph scale newtons per centimetre trial "+trial).fill(row.scale);
      await parallelogramPage.getByLabel("Parallelogram diagonal OC centimetres trial "+trial).fill(row.diagonal);
      await parallelogramPage.getByLabel("Angle COC prime degrees trial "+trial).fill(row.deviation);
    }
    assert.ok((await parallelogramPage.locator("#parallelogram-trial-1-theory").innerText()).includes("0.707107 N"));
    assert.ok((await parallelogramPage.locator("#parallelogram-trial-1-graphical").innerText()).includes("0.7 N"));
    await parallelogramPage.getByLabel("Angle between P and Q trial 1").fill("181");
    assert.match(await parallelogramPage.locator(".parallelogram-trial-card").first().innerText(), /0° to 180°/);
    assert.equal(await parallelogramPage.getByRole("button",{name:"Save mean results and readings to Observation Notebook"}).isEnabled(),false);
    await parallelogramPage.getByLabel("Angle between P and Q trial 1").fill("90");
    assert.ok((await parallelogramPage.locator("#parallelogram-mean-graphical").innerText()).includes("0.8 N"));
    assert.ok((await parallelogramPage.locator("#parallelogram-mean-theory").innerText()).includes("0.804247 N"));
    for(const label of [
      "The Gravesand board is vertical; its position was checked with a plumb line.",
      "Both pulleys move freely and the no-friction knot position was found by repeated settling.",
      "Threads and hanging loads do not touch the board or table; directions were marked with the mirror-strip no-parallax method.",
      "P and Q include the hanger and slotted weights; their total forces are recorded in newtons."
    ]) await parallelogramPage.getByLabel(label).check();
    assert.equal(await parallelogramPage.getByRole("button",{name:"Save mean results and readings to Observation Notebook"}).isEnabled(),true);
    await parallelogramPage.getByRole("button",{name:"Save mean results and readings to Observation Notebook"}).click();
    await parallelogramPage.getByText(/Result and settings saved locally/i).waitFor({timeout:3000});
    const transferredParallelogram = await parallelogramPage.evaluate(()=>
      JSON.parse(localStorage.getItem("labverse.observation-notebook.v1.physics")||"null"));
    assert.equal(transferredParallelogram.records.length,2);
    assert.equal(transferredParallelogram.records[0].taskId,"RBSE-XI-PHY-EXP-05");
    assert.equal(transferredParallelogram.records[0].value,"0.8");
    assert.equal(transferredParallelogram.records[0].unit,"N");
    assert.equal(transferredParallelogram.records[1].taskId,"RBSE-XI-PHY-EXP-05");
    assert.equal(transferredParallelogram.records[1].value,"0.804247");
    assert.match(transferredParallelogram.records[0].notes,/Graphical block weight X=OC x scale=0.7 N/);
    assert.match(transferredParallelogram.records[0].notes,/COC-prime=2 deg/);
    assert.match(transferredParallelogram.records[0].notes,/Transfer source: Parallelogram Law/);
    results.push("Parallelogram Law derives formula resultants and graphical OC×scale weights for multiple trials, records COC-prime, and transfers both mean values plus setup/raw readings to the XI notebook");
    await parallelogramPage.close();

    // Simple Pendulum: effective-length correction, repeated timing, graph fit and notebook transfer.
    const pendulumPage = await browser.newPage({viewport:{width:1280,height:900}});
    pendulumPage.on("pageerror", error => errors.push(error.message));
    pendulumPage.on("console", message => {
      if (message.type() === "error") errors.push(message.text());
    });
    await pendulumPage.goto("http://127.0.0.1:4174/", {waitUntil:"networkidle"});
    await pendulumPage.locator(".subject-card.violet").click();
    await pendulumPage.locator(".class-select select").selectOption("XI");
    const pendulumTask = pendulumPage.locator(".task-list .task").filter({hasText:"RBSE-XI-PHY-EXP-06"});
    await pendulumTask.getByRole("button", {name:/Inspect mapped items/}).click();
    await pendulumPage.locator('.workspace-tabs button', {hasText:"Scientific Analysis"}).click();
    await pendulumPage.getByRole("heading", {name:"Simple Pendulum — L–T and L–T² Graphs"}).waitFor();
    await pendulumPage.getByLabel("Bob radius r centimetres").fill("1");
    await pendulumPage.getByLabel("Hook length e centimetres").fill("2");
    await pendulumPage.getByLabel("Metre scale least count millimetres").fill("1");
    await pendulumPage.getByLabel("Stopwatch least count seconds").fill("0.01");
    for(let i=0;i<6;i++){
      const row=i+1, stringLength=62+i*10, effectiveLength=(stringLength+1+2)/100;
      const period=2*Math.PI*Math.sqrt(effectiveLength/9.81);
      const elapsed=35*period;
      await pendulumPage.getByLabel("String length l centimetres "+row).fill(String(stringLength));
      await pendulumPage.getByLabel("Oscillations counted n "+row).fill("35");
      await pendulumPage.getByLabel("Elapsed time trial "+row+" repeat 1 seconds").fill((elapsed-0.02).toFixed(5));
      await pendulumPage.getByLabel("Elapsed time trial "+row+" repeat 2 seconds").fill(elapsed.toFixed(5));
      await pendulumPage.getByLabel("Elapsed time trial "+row+" repeat 3 seconds").fill((elapsed+0.02).toFixed(5));
    }
    assert.ok((await pendulumPage.locator(".pendulum-trial-card").first().innerText()).includes("65 cm"));
    await pendulumPage.getByLabel("String length l centimetres 6").fill("102");
    assert.match(await pendulumPage.locator(".pendulum-summary-placeholder").innerText(), /six distinct length readings/);
    assert.equal(await pendulumPage.getByRole("button",{name:"Save pendulum graph results and readings to Observation Notebook"}).isEnabled(),false);
    await pendulumPage.getByLabel("String length l centimetres 6").fill("112");
    assert.ok((await pendulumPage.locator("#pendulum-second-length").innerText()).includes("99.396"));
    assert.ok((await pendulumPage.locator("#pendulum-fit-gravity").innerText()).includes("9.81"));
    assert.equal(await pendulumPage.locator(".pendulum-graph-period circle").count(),6);
    assert.equal(await pendulumPage.locator(".pendulum-graph-squared circle").count(),6);
    assert.equal(await pendulumPage.getByRole("button",{name:"Save pendulum graph results and readings to Observation Notebook"}).isEnabled(),false);
    for(const label of [
      "Angular displacement is not more than 15° from the vertical.",
      "The bob moves in one vertical plane without spinning, up/down motion or an elliptical path.",
      "The clamp stand and split-cork support are firm and the bob hangs vertically.",
      "The bob swings freely without touching the table or floor."
    ]) await pendulumPage.getByLabel(label).check();
    assert.equal(await pendulumPage.getByRole("button",{name:"Save pendulum graph results and readings to Observation Notebook"}).isEnabled(),true);
    await pendulumPage.getByRole("button",{name:"Save pendulum graph results and readings to Observation Notebook"}).click();
    await pendulumPage.getByText(/Result and settings saved locally/i).waitFor({timeout:3000});
    const transferredPendulum = await pendulumPage.evaluate(()=>
      JSON.parse(localStorage.getItem("labverse.observation-notebook.v1.physics")||"null"));
    assert.equal(transferredPendulum.records.length,3);
    assert.equal(transferredPendulum.records[0].taskId,"RBSE-XI-PHY-EXP-06");
    assert.equal(transferredPendulum.records[0].unit,"cm");
    assert.equal(transferredPendulum.records[1].unit,"m/s²");
    assert.equal(transferredPendulum.records[2].unit,"1");
    assert.match(transferredPendulum.records[0].notes,/L=l\+r\+e/);
    assert.match(transferredPendulum.records[0].notes,/Transfer source: Simple Pendulum/);
    const exactFirstTiming = (35*2*Math.PI*Math.sqrt(0.65/9.81)-0.02).toFixed(5);
    assert.ok(transferredPendulum.records[0].notes.includes(exactFirstTiming));
    results.push("Simple Pendulum calculates L=l+r+e and mean T from repeated timings, fits L–T and L–T² graphs, estimates the T²=4 s² effective length, and transfers graph results plus raw timing inputs to the XI notebook");
    await pendulumPage.close();

    // EXP-07: five distinct block loads, mass-to-force conversion, graph fit and notebook transfer.
    const frictionPage = await browser.newPage({viewport:{width:1280,height:900}});
    frictionPage.on("pageerror", error => errors.push(error.message));
    frictionPage.on("console", message => { if (message.type() === "error") errors.push(message.text()); });
    await frictionPage.goto("http://127.0.0.1:4174/", {waitUntil:"networkidle"});
    await frictionPage.locator(".subject-card.violet").click();
    await frictionPage.locator(".class-select select").selectOption("XI");
    const frictionTask = frictionPage.locator(".task-list .task").filter({hasText:"RBSE-XI-PHY-EXP-07"});
    await frictionTask.getByRole("button", {name:/Inspect mapped items/}).click();
    await frictionPage.locator('.workspace-tabs button', {hasText:"Scientific Analysis"}).click();
    await frictionPage.getByRole("heading", {name:"Limiting Friction — Fₗ versus R"}).waitFor();
    await frictionPage.getByLabel("Block mass M grams").fill("200");
    await frictionPage.getByLabel("Pan mass m grams").fill("50");
    await frictionPage.getByLabel("Local gravity metres per second squared").fill("9.8");
    await frictionPage.getByLabel("Spring balance maximum range grams").fill("250");
    await frictionPage.getByLabel("Spring balance least count grams").fill("1");
    await frictionPage.getByLabel("Surface pair condition").fill("wooden block / dry laminated plane");
    const blockLoads=[0,50,100,150,200], panLoads=[10,25,40,55,70];
    for(let i=0;i<5;i++){
      await frictionPage.getByLabel("Block added mass p grams "+(i+1)).fill(String(blockLoads[i]));
      await frictionPage.getByLabel("Pan added mass q grams "+(i+1)).fill(String(panLoads[i]));
    }
    assert.ok((await frictionPage.locator(".pendulum-trial-card").first().innerText()).includes("1.9600 N"));
    assert.ok((await frictionPage.locator(".pendulum-summary-results").innerText()).includes("0.30000"));
    assert.equal(await frictionPage.locator(".pendulum-graph circle").count(),5);
    assert.equal(await frictionPage.getByRole("button",{name:"Save friction results and readings to Observation Notebook"}).isEnabled(),false);
    for(const label of [
      "Contact surfaces are clean, dry and the plane is horizontal.",
      "The string between the pulley and block hook is horizontal.",
      "Pulley movement was checked and friction reduced where possible.",
      "Added block load is centred; gentle tapping was used to identify the onset of sliding."
    ]) await frictionPage.getByLabel(label).check();
    assert.equal(await frictionPage.getByRole("button",{name:"Save friction results and readings to Observation Notebook"}).isEnabled(),true);
    await frictionPage.getByRole("button",{name:"Save friction results and readings to Observation Notebook"}).click();
    await frictionPage.getByText(/Result and settings saved locally/i).waitFor({timeout:3000});
    const transferredFriction=await frictionPage.evaluate(()=>
      JSON.parse(localStorage.getItem("labverse.observation-notebook.v1.physics")||"null"));
    assert.equal(transferredFriction.records.length,3);
    assert.equal(transferredFriction.records[0].taskId,"RBSE-XI-PHY-EXP-07");
    assert.equal(transferredFriction.records[0].unit,"1");
    assert.equal(transferredFriction.records[0].value,"0.300000");
    assert.ok(transferredFriction.records[0].notes.includes("wooden block / dry laminated plane"));
    assert.match(transferredFriction.records[0].notes,/Transfer source: Limiting Friction/);
    results.push("Limiting friction calculates five learner-entered observations, fits the FL–R graph and transfers three outputs plus raw readings to the XI notebook");
    await frictionPage.close();

    // EXP-08: inclined-plane W vs sin(theta), including threshold bracketing and notebook transfer.
    const inclinePage = await browser.newPage({viewport:{width:1280,height:900}});
    inclinePage.on("pageerror", error => errors.push(error.message));
    inclinePage.on("console", message => { if (message.type() === "error") errors.push(message.text()); });
    await inclinePage.goto("http://127.0.0.1:4174/", {waitUntil:"networkidle"});
    await inclinePage.locator(".subject-card.violet").click();
    await inclinePage.locator(".class-select select").selectOption("XI");
    const inclineTask = inclinePage.locator(".task-list .task").filter({hasText:"RBSE-XI-PHY-EXP-08"});
    await inclineTask.getByRole("button", {name:/Inspect mapped items/}).click();
    await inclinePage.locator('.workspace-tabs button', {hasText:"Scientific Analysis"}).click();
    await inclinePage.getByRole("heading", {name:"Inclined Plane — W versus sin θ"}).waitFor();
    await inclinePage.getByLabel("Roller mass M1 grams").fill("200");
    await inclinePage.getByLabel("Empty pan mass M2 grams").fill("50");
    await inclinePage.getByLabel("Local gravity metres per second squared").fill("9.8");
    await inclinePage.getByLabel("Roller and plane surface pair").fill("steel roller / smooth inclined plane");
    await inclinePage.getByLabel("Mass measurement note").fill("physical balance, 1 g least count");
    const inclineRows = [
      { angle:"20", mass:"8.17" },
      { angle:"30", mass:"39.80" }
    ];
    for(let i=0;i<inclineRows.length;i++){
      await inclinePage.getByLabel("Inclination theta degrees "+(i+1)).fill(inclineRows[i].angle);
      await inclinePage.getByLabel("Added pan mass M3 grams "+(i+1)).fill(inclineRows[i].mass);
    }
    await inclinePage.getByLabel("Inclination theta degrees 3").fill("40");
    await inclinePage.getByLabel("Mass reading method 3").selectOption("bracket");
    await inclinePage.getByLabel("Added pan mass M3 down grams 3").fill("66.35");
    await inclinePage.getByLabel("Added pan mass M3 up grams 3").fill("70.35");
    assert.match(await inclinePage.locator(".incline-trial-card").first().innerText(), /0.34202/);
    assert.match(await inclinePage.locator(".incline-trial-card").first().innerText(), /0.570/);
    await inclinePage.getByLabel("Inclination theta degrees 1").fill("91");
    assert.match(await inclinePage.locator(".incline-trial-card").first().innerText(), /between 0° and 90°/);
    assert.equal(await inclinePage.getByRole("button",{name:"Save inclined-plane graph results and readings to Observation Notebook"}).isEnabled(),false);
    await inclinePage.getByLabel("Inclination theta degrees 1").fill("20");
    assert.equal(await inclinePage.locator(".incline-graph .incline-measured-point").count(),3);
    assert.match(await inclinePage.locator(".incline-summary-results").innerText(), /1\.9/);
    assert.equal(await inclinePage.getByRole("button",{name:"Save inclined-plane graph results and readings to Observation Notebook"}).isEnabled(),false);
    for(const label of [
      "The horizontal base is level (checked with a spirit level).",
      "The pulley turns freely; residual pulley and string friction was checked.",
      "The string is taut, aligned along the plane and does not rub against an edge.",
      "The hanging pan is free and does not touch the table or other objects.",
      "The roller rolls smoothly without slipping; constant velocity was judged carefully."
    ]) await inclinePage.getByLabel(label).check();
    assert.equal(await inclinePage.getByRole("button",{name:"Save inclined-plane graph results and readings to Observation Notebook"}).isEnabled(),true);
    await inclinePage.getByRole("button",{name:"Save inclined-plane graph results and readings to Observation Notebook"}).click();
    await inclinePage.getByText(/Result and settings saved locally/i).waitFor({timeout:3000});
    const transferredIncline=await inclinePage.evaluate(()=>
      JSON.parse(localStorage.getItem("labverse.observation-notebook.v1.physics")||"null"));
    assert.equal(transferredIncline.records.length,3);
    assert.equal(transferredIncline.records[0].taskId,"RBSE-XI-PHY-EXP-08");
    assert.equal(transferredIncline.records[0].unit,"N");
    assert.ok(transferredIncline.records[0].notes.includes("steel roller / smooth inclined plane"));
    assert.match(transferredIncline.records[0].notes,/M3-down=66\.35 g, M3-up=70\.35 g; average used/);
    assert.match(transferredIncline.records[0].notes,/Transfer source: Inclined Plane/);
    results.push("EXP-08 converts learner-entered roller/pan masses to tension, fits W versus sin(theta), validates angle and threshold-pair readings, and transfers graph results plus raw measurements to the XI notebook");
    await inclinePage.close();

    // EXP-09: Searle's apparatus paired wires, zero-corrected gauge readings, loading/unloading graph and notebook transfer.
    const searlePage = await browser.newPage({viewport:{width:1440,height:1000}});
    searlePage.on("pageerror", error => errors.push(error.message));
    searlePage.on("console", message => { if (message.type() === "error") errors.push(message.text()); });
    await searlePage.goto("http://127.0.0.1:4174/", {waitUntil:"networkidle"});
    await searlePage.locator(".subject-card.violet").click();
    await searlePage.locator(".class-select select").selectOption("XI");
    const searleTask = searlePage.locator(".task-list .task").filter({hasText:"RBSE-XI-PHY-EXP-09"});
    await searleTask.getByRole("button", {name:/Inspect mapped items/}).click();
    await searlePage.locator('.workspace-tabs button', {hasText:"Scientific Analysis"}).click();
    await searlePage.getByRole("heading", {name:"Young's Modulus — Searle's Apparatus"}).waitFor();
    await searlePage.getByLabel("Experimental wire material grade").fill("steel (recorded sample grade)");
    await searlePage.getByLabel("Experimental wire length metres").fill("2");
    await searlePage.getByLabel("Searle local gravity").fill("9.81");
    await searlePage.getByLabel("Teacher approved maximum load kg").fill("4");
    await searlePage.getByLabel("Searle mass measurement note").fill("calibrated physical balance, recorded least count");
    await searlePage.getByLabel("Diameter gauge pitch mm").fill("0.5");
    await searlePage.getByLabel("Diameter gauge divisions").fill("50");
    await searlePage.getByLabel("Diameter gauge zero error mm").fill("0");
    await searlePage.getByLabel("Extension micrometer pitch mm").fill("0.5");
    await searlePage.getByLabel("Extension micrometer divisions").fill("100");
    await searlePage.getByLabel("Extension micrometer zero error mm").fill("0");
    for(let i=1;i<=5;i++){
      for(const direction of ["A","B"]){
        await searlePage.getByLabel("Wire diameter position "+i+" direction "+direction+" main scale mm").fill("1.8");
        await searlePage.getByLabel("Wire diameter position "+i+" direction "+direction+" circular division").fill("20");
      }
    }
    const extensionDivisions=[3,6,10,13,16,19,22,25];
    for(let i=1;i<=8;i++){
      await searlePage.getByLabel("Searle applied load mass kg "+i).fill(String(i*0.5));
      await searlePage.getByLabel("Searle loading main scale mm "+i).fill("2");
      await searlePage.getByLabel("Searle loading circular division "+i).fill(String(extensionDivisions[i-1]));
      await searlePage.getByLabel("Searle unloading main scale mm "+i).fill("2");
      await searlePage.getByLabel("Searle unloading circular division "+i).fill(String(extensionDivisions[i-1]));
    }
    assert.match(await searlePage.locator(".searle-summary-results").innerText(), /GPa/);
    assert.equal(await searlePage.locator(".searle-graph .searle-measured-point").count(),8);
    assert.equal(await searlePage.getByRole("button",{name:"Save Young's modulus graph and readings to Observation Notebook"}).isEnabled(),false);
    await searlePage.getByLabel("Searle applied load mass kg 8").fill("4.5");
    assert.match(await searlePage.locator(".pendulum-summary-placeholder").innerText(), /teacher-approved maximum/);
    assert.equal(await searlePage.getByRole("button",{name:"Save Young's modulus graph and readings to Observation Notebook"}).isEnabled(),false);
    await searlePage.getByLabel("Searle applied load mass kg 8").fill("4");
    for(const label of [
      "Reference and experimental wires are the same material and suitable matched lengths; both are free of kinks.",
      "The actual Searle frame, crossbar, spirit level, reference-wire constant load and micrometer comparator are correctly set up.",
      "A qualified teacher/lab supervisor confirmed the wire, clamps, frame and approved maximum load for this exact apparatus.",
      "Micrometer backlash was controlled; loading and unloading readings were taken consistently.",
      "The wire was allowed to settle after each change and remained within its elastic limit with no slip or permanent set."
    ]) await searlePage.getByLabel(label).check();
    assert.equal(await searlePage.getByRole("button",{name:"Save Young's modulus graph and readings to Observation Notebook"}).isEnabled(),true);
    await searlePage.getByRole("button",{name:"Save Young's modulus graph and readings to Observation Notebook"}).click();
    await searlePage.getByText(/Result and settings saved locally/i).waitFor({timeout:3000});
    const transferredSearle=await searlePage.evaluate(()=>
      JSON.parse(localStorage.getItem("labverse.observation-notebook.v1.physics")||"null"));
    assert.equal(transferredSearle.records.length,3);
    assert.equal(transferredSearle.records[0].taskId,"RBSE-XI-PHY-EXP-09");
    assert.equal(transferredSearle.records[0].unit,"Pa");
    assert.ok(Number(transferredSearle.records[0].value)>1e11);
    assert.ok(Number(transferredSearle.records[0].value)<3e11);
    assert.match(transferredSearle.records[0].notes,/NCERT Class XI Physics Laboratory Manual 2025-26 Experiment 9/);
    assert.match(transferredSearle.records[0].notes,/Transfer source: Searle’s Apparatus/);
    results.push("EXP-09 corrects ten perpendicular screw-gauge diameter readings and sixteen paired Searle micrometer readings, fits loading force against mean reading, gates the load by teacher-approved capacity and transfers Young's modulus with raw observations to the XI notebook");
    await searlePage.close();

    // EXP-10: helical-spring oscillation, three repeated timings per load, T²–m fit and notebook transfer.
    const springPage = await browser.newPage({viewport:{width:1440,height:1000}});
    springPage.on("pageerror", error => errors.push(error.message));
    springPage.on("console", message => { if (message.type() === "error") errors.push(message.text()); });
    await springPage.goto("http://127.0.0.1:4174/", {waitUntil:"networkidle"});
    await springPage.locator(".subject-card.violet").click();
    await springPage.locator(".class-select select").selectOption("XI");
    const springTask = springPage.locator(".task-list .task").filter({hasText:"RBSE-XI-PHY-EXP-10"});
    await springTask.getByRole("button", {name:/Inspect mapped items/}).click();
    await springPage.locator('.workspace-tabs button', {hasText:"Scientific Analysis"}).click();
    await springPage.getByRole("heading", {name:"Helical Spring — T² versus mass"}).waitFor();
    await springPage.getByLabel("Helical spring description").fill("lightweight helical spring with horizontal pointer and hanger");
    await springPage.getByLabel("Spring stopwatch least count seconds").fill("0.1");
    await springPage.getByLabel("Spring scale least count cm").fill("0.1");
    await springPage.getByLabel("Spring approved maximum total mass kg").fill("0.18");
    await springPage.getByLabel("Spring mass measurement note").fill("physical balance, 0.001 kg least count");
    const springRows=[
      {mass:"0.05",position:"12.1",n:"30",time:"11.1515476708"},
      {mass:"0.10",position:"14.3",n:"30",time:"14.6008032335"},
      {mass:"0.15",position:"16.5",n:"30",time:"17.3784318819"}
    ];
    for(let i=0;i<springRows.length;i++){
      const row=springRows[i], index=i+1;
      await springPage.getByLabel("Spring total suspended mass kg "+index).fill(row.mass);
      await springPage.getByLabel("Spring mean pointer position cm "+index).fill(row.position);
      await springPage.getByLabel("Spring oscillation count "+index).fill(row.n);
      for(const timeIndex of [1,2,3]) await springPage.getByLabel("Spring time "+timeIndex+" seconds "+index).fill(row.time);
    }
    assert.match(await springPage.locator(".spring-summary-results").innerText(),/N\/m/);
    assert.equal(await springPage.locator(".spring-graph .spring-measured-point").count(),3);
    assert.equal(await springPage.getByRole("button",{name:"Save spring constant, effective mass and readings to Observation Notebook"}).isEnabled(),false);
    await springPage.getByLabel("Spring total suspended mass kg 3").fill("0.20");
    assert.match(await springPage.locator(".helical-spring-calculator .pendulum-inline-warning").innerText(),/exceeds the teacher-approved maximum/i);
    assert.equal(await springPage.locator(".spring-summary-results").count(),0);
    await springPage.getByLabel("Spring total suspended mass kg 3").fill("0.15");
    await springPage.getByLabel("Spring time 1 seconds 1").fill("9.9");
    assert.match(await springPage.locator(".helical-spring-calculator .pendulum-inline-warning").innerText(),/greater than 10.00 s/i);
    assert.equal(await springPage.locator(".spring-summary-results").count(),0);
    await springPage.getByLabel("Spring time 1 seconds 1").fill(springRows[0].time);
    for(const label of [
      "The spring hangs vertically and is not touching nearby objects.",
      "The pointer is light, horizontal and moves freely without touching the scale.",
      "The measuring scale is vertical and its least count was checked.",
      "The clamp/support is rigid and the stand has a stable, heavy base.",
      "The load was displaced slightly and released gently for vertical oscillations; timings use same-direction mean-position crossings.",
      "A qualified teacher/lab supervisor approved the actual spring, hanger and maximum total load entered above."
    ]) await springPage.getByLabel(label).check();
    assert.equal(await springPage.getByRole("button",{name:"Save spring constant, effective mass and readings to Observation Notebook"}).isEnabled(),true);
    const springResults=await springPage.locator(".spring-summary-results").innerText();
    assert.match(springResults,/20\.000/);
    assert.match(springResults,/0\.020000/);
    await springPage.getByRole("button",{name:"Save spring constant, effective mass and readings to Observation Notebook"}).click();
    await springPage.getByText(/Result and settings saved locally/i).waitFor({timeout:3000});
    const transferredSpring=await springPage.evaluate(()=>
      JSON.parse(localStorage.getItem("labverse.observation-notebook.v1.physics")||"null"));
    assert.equal(transferredSpring.records.length,3);
    assert.equal(transferredSpring.records[0].taskId,"RBSE-XI-PHY-EXP-10");
    assert.equal(transferredSpring.records[0].unit,"N/m");
    assert.match(transferredSpring.records[0].notes,/T²-vs-m fit/);
    assert.match(transferredSpring.records[0].notes,/NCERT's table does not specify hanger inclusion/);
    assert.match(transferredSpring.records[0].notes,/Transfer source: Helical Spring/);
    assert.equal(transferredSpring.records[1].unit,"kg");
    assert.equal(transferredSpring.records[2].unit,"N/m");
    results.push("EXP-10 validates three measured load/timing sets and >10 s repeats for a 0.1 s stopwatch, calculates pairwise and graph K plus effective spring mass, and transfers results to the XI notebook");
    await springPage.close();

    // EXP-11: NCERT 2025-26 Boyle's mercury U-tube, Fortin barometer and curved-end correction.
    const boylePage = await browser.newPage({viewport:{width:1440,height:1000}});
    boylePage.on("pageerror", error => errors.push(error.message));
    boylePage.on("console", message => { if (message.type() === "error") errors.push(message.text()); });
    await boylePage.goto("http://127.0.0.1:4174/", {waitUntil:"networkidle"});
    await boylePage.locator(".subject-card.violet").click();
    await boylePage.locator(".class-select select").selectOption("XI");
    const boyleTask = boylePage.locator(".task-list .task").filter({hasText:"RBSE-XI-PHY-EXP-11"});
    await boyleTask.getByRole("button", {name:/Inspect mapped items/}).click();
    await boylePage.locator('.workspace-tabs button', {hasText:"Scientific Analysis"}).click();
    await boylePage.getByRole("heading", {name:"Boyle’s Law — Mercury U-tube method"}).waitFor();
    await boylePage.getByLabel("Boyle Fortin barometer H cmHg").fill("76");
    await boylePage.getByLabel("Boyle closed tube top P cm").fill("80");
    await boylePage.getByLabel("Boyle room temperature C").fill("25");
    await boylePage.getByLabel("Boyle metre scale least count cm").fill("0.1");
    await boylePage.getByLabel("Boyle Vernier least count cm").fill("0.01");
    await boylePage.getByLabel("Boyle U tube apparatus note").fill("teacher-inspected sealed mercury U-tube Boyle apparatus");
    await boylePage.getByLabel("Boyle curved Q reference cm").fill("79.4");
    const pressurePoints=[72,74,75,77,78,80], pvConstant=730, topP=80, correction=0.2, atmospheric=76;
    for(let i=0;i<pressurePoints.length;i++){
      const pressure=pressurePoints[i], correctedLength=pvConstant/pressure;
      const measuredLength=correctedLength+correction;
      const x=topP-measuredLength, y=x+(pressure-atmospheric), index=i+1;
      await boylePage.getByLabel("Boyle U tube closed X "+index).fill(x.toFixed(7));
      await boylePage.getByLabel("Boyle U tube open Y "+index).fill(y.toFixed(7));
    }
    assert.match(await boylePage.locator(".boyle-summary-results").innerText(),/cmHg·cm/);
    assert.equal(await boylePage.locator(".boyle-pv-graph .boyle-measured-point").count(),6);
    assert.equal(await boylePage.locator(".boyle-inverse-graph .boyle-measured-point").count(),6);
    assert.match(await boylePage.locator(".boyle-curved-correction .boyle-fit-note").innerText(),/correction r\/3 = 0.2000 cm/);
    assert.equal(await boylePage.getByRole("button",{name:"Save Boyle’s law readings and graphs to Observation Notebook"}).isEnabled(),false);
    await boylePage.getByLabel("Boyle curved Q reference cm").fill("80.2");
    assert.match(await boylePage.locator(".boyle-law-calculator .pendulum-inline-warning").innerText(),/P must be greater than Q/i);
    await boylePage.getByLabel("Boyle curved Q reference cm").fill("79.4");
    await boylePage.getByLabel("Boyle U tube closed X 6").fill("81");
    assert.match(await boylePage.locator(".boyle-law-calculator .pendulum-inline-warning").innerText(),/meniscus X must be below.*P/i);
    await boylePage.getByLabel("Boyle U tube closed X 6").fill((topP-(pvConstant/80+correction)).toFixed(7));
    await boylePage.getByLabel("Boyle U tube open Y 6").fill("60");
    assert.match(await boylePage.locator(".boyle-law-calculator .pendulum-inline-warning").innerText(),/Corrected trapped-air length must decrease as pressure increases/i);
    assert.equal(await boylePage.locator(".boyle-summary-results").count(),0);
    await boylePage.getByLabel("Boyle U tube open Y 6").fill((topP-(pvConstant/80+correction)+(80-atmospheric)).toFixed(7));
    await boylePage.getByRole("radio",{name:/Measure tube diameter with Vernier calipers/}).check();
    await boylePage.getByLabel("Boyle tube diameter 1 cm").fill("0.12");
    await boylePage.getByLabel("Boyle tube diameter 2 cm").fill("0.12");
    assert.match(await boylePage.locator(".boyle-curved-correction .boyle-fit-note").innerText(),/correction r\/3 = 0.0200 cm/);
    await boylePage.getByRole("radio",{name:/Measure P–Q from the scale/}).check();
    assert.match(await boylePage.locator(".boyle-curved-correction .boyle-fit-note").innerText(),/correction r\/3 = 0.2000 cm/);
    for(const pressure of [82,84]){
      await boylePage.getByRole("button",{name:"Add observation (maximum 8)"}).click();
      const index=await boylePage.locator(".boyle-reading-card").count();
      const correctedLength=pvConstant/pressure, measuredLength=correctedLength+correction;
      const x=topP-measuredLength, y=x+(pressure-atmospheric);
      await boylePage.getByLabel("Boyle U tube closed X "+index).fill(x.toFixed(7));
      await boylePage.getByLabel("Boyle U tube open Y "+index).fill(y.toFixed(7));
    }
    assert.equal(await boylePage.locator(".boyle-reading-card").count(),8);
    assert.equal(await boylePage.locator(".boyle-pv-graph .boyle-measured-point").count(),8);
    assert.equal(await boylePage.getByRole("button",{name:"Add observation (maximum 8)"}).isDisabled(),true);
    for(const label of [
      "Both tubes and the stand are vertical; levelling was checked with the spirit level.",
      "The connected glass/rubber-tube apparatus is intact, secured and inspected; no leaks or breakage are visible.",
      "X and Y were read at the correct upper mercury meniscus using a set square at eye level.",
      "The movable open tube was raised/lowered slowly, without jerks, allowing the enclosed gas to settle.",
      "Readings include pressures above and below atmospheric pressure.",
      "Room temperature and atmospheric pressure were monitored during the reading sequence.",
      "Mercury remains in an intact controlled apparatus; only the qualified teacher/lab staff handle inspection, maintenance and any mercury-related work."
    ]) await boylePage.getByLabel(label).check();
    assert.equal(await boylePage.getByRole("button",{name:"Save Boyle’s law readings and graphs to Observation Notebook"}).isEnabled(),true);
    const boyleSummary=await boylePage.locator(".boyle-summary-results").innerText();
    assert.match(boyleSummary,/730\.000/);
    assert.match(boyleSummary,/5 \/ 3/);
    await boylePage.getByRole("button",{name:"Save Boyle’s law readings and graphs to Observation Notebook"}).click();
    await boylePage.getByText(/Result and settings saved locally/i).waitFor({timeout:3000});
    const transferredBoyle=await boylePage.evaluate(()=>
      JSON.parse(localStorage.getItem("labverse.observation-notebook.v1.physics")||"null"));
    assert.equal(transferredBoyle.records.length,3);
    assert.equal(transferredBoyle.records[0].taskId,"RBSE-XI-PHY-EXP-11");
    assert.equal(transferredBoyle.records[0].unit,"cmHg·cm");
    assert.ok(transferredBoyle.records[0].notes.length<=2000);
    assert.match(transferredBoyle.records[0].notes,/NCERT 2025-26 Class XI Physics Laboratory Manual Experiment 11 pp.90-93/);
    assert.match(transferredBoyle.records[0].notes,/Pressure P=H\+\(Y-X\) cmHg/);
    assert.match(transferredBoyle.records[0].notes,/Mercury is handled only inside a teacher-inspected controlled apparatus/);
    assert.match(transferredBoyle.records[0].notes,/Transfer source: Boyle’s Law/);
    assert.equal(transferredBoyle.records[1].unit,"%");
    results.push("EXP-11 tests the NCERT 2025-26 mercury U-tube method, signed H+(Y-X) pressure, both curved-end correction methods, both Boyle graphs, six-to-eight readings, above/below atmosphere readings and notebook transfer");
    await boylePage.close();

    // EXP-12: NCERT 2025-26 capillary rise, travelling microscope, two-direction internal diameter and notebook transfer.
    const capillaryPage = await browser.newPage({viewport:{width:1440,height:1000}});
    capillaryPage.on("pageerror", error => errors.push(error.message));
    capillaryPage.on("console", message => { if(message.type()==="error") errors.push(message.text()); });
    await capillaryPage.goto("http://127.0.0.1:4174/",{waitUntil:"networkidle"});
    await capillaryPage.locator(".subject-card.violet").click();
    await capillaryPage.locator(".class-select select").selectOption("XI");
    const capillaryTask=capillaryPage.locator(".task-list .task").filter({hasText:"RBSE-XI-PHY-EXP-12"});
    await capillaryTask.getByRole("button",{name:/Inspect mapped items/}).click();
    await capillaryPage.locator('.workspace-tabs button',{hasText:"Scientific Analysis"}).click();
    await capillaryPage.getByRole("heading",{name:"Surface Tension — Capillary Rise"}).waitFor();
    await capillaryPage.getByLabel("Water density at mean temperature").fill("997");
    await capillaryPage.getByLabel("Density reference/source").fill("Teacher-approved water density table at 25 C");
    await capillaryPage.getByLabel("Water temperature before").fill("25");
    await capillaryPage.getByLabel("Water temperature after").fill("25");
    const hRows=[
      ["7.20","5","3.50","8"],
      ["7.30","2","3.60","5"],
      ["7.25","7","3.55","0"]
    ];
    for(let i=0;i<hRows.length;i++){
      const labels=["meniscus main scale","meniscus Vernier division","water-surface main scale","water-surface Vernier division"];
      for(let j=0;j<labels.length;j++)await capillaryPage.getByLabel("Capillary "+labels[j]+" "+(i+1)).fill(hRows[i][j]);
    }
    const dRows=[
      ["1.00","1.08","2.00","2.08"],
      ["1.10","1.18","2.10","2.18"],
      ["1.20","1.28","2.20","2.28"]
    ];
    for(let i=0;i<dRows.length;i++){
      const labels=["X first edge","X second edge","Y first edge","Y second edge"];
      for(let j=0;j<labels.length;j++)await capillaryPage.getByLabel("Capillary diameter "+labels[j]+" "+(i+1)).fill(dRows[i][j]);
    }
    assert.equal(await capillaryPage.locator(".capillary-results").count(),1);
    const capillaryResultText=await capillaryPage.locator(".capillary-results").innerText();
    assert.match(capillaryResultText,/Mean rise h/);
    assert.match(capillaryResultText,/Meniscus-corrected surface tension/);
    assert.match(capillaryResultText,/N\/m/);
    assert.equal(await capillaryPage.getByRole("button",{name:"Save surface-tension result and readings to Observation Notebook"}).isEnabled(),false);
    await capillaryPage.getByLabel("Capillary meniscus main scale 1").fill("3.00");
    assert.match(await capillaryPage.locator(".capillary-alert").innerText(),/must be above the pin-tip water-surface reading/i);
    assert.equal(await capillaryPage.locator(".capillary-results").count(),0);
    await capillaryPage.getByLabel("Capillary meniscus main scale 1").fill("7.20");
    await capillaryPage.getByLabel("Capillary diameter X second edge 1").fill("0.90");
    assert.match(await capillaryPage.locator(".capillary-alert").innerText(),/second edge reading must be greater/i);
    await capillaryPage.getByLabel("Capillary diameter X second edge 1").fill("1.08");
    for(const label of [
      "The capillary tube and beaker were cleaned and rinsed by qualified staff; students did not handle caustic soda or nitric acid.",
      "The capillary was wetted internally and held vertical while immersed.",
      "Vertical alignment was checked with a plumb line.",
      "The pin tip just touched the water surface and did not touch the capillary tube.",
      "The microscope crosswire was tangential to the lowest point of the concave meniscus.",
      "Water temperature was recorded both before and after the measurements.",
      "Capillary removal, cutting at the marked level and internal-diameter measurement were completed only by qualified staff.",
      "The entered water-density reference is appropriate for the mean measured temperature."
    ]) await capillaryPage.getByLabel(label).check();
    assert.equal(await capillaryPage.getByRole("button",{name:"Save surface-tension result and readings to Observation Notebook"}).isEnabled(),true);
    await capillaryPage.getByRole("button",{name:"Save surface-tension result and readings to Observation Notebook"}).click();
    await capillaryPage.getByText(/Result and settings saved locally/i).waitFor({timeout:3000});
    const transferredCapillary=await capillaryPage.evaluate(()=>JSON.parse(localStorage.getItem("labverse.observation-notebook.v1.physics")||"null"));
    assert.ok(transferredCapillary.records.some(record=>record.taskId==="RBSE-XI-PHY-EXP-12"&&record.unit==="N/m"));
    const capillaryRecord=transferredCapillary.records.find(record=>record.taskId==="RBSE-XI-PHY-EXP-12");
    assert.ok(capillaryRecord.notes.length<=2000);
    assert.match(capillaryRecord.notes,/NCERT 2025-26 Class XI Physics Laboratory Manual Experiment 12 pp.95-97/);
    assert.match(capillaryRecord.notes,/Meniscus-corrected T/);
    assert.match(capillaryRecord.notes,/students do not handle caustic soda\/nitric acid or cut glass/);
    results.push("EXP-12 validates signed capillary rise and perpendicular diameters, reports approximate and corrected surface tension, and transfers the teacher-checked three-trial record");
    await capillaryPage.close();

    // EXP-13: three sphere sizes, repeated A-B/A-C timing, terminal-speed comparison and Stokes graph transfer.
    const stokesPage = await browser.newPage({viewport:{width:1440,height:1000}});
    stokesPage.on("pageerror", error => errors.push(error.message));
    stokesPage.on("console", message => { if(message.type()==="error") errors.push(message.text()); });
    await stokesPage.goto("http://127.0.0.1:4174/",{waitUntil:"networkidle"});
    await stokesPage.locator(".subject-card.violet").click();
    await stokesPage.locator(".class-select select").selectOption("XI");
    const stokesTask=stokesPage.locator(".task-list .task").filter({hasText:"RBSE-XI-PHY-EXP-13"});
    await stokesTask.getByRole("button",{name:/Inspect mapped items/}).click();
    await stokesPage.locator('.workspace-tabs button',{hasText:"Scientific Analysis"}).click();
    await stokesPage.getByRole("heading",{name:"Liquid Viscosity — Terminal Velocity of Spheres"}).waitFor();
    const commonValues=[
      ["Teacher-approved viscous liquid identity","glycerine (documented sample)"],
      ["Liquid density kg/m³ at mean temperature","1260"],
      ["Liquid density source/reference","Teacher-approved density table at 25 C"],
      ["Sphere material / grade","steel, documented sample grade"],
      ["Sphere material density kg/m³","7850"],
      ["Sphere density source/reference","Certified material data sheet"],
      ["Diameter measurement method / instrument","Verified micrometer; three actual balls measured"],
      ["Diameter instrument least count mm","0.01"],
      ["Stopwatch least count seconds","0.1"],
      ["Liquid temperature before °C","25"],
      ["Liquid temperature after °C","25"],
      ["Local gravitational acceleration m/s²","9.81"],
      ["Tube internal bore mm","40"],
      ["Tube usable length cm","125"],
      ["Release point to band A cm","40"],
      ["Measured band distance A–B cm","30"],
      ["Measured band distance B–C cm","30"]
    ];
    for(const [label,value] of commonValues) await stokesPage.getByLabel(label).fill(value);
    const sphereRows=[
      {diameter:"1",ab:["75.2","75.1","75.3"],ac:["150.4","150.2","150.6"]},
      {diameter:"2",ab:["18.8","18.7","18.9"],ac:["37.6","37.4","37.8"]},
      {diameter:"3",ab:["8.36","8.35","8.37"],ac:["16.72","16.70","16.74"]}
    ];
    for(let row=0;row<sphereRows.length;row++){
      const item=sphereRows[row];
      await stokesPage.getByLabel("Sphere "+(row+1)+" measured diameter mm").fill(item.diameter);
      for(let drop=1;drop<=3;drop++){
        await stokesPage.getByLabel("Sphere "+(row+1)+" drop "+drop+" A-B seconds").fill(item.ab[drop-1]);
        await stokesPage.getByLabel("Sphere "+(row+1)+" drop "+drop+" A-C seconds").fill(item.ac[drop-1]);
      }
    }
    assert.equal(await stokesPage.locator(".stokes-graph circle").count(),3);
    assert.match(await stokesPage.locator(".pendulum-summary-results").innerText(),/Pa·s/);
    assert.equal(await stokesPage.getByRole("button",{name:"Save viscosity, graph and readings to Observation Notebook"}).isEnabled(),false);
    await stokesPage.getByLabel("Sphere 1 drop 1 A-C seconds").fill("50");
    assert.match(await stokesPage.getByRole("alert").innerText(),/A–C elapsed time must be greater than its paired A–B time/i);
    assert.equal(await stokesPage.locator(".stokes-graph circle").count(),0);
    await stokesPage.getByLabel("Sphere 1 drop 1 A-C seconds").fill("150.4");
    for(const label of [
      "All three measured sphere sizes are from the same documented material/grade; diameters and both densities have traceable measurement/reference sources.",
      "The tube is vertical and sufficiently wide compared with the largest sphere; each sphere falls centrally without touching the tube wall.",
      "Release position and tube length allow each sphere to reach terminal velocity before it crosses band A.",
      "For every sphere size, A–B and B–C interval speeds were compared using repeated drops; bands were adjusted and timings repeated where terminal motion was not established.",
      "The liquid is homogeneous, free of visible bubbles/flow; its temperature was recorded before and after and density matches the mean temperature.",
      "A qualified teacher has confirmed this liquid is suitable for the Newtonian-fluid/Stokes-law model; the Reynolds number is shown as a diagnostic, not an automatic pass threshold.",
      "A qualified teacher has approved this liquid, sphere material, apparatus condition and measurement plan; this checkbox is not a substitute for institutional safety review."
    ]) await stokesPage.getByLabel(label).check();
    assert.equal(await stokesPage.getByRole("button",{name:"Save viscosity, graph and readings to Observation Notebook"}).isEnabled(),true);
    await stokesPage.getByRole("button",{name:"Save viscosity, graph and readings to Observation Notebook"}).click();
    await stokesPage.getByText(/Calculated viscosity, graph and measurements saved locally/i).waitFor({timeout:3000});
    const transferredStokes=await stokesPage.evaluate(()=>JSON.parse(localStorage.getItem("labverse.observation-notebook.v1.physics")||"null"));
    const stokesRecords=transferredStokes.records.filter(record=>record.taskId==="RBSE-XI-PHY-EXP-13");
    assert.equal(stokesRecords.length,3);
    assert.equal(stokesRecords[0].unit,"Pa·s");
    assert.ok(Number(stokesRecords[0].value)>0.7&&Number(stokesRecords[0].value)<1.1);
    assert.match(stokesRecords[0].notes,/NCERT 2025-26 Class XI Physics Laboratory Manual Experiment 13 pp.99-102/);
    assert.match(stokesRecords[0].notes,/Terminal-speed interval difference/);
    assert.match(stokesRecords[0].notes,/not RBSE method approval/);
    assert.match(stokesRecords[0].notes,/Transfer source: Stokes’ Viscosity — Terminal Velocity/);
    results.push("EXP-13 validates three distinct sphere diameters and repeated A-B/A-C timings, compares terminal interval speeds, fits v versus r² and transfers viscosity plus graph evidence to Observation Notebook");
    await stokesPage.close();

    // EXP-14: time/temperature observations, excess-temperature transform, logarithmic fit and Notebook transfer.
    const coolingPage=await browser.newPage({viewport:{width:1440,height:1000}});
    coolingPage.on("pageerror",error=>errors.push(error.message));
    coolingPage.on("console",message=>{if(message.type()==="error")errors.push(message.text());});
    await coolingPage.goto("http://127.0.0.1:4174/",{waitUntil:"networkidle"});
    await coolingPage.locator(".subject-card.violet").click();
    await coolingPage.locator(".class-select select").selectOption("XI");
    const coolingTask=coolingPage.locator(".task-list .task").filter({hasText:"RBSE-XI-PHY-EXP-14"});
    await coolingTask.getByRole("button",{name:/Inspect mapped items/}).click();
    await coolingPage.locator('.workspace-tabs button',{hasText:"Scientific Analysis"}).click();
    await coolingPage.getByRole("heading",{name:"Cooling Curve — Newton’s Law of Cooling"}).waitFor();
    const coolingInputs=[
      ["Enclosure-water temperature at start","25"],
      ["Enclosure-water temperature at end","25.2"],
      ["Hot-body thermometer least count","0.1"],
      ["Enclosure thermometer least count","0.1"],
      ["Stopwatch least count","0.1"],
      ["Hot-body thermometer range / scale reference","0–100 °C; marking checked by teacher"]
    ];
    for(const [label,value] of coolingInputs)await coolingPage.getByLabel(label).fill(value);
    const coolingRows=[
      ["0","55"],["30","50"],["60","46"],["90","42.5"],
      ["120","39.5"],["150","37"],["180","34.5"],["240","31.5"]
    ];
    for(let row=0;row<coolingRows.length;row++){
      await coolingPage.getByLabel("Elapsed time "+(row+1)).fill(coolingRows[row][0]);
      await coolingPage.getByLabel("Hot-body temperature "+(row+1)).fill(coolingRows[row][1]);
    }
    assert.equal(await coolingPage.locator(".cooling-graphs .cooling-graph").count(),2);
    assert.equal(await coolingPage.locator(".cooling-graph circle").count(),16);
    assert.match(await coolingPage.locator(".cooling-summary-grid").innerText(),/s⁻¹/);
    const coolingSave=coolingPage.getByRole("button",{name:"Save cooling curve and raw readings to Observation Notebook"});
    assert.equal(await coolingSave.isEnabled(),false);
    await coolingPage.getByLabel("Elapsed time 2").fill("0");
    assert.match(await coolingPage.getByRole("alert").innerText(),/Elapsed times must increase strictly/);
    assert.equal(await coolingPage.locator(".cooling-graphs").count(),0);
    await coolingPage.getByLabel("Elapsed time 2").fill("30");
    for(const label of [
      "The enclosure-water temperature was measured at the start and end; its drift has been reviewed.",
      "The actual range and least count of both thermometers were read from the instruments and checked by the teacher.",
      "Each elapsed-time reading and hot-body temperature reading were taken together and recorded from the real apparatus.",
      "The enclosure / surrounding-water condition and apparatus setup were checked by qualified lab staff.",
      "Heating, hot-water transfer and heater/burner handling were performed by qualified lab staff; the learner only observes the approved setup.",
      "A qualified Physics teacher reviewed the measurement plan, sample and cooling conditions; this checkbox is not a safety or method certification."
    ])await coolingPage.getByLabel(label).check();
    assert.equal(await coolingSave.isEnabled(),true);
    await coolingSave.click();
    await coolingPage.getByText(/Cooling-curve fit and all measured time–temperature rows sent to the local Observation Notebook/i).waitFor({timeout:3000});
    const transferredCooling=await coolingPage.evaluate(()=>JSON.parse(localStorage.getItem("labverse.observation-notebook.v1.physics")||"null"));
    const coolingRecords=transferredCooling.records.filter(record=>record.taskId==="RBSE-XI-PHY-EXP-14");
    assert.equal(coolingRecords.length,3);
    assert.equal(coolingRecords[0].unit,"s⁻¹");
    assert.ok(Number(coolingRecords[0].value)>0);
    assert.match(coolingRecords[0].notes,/NCERT 2025-26 Class XI Physics Laboratory Manual Experiment 14, printed pp.104-107/);
    assert.match(coolingRecords[0].notes,/t\(s\):T1\(°C\):excess/);
    assert.match(coolingRecords[0].notes,/no live sensor/);
    assert.match(coolingRecords[0].notes,/Transfer source: Cooling Curve — Newton’s Law of Cooling/);
    results.push("EXP-14 validates increasing time and positive excess temperature, plots both cooling graphs, derives the logarithmic cooling constant and transfers all raw observations");
    await coolingPage.close();

    // EXP-15: both sonometer laws and raw-reading Notebook transfer.
    const sonometerPage=await browser.newPage({viewport:{width:1440,height:1000}});
    sonometerPage.on("pageerror",error=>errors.push(error.message));
    sonometerPage.on("console",message=>{if(message.type()==="error")errors.push(message.text());});
    await sonometerPage.goto("http://127.0.0.1:4174/",{waitUntil:"networkidle"});
    await sonometerPage.locator(".subject-card.violet").click();
    await sonometerPage.locator(".class-select select").selectOption("XI");
    const sonometerTask=sonometerPage.locator(".task-list .task").filter({hasText:"RBSE-XI-PHY-EXP-15"});
    await sonometerTask.getByRole("button",{name:/Inspect mapped items/}).click();
    await sonometerPage.locator('.workspace-tabs button',{hasText:"Scientific Analysis"}).click();
    await sonometerPage.getByRole("heading",{name:"Sonometer — Frequency, Length and Tension"}).waitFor();
    const sonometerSetup=[["Wire identity / sample code","SONO-WIRE-A"],["Wire material / condition","Steel wire; straight, no visible kinks"],["Wire material / identity source","Teacher-recorded sample label; source check pending"],["Metre-scale least count","1"],["Hanger mass","0.05"],["Local gravitational acceleration g","9.80665"],["Fixed slotted load mass (excluding hanger)","1.0"],["Selected tuning-fork frequency","256"]];
    for(const [label,value] of sonometerSetup)await sonometerPage.getByLabel(label).fill(value);
    const forkRows=[["128","39.6","39.7","39.65"],["160","31.7","31.6","31.8"],["192","26.4","26.5","26.3"],["256","19.8","19.9","19.7"],["320","15.9","15.8","15.85"],["384","13.2","13.25","13.15"]];
    for(let i=0;i<forkRows.length;i++){const v=forkRows[i];await sonometerPage.getByLabel("Fork "+(i+1)+" known frequency").fill(v[0]);await sonometerPage.getByLabel("Fork "+(i+1)+" resonant length repeat 1").fill(v[1]);await sonometerPage.getByLabel("Fork "+(i+1)+" resonant length repeat 2").fill(v[2]);await sonometerPage.getByLabel("Fork "+(i+1)+" resonant length repeat 3").fill(v[3]);}
    const loadRows=[["1.0","19.8","19.85","19.75"],["1.5","24.1","24.0","24.2"],["2.0","27.7","27.8","27.6"],["2.5","30.9","31.0","30.8"]];
    for(let i=0;i<loadRows.length;i++){const v=loadRows[i];await sonometerPage.getByLabel("Load "+(i+1)+" slotted mass").fill(v[0]);await sonometerPage.getByLabel("Load "+(i+1)+" resonant length repeat 1").fill(v[1]);await sonometerPage.getByLabel("Load "+(i+1)+" resonant length repeat 2").fill(v[2]);await sonometerPage.getByLabel("Load "+(i+1)+" resonant length repeat 3").fill(v[3]);}
    assert.equal(await sonometerPage.locator(".sonometer-graphs .sonometer-graph").count(),3);
    assert.equal(await sonometerPage.locator(".sonometer-graph circle").count(),16);
    assert.match(await sonometerPage.locator(".sonometer-summary").innerText(),/Hz·cm/);
    assert.match(await sonometerPage.locator(".sonometer-summary").innerText(),/kg\/m/);
    const sonometerSave=sonometerPage.getByRole("button",{name:"Save both sonometer relations and readings to Observation Notebook"});
    assert.equal(await sonometerSave.isEnabled(),false);
    await sonometerPage.getByLabel("Load 2 slotted mass").fill("1.0");
    assert.match(await sonometerPage.getByRole("alert").innerText(),/Slotted-load masses must increase strictly/);
    assert.equal(await sonometerPage.locator(".sonometer-graphs").count(),0);
    await sonometerPage.getByLabel("Load 2 slotted mass").fill("1.5");
    for(const label of [
      "Same documented wire is used throughout; it is straight and without kinks, with uniform material/cross-section considered.",
      "A qualified teacher checked pulley movement and minimised friction; actual tension may still differ from ideal Mg.",
      "Both bridges are sharp, perpendicular to the wire and make stable support contact.",
      "Each resonant length was identified by paper-rider response and/or teacher-observed resonance.",
      "Tuning forks were struck only on a soft rubber pad and handled by the shank.",
      "Loads are within sonometer/hanger/weight-set limits; weights are removed after the session.",
      "A qualified Physics teacher reviewed the wire, readings, tension calculation and method scope."
    ])await sonometerPage.getByLabel(label).check();
    assert.equal(await sonometerSave.isEnabled(),true);
    await sonometerSave.click();
    await sonometerPage.getByText(/Both sonometer relations and all measured length\/load observations sent to the local Observation Notebook/i).waitFor({timeout:3000});
    const transferredSonometer=await sonometerPage.evaluate(()=>JSON.parse(localStorage.getItem("labverse.observation-notebook.v1.physics")||"null"));
    const sonometerRecords=transferredSonometer.records.filter(record=>record.taskId==="RBSE-XI-PHY-EXP-15");
    assert.equal(sonometerRecords.length,3);
    assert.equal(sonometerRecords[0].unit,"Hz·cm");
    assert.ok(Number(sonometerRecords[0].value)>0);
    assert.equal(sonometerRecords[1].unit,"kg/m");
    assert.ok(Number(sonometerRecords[1].value)>0);
    assert.match(sonometerRecords[0].notes,/NCERT 2025-26 Class XI Physics Laboratory Manual Experiment 15, pp.108-113/);
    assert.match(sonometerRecords[0].notes,/Part A/);
    assert.match(sonometerRecords[0].notes,/Part B/);
    assert.match(sonometerRecords[0].notes,/Not RBSE method approval/);
    assert.match(sonometerRecords[0].notes,/Transfer source: Sonometer — Frequency, Length and Tension/);
    results.push("EXP-15 validates six-fork and four-load relations, plots reciprocal-length and l²–tension graphs, rejects non-increasing load and transfers all raw repeats");
    await sonometerPage.close();

    // EXP-16: two forks, first/second resonance, rising/falling means and Notebook transfer.
    const resonancePage=await browser.newPage({viewport:{width:1440,height:1000}});
    resonancePage.on("pageerror",error=>errors.push(error.message));
    resonancePage.on("console",message=>{if(message.type()==="error")errors.push(message.text());});
    await resonancePage.goto("http://127.0.0.1:4174/",{waitUntil:"networkidle"});
    await resonancePage.locator(".subject-card.violet").click();
    await resonancePage.locator(".class-select select").selectOption("XI");
    const resonanceTask=resonancePage.locator(".task-list .task").filter({hasText:"RBSE-XI-PHY-EXP-16"});
    await resonanceTask.getByRole("button",{name:/Inspect mapped items/}).click();
    await resonancePage.locator('.workspace-tabs button',{hasText:"Scientific Analysis"}).click();
    await resonancePage.getByRole("heading",{name:"Resonance Tube — Speed of Sound in Air"}).waitFor();
    for(const [label,value] of [
      ["Room/air-column temperature at start","25.0"],
      ["Room/air-column temperature at end","25.2"],
      ["Length-scale least count","1"],
      ["Frequency evidence / source","Synthetic CI fixture; not physical readings"]
    ])await resonancePage.getByLabel(label).fill(value);
    const forkData=[
      {frequency:"480",rows:[["17.8","17.6","53.5","53.3"],["17.9","17.7","53.7","53.5"]]},
      {frequency:"512",rows:[["16.7","16.5","50.2","50.0"],["16.8","16.6","50.3","50.1"]]}
    ];
    for(let fork=0;fork<2;fork++){
      await resonancePage.getByLabel("Tuning fork "+(fork+1)+" frequency").fill(forkData[fork].frequency);
      for(let row=0;row<2;row++){
        const values=forkData[fork].rows[row],prefix="Fork "+(fork+1)+" observation "+(row+1)+" ";
        for(let col=0;col<4;col++)await resonancePage.getByLabel(prefix+["first resonance falling","first resonance rising","second resonance falling","second resonance rising"][col]).fill(values[col]);
      }
    }
    assert.equal(await resonancePage.locator(".rt-table tbody tr").count(),2);
    assert.match(await resonancePage.locator(".rt-summary").innerText(),/343\.120 m\/s/,"synthetic fixture must preserve the expected Hz × wavelength unit conversion and two-fork mean");
    const resonanceSave=resonancePage.getByRole("button",{name:"Save resonance-tube readings to Observation Notebook"});
    assert.equal(await resonanceSave.isEnabled(),false);
    await resonancePage.getByLabel("Fork 1 observation 1 second resonance falling").fill("20");
    await resonancePage.getByLabel("Fork 1 observation 1 second resonance rising").fill("10");
    assert.match(await resonancePage.getByRole("alert").innerText(),/second resonance length must exceed the first/);
    assert.equal(await resonancePage.locator(".rt-results").count(),0);
    await resonancePage.getByLabel("Fork 1 observation 1 second resonance falling").fill("53.5");
    await resonancePage.getByLabel("Fork 1 observation 1 second resonance rising").fill("53.3");
    for(const label of [
      "The resonance tube was checked vertical using the spirit level and levelling arrangement.",
      "Air/room temperature was measured at the start and end with the actual thermometer.",
      "Both tuning-fork frequencies were read from their markings or verified source.",
      "The resonance positions were identified in a sufficiently quiet environment.",
      "Water-level movement and pinch-cock condition were checked; readings were taken slowly in both directions.",
      "A qualified Physics teacher reviewed the apparatus, readings and method scope; this is not an approval."
    ])await resonancePage.getByLabel(label).check();
    assert.equal(await resonanceSave.isEnabled(),true);
    await resonanceSave.click();
    await resonancePage.getByText(/Both fork results and all rising\/falling resonance readings sent to the local Observation Notebook/i).waitFor({timeout:3000});
    const transferredResonance=await resonancePage.evaluate(()=>JSON.parse(localStorage.getItem("labverse.observation-notebook.v1.physics")||"null"));
    const resonanceRecords=transferredResonance.records.filter(record=>record.taskId==="RBSE-XI-PHY-EXP-16");
    assert.equal(resonanceRecords.length,3);
    assert.equal(resonanceRecords[0].unit,"m/s");
    assert.ok(Number(resonanceRecords[0].value)>340&&Number(resonanceRecords[0].value)<346);
    assert.match(resonanceRecords[0].notes,/NCERT 2025-26 Class XI Physics Laboratory Manual Experiment 16, pp.114-117/);
    assert.match(resonanceRecords[0].notes,/end correction cancels/);
    assert.match(resonanceRecords[0].notes,/Not RBSE method approval/);
    assert.match(resonanceRecords[0].notes,/Transfer source: Resonance Tube — Speed of Sound in Air/);
    results.push("EXP-16 validates two distinct forks, rising/falling first and second resonance means, λ=2(l2−l1), invalid resonance order and raw Notebook transfer");
    await resonancePage.close();

    // EXP-17 Part A only: solid sample, explicit thermal-capacity provenance and raw Notebook transfer.
    const specificHeatPage=await browser.newPage({viewport:{width:1440,height:1000}});
    specificHeatPage.on("pageerror",error=>errors.push(error.message));
    specificHeatPage.on("console",message=>{if(message.type()==="error")errors.push(message.text());});
    await specificHeatPage.goto("http://127.0.0.1:4174/",{waitUntil:"networkidle"});
    await specificHeatPage.locator(".subject-card.violet").click();
    await specificHeatPage.locator(".class-select select").selectOption("XI");
    const specificHeatTask=specificHeatPage.locator(".task-list .task").filter({hasText:"RBSE-XI-PHY-EXP-17"});
    await specificHeatTask.getByRole("button",{name:/Inspect mapped items/}).click();
    await specificHeatPage.locator('.workspace-tabs button',{hasText:"Scientific Analysis"}).click();
    await specificHeatPage.getByRole("heading",{name:"Specific Heat Capacity — Solid Sample"}).waitFor();
    for(const [label,value] of [
      ["Solid sample identity / material reference","Synthetic CI fixture; not a physical sample"],
      ["Solid sample mass ms","50"],
      ["Initial water mass mw","100"],
      ["Initial water temperature t1","25"],
      ["Measured hot-bath temperature t2","95"],
      ["Final mixture temperature t3","30"],
      ["Thermometer least count","0.1"],
      ["Balance least count","0.01"],
      ["Water specific heat cw","4.18"],
      ["Water specific-heat evidence / source","Synthetic fixture reference; not an experimental value"],
      ["Calorimeter capacity evidence / calibration source","Synthetic fixture calibration reference; not an actual calibration"],
      ["Exact calorimeter assembly included in Ccal","Synthetic cup + lid + stirrer assembly fixture"]
    ]) await specificHeatPage.getByLabel(label).fill(value);
    const specificHeatSave=specificHeatPage.getByRole("button",{name:"Save solid specific-heat result and raw readings to Observation Notebook"});
    assert.equal(await specificHeatPage.locator(".sh-results").count(),0,
      "calculation must remain blocked until an effective calorimeter heat capacity is supplied");
    assert.match(await specificHeatPage.locator(".sh-placeholder").innerText(),/effective calorimeter heat capacity/i);
    await specificHeatPage.getByLabel("Effective calorimeter heat capacity Ccal").fill("42");
    await specificHeatPage.getByLabel("I understand t2 is the measured hot-bath temperature used as a sample-temperature proxy; the sample temperature is not directly sensed and thermal equilibrium is assumed.").check();
    assert.match(await specificHeatPage.locator(".sh-summary").innerText(),/0\.707692 J\/\(g·K\)/);
    assert.match(await specificHeatPage.locator(".sh-summary").innerText(),/2300\.000 J/);
    assert.equal(await specificHeatSave.isEnabled(),false,"Notebook transfer requires the observation/assumption confirmations");

    await specificHeatPage.getByLabel("Measured hot-bath temperature t2").fill("28");
    assert.match(await specificHeatPage.getByRole("alert").innerText(),/hot-bath temperature t2 must exceed/i);
    assert.equal(await specificHeatPage.locator(".sh-results").count(),0);
    await specificHeatPage.getByLabel("Measured hot-bath temperature t2").fill("95");
    await specificHeatPage.getByLabel("Final mixture temperature t3").fill("24");
    assert.match(await specificHeatPage.getByRole("alert").innerText(),/final mixture temperature t3 must exceed/i);
    assert.equal(await specificHeatPage.locator(".sh-results").count(),0);
    await specificHeatPage.getByLabel("Final mixture temperature t3").fill("30");

    for(const label of [
      "The sample and water masses were read from the actual balance; its least count is recorded above.",
      "The thermometer used for t1/t3 and the hot bath has an identified range and recorded least count.",
      "The effective calorimeter heat-capacity value, its evidence source and the exact included assembly are documented above.",
      "I understand t2 is the measured hot-bath temperature used as a sample-temperature proxy; the sample temperature is not directly sensed and thermal equilibrium is assumed."
    ]) await specificHeatPage.getByLabel(label).check();
    assert.equal(await specificHeatSave.isEnabled(),true);
    await specificHeatSave.click();
    await specificHeatPage.getByText(/Solid-branch result, raw measurements and all stated assumptions sent to the local Observation Notebook/i).waitFor({timeout:3000});
    const transferredSpecificHeat=await specificHeatPage.evaluate(()=>JSON.parse(localStorage.getItem("labverse.observation-notebook.v1.physics")||"null"));
    const specificHeatRecords=transferredSpecificHeat.records.filter(record=>record.taskId==="RBSE-XI-PHY-EXP-17");
    assert.equal(specificHeatRecords.length,3);
    assert.equal(specificHeatRecords[0].value,"0.707692");
    assert.equal(specificHeatRecords[0].unit,"J/(g·K)");
    assert.match(specificHeatRecords[0].notes,/t2 measured hot-bath temperature\/proxy=95/);
    assert.match(specificHeatRecords[0].notes,/effective calorimeter assembly heat capacity Ccal=42 J\/K/i);
    assert.match(specificHeatRecords[0].notes,/sample\/bath equilibrium is assumed/);
    assert.match(specificHeatRecords[0].notes,/No measured heat-loss correction/);
    assert.match(specificHeatRecords[0].notes,/Transfer source: Specific Heat — Solid Sample/);
    assert.equal(specificHeatRecords[1].unit,"J");
    assert.equal(specificHeatRecords[2].unit,"°C");
    assert.match(await specificHeatPage.locator(".specific-heat-solid").innerText(),/Part B — liquid sample — is deliberately unavailable/);
    results.push("EXP-17 Part A validates solid energy balance, blocks missing calorimeter capacity, rejects reversed temperature order and transfers raw measurements plus t2/Ccal provenance; liquid branch remains blocked");
    await specificHeatPage.close();

    // RBSE-XI-PHY-ACT-A01: guided construction, observed division counts and Notebook transfer.
    const paperScalePage=await browser.newPage({viewport:{width:1440,height:1100}});
    paperScalePage.on("pageerror",error=>errors.push(error.message));
    paperScalePage.on("console",message=>{if(message.type()==="error")errors.push(message.text());});
    await paperScalePage.goto("http://127.0.0.1:4174/",{waitUntil:"networkidle"});
    await paperScalePage.locator(".subject-card.violet").click();
    await paperScalePage.locator(".class-select select").selectOption("XI");
    await paperScalePage.getByRole("combobox",{name:"Filter practicals by group"}).selectOption("ACTIVITY");
    const paperScaleTask=paperScalePage.locator(".task-list .task").filter({hasText:"RBSE-XI-PHY-ACT-A01"});
    await paperScaleTask.getByRole("button",{name:/Inspect mapped items/}).click();
    await paperScalePage.locator('.workspace-tabs button',{hasText:"Scientific Analysis"}).click();
    await paperScalePage.getByRole("heading",{name:"Make a Paper Scale — 0.2 cm and 0.5 cm"}).waitFor();
    assert.match(await paperScalePage.locator(".paper-scale-activity").innerText(),/not a separate RBSE approval/i);
    assert.match(await paperScalePage.locator(".paper-scale-activity").innerText(),/five parallel guide lines/);
    assert.match(await paperScalePage.locator(".paper-scale-activity").innerText(),/two parallel guides/);
    const paperScaleSave=paperScalePage.getByRole("button",{name:"Save both readings and comparison to Observation Notebook"});
    assert.equal(await paperScaleSave.isEnabled(),false,"no observation may be saved before real readings and reference checks are entered");
    await paperScalePage.getByLabel("Object measured").fill("Pencil");
    await paperScalePage.getByLabel("0.2 cm scale: full-centimetre mark").fill("3");
    await paperScalePage.getByLabel("0.2 cm scale: fractional divisions beyond that mark").fill("2");
    await paperScalePage.getByLabel("0.5 cm scale: full-centimetre mark").fill("3");
    await paperScalePage.getByLabel("0.5 cm scale: fractional divisions beyond that mark").fill("1");
    assert.match(await paperScalePage.locator(".paper-scale-activity").innerText(),/3 \+ \(2 × 0\.2\) = 3\.4 cm/);
    assert.match(await paperScalePage.locator(".paper-scale-activity").innerText(),/3 \+ \(1 × 0\.5\) = 3\.5 cm/);
    await paperScalePage.getByLabel("Reference ruler identity / description").fill("School metre ruler #1");
    await paperScalePage.getByLabel("Reference ruler least count").fill("0.1");
    await paperScalePage.getByLabel("0.2 cm scale: small intervals counted across 5 cm").fill("24");
    await paperScalePage.getByLabel("0.2 cm scale: measured 5 cm segment length").fill("5");
    await paperScalePage.getByLabel("0.5 cm scale: small intervals counted across 5 cm").fill("10");
    await paperScalePage.getByLabel("0.5 cm scale: measured 5 cm segment length").fill("5");
    assert.match(await paperScalePage.locator(".paper-scale-activity").innerText(),/Division-count check does not match/);
    assert.equal(await paperScaleSave.isEnabled(),false,"a 24-division result must not pass the 25-division construction check");
    await paperScalePage.getByLabel("0.2 cm scale: small intervals counted across 5 cm").fill("25");
    assert.match(await paperScalePage.locator(".paper-scale-activity").innerText(),/Observed 25 intervals; expected 25/);
    assert.equal(await paperScalePage.locator(".paper-scale-activity").getByText(/not an automatic pass\/fail tolerance/).count(),2);
    for(const label of [
      "I physically drew the 0.2 cm paper scale and can identify its full-centimetre and fine graduations.",
      "I physically drew the 0.5 cm paper scale and can identify its full-centimetre and half-centimetre graduations.",
      "I counted the fine intervals on each 5 cm segment and measured both paper segments against the separate reference ruler.",
      "I measured the same real object with both paper scales and entered my own readings.",
      "I aligned one end with a full-centimetre mark and viewed the other end directly from above to reduce parallax."
    ]) await paperScalePage.getByLabel(label).check();
    assert.equal(await paperScaleSave.isEnabled(),true);
    await paperScaleSave.click();
    await paperScalePage.getByText(/Both paper-scale readings and the reference-comparison record were sent to the local Observation Notebook/i).waitFor({timeout:3000});
    const transferredPaperScale=await paperScalePage.evaluate(()=>JSON.parse(localStorage.getItem("labverse.observation-notebook.v1.physics")||"null"));
    const paperScaleRecords=transferredPaperScale.records.filter(record=>record.taskId==="RBSE-XI-PHY-ACT-A01");
    assert.equal(paperScaleRecords.length,3);
    assert.equal(paperScaleRecords[0].value,"3.4");
    assert.equal(paperScaleRecords[0].unit,"cm");
    assert.match(paperScaleRecords[0].notes,/NCERT Class XI Physics Laboratory Manual 2025-26/);
    assert.match(paperScaleRecords[0].notes,/not an RBSE method approval/);
    assert.match(paperScaleRecords[0].notes,/full-centimetre mark=3 cm/);
    assert.equal(paperScaleRecords[1].value,"3.5");
    assert.equal(paperScaleRecords[1].unit,"cm");
    assert.match(paperScaleRecords[2].notes,/comparison only/i);
    assert.match(paperScaleRecords[2].notes,/do not certify traceable calibration/i);
    assert.match(paperScaleRecords[2].notes,/Reference ruler least count=0.1 cm/);
    results.push("ACT-A01 guides both least-count constructions, calculates 3.4/3.5 cm learner readings, rejects a wrong division count and transfers source-bounded physical comparison notes to Observation Notebook");
    await paperScalePage.close();

    // ACT-A02: moment balance with actual G position, opposite arms, varied known loads and Notebook transfer.
    const momentsPage=await browser.newPage({viewport:{width:1440,height:1100}});
    momentsPage.on("pageerror",error=>errors.push(error.message));
    momentsPage.on("console",message=>{if(message.type()==="error")errors.push(message.text());});
    await momentsPage.goto("http://127.0.0.1:4174/",{waitUntil:"networkidle"});
    await momentsPage.locator(".subject-card.violet").click();
    await momentsPage.locator(".class-select select").selectOption("XI");
    await momentsPage.getByRole("combobox",{name:"Filter practicals by group"}).selectOption("ACTIVITY");
    const momentsTask=momentsPage.locator(".task-list .task").filter({hasText:"RBSE-XI-PHY-ACT-A02"});
    await momentsTask.getByRole("button",{name:/Inspect mapped items/}).click();
    await momentsPage.locator('.workspace-tabs button',{hasText:"Scientific Analysis"}).click();
    await momentsPage.getByRole("heading",{name:"Determine Mass Using a Metre Scale and Moments"}).waitFor();
    assert.match(await momentsPage.locator(".moments-mass").innerText(),/not separate RBSE method approval/i);
    assert.match(await momentsPage.locator(".moments-mass").innerText(),/M2 = \(M1 × l1\) \/ l2/);
    const momentsSave=momentsPage.getByRole("button",{name:"Save mass estimate and raw readings to Observation Notebook"});
    assert.equal(await momentsSave.isEnabled(),false);
    await momentsPage.getByLabel("Unknown object for moments").fill("Metal block");
    await momentsPage.getByLabel("Centre of gravity G position on metre scale").fill("50");
    await momentsPage.getByLabel("Unknown body side").selectOption("left");
    await momentsPage.getByLabel("Known suspended load description").fill("Known slotted masses recorded from the weight box; no unmeasured hanger tare");
    const momentsRows=[
      ["40","30","20"],
      ["50","24","20"],
      ["60","20","20"]
    ];
    for(let i=0;i<3;i++){
      const prefix="Reading "+(i+1)+": ";
      await momentsPage.getByLabel(prefix+"known suspended mass").fill(momentsRows[i][0]);
      await momentsPage.getByLabel(prefix+"known mass arm").fill(momentsRows[i][1]);
      await momentsPage.getByLabel(prefix+"unknown body arm").fill(momentsRows[i][2]);
    }
    assert.match(await momentsPage.locator(".moments-mass").innerText(),/Mean estimated mass[\s\S]*60 g/);
    assert.match(await momentsPage.locator(".moments-mass").innerText(),/40 × 30 = 1200 g·cm/);
    assert.equal(await momentsSave.isEnabled(),false,"setup confirmations must gate the Notebook transfer");
    // A loop distance extending beyond the scale must invalidate that trial.
    await momentsPage.getByLabel("Reading 1: known mass arm").fill("60");
    assert.match(await momentsPage.getByRole("alert").innerText(),/loop position lies beyond the metre-scale end/i);
    assert.equal(await momentsSave.isEnabled(),false);
    await momentsPage.getByLabel("Reading 1: known mass arm").fill("30");
    await momentsPage.getByLabel("Reading 2: known suspended mass").fill("40");
    assert.match(await momentsPage.locator(".moments-mass").innerText(),/at least three different known suspended masses/i);
    await momentsPage.getByLabel("Reading 2: known suspended mass").fill("50");
    for(const label of [
      "मैंने खाली मीटर स्केल को wedge पर संतुलित करके उसका centre-of-gravity स्थान चिन्हित किया है।",
      "शिक्षक ने मजबूत raised support, wedge की स्थिरता और spirit level से क्षैतिज स्थिति जाँच ली है।",
      "अज्ञात वस्तु और ज्ञात standard load को pivot के विपरीत ओर हल्के, मजबूत धागे से लटकाया है।",
      "हर reading में metre scale क्षैतिज है और चिन्हित centre-of-gravity line ठीक wedge के ऊपर है।",
      "ज्ञात तरफ के सभी प्रभावी लटकते standard masses का कुल द्रव्यमान दर्ज किया है; अज्ञात tare को अनुमान से नहीं जोड़ा।",
      "शिक्षक ने apparatus arrangement और वास्तविक observations देखे हैं।"
    ]) await momentsPage.getByLabel(label).check();
    assert.equal(await momentsSave.isEnabled(),true);
    await momentsSave.click();
    await momentsPage.getByText(/Mass estimate, individual readings and setup\/source notes sent to the local Observation Notebook/i).waitFor({timeout:3000});
    // The calculator queues a React state transfer; wait for the Notebook effect to persist it.
    await momentsPage.locator(".observation-storage-status").filter({
      hasText:"Result and settings saved locally with the practical link"
    }).waitFor({timeout:3000});
    const transferredMoments=await momentsPage.evaluate(()=>JSON.parse(localStorage.getItem("labverse.observation-notebook.v1.physics")||"null"));
    assert.ok(transferredMoments,"Observation Notebook must persist ACT-A02 records before the test reads storage");
    const momentsRecords=transferredMoments.records.filter(record=>record.taskId==="RBSE-XI-PHY-ACT-A02");
    assert.equal(momentsRecords.length,3);
    assert.equal(momentsRecords[0].value,"60");
    assert.equal(momentsRecords[0].unit,"g");
    assert.match(momentsRecords[0].notes,/M2 = \(M1 × l1\) \/ l2/);
    assert.match(momentsRecords[0].notes,/NCERT Class XI Physics Laboratory Manual 2025-26, Activity 2/);
    assert.match(momentsRecords[0].notes,/not RBSE method approval/);
    assert.match(momentsRecords[0].notes,/Trial 1: known mass M1=40 g; known arm l1=30 cm; unknown arm l2=20 cm; estimated M2=60 g/);
    assert.match(momentsRecords[2].notes,/centre-of-gravity mark: 50 cm/);
    assert.match(momentsRecords[2].notes,/not promoted/i);
    results.push("ACT-A02 validates three distinct standard loads, moment-ratio mass estimates, opposite-side scale geometry, invalid end-position rejection and three-record Notebook transfer with source/approval boundaries");
    await momentsPage.close();

    // ACT-A03: supplied observations, instrument precision, graph scale and visible uncertainty bars.
    const graphPage=await browser.newPage({viewport:{width:1440,height:1100}});
    graphPage.on("pageerror",error=>errors.push(error.message));
    graphPage.on("console",message=>{if(message.type()==="error")errors.push(message.text());});
    await graphPage.goto("http://127.0.0.1:4174/",{waitUntil:"networkidle"});
    await graphPage.locator(".subject-card.violet").click();
    await graphPage.locator(".class-select select").selectOption("XI");
    await graphPage.getByRole("combobox",{name:"Filter practicals by group"}).selectOption("ACTIVITY");
    const graphTask=graphPage.locator(".task-list .task").filter({hasText:"RBSE-XI-PHY-ACT-A03"});
    await graphTask.getByRole("button",{name:/Inspect mapped items/}).click();
    await graphPage.locator('.workspace-tabs button',{hasText:"Scientific Analysis"}).click();
    await graphPage.getByRole("heading",{name:"Plot Data with Suitable Scale and Error Bars"}).waitFor();
    const graphRoot=graphPage.locator(".activity-graph");
    assert.match(await graphRoot.innerText(),/not separate RBSE method approval/i);
    assert.match(await graphRoot.innerText(),/No practice readings are pre-filled/i);
    const graphSave=graphRoot.getByRole("button",{name:"Save graph and raw data to Observation Notebook"});
    assert.equal(await graphSave.isEnabled(),false,"an incomplete data set must not be saved");

    await graphRoot.getByLabel("Graph title").fill("Synthetic test fixture: period against length");
    await graphRoot.getByLabel("Data source or practical record").fill("Synthetic browser regression fixture only");
    await graphRoot.getByLabel("x-axis measuring instrument").fill("Metre scale");
    await graphRoot.getByLabel("x-axis instrument least count").fill("0.1");
    await graphRoot.getByLabel("y-axis measuring instrument").fill("Stopwatch");
    await graphRoot.getByLabel("y-axis instrument least count").fill("0.1");
    for(const [axis,label,unit,min,max,step] of [
      ["x","Length","cm","0","4","1"],
      ["y","Period","s","0","8","2"]
    ]){
      await graphRoot.getByLabel(axis+" axis quantity name").fill(label);
      await graphRoot.getByLabel(axis+" axis unit").fill(unit);
      await graphRoot.getByLabel(axis+" axis minimum").fill(min);
      await graphRoot.getByLabel(axis+" axis maximum").fill(max);
      await graphRoot.getByLabel(axis+" axis major square value").fill(step);
    }
    const graphRows=[
      ["1","0.1","2","0.2"],
      ["2","0.1","4","0.2"],
      ["3","0.1","6","0.2"]
    ];
    for(let i=0;i<graphRows.length;i++){
      const prefix="Reading "+(i+1)+": ";
      await graphRoot.getByLabel(prefix+"x value").fill(graphRows[i][0]);
      await graphRoot.getByLabel(prefix+"x uncertainty").fill(graphRows[i][1]);
      await graphRoot.getByLabel(prefix+"y value").fill(graphRows[i][2]);
      await graphRoot.getByLabel(prefix+"y uncertainty").fill(graphRows[i][3]);
    }
    assert.equal(await graphRoot.locator(".ag-plot .ag-point-dot").count(),3);
    assert.equal(await graphRoot.locator(".ag-plot .ag-error-bar").count(),6);
    assert.equal(await graphSave.isEnabled(),false,"provenance and precision confirmations must gate transfer");

    // Test that a poorly chosen grid can hide the uncertainty and that the worksheet warns.
    await graphRoot.getByLabel("Reading 1: x uncertainty").fill("0.05");
    assert.match(await graphRoot.getByRole("status").allInnerTexts().then(values=>values.join(" ")),/smaller than one smallest graph division/i);
    await graphRoot.getByLabel("Reading 1: x uncertainty").fill("0.1");

    // Axis limits must contain both the central value and its full uncertainty interval.
    await graphRoot.getByLabel("x axis maximum").fill("3");
    assert.match(await graphRoot.getByRole("alert").innerText(),/x error bar extends beyond the selected axis limits/i);
    assert.equal(await graphSave.isEnabled(),false);
    await graphRoot.getByLabel("x axis maximum").fill("4");
    await graphRoot.getByLabel("The data set is copied from a real practical record or a teacher-provided source; it is not represented as measured by this app.").check();
    await graphRoot.getByLabel("I checked both instrument names, their least counts and the source of every ± uncertainty.").check();
    await graphRoot.getByLabel("I checked quantity names, units, axis limits and selected graph scales.").check();
    assert.equal(await graphSave.isEnabled(),true);
    await graphSave.click();
    await graphPage.getByText(/Graph title, raw data, instrument precision and selected graph scales sent to the local Observation Notebook/i).waitFor({timeout:3000});
    await graphPage.locator(".observation-storage-status").filter({
      hasText:"Result and settings saved locally with the practical link"
    }).waitFor({timeout:3000});
    const transferredGraph=await graphPage.evaluate(()=>JSON.parse(localStorage.getItem("labverse.observation-notebook.v1.physics")||"null"));
    assert.ok(transferredGraph,"Observation Notebook must persist ACT-A03 records before the test reads storage");
    const graphRecords=transferredGraph.records.filter(record=>record.taskId==="RBSE-XI-PHY-ACT-A03");
    assert.equal(graphRecords.length,3);
    assert.equal(graphRecords[0].value,"Synthetic test fixture: period against length");
    assert.match(graphRecords[0].notes,/NCERT Class XI Physics Laboratory Manual 2025-26 Activity 3/);
    assert.match(graphRecords[0].notes,/not RBSE method approval/i);
    assert.match(graphRecords[0].notes,/Metre scale/);
    assert.match(graphRecords[0].notes,/Stopwatch/);
    assert.match(graphRecords[1].notes,/x=1 ± 0.1 cm; y=2 ± 0.2 s/);
    assert.match(graphRecords[2].notes,/smallest grid division/);
    results.push("ACT-A03 plots teacher/record-supplied values with declared x/y instrument uncertainties; warns when bars are sub-division, rejects clipped intervals and preserves scale/provenance in three Notebook records");
    await graphPage.close();

    // ACT-A04: threshold force for a block just beginning to roll over the declared rolling medium.
    const rollingPage=await browser.newPage({viewport:{width:1440,height:1100}});
    rollingPage.on("pageerror",error=>errors.push(error.message));
    rollingPage.on("console",message=>{if(message.type()==="error")errors.push(message.text());});
    await rollingPage.goto("http://127.0.0.1:4174/",{waitUntil:"networkidle"});
    await rollingPage.locator(".subject-card.violet").click();
    await rollingPage.locator(".class-select select").selectOption("XI");
    await rollingPage.getByRole("combobox",{name:"Filter practicals by group"}).selectOption("ACTIVITY");
    const rollingTask=rollingPage.locator(".task-list .task").filter({hasText:"RBSE-XI-PHY-ACT-A04"});
    await rollingTask.getByRole("button",{name:/Inspect mapped items/}).click();
    await rollingPage.locator('.workspace-tabs button',{hasText:"Scientific Analysis"}).click();
    await rollingPage.getByRole("heading",{name:"Measure Limiting Rolling Friction"}).waitFor();
    const rollingRoot=rollingPage.locator(".rolling-friction");
    assert.match(await rollingRoot.innerText(),/but not its detailed apparatus or method/i);
    assert.match(await rollingRoot.innerText(),/lead shots/i);
    assert.match(await rollingRoot.innerText(),/cylindrical pencils/i);
    assert.match(await rollingRoot.innerText(),/Do not confuse with sliding friction/i);
    const rollingSave=rollingRoot.getByRole("button",{name:"Save rolling-friction observations to Notebook"});
    assert.equal(await rollingSave.isEnabled(),false,"an unmeasured apparatus and threshold dataset must not be saved");
    assert.equal(await rollingRoot.getByLabel("Rolling added block mass grams 1").inputValue(),"");
    assert.equal(await rollingRoot.getByLabel("Rolling added pan mass grams 1").inputValue(),"");

    await rollingRoot.getByLabel("Rolling friction data source").fill("Synthetic browser regression fixture only");
    await rollingRoot.getByLabel("Rolling block mass grams").fill("500");
    await rollingRoot.getByLabel("Rolling pan mass grams").fill("50");
    await rollingRoot.getByRole("textbox",{name:"Rolling mass instrument"}).fill("Beam balance");
    await rollingRoot.getByRole("spinbutton",{name:"Rolling mass instrument least count grams"}).fill("0.1");
    await rollingRoot.getByLabel("Rolling medium").selectOption({label:"Lead shots"});
    await rollingRoot.getByLabel("Rolling block surface").fill("Wooden block");
    await rollingRoot.getByLabel("Rolling plane surface").fill("Clean glass-topped horizontal plane");

    const rollingRows=[
      ["0","20"],
      ["100","25"],
      ["200","30"],
      ["300","35"]
    ];
    for(let i=0;i<rollingRows.length;i++){
      await rollingRoot.getByLabel("Rolling added block mass grams "+(i+1)).fill(rollingRows[i][0]);
      await rollingRoot.getByLabel("Rolling added pan mass grams "+(i+1)).fill(rollingRows[i][1]);
    }
    assert.match(await rollingRoot.locator(".rf-row").nth(0).innerText(),/4.9 N/);
    assert.match(await rollingRoot.locator(".rf-row").nth(0).innerText(),/0.686 N/);
    assert.match(await rollingRoot.locator(".rf-row").nth(3).innerText(),/7.84 N/);
    assert.match(await rollingRoot.locator(".rf-row").nth(3).innerText(),/0.833 N/);
    assert.equal(await rollingSave.isEnabled(),false,"the onset-of-rolling observation and apparatus checks must be confirmed");

    const onsetLabel="I observed that the block just began rolling at this threshold; it was not merely sliding or already accelerating.";
    await rollingRoot.getByLabel(onsetLabel).first().check();
    assert.match(await rollingRoot.getByRole("alert").innerText(),/Observation 2 must confirm that the block just began to roll/i);
    assert.equal(await rollingSave.isEnabled(),false);
    for(let i=1;i<rollingRows.length;i++)await rollingRoot.getByLabel(onsetLabel).nth(i).check();

    // Identical block loads are not independent normal-reaction readings.
    await rollingRoot.getByLabel("Rolling added block mass grams 2").fill("0");
    assert.match(await rollingRoot.getByRole("alert").innerText(),/Each observation must use a different added mass on the block/i);
    assert.equal(await rollingSave.isEnabled(),false);
    await rollingRoot.getByLabel("Rolling added block mass grams 2").fill("100");

    // The procedural series must increase block load in order.
    await rollingRoot.getByLabel("Rolling added block mass grams 3").fill("50");
    assert.match(await rollingRoot.getByRole("alert").innerText(),/Increase the added block load from one observation to the next/i);
    await rollingRoot.getByLabel("Rolling added block mass grams 3").fill("200");

    for(const label of [
      "The plane/table has been checked horizontal with a spirit level.",
      "The rolling elements and both contact surfaces are clean and dry; the rollers are arranged parallel.",
      "Pulley movement and friction have been checked; the pulley moves freely.",
      "The thread from the wooden block hook to the pulley is horizontal.",
      "The hanging pan is free and does not touch the floor or any other object.",
      "The added load on the block is centred and masses are added gently to the pan."
    ]) await rollingRoot.getByLabel(label).check();

    assert.equal(await rollingSave.isEnabled(),true);
    await rollingSave.click();
    await rollingPage.getByText(/Rolling-friction observations, threshold forces, apparatus details and source notes sent to the local Observation Notebook/i).waitFor({timeout:3000});
    await rollingPage.locator(".observation-storage-status").filter({
      hasText:"Result and settings saved locally with the practical link"
    }).waitFor({timeout:3000});
    const transferredRolling=await rollingPage.evaluate(()=>JSON.parse(localStorage.getItem("labverse.observation-notebook.v1.physics")||"null"));
    assert.ok(transferredRolling,"Observation Notebook must persist ACT-A04 records before the test reads storage");
    const rollingRecords=transferredRolling.records.filter(record=>record.taskId==="RBSE-XI-PHY-ACT-A04");
    assert.equal(rollingRecords.length,3);
    assert.equal(rollingRecords[0].value,"Lead shots");
    assert.match(rollingRecords[0].notes,/not RBSE method approval/i);
    assert.match(rollingRecords[0].notes,/cylindrical pencils as rollers/i);
    assert.match(rollingRecords[0].notes,/Synthetic browser regression fixture only/);
    assert.match(rollingRecords[1].notes,/added block load=0 g; added pan load=20 g/);
    assert.match(rollingRecords[1].notes,/R=4.9 N; onset pull F_LR=0.686 N/);
    assert.match(rollingRecords[1].notes,/block just began rolling/);
    assert.match(rollingRecords[2].notes,/F_LR=\(m_pan\+m_hanging\)g and R=\(m_block\+m_top\)g/);
    assert.match(rollingRecords[2].notes,/pulley low-friction=confirmed/);
    results.push("ACT-A04 distinguishes RBSE title from NCERT/kit roller variants, calculates threshold pull and normal reaction from four increasing learner-entered loads, rejects missing onset/duplicate/non-increasing readings, and transfers source-bound raw observations to Notebook");
    await rollingPage.close();

    // ACT-A05: student-entered water-jet range versus projection angle.
    const waterJetPage=await browser.newPage({viewport:{width:1440,height:1100}});
    waterJetPage.on("pageerror",error=>errors.push(error.message));
    waterJetPage.on("console",message=>{if(message.type()==="error")errors.push(message.text());});
    await waterJetPage.goto("http://127.0.0.1:4174/",{waitUntil:"networkidle"});
    await waterJetPage.locator(".subject-card.violet").click();
    await waterJetPage.locator(".class-select select").selectOption("XI");
    await waterJetPage.getByRole("combobox",{name:"Filter practicals by group"}).selectOption("ACTIVITY");
    const waterJetTask=waterJetPage.locator(".task-list .task").filter({hasText:"RBSE-XI-PHY-ACT-A05"});
    await waterJetTask.getByRole("button",{name:/Inspect mapped items/}).click();
    await waterJetPage.locator('.workspace-tabs button',{hasText:"Scientific Analysis"}).click();
    await waterJetPage.getByRole("heading",{name:"Study Water-Jet Range Against Projection Angle"}).waitFor();
    const waterJetRoot=waterJetPage.locator(".water-jet-range");
    assert.match(await waterJetRoot.innerText(),/title only/i);
    assert.match(await waterJetRoot.innerText(),/not an RBSE-prescribed method/i);
    const waterJetSave=waterJetRoot.getByRole("button",{name:"Save water-jet observations to Notebook"});
    assert.equal(await waterJetSave.isEnabled(),false,"an empty range table must not be saved");
    assert.deepEqual(await Promise.all([1,2,3,4,5].map(i=>waterJetRoot.getByLabel("Water-jet angle degrees "+i).inputValue())),["15","30","45","60","75"]);
    assert.deepEqual(await Promise.all([1,2,3,4,5].map(i=>waterJetRoot.getByLabel("Water-jet horizontal range cm "+i).inputValue())),["","","","",""]);

    await waterJetRoot.getByLabel("Water-jet data source").fill("Synthetic browser regression fixture only");
    await waterJetRoot.getByLabel("Water-jet pipe and nozzle").fill("Declared lab pipe and narrow nozzle");
    await waterJetRoot.getByLabel("Water-jet water source").fill("Overhead tank");
    await waterJetRoot.getByLabel("Water-jet pressure control").fill("Same outlet setting observed during this synthetic test fixture");
    await waterJetRoot.getByLabel("Water-jet range instrument").fill("Measuring tape");
    await waterJetRoot.getByLabel("Water-jet range least count").fill("0.1");
    const waterJetRanges=["20","30","40","35","25"];
    for(let i=0;i<waterJetRanges.length;i++){
      await waterJetRoot.getByLabel("Water-jet horizontal range cm "+(i+1)).fill(waterJetRanges[i]);
    }
    assert.match(await waterJetRoot.getByRole("alert").innerText(),/must confirm that range ends at the centre of the impact area/i);
    assert.equal(await waterJetSave.isEnabled(),false);

    // The same angle cannot be used twice.
    await waterJetRoot.getByLabel("Water-jet angle degrees 3").fill("30");
    assert.match(await waterJetRoot.getByRole("alert").innerText(),/different projection angle/i);
    assert.equal(await waterJetSave.isEnabled(),false);
    await waterJetRoot.getByLabel("Water-jet angle degrees 3").fill("45");
    // Readings must be entered in increasing-angle order.
    await waterJetRoot.getByLabel("Water-jet angle degrees 2").fill("50");
    assert.match(await waterJetRoot.getByRole("alert").innerText(),/strictly increasing order/i);
    await waterJetRoot.getByLabel("Water-jet angle degrees 2").fill("30");

    for(let i=0;i<waterJetRanges.length;i++){
      await waterJetRoot.getByLabel("Water-jet impact centre confirmed "+(i+1)).check();
    }
    assert.equal(await waterJetRoot.locator(".wj-point circle").count(),5);
    assert.match(await waterJetRoot.getByRole("status").innerText(),/40 cm at 45°/);
    for(const label of [
      "I recorded how the water pressure was kept steady or noted its variation.",
      "I checked for leaks and recorded that the jet/nozzle condition was suitable for observing the stream.",
      "The launch reference and landing plane were at the same measured height for this comparison.",
      "I checked the actual projection angle and the angle scale/protractor used.",
      "Each range was measured to the centre of the impact area, not its outer edge."
    ]) await waterJetRoot.getByLabel(label).check();

    assert.equal(await waterJetSave.isEnabled(),true);
    await waterJetSave.click();
    await waterJetPage.getByText(/Measured angle-range observations, setup notes and source boundary sent to the local Observation Notebook/i).waitFor({timeout:3000});
    await waterJetPage.locator(".observation-storage-status").filter({
      hasText:"Result and settings saved locally with the practical link"
    }).waitFor({timeout:3000});
    const transferredWaterJet=await waterJetPage.evaluate(()=>JSON.parse(localStorage.getItem("labverse.observation-notebook.v1.physics")||"null"));
    assert.ok(transferredWaterJet,"Observation Notebook must persist ACT-A05 records before the test reads storage");
    const waterJetRecords=transferredWaterJet.records.filter(record=>record.taskId==="RBSE-XI-PHY-ACT-A05");
    assert.equal(waterJetRecords.length,3);
    assert.equal(waterJetRecords[0].value,"40");
    assert.equal(waterJetRecords[0].unit,"cm");
    assert.match(waterJetRecords[0].notes,/not an RBSE requirement or approval/i);
    assert.match(waterJetRecords[0].notes,/Largest measured range among the entered angles was 40 cm at 45°/);
    assert.match(waterJetRecords[1].notes,/angle=45°; measured horizontal range=40 cm/);
    assert.match(waterJetRecords[2].notes,/Pipe\/nozzle: Declared lab pipe and narrow nozzle/);
    assert.match(waterJetRecords[2].notes,/Pressure-control observation: Same outlet setting/);
    assert.match(waterJetRecords[2].notes,/impact centre=true/);
    results.push("ACT-A05 records actual water-jet setup and pressure conditions, validates distinct increasing angles and impact-centre ranges, plots student-entered data only, and transfers the observed maximum plus raw data to the local Notebook");
    await waterJetPage.close();

    // ACT-A06: student-entered rolling-ball endpoint-height comparison.
    const rollingBallPage=await browser.newPage({viewport:{width:1440,height:1100}});
    rollingBallPage.on("pageerror",error=>errors.push(error.message));
    rollingBallPage.on("console",message=>{if(message.type()==="error")errors.push(message.text());});
    await rollingBallPage.goto("http://127.0.0.1:4174/",{waitUntil:"networkidle"});
    await rollingBallPage.locator(".subject-card.violet").click();
    await rollingBallPage.locator(".class-select select").selectOption("XI");
    await rollingBallPage.getByRole("combobox",{name:"Filter practicals by group"}).selectOption("ACTIVITY");
    const rollingBallTask=rollingBallPage.locator(".task-list .task").filter({hasText:"RBSE-XI-PHY-ACT-A06"});
    await rollingBallTask.getByRole("button",{name:/Inspect mapped items/}).click();
    await rollingBallPage.locator('.workspace-tabs button',{hasText:"Scientific Analysis"}).click();
    await rollingBallPage.getByRole("heading",{name:"Study Energy Conservation of a Ball on a Double-Inclined Plane"}).waitFor();
    const rollingBallRoot=rollingBallPage.locator(".rolling-ball-energy");
    assert.match(await rollingBallRoot.innerText(),/title only/i);
    assert.match(await rollingBallRoot.innerText(),/not an RBSE-prescribed procedure/i);
    const rollingBallSave=rollingBallRoot.getByRole("button",{name:"Save ACT-A06 observations to Notebook"});
    assert.equal(await rollingBallSave.isEnabled(),false,"empty ACT-A06 observations must not be saved");
    assert.equal(await rollingBallRoot.getByLabel("Initial vertical height cm 1").inputValue(),"");
    assert.equal(await rollingBallRoot.getByLabel("Return height cm 1 repeat 1").inputValue(),"");

    await rollingBallRoot.getByLabel("Rolling-ball data source").fill("Synthetic browser regression fixture only");
    await rollingBallRoot.getByLabel("Actual double-inclined track description").fill("Synthetic two-arm track fixture; not a physical stock claim");
    await rollingBallRoot.getByLabel("Actual rolling ball description").fill("Synthetic steel-ball fixture; not a physical stock claim");
    await rollingBallRoot.getByLabel("Rolling-ball height instrument").fill("Declared height scale for synthetic test");
    await rollingBallRoot.getByLabel("Height instrument least count cm").fill("0.1");
    await rollingBallRoot.getByLabel("Release mark or position 1").fill("A");
    await rollingBallRoot.getByLabel("Opposite-arm slope condition 1").fill("Synthetic opposite-arm configuration 1");
    await rollingBallRoot.getByLabel("Initial vertical height cm 1").fill("30");
    await rollingBallRoot.getByLabel("Return height cm 1 repeat 1").fill("28");
    await rollingBallRoot.getByLabel("Return height cm 1 repeat 2").fill("27");
    await rollingBallRoot.getByLabel("Return height cm 1 repeat 3").fill("29");
    await rollingBallRoot.getByRole("button",{name:"Add track configuration"}).click();
    await rollingBallRoot.getByLabel("Release mark or position 2").fill("B");
    await rollingBallRoot.getByLabel("Opposite-arm slope condition 2").fill("Synthetic opposite-arm configuration 2");
    await rollingBallRoot.getByLabel("Initial vertical height cm 2").fill("25");
    await rollingBallRoot.getByLabel("Return height cm 2 repeat 1").fill("20");
    await rollingBallRoot.getByLabel("Return height cm 2 repeat 2").fill("21");
    await rollingBallRoot.getByLabel("Return height cm 2 repeat 3").fill("19");
    assert.equal(await rollingBallRoot.locator(".rbe-point circle").count(),2);
    assert.match(await rollingBallRoot.getByRole("status").innerText(),/28 cm/);
    assert.match(await rollingBallRoot.getByRole("status").innerText(),/93\.3333%/);
    assert.match(await rollingBallRoot.getByRole("status").innerText(),/5 cm/);
    assert.equal(await rollingBallSave.isEnabled(),false,"setup confirmations are required before local transfer");
    for(const label of [
      "The release and return heights use the same horizontal reference datum.",
      "The supporting surface / table levelling condition was checked and recorded.",
      "The track was secured and did not move between the readings.",
      "The ball and track contact path were checked and their condition recorded.",
      "Each return height was read at the observed highest point (turning point)."
    ]) await rollingBallRoot.getByLabel(label).check();
    assert.equal(await rollingBallSave.isEnabled(),true);
    await rollingBallSave.click();
    await rollingBallPage.getByText(/Measured height observations, endpoint calculations and source notes sent to the local Observation Notebook/i).waitFor({timeout:3000});
    await rollingBallPage.locator(".observation-storage-status").filter({
      hasText:"Result and settings saved locally with the practical link"
    }).waitFor({timeout:3000});
    const transferredRollingBall=await rollingBallPage.evaluate(()=>JSON.parse(localStorage.getItem("labverse.observation-notebook.v1.physics")||"null"));
    assert.ok(transferredRollingBall,"Observation Notebook must persist ACT-A06 records before the test reads storage");
    const rollingBallRecords=transferredRollingBall.records.filter(record=>record.taskId==="RBSE-XI-PHY-ACT-A06");
    assert.equal(rollingBallRecords.length,3);
    assert.equal(rollingBallRecords[0].value,"2 settings");
    assert.match(rollingBallRecords[0].notes,/endpoint GPE height-ratio proxy/i);
    assert.match(rollingBallRecords[0].notes,/not RBSE method approval/i);
    assert.match(rollingBallRecords[0].notes,/93\.3333%/);
    assert.match(rollingBallRecords[1].notes,/return repeats=28, 27, 29 cm; mean=28 cm/);
    assert.match(rollingBallRecords[2].notes,/Synthetic two-arm track fixture/);
    assert.match(rollingBallRecords[2].notes,/Synthetic browser regression fixture only/);
    assert.match(rollingBallRecords[2].notes,/This worksheet is not a construction or safety approval/i);
    results.push("ACT-A06 validates learner-entered initial and repeated return heights, computes mean/endpoint-height comparison only, plots entered settings, gates local Notebook transfer and preserves source/setup provenance");
    await rollingBallPage.close();

    // ACT-A07: student-entered pendulum amplitude decay with separate time and cycle axes.
    const pendulumDissipationPage=await browser.newPage({viewport:{width:1440,height:1200}});
    pendulumDissipationPage.on("pageerror",error=>errors.push(error.message));
    pendulumDissipationPage.on("console",message=>{if(message.type()==="error")errors.push(message.text());});
    await pendulumDissipationPage.goto("http://127.0.0.1:4174/",{waitUntil:"networkidle"});
    await pendulumDissipationPage.locator(".subject-card.violet").click();
    await pendulumDissipationPage.locator(".class-select select").selectOption("XI");
    await pendulumDissipationPage.getByRole("combobox",{name:"Filter practicals by group"}).selectOption("ACTIVITY");
    const pendulumDissipationTask=pendulumDissipationPage.locator(".task-list .task").filter({hasText:"RBSE-XI-PHY-ACT-A07"});
    await pendulumDissipationTask.getByRole("button",{name:/Inspect mapped items/}).click();
    await pendulumDissipationPage.locator('.workspace-tabs button',{hasText:"Scientific Analysis"}).click();
    await pendulumDissipationPage.getByRole("heading",{name:"Study Energy Dissipation of a Simple Pendulum over Time"}).waitFor();
    const pendulumDissipationRoot=pendulumDissipationPage.locator(".pendulum-dissipation");
    assert.match(await pendulumDissipationRoot.innerText(),/title only/i);
    assert.match(await pendulumDissipationRoot.innerText(),/not an RBSE-approved method/i);
    const pendulumSave=pendulumDissipationRoot.getByRole("button",{name:"Save ACT-A07 observations to Notebook"});
    assert.equal(await pendulumSave.isEnabled(),false,"empty ACT-A07 observations must not be saved");
    assert.equal(await pendulumDissipationRoot.getByLabel("Pendulum initial amplitude cm").inputValue(),"");
    assert.equal(await pendulumDissipationRoot.getByLabel("Pendulum elapsed seconds 1").inputValue(),"");
    assert.match(await pendulumDissipationRoot.innerText(),/no default value|not estimated/i);

    await pendulumDissipationRoot.getByLabel("Pendulum energy data source").fill("Synthetic browser fixture only; not an observation");
    await pendulumDissipationRoot.getByLabel("Pendulum amplitude instrument").fill("Synthetic ruler fixture");
    await pendulumDissipationRoot.getByLabel("Pendulum amplitude least count cm").fill("0.1");
    await pendulumDissipationRoot.getByLabel("Pendulum time instrument").fill("Synthetic stopwatch fixture");
    await pendulumDissipationRoot.getByLabel("Pendulum time least count s").fill("0.01");
    await pendulumDissipationRoot.getByLabel("Pendulum initial amplitude cm").fill("15");
    await pendulumDissipationRoot.getByLabel("Pendulum elapsed seconds 1").fill("6");
    await pendulumDissipationRoot.getByLabel("Pendulum completed oscillations 1").fill("5");
    await pendulumDissipationRoot.getByLabel("Pendulum measured amplitude cm 1").fill("14");
    await pendulumDissipationRoot.getByRole("button",{name:"Add observation"}).click();
    await pendulumDissipationRoot.getByLabel("Pendulum elapsed seconds 2").fill("12");
    await pendulumDissipationRoot.getByLabel("Pendulum completed oscillations 2").fill("5");
    await pendulumDissipationRoot.getByLabel("Pendulum measured amplitude cm 2").fill("16");
    assert.match(await pendulumDissipationRoot.getByRole("alert").innerText(),/cycle counts must increase independently/i);
    await pendulumDissipationRoot.getByLabel("Pendulum completed oscillations 2").fill("10");
    assert.equal(await pendulumDissipationRoot.locator(".peda-plot circle").count(),3,"baseline and two measured observations must be plotted");
    await pendulumDissipationRoot.getByLabel(/Show separate NCERT-comparable/).check();
    await pendulumDissipationRoot.getByRole("img",{name:/completed oscillation count/}).waitFor();
    assert.equal(await pendulumDissipationRoot.locator(".peda-plot").count(),2);

    await pendulumDissipationRoot.getByLabel("Pendulum bob mass g").fill("100");
    await pendulumDissipationRoot.getByLabel("Pendulum mass instrument").fill("Synthetic balance fixture");
    await pendulumDissipationRoot.getByLabel("Pendulum mass least count g").fill("1");
    await pendulumDissipationRoot.getByLabel("Pendulum string length cm").fill("50");
    await pendulumDissipationRoot.getByLabel("Pendulum bob radius cm").fill("2");
    await pendulumDissipationRoot.getByLabel("Pendulum length instrument").fill("Synthetic ruler fixture");
    await pendulumDissipationRoot.getByLabel("Pendulum length least count cm").fill("0.1");
    await pendulumDissipationRoot.getByLabel("Pendulum local gravity").fill("9.81");
    await pendulumDissipationRoot.getByLabel("Pendulum gravity source").fill("Synthetic browser fixture; not a local-g reference");
    await pendulumDissipationRoot.getByLabel("Pendulum initial angle degrees").fill("10");
    const energyOutput=await pendulumDissipationRoot.getByRole("status").innerText();
    assert.match(energyOutput,/Small-angle approximation only/i);
    assert.match(energyOutput,/positive-loss definition E₀−Eₙ/i);
    assert.match(energyOutput,/-0\./,"an amplitude above baseline must retain a negative signed energy reduction rather than clamp it");
    assert.match(await pendulumDissipationRoot.innerText(),/not clamped to zero/i);
    assert.equal(await pendulumSave.isEnabled(),false,"observation-record confirmations are required before Notebook transfer");
    for(const label of [
      "The baseline source record states that the bob was released without an added push.",
      "The observed swing stayed in one plane for the recorded readings.",
      "Amplitude readings were taken at the recorded turning points.",
      "The amplitude instrument position/scale plane is described in the source record."
    ]) await pendulumDissipationRoot.getByLabel(label).check();
    assert.equal(await pendulumSave.isEnabled(),true);
    await pendulumSave.click();
    await pendulumDissipationPage.getByText(/Raw amplitude, elapsed-time, cycle-count and provenance records sent to the local Observation Notebook/i).waitFor({timeout:3000});
    await pendulumDissipationPage.locator(".observation-storage-status").filter({
      hasText:"Result and settings saved locally with the practical link"
    }).waitFor({timeout:3000});
    const transferredA07Energy=await pendulumDissipationPage.evaluate(()=>JSON.parse(localStorage.getItem("labverse.observation-notebook.v1.physics")||"null"));
    assert.ok(transferredA07Energy,"Observation Notebook must persist ACT-A07 records before the test reads storage");
    const pendulumRecords=transferredA07Energy.records.filter(record=>record.taskId==="RBSE-XI-PHY-ACT-A07");
    assert.equal(pendulumRecords.length,3);
    assert.equal(pendulumRecords[0].value,"2 observations");
    assert.match(pendulumRecords[0].notes,/actual elapsed seconds/i);
    assert.match(pendulumRecords[0].notes,/completed-cycle counts/i);
    assert.match(pendulumRecords[0].notes,/E0−En/);
    assert.match(pendulumRecords[1].notes,/actual elapsed time=6 s; completed oscillations n=5; measured amplitude=14 cm/);
    assert.match(pendulumRecords[1].notes,/actual elapsed time=12 s; completed oscillations n=10; measured amplitude=16 cm/);
    assert.match(pendulumRecords[2].notes,/Synthetic browser fixture only/);
    assert.match(pendulumRecords[2].notes,/official PDF byte identity\/revision remains unverified/i);
    assert.match(pendulumRecords[2].notes,/no school stock/i);
    results.push("ACT-A07 records separate measured seconds and cycle counts, plots student-entered A² points, withholds incomplete energy inputs, retains signed E0−En values, and transfers three provenance-bearing records to the local Notebook");
    await pendulumDissipationPage.close();

    // Research Studio makes a structured, session-local draft only.
    await page.locator('.workspace-tabs button', {hasText:"Research Studio"}).click();
    await page.locator("#research-dataset-quality").waitFor();
    const initialChecklist = await page.locator(".protocol-readiness").first().innerText();
    assert.match(initialChecklist, /Protocol objective/);
    assert.match(initialChecklist, /Not entered/);
    assert.match(initialChecklist, /Not reviewed — review required/);
    assert.match(initialChecklist, /no science or safety approval/i);
    results.push("Research Studio checklist shows missing planning notes and open safety review");

    await page.locator('textarea').nth(0).fill("Does light intensity change the rate of photosynthesis?");
    await page.locator('textarea').nth(1).fill("Increasing light intensity may increase the rate until another factor becomes limiting.");
    await page.locator('textarea').nth(2).fill("CO2 concentration or temperature may be the limiting factor.");
    await page.locator(".research-variable-grid input").nth(0).fill("Light intensity");
    await page.locator(".research-variable-grid input").nth(1).fill("Oxygen production rate");
    await page.locator('textarea').nth(3).fill("Plant species, temperature, CO2 availability and measurement duration.");
    await page.locator("#protocol-objective").fill("Record the research objective before any procedure is considered.");
    await page.locator("#protocol-method-provenance").fill("Verified source title/version/page or URL to be recorded.");
    await page.locator("#protocol-materials").fill("Candidate item IDs/names only; identity and compatibility pending.");
    await page.locator("#protocol-sample-plan").fill("Sample selection and inclusion criteria require domain review.");
    await page.locator("#protocol-repeats").fill("3");
    await page.locator("#protocol-measurement-plan").fill("Observable, SI unit, instrument range and uncertainty to be specified.");
    await page.locator("#protocol-environment").fill("Record temperature, light and timing; ranges not yet validated.");
    await page.locator("#protocol-analysis").fill("Planned comparison only; statistical method requires review.");
    await page.locator("#protocol-stopping-rule").fill("Define before execution after risk review.");
    await page.locator("#protocol-safety-status").selectOption("REVIEW_REQUESTED");
    await page.locator("#protocol-safety-reference").fill("Review requested; this is not an approval.");
    await page.locator("#research-dataset-x-name").fill("Light intensity");
    await page.locator("#research-dataset-x-definition").fill("Synthetic fixture definition: illuminance incident on the declared sample plane.");
    await page.locator("#research-dataset-x-unit").fill("lux");
    await page.locator("#research-dataset-y-name").fill("Oxygen production rate");
    await page.locator("#research-dataset-y-definition").fill("Synthetic fixture definition: oxygen volume recorded per elapsed minute.");
    await page.locator("#research-dataset-y-unit").fill("mL/min");
    await page.locator("#research-dataset-origin").selectOption("LEARNER_ENTERED");
    await page.locator("#research-dataset-source-reference").fill("Synthetic browser fixture only; not physical experimental evidence. Reference not verified.");
    await page.locator("#research-x-instrument-name").fill("Synthetic digital lux meter");
    await page.locator("#research-x-instrument-uncertainty").fill("0.5");
    await page.locator("#research-x-instrument-reference").fill("Synthetic fixture instrument specification, section 2.");
    await page.locator("#research-y-instrument-name").fill("Synthetic gas-volume sensor");
    await page.locator("#research-y-instrument-uncertainty").fill("0.01");
    await page.locator("#research-y-instrument-reference").fill("Synthetic fixture calibration note, entry 4.");
    await page.getByRole("button", {name:/Add measurement pair/}).click();
    await page.locator("#research-dataset-pair-0-x").fill("120.0");
    await page.locator("#research-dataset-pair-0-y").fill("3.50");
    await page.getByRole("button", {name:/Add measurement pair/}).click();
    await page.locator("#research-dataset-pair-1-x").fill("240.0");
    await page.locator("#research-dataset-pair-1-y").fill("4.00");
    await page.getByRole("button", {name:/Add measurement pair/}).click();
    await page.locator("#research-dataset-pair-2-x").fill("360.0");
    await page.locator("#research-dataset-pair-2-y").fill("4.20");
    await page.getByRole("button", {name:/Add measurement pair/}).click();
    await page.locator("#research-dataset-pair-3-x").fill("480.0");
    await page.locator("#research-dataset-pair-3-y").fill("4.80");
    await page.getByRole("button", {name:/Add measurement pair/}).click();
    await page.locator("#research-dataset-pair-4-x").fill("600.0");
    await page.locator("#research-dataset-pair-4-y").fill("30.0");
    await page.getByRole("button", {name:/Add measurement pair/}).click();
    await page.locator("#research-dataset-pair-5-x").fill("240.00");
    await page.locator("#research-dataset-pair-5-y").fill("4.000");
    await page.getByRole("button", {name:/Add measurement pair/}).click();
    await page.locator("#research-dataset-pair-6-x").fill("240");
    await page.locator("#research-dataset-pair-6-y").fill("4.1");
    const qualityReviewText = await page.locator("#research-dataset-quality").innerText();
    assert.match(qualityReviewText, /7 complete \/ 7 rows/);
    assert.match(qualityReviewText, /same numeric X–Y pair/);
    assert.match(qualityReviewText, /Potential statistical outlier on Y at row 5/);
    assert.match(qualityReviewText, /valid repeated trial/);
    assert.match(qualityReviewText, /not a physical or domain-approved allowable range/);

    const linearFitText = await page.locator("#research-linear-fit").innerText();
    assert.match(linearFitText, /EXPLORATORY FIT — NOT LAW VERIFICATION/);
    assert.match(linearFitText, /7 pairs included/);
    assert.match(linearFitText, /Pearson correlation/);
    assert.match(linearFitText, /R²/);
    assert.match(linearFitText, /RMSE/);
    assert.match(linearFitText, /does not prove causation/i);
    assert.equal(await page.locator("#research-linear-fit svg circle").count(), 7,
      "the exploratory plot must retain every complete pair, including duplicates and flagged observations");
    await page.locator("#research-linear-fit details summary").click();
    assert.match(await page.locator("#research-linear-fit details").innerText(), /Residual/);
    results.push("Research Studio runs an exploratory least-squares fit with observed-range graph and residuals while retaining all complete raw pairs and clearly withholding law/causal claims");

    assert.equal(await page.locator("#research-model-discovery").count(), 0,
      "candidate discovery must stay unloaded until the learner opens it");
    await page.locator("#research-model-discovery-toggle").click();
    assert.equal(await page.locator("#research-independent-validation").count(),0,
      "independent validation tools must remain on-demand until explicitly opened");
    await page.locator("#research-independent-validation-toggle").click();
    // The lazily loaded validation panel is a native <details> section.
    // Expand it before asserting text inside its intentionally collapsed body.
    await page.locator("#research-independent-validation summary").click();
    const blockedValidationText = await page.locator("#research-validation-results").innerText();
    assert.match(blockedValidationText, /NO FROZEN CANDIDATE/);
    assert.match(blockedValidationText, /Freeze a candidate model/);
    results.push("Independent validation stays lazy, keeps the discovery dataset distinct and blocks until a frozen candidate exists");

    const candidateDiscoveryText = await page.locator("#research-model-discovery").innerText();
    assert.match(candidateDiscoveryText, /Candidate rule discovery/);
    assert.match(candidateDiscoveryText, /leave-one-out/i);
    assert.match(candidateDiscoveryText, /not a scientific law/i);
    assert.match(candidateDiscoveryText, /NEEDS MORE DATA|NO CLEAR PATTERN|CANDIDATE NEEDS CONFIRMATION/);
    results.push("Research Studio compares candidate empirical relationships using leave-one-out validation and withholds law claims");

    const repeatabilityConfirmation = page.locator("#research-repeatability-confirmation");
    assert.equal(await repeatabilityConfirmation.isChecked(), false,
      "same-X group statistics must not imply independent repeated readings by default");
    const measurementSummaryText = await page.locator("#research-repeatability-heading").locator("xpath=../..").innerText();
    assert.match(measurementSummaryText, /RECORDED NOT VERIFIED/);
    assert.match(measurementSummaryText, /CANDIDATE REPEAT GROUPS NOT CONFIRMED/);
    assert.match(measurementSummaryText, /±0.5 lux/);
    assert.match(measurementSummaryText, /±0.01 mL\/min/);
    assert.match(measurementSummaryText, /X=240: rows 2, 6, 7/);
    assert.match(measurementSummaryText, /mean Y=/);
    assert.match(measurementSummaryText, /sample SD=/);
    assert.match(measurementSummaryText, /not combined with this scatter/i);
    await repeatabilityConfirmation.check();
    const userConfirmedSummaryText = await page.locator("#research-repeatability-heading").locator("xpath=../..").innerText();
    assert.match(userConfirmedSummaryText, /USER CONFIRMED REPEAT GROUPS NOT VERIFIED/);
    assert.match(userConfirmedSummaryText, /not independently verified/i);
    results.push("Research Studio requires an explicit, unverified user confirmation before labelling same-X groups as repeated readings");

    const expectedRangeReviewText = await page.locator("#research-expected-range-heading").locator("..").innerText();
    assert.match(expectedRangeReviewText, /Expected ranges/);
    assert.match(expectedRangeReviewText, /No matching source-backed range record is registered/);
    // Verify the report generator chunk is available to the installed PWA offline.
    let analysisDownload;
    await page.context().setOffline(true);
    try {
      const analysisDownloadWait = page.waitForEvent("download");
      await page.getByRole("button", {name:"Download analysis report (.md)"}).click();
      analysisDownload = await analysisDownloadWait;
    } finally {
      await page.context().setOffline(false);
    }
    assert.match(analysisDownload.suggestedFilename(), /^labverse-research-analysis-report-\d{4}-\d{2}-\d{2}\.md$/);
    const analysisReportPath = await analysisDownload.path();
    const analysisReport = await readFile(analysisReportPath, "utf8");
    assert.match(analysisReport, /Raw paired observations/);
    assert.match(analysisReport, /600\.0/);
    assert.match(analysisReport, /Potential statistical outlier/);
    assert.match(analysisReport, /EXPLORATORY FIT ONLY/);
    assert.match(analysisReport, /does not validate a method/i);
    assert.match(analysisReport, /not authenticated/i);
    assert.match(analysisReport, /USER_CONFIRMED_REPEAT_GROUPS_NOT_VERIFIED/);
    results.push("Research Studio downloads the complete Markdown analysis report offline and the downloaded file can be reopened with user-confirmation provenance");

    const populatedChecklist = await page.locator(".protocol-readiness").first().innerText();
    assert.match(populatedChecklist, /Protocol objective/);
    assert.match(populatedChecklist, /Method\/source provenance/);
    assert.match(populatedChecklist, /Text present/);
    assert.match(populatedChecklist, /3 entered/);
    assert.match(populatedChecklist, /Review requested — pending/);
    results.push("Research Studio checklist updates on protocol entry without claiming validation");

    await page.getByRole("button", {name:"Preview research draft"}).click();
    assert.match(await page.locator(".research-workspace").innerText(), /Research draft preview ready/);
    await page.getByText(/Draft saved locally on this device/i).waitFor();
    const storedDraft = await page.evaluate(() => JSON.parse(localStorage.getItem("labverse.research-studio.draft.v1") || "null"));
    assert.equal(storedDraft.schemaVersion, 7);
    assert.equal(Number.isFinite(Date.parse(storedDraft.savedAt)), true);
    assert.equal(storedDraft.draft.question, "Does light intensity change the rate of photosynthesis?");
    assert.equal(storedDraft.draft.protocolObjective, "Record the research objective before any procedure is considered.");
    assert.equal(storedDraft.draft.plannedRepeats, "3");
    assert.equal(storedDraft.draft.safetyReviewStatus, "REVIEW_REQUESTED");
    assert.equal(storedDraft.draft.dataset.xVariableName, "Light intensity");
    assert.equal(storedDraft.draft.dataset.xVariableDefinition, "Synthetic fixture definition: illuminance incident on the declared sample plane.");
    assert.equal(storedDraft.draft.dataset.xUnit, "lux");
    assert.equal(storedDraft.draft.dataset.yVariableName, "Oxygen production rate");
    assert.equal(storedDraft.draft.dataset.yVariableDefinition, "Synthetic fixture definition: oxygen volume recorded per elapsed minute.");
    assert.equal(storedDraft.draft.dataset.yUnit, "mL/min");
    assert.equal(storedDraft.draft.dataset.origin, "LEARNER_ENTERED");
    assert.equal(storedDraft.draft.dataset.provenanceStatus, "REFERENCE_RECORDED_NOT_VERIFIED");
    assert.equal(storedDraft.draft.dataset.xInstrumentName, "Synthetic digital lux meter");
    assert.equal(storedDraft.draft.dataset.xInstrumentUncertainty, "0.5");
    assert.equal(storedDraft.draft.dataset.xInstrumentReference, "Synthetic fixture instrument specification, section 2.");
    assert.equal(storedDraft.draft.dataset.yInstrumentName, "Synthetic gas-volume sensor");
    assert.equal(storedDraft.draft.dataset.yInstrumentUncertainty, "0.01");
    assert.equal(storedDraft.draft.dataset.yInstrumentReference, "Synthetic fixture calibration note, entry 4.");
    assert.equal(storedDraft.draft.dataset.repeatabilityConditionsConfirmed, true);
    assert.equal(storedDraft.draft.validationDatasetId, "");
    assert.equal(storedDraft.draft.validationDatasetIndependenceConfirmed, false);
    assert.equal(storedDraft.draft.frozenCandidate, null);
    assert.deepEqual(storedDraft.draft.validationDataset.pairs, []);
    assert.equal(storedDraft.draft.validationDataset.provenanceStatus, "NOT_PROVIDED");
    assert.deepEqual(storedDraft.draft.dataset.pairs, [
      {x:"120.0",y:"3.50"},{x:"240.0",y:"4.00"},{x:"360.0",y:"4.20"},
      {x:"480.0",y:"4.80"},{x:"600.0",y:"30.0"},{x:"240.00",y:"4.000"},{x:"240",y:"4.1"}
    ]);
    results.push("Research Studio schema-v4 autosave preserves raw X–Y pairs, operational definitions and expected-range review boundaries");

    await page.reload({waitUntil:"networkidle"});
    await page.locator(".subject-card.teal").click();
    await page.locator('.workspace-tabs button', {hasText:"Research Studio"}).click();
    assert.equal(await page.locator(".research-workspace textarea").nth(0).inputValue(), "Does light intensity change the rate of photosynthesis?");
    assert.equal(await page.locator(".research-workspace textarea").nth(1).inputValue(), "Increasing light intensity may increase the rate until another factor becomes limiting.");
    assert.equal(await page.locator("#research-repeatability-confirmation").isChecked(), true,
      "schema-v6 confirmation must survive a local reload");
    const downloadPromise = page.waitForEvent("download");
    await page.getByRole("button", {name:"Export JSON"}).click();
    const exportedFile = await downloadPromise;
    assert.match(exportedFile.suggestedFilename(), /^labverse-research-draft-\d{4}-\d{2}-\d{2}\.json$/);
    const exportedPath = await exportedFile.path();
    assert.ok(exportedPath, "JSON export must produce a downloadable file");
    const exportedEnvelope = JSON.parse(await readFile(exportedPath, "utf8"));
    assert.equal(exportedEnvelope.schemaVersion, 7);
    assert.equal(Number.isFinite(Date.parse(exportedEnvelope.savedAt)), true);
    assert.deepEqual(exportedEnvelope.draft, storedDraft.draft);
    assert.deepEqual(exportedEnvelope.draft.validationDataset, storedDraft.draft.validationDataset);
    assert.equal(exportedEnvelope.draft.frozenCandidate, null);
    assert.equal(exportedEnvelope.draft.validationDatasetIndependenceConfirmed, false);
    results.push("Research Studio JSON export contains versioned complete draft");

    await page.getByRole("button", {name:"Clear local draft"}).click();
    await page.getByText("No local draft saved yet.").waitFor();
    assert.equal(await page.evaluate(() => localStorage.getItem("labverse.research-studio.draft.v1")), null);
    assert.equal(await page.locator(".research-workspace textarea").nth(0).inputValue(), "");

    const importInput = page.locator(".research-import-input");
    await importInput.setInputFiles(exportedPath);
    await page.getByText(/Draft saved locally on this device/i).waitFor();
    assert.equal(await page.locator(".research-workspace textarea").nth(0).inputValue(), exportedEnvelope.draft.question);
    assert.equal(await page.locator(".research-workspace textarea").nth(1).inputValue(), exportedEnvelope.draft.hypothesis);
    assert.equal(await page.locator(".research-workspace textarea").nth(2).inputValue(), exportedEnvelope.draft.alternative);
    assert.equal(await page.locator(".research-variable-grid input").nth(0).inputValue(), exportedEnvelope.draft.independentVariable);
    assert.equal(await page.locator(".research-variable-grid input").nth(1).inputValue(), exportedEnvelope.draft.dependentVariable);
    assert.equal(await page.locator(".research-workspace textarea").nth(3).inputValue(), exportedEnvelope.draft.controls);
    assert.equal(await page.locator("#protocol-objective").inputValue(), exportedEnvelope.draft.protocolObjective);
    assert.equal(await page.locator("#protocol-method-provenance").inputValue(), exportedEnvelope.draft.methodProvenance);
    assert.equal(await page.locator("#protocol-materials").inputValue(), exportedEnvelope.draft.materialsEquipmentReferences);
    assert.equal(await page.locator("#protocol-sample-plan").inputValue(), exportedEnvelope.draft.samplePlan);
    assert.equal(await page.locator("#protocol-repeats").inputValue(), exportedEnvelope.draft.plannedRepeats);
    assert.equal(await page.locator("#protocol-measurement-plan").inputValue(), exportedEnvelope.draft.measurementPlan);
    assert.equal(await page.locator("#protocol-environment").inputValue(), exportedEnvelope.draft.environmentConditions);
    assert.equal(await page.locator("#protocol-analysis").inputValue(), exportedEnvelope.draft.analysisPlan);
    assert.equal(await page.locator("#protocol-stopping-rule").inputValue(), exportedEnvelope.draft.stoppingRule);
    assert.equal(await page.locator("#protocol-safety-status").inputValue(), exportedEnvelope.draft.safetyReviewStatus);
    assert.equal(await page.locator("#protocol-safety-reference").inputValue(), exportedEnvelope.draft.safetyReviewReference);
    assert.equal(exportedEnvelope.draft.dataset.xVariableName, "Light intensity");
    assert.equal(exportedEnvelope.draft.dataset.xVariableDefinition, "Synthetic fixture definition: illuminance incident on the declared sample plane.");
    assert.equal(exportedEnvelope.draft.dataset.xUnit, "lux");
    assert.equal(exportedEnvelope.draft.dataset.yVariableName, "Oxygen production rate");
    assert.equal(exportedEnvelope.draft.dataset.yVariableDefinition, "Synthetic fixture definition: oxygen volume recorded per elapsed minute.");
    assert.equal(exportedEnvelope.draft.dataset.yUnit, "mL/min");
    assert.equal(exportedEnvelope.draft.dataset.provenanceStatus, "REFERENCE_RECORDED_NOT_VERIFIED");
    assert.equal(await page.locator("#research-dataset-x-definition").inputValue(), exportedEnvelope.draft.dataset.xVariableDefinition);
    assert.equal(await page.locator("#research-repeatability-confirmation").isChecked(), true,
      "JSON import must preserve the explicit user confirmation");
    assert.equal(await page.locator("#research-dataset-y-definition").inputValue(), exportedEnvelope.draft.dataset.yVariableDefinition);
    assert.deepEqual(exportedEnvelope.draft.dataset.pairs, [
      {x:"120.0",y:"3.50"},{x:"240.0",y:"4.00"},{x:"360.0",y:"4.20"},
      {x:"480.0",y:"4.80"},{x:"600.0",y:"30.0"},{x:"240.00",y:"4.000"},{x:"240",y:"4.1"}
    ]);
    results.push("Research Studio JSON import/export round-trip restores protocol fields, raw paired data and explicit repeatability confirmation");
    await page.locator("#research-dataset-pair-6-y").fill("4.2");
    assert.equal(await page.locator("#research-repeatability-confirmation").isChecked(), false,
      "editing a measurement must clear a prior repeatability confirmation");
    assert.match(await page.locator("#research-repeatability-heading").locator("xpath=../..").innerText(), /CANDIDATE REPEAT GROUPS NOT CONFIRMED/);
    results.push("Research Studio clears repeatability confirmation when raw measurements change");

    await importInput.setInputFiles({
      name:"unsupported-schema.json", mimeType:"application/json",
      buffer:Buffer.from(JSON.stringify({
        schemaVersion:99, savedAt:new Date().toISOString(),
        draft:{question:"Must not replace current data"}
      }))
    });
    await page.getByText(/Import rejected/i).waitFor();
    assert.equal(await page.locator(".research-workspace textarea").nth(0).inputValue(), exportedEnvelope.draft.question);
    const retainedAfterInvalid = await page.evaluate(() => JSON.parse(localStorage.getItem("labverse.research-studio.draft.v1") || "null"));
    assert.equal(retainedAfterInvalid.draft.question, exportedEnvelope.draft.question);

    await importInput.setInputFiles({
      name:"over-limit.json", mimeType:"application/json",
      buffer:Buffer.from(JSON.stringify({
        schemaVersion:4, savedAt:new Date().toISOString(),
        draft:{...exportedEnvelope.draft, question:"x".repeat(5001)}
      }))
    });
    await page.getByText(/Import rejected/i).waitFor();
    assert.equal(await page.locator(".research-workspace textarea").nth(0).inputValue(), exportedEnvelope.draft.question);

    await importInput.setInputFiles({
      name:"partial-pair.json", mimeType:"application/json",
      buffer:Buffer.from(JSON.stringify({
        schemaVersion:4, savedAt:new Date().toISOString(),
        draft:{...exportedEnvelope.draft, dataset:{...exportedEnvelope.draft.dataset, pairs:[{x:"12.0", y:""}]}}
      }))
    });
    await page.getByText(/Import rejected/i).waitFor();
    assert.equal(await page.locator(".research-workspace textarea").nth(0).inputValue(), exportedEnvelope.draft.question);
    results.push("Research Studio rejects incomplete X–Y pairs without overwriting the last valid draft");

    await importInput.setInputFiles({
      name:"malformed.json", mimeType:"application/json", buffer:Buffer.from("{not-json")
    });
    await page.getByText(/Import rejected/i).waitFor();
    assert.equal(await page.locator(".research-workspace textarea").nth(0).inputValue(), exportedEnvelope.draft.question);

    await importInput.setInputFiles({
      name:"oversized-file.json", mimeType:"application/json",
      buffer:Buffer.alloc(1024 * 1024 + 1, 0x20)
    });
    await page.getByText(/Import rejected/i).waitFor();
    assert.equal(await page.locator(".research-workspace textarea").nth(0).inputValue(), exportedEnvelope.draft.question);
    results.push("Research Studio rejects future schema, oversized field/file, invalid X–Y pairs and malformed JSON without overwriting draft");

    await importInput.setInputFiles({
      name:"legacy-v1.json", mimeType:"application/json",
      buffer:Buffer.from(JSON.stringify({
        schemaVersion:1, savedAt:new Date().toISOString(),
        draft:{
          question:"Legacy research question",
          hypothesis:"Legacy hypothesis",
          alternative:"Legacy alternative",
          independentVariable:"Legacy IV",
          dependentVariable:"Legacy DV",
          controls:"Legacy controls"
        }
      }))
    });
    await page.waitForFunction(() => {
      const stored = JSON.parse(localStorage.getItem("labverse.research-studio.draft.v1") || "null");
      return stored?.schemaVersion === 7 && stored?.draft?.question === "Legacy research question";
    });
    assert.equal(await page.locator(".research-workspace textarea").nth(0).inputValue(), "Legacy research question");
    assert.equal(await page.locator("#protocol-objective").inputValue(), "");
    const migrated = await page.evaluate(() => JSON.parse(localStorage.getItem("labverse.research-studio.draft.v1") || "null"));
    assert.equal(migrated.schemaVersion, 7);
    assert.equal(migrated.draft.safetyReviewStatus, "NOT_REVIEWED");
    assert.deepEqual(migrated.draft.dataset, {
      xVariableName:"", xVariableDefinition:"", xUnit:"",
      yVariableName:"", yVariableDefinition:"", yUnit:"",
      origin:"LEARNER_ENTERED", sourceMethodReference:"",
      provenanceStatus:"NOT_PROVIDED",

      xInstrumentName:"", xInstrumentUncertainty:"", xInstrumentReference:"",
      yInstrumentName:"", yInstrumentUncertainty:"", yInstrumentReference:"",
      repeatabilityConditionsConfirmed:false,
      pairs:[]
    });
    results.push("Research Studio v1 import migrates legacy six-field drafts into schema v7 without data loss");

    const legacyV2Draft = {...exportedEnvelope.draft};
    delete legacyV2Draft.dataset;
    await importInput.setInputFiles({
      name:"legacy-v2.json", mimeType:"application/json",
      buffer:Buffer.from(JSON.stringify({
        schemaVersion:2, savedAt:new Date().toISOString(), draft:legacyV2Draft
      }))
    });
    await page.waitForFunction(() => {
      const stored = JSON.parse(localStorage.getItem("labverse.research-studio.draft.v1") || "null");
      return stored?.schemaVersion === 7 && stored?.draft?.question === "Does light intensity change the rate of photosynthesis?";
    });
    const migratedV2 = await page.evaluate(() => JSON.parse(localStorage.getItem("labverse.research-studio.draft.v1") || "null"));
    assert.equal(migratedV2.schemaVersion, 7);
    assert.equal(migratedV2.draft.question, exportedEnvelope.draft.question);
    assert.deepEqual(migratedV2.draft.dataset, {
      xVariableName:"", xVariableDefinition:"", xUnit:"",
      yVariableName:"", yVariableDefinition:"", yUnit:"",
      origin:"LEARNER_ENTERED", sourceMethodReference:"",
      provenanceStatus:"NOT_PROVIDED",

      xInstrumentName:"", xInstrumentUncertainty:"", xInstrumentReference:"",
      yInstrumentName:"", yInstrumentUncertainty:"", yInstrumentReference:"",
      repeatabilityConditionsConfirmed:false,
      pairs:[]
    });
    results.push("Research Studio v2 import migrates protocol fields into schema v7 with empty datasets");
    // Keep the v3 migration fixture independent: deleting legacy fields from a
    // shallow copy would also mutate storedDraft.draft.dataset used by v4/v5.
    const legacyV3Draft = {
      ...storedDraft.draft,
      dataset: {...storedDraft.draft.dataset}
    };
    delete legacyV3Draft.dataset.xVariableDefinition;
    delete legacyV3Draft.dataset.yVariableDefinition;
    await importInput.setInputFiles({
      name:"legacy-v3.json", mimeType:"application/json",
      buffer:Buffer.from(JSON.stringify({
        schemaVersion:3, savedAt:new Date().toISOString(), draft:legacyV3Draft
      }))
    });
    await page.waitForFunction(() => {
      const stored = JSON.parse(localStorage.getItem("labverse.research-studio.draft.v1") || "null");
      return stored?.schemaVersion === 7 &&
        stored?.draft?.dataset?.sourceMethodReference === "Synthetic browser fixture only; not physical experimental evidence. Reference not verified.";
    });
    const migratedV3 = await page.evaluate(() => JSON.parse(localStorage.getItem("labverse.research-studio.draft.v1") || "null"));
    assert.equal(migratedV3.draft.dataset.xVariableDefinition, "");
    assert.equal(migratedV3.draft.dataset.yVariableDefinition, "");
    assert.equal(migratedV3.draft.dataset.sourceMethodReference, "Synthetic browser fixture only; not physical experimental evidence. Reference not verified.");
    assert.equal(migratedV3.draft.dataset.provenanceStatus, "REFERENCE_RECORDED_NOT_VERIFIED");
    assert.deepEqual(migratedV3.draft.dataset.pairs, storedDraft.draft.dataset.pairs);
    results.push("Research Studio v3 import migrates to schema v7 with blank definitions while preserving raw paired data and provenance");

    const legacyV4Draft = {...storedDraft.draft, dataset:{...storedDraft.draft.dataset}};
    delete legacyV4Draft.dataset.xInstrumentName;
    delete legacyV4Draft.dataset.xInstrumentUncertainty;
    delete legacyV4Draft.dataset.xInstrumentReference;
    delete legacyV4Draft.dataset.yInstrumentName;
    delete legacyV4Draft.dataset.yInstrumentUncertainty;
    delete legacyV4Draft.dataset.yInstrumentReference;
    legacyV4Draft.dataset.sourceMethodReference = "Synthetic schema-v4 migration fixture reference; not verified.";
    legacyV4Draft.dataset.provenanceStatus = "REFERENCE_RECORDED_NOT_VERIFIED";
    await importInput.setInputFiles({
      name:"legacy-v4.json", mimeType:"application/json",
      buffer:Buffer.from(JSON.stringify({
        schemaVersion:4, savedAt:new Date().toISOString(), draft:legacyV4Draft
      }))
    });
    await page.waitForFunction(() => {
      const input = document.querySelector("#research-dataset-source-reference");
      const status = document.querySelector(".research-storage-status")?.textContent || "";
      return input?.value === "Synthetic schema-v4 migration fixture reference; not verified." ||
        status.includes("Import rejected.");
    });
    const v4ImportDiagnostic = await page.evaluate(() => ({
      sourceReference: document.querySelector("#research-dataset-source-reference")?.value || "",
      status: document.querySelector(".research-storage-status")?.textContent || ""
    }));
    assert.equal(v4ImportDiagnostic.sourceReference, "Synthetic schema-v4 migration fixture reference; not verified.",
      `schema-v4 import must update the visible source reference; status: ${v4ImportDiagnostic.status}`);
    await page.waitForFunction(() => {
      const stored = JSON.parse(localStorage.getItem("labverse.research-studio.draft.v1") || "null");
      return stored?.schemaVersion === 7 &&
        stored?.draft?.dataset?.sourceMethodReference === "Synthetic schema-v4 migration fixture reference; not verified.";
    });
    const migratedV4 = await page.evaluate(() => JSON.parse(localStorage.getItem("labverse.research-studio.draft.v1") || "null"));
    assert.equal(migratedV4.schemaVersion, 7);
    assert.equal(migratedV4.draft.dataset.sourceMethodReference, "Synthetic schema-v4 migration fixture reference; not verified.");
    assert.equal(migratedV4.draft.dataset.xVariableDefinition, "Synthetic fixture definition: illuminance incident on the declared sample plane.",
      "schema-v4 must preserve the definitions present in its historical dataset shape");
    assert.equal(migratedV4.draft.dataset.yVariableDefinition, "Synthetic fixture definition: oxygen volume recorded per elapsed minute.",
      "schema-v4 must preserve the definitions present in its historical dataset shape");
    assert.equal(migratedV4.draft.dataset.xInstrumentName, "");
    assert.equal(migratedV4.draft.dataset.xInstrumentUncertainty, "");
    assert.equal(migratedV4.draft.dataset.xInstrumentReference, "");
    assert.equal(migratedV4.draft.dataset.yInstrumentName, "");
    assert.equal(migratedV4.draft.dataset.yInstrumentUncertainty, "");
    assert.equal(migratedV4.draft.dataset.yInstrumentReference, "");
    assert.equal(migratedV4.draft.dataset.repeatabilityConditionsConfirmed, false);
    assert.deepEqual(migratedV4.draft.dataset.pairs, storedDraft.draft.dataset.pairs);
    results.push("Research Studio schema-v4 import migrates to v7 with blank instrument declarations and preserves raw paired data");

    const legacyV5Draft = {...storedDraft.draft, dataset:{...storedDraft.draft.dataset}};
    delete legacyV5Draft.dataset.repeatabilityConditionsConfirmed;
    legacyV5Draft.dataset.sourceMethodReference = "Synthetic schema-v5 migration fixture reference; not verified.";
    legacyV5Draft.dataset.provenanceStatus = "REFERENCE_RECORDED_NOT_VERIFIED";
    await importInput.setInputFiles({
      name:"legacy-v5.json", mimeType:"application/json",
      buffer:Buffer.from(JSON.stringify({schemaVersion:5,savedAt:new Date().toISOString(),draft:legacyV5Draft}))
    });
    await page.waitForFunction(() => {
      const stored = JSON.parse(localStorage.getItem("labverse.research-studio.draft.v1") || "null");
      return stored?.schemaVersion === 7 &&
        stored?.draft?.dataset?.sourceMethodReference === "Synthetic schema-v5 migration fixture reference; not verified.";
    });
    const migratedV5 = await page.evaluate(() => JSON.parse(localStorage.getItem("labverse.research-studio.draft.v1") || "null"));
    assert.equal(migratedV5.draft.dataset.sourceMethodReference, "Synthetic schema-v5 migration fixture reference; not verified.");
    assert.equal(migratedV5.draft.dataset.repeatabilityConditionsConfirmed, false);
    assert.deepEqual(migratedV5.draft.dataset.pairs, storedDraft.draft.dataset.pairs);
    results.push("Research Studio schema-v5 import preserves raw readings but defaults repeatability confirmation to false");

    // A schema-v6 discovery draft keeps its raw observations and initializes the v7 validation workspace.
    const legacyV6Draft = {
      ...storedDraft.draft,
      dataset: {...storedDraft.draft.dataset, pairs: storedDraft.draft.dataset.pairs.map(pair => ({...pair}))}
    };
    delete legacyV6Draft.validationDataset;
    delete legacyV6Draft.validationDatasetId;
    delete legacyV6Draft.validationDatasetIndependenceConfirmed;
    delete legacyV6Draft.frozenCandidate;
    const schemaV6Reference = "Synthetic schema-v6 migration fixture reference; not verified.";
    legacyV6Draft.dataset.sourceMethodReference = schemaV6Reference;
    legacyV6Draft.dataset.provenanceStatus = "REFERENCE_RECORDED_NOT_VERIFIED";
    await importInput.setInputFiles({
      name:"legacy-v6.json", mimeType:"application/json",
      buffer:Buffer.from(JSON.stringify({schemaVersion:6,savedAt:new Date().toISOString(),draft:legacyV6Draft}))
    });
    // Import status is transient: the dirty-draft effect immediately autosaves
    // the migrated envelope and changes the status to "saved". Assert the
    // durable schema-v7 envelope instead of waiting for a fleeting UI message.
    await page.waitForFunction((expectedReference) => {
      const stored = JSON.parse(localStorage.getItem("labverse.research-studio.draft.v1") || "null");
      const status = document.querySelector(".research-storage-status")?.textContent || "";
      return (stored?.schemaVersion === 7 &&
        stored?.draft?.dataset?.sourceMethodReference === expectedReference) ||
        status.includes("Import rejected.");
    }, schemaV6Reference);
    const v6ImportDiagnostic = await page.evaluate(() => ({
      stored: JSON.parse(localStorage.getItem("labverse.research-studio.draft.v1") || "null"),
      status: document.querySelector(".research-storage-status")?.textContent || ""
    }));
    assert.equal(v6ImportDiagnostic.stored?.schemaVersion, 7,
      `schema-v6 import must migrate to schema v7; status: ${v6ImportDiagnostic.status}`);
    assert.equal(v6ImportDiagnostic.stored?.draft?.dataset?.sourceMethodReference, schemaV6Reference,
      `schema-v6 import must persist the unique fixture marker, not retain the prior draft; status: ${v6ImportDiagnostic.status}`);
    const migratedV6 = v6ImportDiagnostic.stored;
    assert.equal(migratedV6.schemaVersion, 7);
    assert.equal(migratedV6.draft.frozenCandidate, null);
    assert.equal(migratedV6.draft.validationDatasetId, "");
    assert.equal(migratedV6.draft.validationDatasetIndependenceConfirmed, false);
    assert.deepEqual(migratedV6.draft.validationDataset.pairs, []);
    assert.deepEqual(migratedV6.draft.dataset.pairs, exportedEnvelope.draft.dataset.pairs);
    results.push("Research Studio schema-v6 migration preserves discovery readings and initializes a separate schema-v7 validation dataset");

    await page.locator("#protocol-repeats").fill("101");
    await page.getByText(/Planned repeats must be a whole number/i).waitFor();
    assert.match(await page.locator(".protocol-readiness").first().innerText(), /Invalid — enter a whole number from 1 to 100/);
    await page.locator("#protocol-repeats").fill("");
    await page.getByText(/Draft saved locally on this device/i).waitFor();
    assert.match(await page.locator(".protocol-readiness").first().innerText(), /Not specified \(optional\)/);
    results.push("Research Studio repeat plan accepts blank or bounded whole-number values only");

    await page.getByRole("button", {name:"Clear local draft"}).click();
    await page.getByText("No local draft saved yet.").waitFor();
    assert.equal(await page.evaluate(() => localStorage.getItem("labverse.research-studio.draft.v1")), null);
    results.push("Research Studio reload restore and explicit local clear");

    await page.evaluate(() => localStorage.setItem("labverse.research-studio.draft.v1", JSON.stringify({
      schemaVersion: 99, savedAt: new Date().toISOString(), draft: {question:"Future schema data"}
    })));
    await page.reload({waitUntil:"networkidle"});
    await page.locator(".subject-card.teal").click();
    await page.locator('.workspace-tabs button', {hasText:"Research Studio"}).click();
    assert.equal(await page.locator(".research-workspace textarea").nth(0).inputValue(), "");
    assert.match(await page.locator(".research-storage-status").innerText(), /unsupported or invalid local draft/i);
    await page.getByRole("button", {name:"Clear local draft"}).click();
    assert.equal(await page.evaluate(() => localStorage.getItem("labverse.research-studio.draft.v1")), null);
    results.push("Research Studio rejects unsupported local draft schema");

    // Sidebar selection from home requires the user to choose a subject explicitly.
    await page.locator(".back-button").click();
    await page.locator(".sidebar .nav-link").filter({hasText:"Research Studio"}).click();
    assert.match(await page.locator(".workspace-launch").innerText(), /Choose a subject direction/);
    await page.locator(".workspace-launch-actions button").filter({hasText:"Biology"}).click();
    assert.equal(await page.locator(".workspace-tabs button.active").innerText(), "Research Studio");
    await page.getByRole("heading", {name:"Biology Lab"}).waitFor();
    results.push("Sidebar workspace selection and explicit subject choice");

    // Mobile viewport
    await page.setViewportSize({width:390,height:844});
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    assert.equal(overflow,false,"React app must not overflow horizontally on a 390px viewport");
    results.push("Mobile layout and no browser errors");
    // Dedicated Android-sized touch context: select and Add without drag gestures.
    const touchContext = await browser.newContext({
      viewport:{width:390,height:844},
      screen:{width:390,height:844},
      isMobile:true,
      hasTouch:true
    });
    try {
      const touchPage = await touchContext.newPage();
      touchPage.on("pageerror", error => errors.push(error.message));
      touchPage.on("console", message => {
        if (message.type() === "error") errors.push(message.text());
      });
      await touchPage.goto("http://127.0.0.1:4174/", {waitUntil:"networkidle"});
      assert.equal(await touchPage.evaluate(() => navigator.maxTouchPoints > 0), true);
      await touchPage.locator(".subject-card.violet").click();
      await touchPage.getByRole("heading", {name:"Physics Lab"}).waitFor();
      await touchPage.locator('.workspace-tabs button', {hasText:"Virtual Experiment Lab"}).click();
      const benchPosition = await touchPage.locator(".bench-panel").boundingBox();
      const trayPosition = await touchPage.locator(".inventory-sheet").boundingBox();
      const dockPosition = await touchPage.locator(".content-grid").evaluate((element) => ({
        position: getComputedStyle(element).position,
        bottom: Number.parseFloat(getComputedStyle(element).bottom)
      }));
      assert.ok(benchPosition && trayPosition && benchPosition.y < trayPosition.y,
        "mobile workbench must remain before the collapsible bottom sheets");
      assert.equal(dockPosition.position, "fixed", "mobile panels must be anchored to the viewport as a bottom-sheet dock");
      assert.ok(dockPosition.bottom >= 8 && dockPosition.bottom <= 20, "bottom-sheet dock must remain at the viewport bottom");
      assert.equal(await touchPage.getByRole("button", {name:"Open inventory tray"}).getAttribute("aria-expanded"), "false");
      await touchPage.getByRole("button", {name:"Open inventory tray"}).tap();
      assert.equal(await touchPage.getByRole("button", {name:"Close tray"}).getAttribute("aria-expanded"), "true");
      assert.equal(await touchPage.locator("#inventory-sheet-content").isVisible(), true);
      await touchPage.getByRole("button", {name:"Close tray"}).tap();
      assert.equal(await touchPage.getByRole("button", {name:"Open inventory tray"}).getAttribute("aria-expanded"), "false");
      assert.equal(await touchPage.locator("#inventory-sheet-content").isVisible(), false,
        "closing the inventory tray must hide its scrollable contents");
      await touchPage.getByRole("button", {name:"Open inventory tray"}).tap();
      await touchPage.getByRole("button", {name:"Open analysis panel"}).tap();
      assert.equal(await touchPage.getByRole("button", {name:"Open inventory tray"}).getAttribute("aria-expanded"), "false");
      assert.equal(await touchPage.getByRole("button", {name:"Close analysis"}).getAttribute("aria-expanded"), "true");
      assert.equal(await touchPage.locator("#analysis-sheet-content").isVisible(), true);
      await touchPage.getByRole("button", {name:"Close analysis"}).tap();
      assert.equal(await touchPage.getByRole("button", {name:"Open analysis panel"}).getAttribute("aria-expanded"), "false");
      assert.equal(await touchPage.locator("#analysis-sheet-content").isVisible(), false,
        "closing the analysis sheet must hide its content");
      await touchPage.getByRole("button", {name:"Open analysis panel"}).tap();
      await touchPage.getByRole("button", {name:"Open inventory tray"}).tap();
      assert.equal(await touchPage.getByRole("button", {name:"Open analysis panel"}).getAttribute("aria-expanded"), "false");
      assert.equal(await touchPage.locator("#inventory-sheet-content").isVisible(), true);
      results.push("Mobile fixed-bottom inventory and analysis sheets open, collapse and switch while keeping the workbench primary");
      await touchPage.locator(".content-grid .search").first().fill("Vernier caliper");
      const touchItem = touchPage.locator(".item").filter({
        has:touchPage.locator("strong", {hasText:/^Vernier caliper$/})
      });
      await touchItem.click();
      assert.equal(await touchPage.getByRole("button", {name:"Close analysis"}).getAttribute("aria-expanded"), "true",
        "selecting an inventory item must reveal its analysis details on mobile");
      const addButton = touchPage.locator(".detail-panel").getByRole("button", {
        name:/Add (selected item as candidate placeholder|Vernier Caliper 3D model to workbench)/
      });
      await addButton.click();
      assert.equal(await touchPage.locator(".bench-item").count(), 1);
      assert.match(await touchPage.locator(".bench-panel").innerText(), /Vernier caliper/);
      assert.equal(await touchPage.getByRole("button", {name:"Open analysis panel"}).getAttribute("aria-expanded"), "false",
        "adding a selected item must close the analysis sheet and return control to the workbench");
      const touchVernierBenchItem = touchPage.locator('.bench-item[data-source-id="NCERT-PHY-KIT-003"]');
      assert.equal(await touchVernierBenchItem.count(), 1);
      assert.ok(await touchVernierBenchItem.getAttribute("data-instance-id"));
      await touchVernierBenchItem.getByRole("button",{name:"Add another instance of Vernier caliper"}).tap();
      assert.equal(await touchVernierBenchItem.count(), 2);
      const touchVernierModels = touchPage.locator('[data-testid="vernier-caliper-3d"]');
      assert.equal(await touchVernierModels.count(),1,"all supported Vernier instruments must share one WebGL canvas");
      await touchPage.waitForFunction(()=>{
        const scene=document.querySelector('[data-testid="vernier-caliper-3d"]');
        return scene?.getAttribute("data-renderer-state")==="ready"&&scene.getAttribute("data-instance-count")==="2";
      },null,{timeout:15000});
      const touchInstances=touchVernierModels.getByTestId("vernier-3d-instance");
      assert.equal(await touchInstances.count(),2,"shared scene must expose two independently selectable instruments");
      await touchInstances.nth(0).tap();
      const sharedJaw=touchVernierModels.getByTestId("vernier-3d-jaw-position");
      await sharedJaw.focus();
      await sharedJaw.press("ArrowRight");
      assert.equal(await sharedJaw.inputValue(),"12.5");
      const firstTouchReading=await touchVernierModels.getByTestId("vernier-3d-reading").innerText();
      await touchInstances.nth(1).tap();
      assert.equal(await sharedJaw.inputValue(),"12.4","second instrument must retain its own jaw setting");
      const secondTouchReading=await touchVernierModels.getByTestId("vernier-3d-reading").innerText();
      assert.notEqual(firstTouchReading,secondTouchReading,"shared readout follows the selected instance");
      assert.equal(await touchPage.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1), false);
      results.push("Android-sized shared 3D desk selects independent Vernier instances with separate jaw and live-reading state");

      // Switching workspace through the desktop/tablet sidebar and returning to
      // a phone-sized viewport must not resurrect a stale open bottom sheet.
      await touchPage.getByRole("button", {name:"Open inventory tray"}).tap();
      await touchPage.setViewportSize({width:1024,height:900});
      await touchPage.locator(".sidebar .nav-link").filter({hasText:"Scientific Analysis"}).click();
      await touchPage.locator(".sidebar .nav-link").filter({hasText:"Virtual Experiment Lab"}).click();
      await touchPage.setViewportSize({width:390,height:844});
      assert.equal(await touchPage.getByRole("button", {name:"Open inventory tray"}).getAttribute("aria-expanded"), "false",
        "navigation must reset the inventory sheet before returning to mobile workbench");
      assert.equal(await touchPage.locator("#inventory-sheet-content").isVisible(), false);
      assert.equal(await touchPage.getByRole("button", {name:"Open analysis panel"}).getAttribute("aria-expanded"), "false");
      results.push("Mobile workbench sheet state resets across workspace navigation and responsive viewport changes");
    } finally {
      await touchContext.close();
    }

    // Recent practical history and guided-mode readiness disclosures.
    const recentPage = await browser.newPage({viewport:{width:1280,height:900}});
    recentPage.on("pageerror", error => errors.push(error.message));
    recentPage.on("console", message => {
      if (message.type() === "error") errors.push(message.text());
    });
    await recentPage.goto("http://127.0.0.1:4174/", {waitUntil:"networkidle"});
    await recentPage.locator(".recent-practical-empty").waitFor();
    assert.match(await recentPage.locator(".recent-practical-empty").innerText(), /No recent practical yet/);
    await recentPage.locator(".subject-card.violet").click();
    await recentPage.locator(".class-select select").selectOption("XI");
    const recentTask = recentPage.locator(".task-list .task").filter({hasText:"RBSE-XI-PHY-EXP-01"});
    await recentTask.getByRole("button", {name:/Inspect mapped items/}).click();
    assert.match(await recentTask.locator(".guided-readiness-note").innerText(), /Guided mode is not ready/);
    assert.match(await recentTask.locator(".guided-readiness-note").innerText(), /DESIGN_ONLY; MODEL_NOT_IMPLEMENTED; TESTS_NOT_RUN/);
    const recentEnvelope = await recentPage.evaluate(() => JSON.parse(localStorage.getItem("labverse.recent-practicals.v1") || "null"));
    assert.equal(recentEnvelope.schemaVersion, 1);
    assert.equal(recentEnvelope.entries.length, 1);
    assert.equal(recentEnvelope.entries[0].subject, "physics");
    assert.equal(recentEnvelope.entries[0].taskId, "RBSE-XI-PHY-EXP-01");
    assert.equal(recentEnvelope.entries[0].class, "XI");
    assert.equal(Number.isFinite(Date.parse(recentEnvelope.entries[0].lastOpenedAt)), true);
    await recentPage.locator(".back-button").click();
    const recentCard = recentPage.locator(".recent-practical-card").filter({hasText:"RBSE-XI-PHY-EXP-01"});
    await recentCard.waitFor();
    assert.match(await recentCard.innerText(), /Vernier|RBSE-XI-PHY-EXP-01/);
    // Simulate a workspace previously queued from the sidebar; Continue must
    // still land on the selected Learning Lab task, not Research Studio.
    await recentPage.locator(".sidebar .nav-link").filter({hasText:"Research Studio"}).click();
    await recentCard.getByRole("button", {name:/Continue/}).click();
    assert.equal(await recentPage.locator(".workspace-tabs button.active").innerText(), "Learning Lab");
    assert.equal(await recentPage.locator(".class-select select").inputValue(), "XI");
    const continuedTask = recentPage.locator(".task-list .task").filter({hasText:"RBSE-XI-PHY-EXP-01"});
    assert.equal(await continuedTask.getAttribute("class"), "task selected");
    assert.match(await continuedTask.locator(".guided-readiness-note").innerText(), /Candidate links are references/);
    await recentPage.locator(".back-button").click();
    await recentPage.locator(".clear-recent-practicals").click();
    assert.equal(await recentPage.evaluate(() => localStorage.getItem("labverse.recent-practicals.v1")), null);
    await recentPage.locator(".recent-practical-empty").waitFor();
    await recentPage.evaluate(() => localStorage.setItem("labverse.recent-practicals.v1", JSON.stringify({
      schemaVersion: 99, entries: []
    })));
    await recentPage.reload({waitUntil:"networkidle"});
    assert.match(await recentPage.locator(".recent-history-status").innerText(), /history was ignored/i);
    assert.equal(await recentPage.locator(".recent-practical-card").count(), 0);
    results.push("Recent practical history save/restore/continue/clear and invalid-data rejection");
    results.push("Guided-mode readiness clearly blocked for the design-only task state");

    // Keyboard-only flow: tab through inventory controls, Enter to add/remove.
    const keyboardPage = await browser.newPage({viewport:{width:1280,height:900}});
    keyboardPage.on("pageerror", error => errors.push(error.message));
    keyboardPage.on("console", message => {
      if (message.type() === "error") errors.push(message.text());
    });
    await keyboardPage.goto("http://127.0.0.1:4174/", {waitUntil:"networkidle"});
    await keyboardPage.locator(".subject-card.violet").click();
    await keyboardPage.locator('.workspace-tabs button', {hasText:"Virtual Experiment Lab"}).click();
    const keyboardSearch = keyboardPage.locator(".content-grid .search").first();
    await keyboardSearch.fill("Stopwatch with split timeout");
    await keyboardSearch.focus();

    await keyboardPage.keyboard.press("Tab");
    assert.equal(await keyboardPage.evaluate(() => document.activeElement?.tagName), "SELECT");
    await keyboardPage.keyboard.press("Tab");
    assert.equal(await keyboardPage.evaluate(() => document.activeElement?.tagName), "SELECT");
    await keyboardPage.keyboard.press("Tab");
    assert.match(await keyboardPage.evaluate(() => document.activeElement?.textContent ?? ""), /Stopwatch with split timeout/);
    assert.equal(await keyboardPage.evaluate(() => getComputedStyle(document.activeElement).outlineStyle !== "none"), true);
    await keyboardPage.keyboard.press("Enter");
    assert.match(await keyboardPage.locator(".detail-panel").innerText(), /Stopwatch with split timeout/);

    await keyboardPage.keyboard.press("Tab");
    assert.match(await keyboardPage.evaluate(() => document.activeElement?.textContent ?? ""), /Add selected item as candidate placeholder/);
    assert.equal(await keyboardPage.evaluate(() => getComputedStyle(document.activeElement).outlineStyle !== "none"), true);
    await keyboardPage.keyboard.press("Enter");
    const keyboardStopwatchRows = keyboardPage.locator('.bench-item[data-source-id="NCERT-PHY-KIT-009"]');
    assert.equal(await keyboardStopwatchRows.count(), 1);

    await keyboardPage.keyboard.press("Tab");
    assert.match(await keyboardPage.evaluate(() => document.activeElement?.getAttribute("aria-label") ?? ""), /Add another instance of Stopwatch with split timeout/);
    await keyboardPage.keyboard.press("Enter");
    assert.equal(await keyboardStopwatchRows.count(), 2);
    assert.notEqual(
      await keyboardStopwatchRows.nth(0).getAttribute("data-instance-id"),
      await keyboardStopwatchRows.nth(1).getAttribute("data-instance-id")
    );
    await keyboardPage.keyboard.press("Tab");
    assert.match(await keyboardPage.evaluate(() => document.activeElement?.getAttribute("aria-label") ?? ""), /Remove Stopwatch with split timeout instance 1 from workbench/);
    await keyboardPage.keyboard.press("Enter");
    assert.equal(await keyboardStopwatchRows.count(), 1);
    await keyboardStopwatchRows.getByRole("button",{
      name:"Remove Stopwatch with split timeout instance 1 from workbench"
    }).click();
    assert.equal(await keyboardPage.locator(".bench-item").count(), 0);
    results.push("Keyboard-only inventory focus, Enter Add/copy/remove and visible focus indicators");

    assert.deepEqual(errors,[],"React app must not emit browser errors");
    console.log("LabVerse React app browser smoke: " + results.length + " groups passed.");
    for (const result of results) console.log("PASS:", result);
  } finally {
    await browser.close();
  }
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
