/**
 * Post-build fix for Next 16 static export segment-prefetch files.
 *
 * The client requests `/<route>/__next.<seg>.__PAGE__.txt` (dot-joined, see
 * next/dist/client/components/segment-cache/cache.js addSegmentPathToUrlInOutputExportMode),
 * but on some platforms the exporter writes `/<route>/__next.<seg>/__PAGE__.txt` (nested).
 * For every file nested under a `__next.*` directory we write a flat, dot-joined copy
 * next to that directory. Originals are kept, so this is safe whichever form the host uses.
 */
import { readdirSync, statSync, copyFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const OUT = new URL("../out/", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1");
let made = 0;

function filesUnder(dir, prefix = []) {
  const res = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) res.push(...filesUnder(p, [...prefix, name]));
    else res.push({ path: p, parts: [...prefix, name] });
  }
  return res;
}

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (!statSync(p).isDirectory()) continue;
    if (name.startsWith("__next.")) {
      for (const f of filesUnder(p)) {
        const flat = join(dir, [name, ...f.parts].join("."));
        if (!existsSync(flat)) {
          copyFileSync(f.path, flat);
          made++;
        }
      }
    } else if (name !== "_next") {
      walk(p);
    }
  }
}

if (!existsSync(OUT)) {
  console.error("flatten-segments: out/ not found");
  process.exit(1);
}
walk(OUT);
console.log(`flatten-segments: wrote ${made} flat segment file(s)`);
