// Sends every URL in the live sitemap to IndexNow (Bing) in one request.
// Run after a deploy that adds or changes many pages:  node scripts/indexnow-sitemap.mjs
import { readFileSync } from "node:fs";

const src = readFileSync(new URL("../src/lib/indexnow.ts", import.meta.url), "utf8");
const key = src.match(/INDEXNOW_KEY = "([a-f0-9]+)"/)[1];
const host = "draftstudio.mx";

const xml = await (await fetch(`https://${host}/sitemap.xml`)).text();
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
urlList.push(`https://${host}/llms.txt`);

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host, key, keyLocation: `https://${host}/${key}.txt`, urlList }),
});
console.log(`IndexNow: ${res.status} ${res.statusText} · ${urlList.length} URLs`);
