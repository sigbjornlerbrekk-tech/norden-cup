const fs = require("fs");
const BASE = "https://norden-cup.se/rest/results_api/call";
const T = 76037575;

async function call(q, name) {
  const url = `${BASE}?call=${encodeURIComponent(q)}&lang=sv&tournamentId=${T}`;
  const r = await fetch(url, { headers: { Origin: "https://sigbjornlerbrekk-tech.github.io", "User-Agent": "Mozilla/5.0" } });
  const body = await r.text();
  fs.mkdirSync("probe", { recursive: true });
  fs.writeFileSync(`probe/${name}.json`, body);
  fs.appendFileSync("probe/status.txt", `${name} ${r.status} ${body.length} acao=${r.headers.get("access-control-allow-origin")} ct=${r.headers.get("content-type")}\n`);
  return body;
}

(async () => {
  const cat = "Category({categoryId:76037774,tournamentId:76037575})";
  await call(`${cat}{stages:[{name:{},divisions:[{matches:[{home:{},away:{},result:{},arena:{}}]}]}]}`, "cat1");
  await call(`${cat}{stages:[{name:{},divisions:[{... on Conference:{table:{rows:[{team:{}}]}}}]}]}`, "cat2");
})().catch(e => { fs.appendFileSync("probe/status.txt", "ERR " + e + "\n"); });
