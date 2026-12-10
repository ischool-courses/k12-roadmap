# Full Content Extraction — K12 Roadmap

Produce one complete, verbatim English content dump of the entire app, delivered as both a Markdown file and a PDF.

## What gets extracted

Source of truth is the app's own route and component files (no summarizing, no rewording). Arabic strings are skipped; English only.

Covered surfaces:

- Site header / navigation (mega-menu structure: 12 grades, 2 modules each)
- Home page (`/`): hero, all sections, Educational Approach pillars including both toggle states, Beyond the Screen, footer
- All 12 grade pages (`/grade-1` … `/grade-12`), each with both Module 1 and Module 2

Per grade page, in the order the sections appear on screen:

- Page title band (grade number + program name)
- Module tag labels ("Module 1 : Hello Tech" style)
- Hero eyebrow, headline, subheadline, body, CTA labels
- Learning outcomes: every card title + description
- Roadmap items: number/order, module label, title, subtitle/badge, full description
- Lessons under each roadmap item: title, topics, output/deliverable label
- Soft skills earned: label + description
- Tools & platforms: every tool name and caption
- Capstone / final project: title, description, every bullet
- Any stat, pill, legend, or tag text
- Image captions and alt text (per "everything verbatim")

## Document structure

- H1 per page (Home, Grade 1 … Grade 12)
- H2 per section within a page
- H3 per individual item (roadmap module, lesson, tool, outcome)
- Tables reproduced as Markdown tables with all rows/columns
- A leading "Navigation / Sitemap" section showing the full route tree and mega-menu hierarchy
- A "UI Metadata & Labels" section listing recurring labels, tags, eyebrows, and any color/status coding used

Note on items 3, 4 and 7 of the request: this app's "roadmap" is a curriculum roadmap, so per-item status, owner, priority, quarter/date, and dependency fields do not exist in the UI, and there are no charts or data-driven graphs. Those fields will be listed as "not present in the app" rather than invented, and everything the roadmap items do carry (order, module, title, description, lessons, outputs, soft skills) is captured in full.

## Delivery

Two files written to the documents area, both downloadable:

- `k12-roadmap-content.md`
- `k12-roadmap-content.pdf` (rendered from the same content, page-by-page visually QA'd)

## Technical notes

- Extraction reads `src/routes/index.tsx`, `src/routes/grade-1..12.tsx`, `src/components/*` (SiteHeader, GradeNavItem, EducationalApproach, BeyondTheScreen, roadmap components, ModuleTag) and `src/lib/curriculum.ts`.
- Per-grade extraction runs in parallel across several sub-agents to cover ~16k lines of source without loss, then results are merged into one ordered document.
- PDF generated with ReportLab using a Unicode font; every page converted to an image and inspected for clipped text, overflow, or broken tables before delivery.
- No app source files are modified.
