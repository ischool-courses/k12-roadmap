#!/usr/bin/env node
// Brings images that Lovable stored on its own servers into the repo, so the
// GitHub Pages build can serve them.
//
// Lovable keeps some uploads as small "*.asset.json" pointer files whose image
// lives at /__l5e/assets-v1/... on the Lovable-hosted site only. This script:
//   1. downloads each image from your live Lovable site,
//   2. saves it next to its pointer (e.g. src/assets/zombie-rush.gif),
//   3. rewrites the import to the real file and drops the ".url" access,
//   4. deletes the pointer file.
//
// Usage (from the repo root, on a machine that can open your Lovable site):
//   node scripts/fetch-lovable-assets.mjs https://your-project.lovable.app
//
// Safe to re-run: pointers that were already converted are gone, and a failed
// download leaves its pointer and import untouched.

import { readdirSync, readFileSync, statSync, unlinkSync, writeFileSync } from "node:fs";
import { basename, dirname, join, relative } from "node:path";

const site = (process.argv[2] || "").replace(/\/$/, "");
if (!/^https?:\/\//.test(site)) {
  console.error("Usage: node scripts/fetch-lovable-assets.mjs https://your-project.lovable.app");
  process.exit(1);
}

const root = process.cwd();
const src = join(root, "src");

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}

const files = walk(src);
const pointers = files.filter((f) => f.endsWith(".asset.json"));
const sources = files.filter((f) => /\.(tsx?|jsx?)$/.test(f));

if (pointers.length === 0) {
  console.log("No *.asset.json files left. Nothing to do.");
  process.exit(0);
}

let ok = 0;
const failed = [];

for (const pointer of pointers) {
  const meta = JSON.parse(readFileSync(pointer, "utf8"));
  const target = join(dirname(pointer), basename(pointer, ".asset.json"));
  const url = `${site}${meta.url}`;
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    writeFileSync(target, Buffer.from(await res.arrayBuffer()));
  } catch (err) {
    failed.push(`${relative(root, pointer)}  (${err.message})`);
    continue;
  }

  const pointerName = basename(pointer); // zombie-rush.gif.asset.json
  const realName = basename(target); // zombie-rush.gif
  for (const file of sources) {
    let code = readFileSync(file, "utf8");
    if (!code.includes(pointerName)) continue;
    const re = new RegExp(`import\\s+(\\w+)\\s+from\\s+(["'])([^"']*)${pointerName.replace(/\./g, "\\.")}\\2;?`, "g");
    const names = [];
    code = code.replace(re, (_m, name, q, prefix) => {
      names.push(name);
      return `import ${name} from ${q}${prefix}${realName}${q};`;
    });
    for (const name of names) code = code.replace(new RegExp(`\\b${name}\\.url\\b`, "g"), name);
    writeFileSync(file, code);
  }
  unlinkSync(pointer);
  ok += 1;
  console.log(`✓ ${relative(root, target)}`);
}

console.log(`\n${ok} of ${pointers.length} images downloaded.`);
if (failed.length) {
  console.log("Not downloaded (check the site URL, then re-run):");
  for (const f of failed) console.log(`  ${f}`);
  process.exitCode = 1;
}
