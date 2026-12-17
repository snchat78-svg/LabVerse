import assert from "node:assert/strict";
import {readFileSync} from "node:fs";

const workflow = readFileSync("../.github/workflows/deploy-labverse-dashboard.yml", "utf8");
const viteConfig = readFileSync("vite.config.ts", "utf8");

assert.match(workflow, /runs-on:\s*ubuntu-24\.04/,
  "Pages deployment must use the supported Ubuntu 24.04 runner");
assert.match(viteConfig, /outDir:\s*profileSourceMaps\s*\?\s*"\.\.\/dist-profile"\s*:\s*"\.\.\/dist"/,
  "production Vite output is repository-root dist/");
assert.match(workflow, /mkdir -p \.\.\/dist\/dashboard/,
  "legacy dashboard must be copied into repository-root dist/dashboard");
assert.match(workflow, /cp -R \.\.\/dashboard\/\. \.\.\/dist\/dashboard\//,
  "dashboard copy paths must be relative to app/");
assert.match(workflow, /uses:\s*actions\/upload-pages-artifact@v3\s*\n\s*with:\s*\n\s*path:\s*dist\s*(?:\n|$)/,
  "Pages must upload repository-root dist/");
assert.doesNotMatch(workflow, /path:\s*app\/dist/,
  "app/dist is not Vite's production output");

console.log("GitHub Pages runner and artifact path contract: PASS");
