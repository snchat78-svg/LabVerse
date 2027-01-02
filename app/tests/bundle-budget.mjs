import {readdir, readFile} from "node:fs/promises";
import path from "node:path";
import {gzipSync} from "node:zlib";

const assetsRoot = path.resolve(process.cwd(), "..", "dist", "assets");
const KiB = 1024;

// Budget the JS actually needed to open one subject and one experiment, rather
// than adding every lazy-loaded subject/calculator chunk as if all were sent
// on the first screen. Keep a strict ceiling for each chunk family as well.
const limits = {
  entryGzip: 96 * KiB,
  subjectGzip: 16 * KiB,
  calculatorGzip: 8 * KiB,
  notebookGzip: 12 * KiB,
  sharedGzip: 4 * KiB,
  workbenchSupportChunkGzip: 4 * KiB,
  workbenchSupportTotalGzip: 5 * KiB,
  // Research Studio core remains within the established 120 KiB route budget.
  researchGzip: 8 * KiB,
  // Optional report and candidate-discovery chunks are user-triggered extensions.
  researchExtensionChunkGzip: 4 * KiB,
  researchExtensionsTotalGzip: 8 * KiB,
  researchExtendedPathGzip: 128 * KiB,
  // Independent validation has a separate second-step lazy-loading allowance.
  validationExtensionChunkGzip: 4 * KiB,
  validationExtensionsTotalGzip: 5 * KiB,
  researchValidationPathGzip: 136 * KiB,
  worstCaseTaskPathGzip: 120 * KiB,
  totalCssGzip: 11 * KiB
};

