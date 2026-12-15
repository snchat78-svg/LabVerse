import {createHash} from "node:crypto";
import {readdir,readFile,writeFile} from "node:fs/promises";
import {dirname,extname,join,relative,resolve} from "node:path";
import {fileURLToPath} from "node:url";
const root = resolve(dirname(fileURLToPath(import.meta.url)), "../../dist");
const swPath = join(root, "sw.js");
const extensions = new Set([".js",".css",".svg",".webmanifest",".png",".jpg",".jpeg",".webp",".woff",".woff2",".ico"]);
async function walk(dir) {
  const entries = await readdir(dir,{withFileTypes:true});
  const nested = await Promise.all(entries.map(async entry => {
    const path = join(dir,entry.name);
    return entry.isDirectory() ? walk(path) : [path];
  }));
  return nested.flat();
}
const all = await walk(root);
const files = all.filter(path => extensions.has(extname(path).toLowerCase()));
const urlPath = path => relative(root,path).split(String.fromCharCode(92)).join("/");
files.sort((a,b) => urlPath(a).localeCompare(urlPath(b)));
const urls = Array.from(new Set(["./","./index.html",...files.map(path => "./"+urlPath(path))]));
const hash = createHash("sha256");
for (const path of files) { hash.update(urlPath(path)); hash.update(String.fromCharCode(0)); hash.update(await readFile(path)); }
hash.update(urls.join(String.fromCharCode(10)));
const version = hash.digest("hex").slice(0,12);
let source = await readFile(swPath,"utf8");
const cacheMarker = 'const CACHE_NAME = "labverse-shell-development";';
const urlsMarker = "const PRECACHE_URLS = [];";
if (!source.includes(cacheMarker) || !source.includes(urlsMarker)) throw new Error("Service worker template markers are missing.");
source = source.replace(cacheMarker, 'const CACHE_NAME = "labverse-shell-' + version + '";');
source = source.replace(urlsMarker, "const PRECACHE_URLS = " + JSON.stringify(urls,null,2) + ";");
await writeFile(swPath,source,"utf8");
const jsCount = urls.filter(url => url.endsWith(".js")).length;
const cssCount = urls.filter(url => url.endsWith(".css")).length;
if (jsCount < 2 || cssCount < 1) throw new Error("The offline cache must contain the app and deferred JS/CSS assets.");
console.log("Generated offline cache "+version+": "+urls.length+" URLs, "+jsCount+" JS and "+cssCount+" CSS assets.");
