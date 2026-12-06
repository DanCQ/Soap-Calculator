#!/usr/bin/env node
/**
 * GitHub Pages extras for the static client build.
 *
 * Pages has no rewrite rules, so a copy of the SPA shell at 404.html is the
 * fallback for any path under /Soap-Calculator/. .nojekyll stops Jekyll from
 * dropping files whose names start with an underscore.
 */
import { copyFileSync, existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const INDEX = "dist/client/index.html";
const BASE = "/Soap-Calculator/";

if (!existsSync(INDEX)) {
  console.error(`[pages] missing ${INDEX}`);
  process.exit(1);
}

const html = readFileSync(INDEX, "utf8");
if (!html.includes(BASE)) {
  console.error(`[pages] ${INDEX} does not reference ${BASE}`);
  process.exit(1);
}

const dir = dirname(INDEX);
copyFileSync(INDEX, join(dir, "404.html"));
writeFileSync(join(dir, ".nojekyll"), "");
console.log("[pages] wrote dist/client/404.html and dist/client/.nojekyll");
