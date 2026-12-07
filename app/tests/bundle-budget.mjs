import {readdir, readFile} from "node:fs/promises";
import path from "node:path";
import {gzipSync} from "node:zlib";

const assetsRoot = path.resolve(process.cwd(), "..", "dist", "assets");
const limits = {
  totalJavaScriptGzip: 135 * 1024,
  largestJavaScriptGzip: 80 * 1024,
  totalCssGzip: 10 * 1024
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
  const largestJs = javascript.reduce((largest, item) => item.gzip > largest.gzip ? item : largest, javascript[0]);
  console.log("JavaScript chunks: " + javascript.length + "; raw " +
    javascript.reduce((sum, item) => sum + item.raw, 0) + " bytes; gzip " + totalJsGzip + " bytes.");
  console.log("Largest JavaScript chunk: " + largestJs.name + " — " + largestJs.gzip + " gzip bytes.");
  console.log("CSS chunks: " + stylesheets.length + "; gzip " + totalCssGzip + " bytes.");
  for (const item of javascript) console.log("JS " + item.name + ": " + item.raw + " raw / " + item.gzip + " gzip bytes.");
  for (const item of stylesheets) console.log("CSS " + item.name + ": " + item.raw + " raw / " + item.gzip + " gzip bytes.");
  const failures = [];
  if (totalJsGzip > limits.totalJavaScriptGzip) failures.push("total JS gzip " + totalJsGzip + " exceeds " + limits.totalJavaScriptGzip);
  if (largestJs.gzip > limits.largestJavaScriptGzip) failures.push("largest JS chunk gzip " + largestJs.gzip + " exceeds " + limits.largestJavaScriptGzip);
  if (totalCssGzip > limits.totalCssGzip) failures.push("total CSS gzip " + totalCssGzip + " exceeds " + limits.totalCssGzip);
  if (failures.length) throw new Error("Bundle budget failed: " + failures.join("; "));
  console.log("Production bundle budget: PASS.");
}
main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
