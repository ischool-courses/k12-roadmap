# Detailed Lesson Outlines — Word Document

Produce a single Word document (`.docx`) of detailed curriculum outlines for all 12 grades, structured like the uploaded sample (program name → semester/module → L1, L2, L3… with a prose paragraph per lesson), but with the full grade detail the app carries.

## Structure

Per grade (Grade 1 → Grade 12):

```text
Grade N — <Program Name>            (H1)
  Overview                          (H2)
    hero eyebrow / headline / subheadline / body, stats
  Learning Outcomes                 (H2)
    every outcome card: title + description
  Module 1 : <Module Name>          (H2)   <- semester equivalent
    L1: <Lesson Title>              (H3)
      In this lesson, students will …   (prose paragraph)
      Topics: <verbatim topics>
      Output: <verbatim deliverable>
    L2 … Ln
    Roadmap Stages                  (H3)   stage title, badge, description
    Soft Skills Earned              (H3)
    Tools & Platforms               (H3)
    Capstone Project                (H3)   title, description, all bullets
  Module 2 : <Module Name>          (H2)
    same breakdown
```

Lesson entries carry both forms, as chosen: a newly written "In this lesson, the students will…" paragraph composed strictly from the app's own topics and output (no invented facts), followed by the verbatim topics and output lines beneath it.

English only. Arabic strings are skipped.

## Front matter

- Title page: "K12 Technology Curriculum — Detailed Lesson Outlines"
- Table of contents (auto, Heading 1–3)
- A short contents map listing the 12 grades and their two module names

## Delivery

One downloadable file: `k12-lesson-outlines.docx`

## Technical notes

- Source of truth is the app source: `src/routes/grade-1..12.tsx`, `src/lib/curriculum.ts`, plus roadmap/module components. The existing extracted dump at `/mnt/documents/k12-roadmap-content.md` (3343 lines, generated earlier from these files) is reused as the base so nothing is lost, and re-checked against the route files for grades changed since it was made (Grades 10 and 12).
- Document generated with `docx-js`: US Letter page size, Arial default, styled Heading 1–3 with `outlineLevel` for the TOC, bulleted lists via numbering config (no unicode bullets).
- Validated with the docx validator, then converted to PDF and every page rendered to an image and inspected for clipped text, overflow, bad pagination, or missing content before delivery.
- No app content is changed. One unrelated pre-existing type error blocks the build and will be fixed in the same pass: `src/routes/index.tsx` line 252 builds a grade link as a template string (`` `/grade-${g}` ``), which TanStack Router's typed `to` prop rejects — it needs a typed cast so the route stays valid.
