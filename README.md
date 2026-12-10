# iSchool K-12 Coding & Tech Roadmap

The bilingual (English / Arabic) website for iSchool's K-12 curriculum: a home page plus one page per grade (Grades 1–12), each with two modules. Every page can be exported as a curriculum PDF.

Built with TanStack Start (React 19), Vite, Tailwind CSS v4 and shadcn/ui. The site is fully prerendered to static HTML, so it runs on GitHub Pages with no server.

## Run it locally

```bash
npm ci          # .npmrc sets legacy-peer-deps
npm run dev     # http://localhost:5173
```

## Deploy to GitHub Pages

1. Push this repo to GitHub on the `main` branch.
2. In the repo, open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Every push to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it at `https://<owner>.github.io/<repo>/`.

The workflow sets `BASE_PATH` to `/<repo-name>/` automatically. To build the same output by hand:

```bash
BASE_PATH=/k12-roadmap/ npm run build:pages   # output in dist/client
```

## Images still hosted on Lovable

Some images (mostly on Grades 1–7 and 10–12) were uploaded in Lovable and are stored on Lovable's servers as `src/**/*.asset.json` pointer files. They only load on the Lovable-hosted site. To bring them into the repo, run this once from a computer that can open your Lovable site, then commit the result:

```bash
sh scripts/fetch-lovable-assets.sh https://v2-k12-roadmap.lovable.app
```

That version needs only `curl` and `perl`, which every Mac has. If Node.js is installed, `node scripts/fetch-lovable-assets.mjs <same address>` does the same thing.

The script downloads each image, rewrites its import and deletes the pointer file. It is safe to re-run.

## Where things live

| Path | What it is |
|---|---|
| `src/routes/index.tsx` | Home page |
| `src/routes/grade-N.tsx` | Grade pages |
| `src/lib/curriculum.ts` | Grade names and module names used by the menu and page titles |
| `src/lib/courses/grade8.ts`, `grade9.ts` | Grade 8 (Flutter) and Grade 9 (Web) course content, session by session, in both languages |
| `src/components/course/CoursePage.tsx` | The page layout that renders those course files |
| `src/styles.css` | Design tokens, fonts (Somar Rounded, self-hosted) and global styles |

In Arabic strings, wrap English technical terms in `{{…}}` (for example `{{Flutter}}`) so they display left-to-right inside the sentence.