async function main() {
  const entries = await readdir(assetsRoot);
  const jsFiles = entries.filter(name => name.endsWith(".js"));
  const cssFiles = entries.filter(name => name.endsWith(".css"));
  if (jsFiles.length === 0 || cssFiles.length === 0) {
    throw new Error("Production build must contain JavaScript and CSS assets before bundle budgets can be checked.");
  }

  const measure = async names => Promise.all(names.map(async name => {
    const bytes = await readFile(path.join(assetsRoot, name));
    return {name, raw: bytes.length, gzip: gzipSync(bytes, {level: 9}).length};
  }));
  const [javascript, stylesheets] = await Promise.all([measure(jsFiles), measure(cssFiles)]);
  const totalJsGzip = javascript.reduce((sum, item) => sum + item.gzip, 0);
  const totalCssGzip = stylesheets.reduce((sum, item) => sum + item.gzip, 0);

  const entry = javascript.filter(item => /^index-[^.]+\.js$/.test(item.name));
  const subjects = javascript.filter(item => /^(physics|chemistry|biology)-[^.]+\.js$/.test(item.name));
  // Task-specific activity worksheets are lazy-loaded only for their own
  // practical, so they use the same per-task cap as calculator tools rather
  // than the smaller shared-library cap.
  const calculators = javascript.filter(item => /(?:Calculator|Activity)-[^.]+\.js$/.test(item.name));
  const notebooks = javascript.filter(item => /^ObservationNotebook-[^.]+\.js$/.test(item.name));
  // Research Studio core is lazy-loaded. Optional report/model-discovery chunks
  // are excluded from the core route and are loaded only after an explicit action.
  const research = javascript.filter(item => /^(?:ResearchDatasetQualityPanel|ResearchExploratoryFitPanel|ResearchInstrumentMetadataFields|ResearchMeasurementSummaryPanel|researchDataQuality)-[^.]+\.js$/.test(item.name));
  const researchExtensions = javascript.filter(item => /^(?:researchAnalysisReport|ResearchModelDiscoveryPanel|researchModelDiscovery)-[^.]+\.js$/.test(item.name));
  const validationExtensions = javascript.filter(item => /^(?:ResearchIndependentValidationPanel|researchModelValidation)-[^.]+\.js$/.test(item.name));
  // Geometry and presentation chunks are downloaded only after the shared 3D
  // workbench is mounted. Keep them out of the initial/Research paths, but
  // explicitly include their full sum in the one-task route budget below.
  const workbenchSupport = javascript.filter(item => item.name.startsWith("workbenchSceneGeometry-") || item.name.startsWith("vernierWorkbenchStyles-"));
  const shared = javascript.filter(item => !entry.includes(item) && !subjects.includes(item) && !calculators.includes(item) && !notebooks.includes(item) && !research.includes(item) && !researchExtensions.includes(item) && !validationExtensions.includes(item) && !workbenchSupport.includes(item));
  const largest = items => items.reduce((best, item) => !best || item.gzip > best.gzip ? item : best, null);
  const largestEntry = largest(entry);
  const largestSubject = largest(subjects);
  const largestCalculator = largest(calculators);
  const largestNotebook = largest(notebooks);
  const largestResearch = largest(research);
  const largestShared = largest(shared);
  const workbenchSupportGzip = workbenchSupport.reduce((total,item)=>total+item.gzip,0);
  const researchExtensionsGzip = researchExtensions.reduce((total, item) => total + item.gzip, 0);
  const validationExtensionsGzip = validationExtensions.reduce((total, item) => total + item.gzip, 0);
  const failures = [];

  if (entry.length !== 1) failures.push("expected exactly one initial index entry chunk, found " + entry.length);
  if (subjects.length !== 3) failures.push("expected exactly three lazy subject catalogue chunks, found " + subjects.length);
  if (calculators.length < 1) failures.push("no task-scoped calculator chunks were emitted");
  if (notebooks.length !== 1) failures.push("expected exactly one analysis-only ObservationNotebook chunk, found " + notebooks.length);
  if (largestEntry && largestEntry.gzip > limits.entryGzip) failures.push("entry gzip " + largestEntry.gzip + " exceeds " + limits.entryGzip);
  for (const item of subjects) if (item.gzip > limits.subjectGzip) failures.push(item.name + " gzip " + item.gzip + " exceeds subject cap " + limits.subjectGzip);
  for (const item of calculators) if (item.gzip > limits.calculatorGzip) failures.push(item.name + " gzip " + item.gzip + " exceeds calculator cap " + limits.calculatorGzip);
  for (const item of notebooks) if (item.gzip > limits.notebookGzip) failures.push(item.name + " gzip " + item.gzip + " exceeds Observation Notebook cap " + limits.notebookGzip);
  for (const item of research) if (item.gzip > limits.researchGzip) failures.push(item.name + " gzip " + item.gzip + " exceeds lazy Research Studio cap " + limits.researchGzip);
  for (const item of researchExtensions) if (item.gzip > limits.researchExtensionChunkGzip) failures.push(item.name + " gzip " + item.gzip + " exceeds on-demand research extension cap " + limits.researchExtensionChunkGzip);
  if (researchExtensionsGzip > limits.researchExtensionsTotalGzip) failures.push("on-demand Research Studio extensions gzip " + researchExtensionsGzip + " exceeds " + limits.researchExtensionsTotalGzip);
  for (const item of shared) if (item.gzip > limits.sharedGzip) failures.push(item.name + " gzip " + item.gzip + " exceeds shared-chunk cap " + limits.sharedGzip);
  for (const item of workbenchSupport) if (item.gzip > limits.workbenchSupportChunkGzip) failures.push(item.name + " gzip " + item.gzip + " exceeds on-demand workbench support cap " + limits.workbenchSupportChunkGzip);
  if(workbenchSupportGzip>limits.workbenchSupportTotalGzip) failures.push("on-demand workbench support gzip "+workbenchSupportGzip+" exceeds "+limits.workbenchSupportTotalGzip);

  // The task worksheet and the Observation Notebook live in separate
  // workspaces. Do not budget them as if both lazy chunks load on one route.
  const warmTaskPath = (largestEntry?.gzip ?? 0) + (largestSubject?.gzip ?? 0) +
    (largestCalculator?.gzip ?? 0) + workbenchSupportGzip + (largestShared?.gzip ?? 0);
  if (warmTaskPath > limits.worstCaseTaskPathGzip) {
    failures.push("worst-case initial + subject + task path gzip " + warmTaskPath + " exceeds " + limits.worstCaseTaskPathGzip);
  }
  const analysisNotebookPath = (largestEntry?.gzip ?? 0) + (largestSubject?.gzip ?? 0) +
    (largestNotebook?.gzip ?? 0) + (largestShared?.gzip ?? 0);
  if (analysisNotebookPath > limits.worstCaseTaskPathGzip) {
    failures.push("analysis + Observation Notebook path gzip " + analysisNotebookPath + " exceeds " + limits.worstCaseTaskPathGzip);
  }
  if (research.filter(item => /^ResearchDatasetQualityPanel-[^.]+\.js$/.test(item.name)).length !== 1) failures.push("expected exactly one lazy Research Studio quality panel chunk");
  if (researchExtensions.filter(item => /^researchAnalysisReport-[^.]+\.js$/.test(item.name)).length !== 1) failures.push("expected exactly one on-demand Research Studio report chunk");
  if (researchExtensions.filter(item => /^ResearchModelDiscoveryPanel-[^.]+\.js$/.test(item.name)).length !== 1) failures.push("expected exactly one on-demand candidate model panel chunk");
  if (validationExtensions.filter(item => /^ResearchIndependentValidationPanel-[^.]+\.js$/.test(item.name)).length !== 1) failures.push("expected exactly one separately on-demand independent validation panel chunk");
  if (validationExtensions.filter(item => /^researchModelValidation-[^.]+\.js$/.test(item.name)).length !== 1) failures.push("expected exactly one separately on-demand frozen-candidate evaluator chunk");
  for (const item of validationExtensions) if (item.gzip > limits.validationExtensionChunkGzip) failures.push(item.name + " gzip " + item.gzip + " exceeds independent validation chunk cap " + limits.validationExtensionChunkGzip);
  if (validationExtensionsGzip > limits.validationExtensionsTotalGzip) failures.push("independent validation extensions gzip " + validationExtensionsGzip + " exceeds " + limits.validationExtensionsTotalGzip);
  if (researchExtensions.filter(item => /^researchModelDiscovery-[^.]+\.js$/.test(item.name)).length !== 1) failures.push("expected exactly one on-demand candidate model engine chunk");
  const researchStudioPath = (largestEntry?.gzip ?? 0) + (largestSubject?.gzip ?? 0) +
    research.reduce((total, item) => total + item.gzip, 0) + (largestShared?.gzip ?? 0);
  if (researchStudioPath > limits.worstCaseTaskPathGzip) {
    failures.push("Research Studio core path gzip " + researchStudioPath + " exceeds " + limits.worstCaseTaskPathGzip);
  }
  const researchExtendedPath = researchStudioPath + researchExtensionsGzip;
  if (researchExtendedPath > limits.researchExtendedPathGzip) {
    failures.push("Research Studio with discovery/report extensions gzip " + researchExtendedPath + " exceeds " + limits.researchExtendedPathGzip);
  }
  const researchValidationPath = researchExtendedPath + validationExtensionsGzip;
  if (researchValidationPath > limits.researchValidationPathGzip) {
    failures.push("Research Studio with separately opened validation tools gzip " + researchValidationPath + " exceeds " + limits.researchValidationPathGzip);
  }
  if (totalCssGzip > limits.totalCssGzip) failures.push("total CSS gzip " + totalCssGzip + " exceeds " + limits.totalCssGzip);

  console.log("All emitted JS chunks: " + javascript.length + "; aggregate gzip " + totalJsGzip + " bytes (informational; includes unvisited lazy chunks).");
  console.log("Initial entry: " + (largestEntry ? largestEntry.name + " — " + largestEntry.gzip : "missing") + " gzip bytes.");
  console.log("Largest subject chunk: " + (largestSubject ? largestSubject.name + " — " + largestSubject.gzip : "missing") + " gzip bytes.");
  console.log("Largest task-scoped worksheet/calculator: " + (largestCalculator ? largestCalculator.name + " — " + largestCalculator.gzip : "missing") + " gzip bytes.");
  console.log("Analysis-only Observation Notebook: " + (largestNotebook ? largestNotebook.name + " — " + largestNotebook.gzip : "missing") + " gzip bytes.");
  console.log("Lazy Research Studio panel: " + (largestResearch ? largestResearch.name + " — " + largestResearch.gzip : "missing") + " gzip bytes.");
  console.log("Largest shared chunk: " + (largestShared ? largestShared.name + " — " + largestShared.gzip : "missing") + " gzip bytes.");
  console.log("On-demand workbench support chunks: " + workbenchSupportGzip + " gzip bytes (included only in the 3D task route).");
  console.log("Worst-case one-subject/one-task path: " + warmTaskPath + " / " + limits.worstCaseTaskPathGzip + " gzip bytes.");
  console.log("Analysis + Observation Notebook path: " + analysisNotebookPath + " / " + limits.worstCaseTaskPathGzip + " gzip bytes.");
  console.log("Research Studio core path: " + researchStudioPath + " / " + limits.worstCaseTaskPathGzip + " gzip bytes.");
  console.log("On-demand discovery/report extensions: " + researchExtensionsGzip + " / " + limits.researchExtensionsTotalGzip + " gzip bytes.");
  console.log("Research Studio with discovery/report extensions: " + researchExtendedPath + " / " + limits.researchExtendedPathGzip + " gzip bytes.");
  console.log("On-demand independent validation extensions: " + validationExtensionsGzip + " / " + limits.validationExtensionsTotalGzip + " gzip bytes.");
  console.log("Research Studio with validation tools opened: " + researchValidationPath + " / " + limits.researchValidationPathGzip + " gzip bytes.");
  console.log("CSS chunks: " + stylesheets.length + "; gzip " + totalCssGzip + " bytes.");
  for (const item of javascript) console.log("JS " + item.name + ": " + item.raw + " raw / " + item.gzip + " gzip bytes.");
  for (const item of stylesheets) console.log("CSS " + item.name + ": " + item.raw + " raw / " + item.gzip + " gzip bytes.");

  if (failures.length) throw new Error("Bundle budget failed: " + failures.join("; "));
  console.log("Production entry, subject, task-scoped tool and CSS budgets: PASS.");
}
main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
