// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - tanstackStart, viteReact, tailwindcss, tsConfigPaths, cloudflare (build-only),
//     componentTagger (dev-only), VITE_* env injection, @ path alias, React/TanStack dedupe,
//     error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... } }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// GitHub Pages build: `npm run build:pages` sets GITHUB_PAGES=true.
// It skips the Cloudflare server bundle and prerenders every route to static
// HTML under dist/client, served from BASE_PATH (e.g. "/k12-roadmap/").
const isPages = process.env.GITHUB_PAGES === "true";
const base = isPages ? process.env.BASE_PATH || "/" : "/";

export default defineConfig(
  isPages
    ? {
        nitro: false,
        vite: { base, preview: { host: "127.0.0.1" } },
        tanstackStart: {
          router: { basepath: base },
          prerender: { enabled: true, crawlLinks: true, failOnError: true },
          pages: [
            { path: "/" },
            ...Array.from({ length: 12 }, (_, i) => ({ path: `/grade-${i + 1}` })),
          ],
        },
      }
    : {},
);
