# Course File Portal

An Awwwards-styled Next.js 14 (App Router + TypeScript) tool for faculty to
build, fill in, and export a complete academic **Course File** — Part I
(planning), Part II (delivery records), Part III (outcomes) — with a
guided sidebar workspace and a print-ready PDF export.

## Getting started

This project was written file-by-file in an offline sandbox with no
network access, so dependencies have **not** been installed and the build
has **not** been run yet. To get it running locally:

```bash
cd course-file-portal
npm install
npm run dev
```

Then open http://localhost:3000.

Because it wasn't possible to `npm install` and compile in the authoring
environment, do a quick sanity pass after your first install:

```bash
npm run build
```

If TypeScript flags anything, it will most likely be a minor prop-typing
mismatch — everything is written to a single consistent `CourseFile` type
(`lib/types.ts`), so issues should be easy to trace back to one file.

## Architecture

- **`lib/types.ts`** — the single `CourseFile` interface covering every
  field in the institutional structure, plus the `SECTIONS` registry that
  drives the sidebar, progress %, and PDF/preview ordering.
- **`lib/courseFileFactory.ts`** — blank-file factory + per-section
  "is this complete?" checks used for progress tracking.
- **`lib/store.ts`** — thin localStorage persistence layer (list / get /
  save / delete), namespaced under `cfp:`.
- **`hooks/useCourseFileStore.ts`** — `useCourseFileList()` for the
  dashboard and `useCourseFile(id)` for the editor/preview, with a
  600ms-debounced autosave and a `saveState` ("saving" / "saved") you can
  surface in the UI.
- **`lib/seed.ts`** — one fully-populated example course file, seeded on
  first load so the dashboard and preview aren't empty.
- **`lib/pdf.ts`** — walks the whole `CourseFile` in institutional order
  and produces a jsPDF document (cover page → Part I → II → III →
  sign-off).
- **`components/editor/sections/*`** — one form component per
  institutional section, all sharing the same `{ courseFile, update,
  saveState }` prop shape and wired together by
  `components/editor/sections/index.tsx`'s `SECTION_FORM_MAP`.
- **`components/editor/{RepeatableFieldList,TableBuilder,
  FileUploadField,CoPoPsoMatrixEditor}`** — the reusable primitives every
  section form is built from.

## Design system

Colors are defined as Tailwind theme tokens in `tailwind.config.ts`
(`blue.*` for the deep-navy anchor color, `brown.*` for the chestnut
accent) rather than hardcoded hex values — adjust them there if the
palette needs tuning. Poppins is loaded via `next/font/google` in
`app/layout.tsx` (700 for display, 400/500 available for body copy).

`components/ui/*` are hand-written, dependency-light primitives (button,
input, textarea, label, card, dialog, tabs, accordion, toast) in the
spirit of shadcn/ui, rather than pulling in Radix packages — this keeps
the dependency surface small. Swap in real shadcn/ui components later if
you want their exact accessibility internals.

## Notes on file uploads

Everything runs client-side with no backend, so "uploaded" files are
tracked as filename references (`FileRef`) rather than stored binary
content — this matches the brief's "browser localStorage, no backend
required" requirement. If you later add a backend, `FileRef` is a natural
place to add a real URL/storage key.

## What to polish next

- Swap the CSS grain texture / gradient mesh in `app/globals.css` for
  something more bespoke if you want a stronger signature look.
- Consider adding Lenis for buttery smooth-scroll (currently using the
  CSS `scroll-behavior: smooth` fallback mentioned in the brief).
- The PDF export uses jsPDF's built-in `times` font for a formal,
  printable feel; swap in an embedded serif font file if you want exact
  typographic control.
