// Runs after `GITHUB_PAGES=true vite build`.
// Makes dist/client a ready-to-serve static site for GitHub Pages:
//  - .nojekyll so files and folders starting with "_" are served
//  - 404.html so unknown paths show the app's not-found page
import { copyFileSync, existsSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const out = join(process.cwd(), "dist", "client");
if (!existsSync(join(out, "index.html"))) {
  console.error("postbuild-pages: dist/client/index.html is missing. Did the prerender run?");
  process.exit(1);
}
writeFileSync(join(out, ".nojekyll"), "");
copyFileSync(join(out, "index.html"), join(out, "404.html"));
console.log("postbuild-pages: wrote .nojekyll and 404.html in dist/client");
