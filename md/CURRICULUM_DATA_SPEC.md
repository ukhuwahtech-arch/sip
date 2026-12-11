# eRPH KPM — Curriculum Data, Presets, DSKP & RPT JSONs Specification

**Target Scope:** `src/data/curriculum/` (`types.ts`, `seedLoader.ts`, `dskp/sekolah-rendah/bm/*`, `rpt/sekolah-rendah/bm/*`, `rpt/sekolah-menengah/bm/*`, and `presets/*`), paired with `src/features/dashboard/helpers/rphCurriculumParser.ts` and its connected RPH/RPT modules[cite: 17, 18].

---

## 1. Full Curriculum Directory Tree (24 Files)

```text
src/data/curriculum/
├── seedLoader.ts
├── types.ts
├── dskp/
│   └── sekolah-rendah/
│       └── bm/
│           ├── sr-bm-year-1-dskp.json
│           ├── sr-bm-year-2-dskp.json
│           ├── sr-bm-year-3-dskp.json
│           ├── sr-bm-year-4-dskp.json
│           ├── sr-bm-year-5-dskp.json
│           └── sr-bm-year-6-dskp.json
├── presets/
│   ├── index.ts
│   ├── induksiPresets.ts
│   ├── pdpc-template.json
│   ├── perkembanganLangkah1Preset.ts
│   ├── perkembanganLangkah2Preset.ts
│   ├── perkembanganLangkah3Preset.ts
│   ├── perkembanganLangkah4Preset.ts
│   ├── penutupPresets.ts
│   └── refleksiPresets.ts
└── rpt/
    ├── sekolah-rendah/
    │   └── bm/
    │       ├── sr-bm-year-1.json
    │       ├── sr-bm-year-2.json
    │       ├── sr-bm-year-3.json
    │       ├── sr-bm-year-4.json
    │       ├── sr-bm-year-5.json
    │       └── sr-bm-year-6.json
    └── sekolah-menengah/
        └── bm/
            └── sm-bm-year-2.json
```[cite: 18]

> **Removed / Excluded Paths:** Do **not** reference or recreate `src/data/curriculum/rpt/sekolah-rendah/year-1.json`, `src/data/curriculum/rpt/sekolah-menengah/form-1.json`, or the single-file `pdpcActivityPresets.ts` (split into `perkembanganLangkah1Preset.ts` through `perkembanganLangkah4Preset.ts`)[cite: 18].

---

## 2. File-by-File Role & How Each File Connects

* **Core Types & Seed Loader (`types.ts` -> `seedLoader.ts` -> `dskp/**` & `rpt/**`)**
  * `types.ts`: Defines shared domain types for RPH drafts (`ErphDraft`), subjects (`subjek`), school levels/years/forms (`tahun`/`kelas`), weeks (`Minggu`), curriculum seed/DSKP/RPT records, and preset structures[cite: 17, 18].
  * `seedLoader.ts`: Imports types from `types.ts`, reads curriculum JSON files under `dskp/sekolah-rendah/bm/*`, `rpt/sekolah-rendah/bm/*`, and `rpt/sekolah-menengah/bm/*`, and filters records by `subjek`, `tahun`/`kelas`, and `minggu` to supply syllabus topics/units, `SK` / `SP` standards, and `OP` objectives without referencing removed RPT files[cite: 17, 18].
  * `dskp/sekolah-rendah/bm/sr-bm-year-1-dskp.json` through `sr-bm-year-6-dskp.json`: Primary school (Sekolah Rendah) Bahasa Melayu DSKP curriculum datasets for Years 1–6 consumed by `seedLoader.ts`[cite: 18].
  * `rpt/sekolah-rendah/bm/sr-bm-year-1.json` through `sr-bm-year-6.json`: Primary school (Sekolah Rendah) Bahasa Melayu RPT JSON datasets for Years 1–6 consumed by `seedLoader.ts`[cite: 18].
  * `rpt/sekolah-menengah/bm/sm-bm-year-2.json`: Secondary school (Sekolah Menengah) Bahasa Melayu RPT JSON dataset consumed by `seedLoader.ts`[cite: 18].
* **Presets & PdPc Template (`presets/*.ts` & `pdpc-template.json` -> `presets/index.ts`)**
  * `presets/induksiPresets.ts`: Preset options for *1. Induksi / Permulaan* (set-induction / warm-up starters)[cite: 18].
  * `presets/perkembanganLangkah1Preset.ts` through `presets/perkembanganLangkah4Preset.ts`: Four step-specific preset modules for *Langkah 1* through *Langkah 4* in *Perkembangan Aktiviti* (replacing the single `pdpcActivityPresets.ts`)[cite: 18].
  * `presets/penutupPresets.ts`: Preset options for *3. Penutup* (lesson closure/wrap-up statements)[cite: 18].
  * `presets/refleksiPresets.ts`: Preset options for *Refleksi* (post-lesson teacher reflection templates)[cite: 18].
  * `presets/pdpc-template.json`: Structured PdPc template data used alongside presets[cite: 18].
  * `presets/index.ts`: Central barrel and typed lookup entry point re-exporting preset collections and providing lookup helpers by RPH section (`induksi`, `perkembangan`, `penutup`, `refleksi`)[cite: 18].
* **Parser, Controller & RPH/RPT Consumers (`rphCurriculumParser.ts` <-> `useRphCurriculumController.ts` & RPH/RPT modules)**
  * `rphCurriculumParser.ts` (`src/features/dashboard/helpers/rphCurriculumParser.ts`): Handles week/text normalization, Roman sub-item parsing/formatting, `stripSpNumbering`, `formatObjectiveFromSp`, template placeholder resolution (`$$OP$$`/`$$op$$`, `$$tajuk$$`, `$$bahan$$`, `$$subject$$`), and BM curriculum JSON parsing (`parseBmCurriculumJson`, `SR_BM_YEAR_ENTRIES_MAP`, `isBmYearNumber`)[cite: 17].
  * `useRphCurriculumController.ts`: Coordinates curriculum selection, filtering, and draft state updates alongside `erphFormHelpers.ts`, `rptQueries.ts`, `rptActions.ts`, and `rptMergeHelpers.ts`[cite: 17].
  * RPH & RPT UI components (`RphLessonBodyRows.tsx`, `RphPerkembanganAktivitiSection.tsx`, `RphPresetPopover.tsx`, `ErphForm.tsx`, `RPMainContainer.tsx`, `RPWorkspaceTabs.tsx`, `RpmTabView.tsx`, `RptTabView.tsx`, `RptEditorView.tsx`): Consume presets via `presets/index.ts` and parsed/formatted fields via `useRphCurriculumController.ts` and `rphCurriculumParser.ts`[cite: 17, 18].

---

## 3. Error & Human-Mistake Handling

* **Human Mistakes**
  * Selecting an unmatched week (`Minggu`), subject (`subjek`), or year/form (`tahun`/`kelas`) returns safe empty or fallback results without crashing the RPH form or export flow[cite: 17].
  * Changing weeks or applying presets only fills empty target fields without overwriting manual edits already entered by the teacher[cite: 17].
  * Raw `SP` strings with leading numbering/codes (`1.2`, `1.1.1`, `HP ...`) or Roman sub-items stay normalized inside `rphCurriculumParser.ts` instead of duplicating string/regex cleanup in UI components[cite: 17].
* **System & Data Errors**
  * Never reference removed RPT JSONs (`rpt/sekolah-rendah/year-1.json`, `rpt/sekolah-menengah/form-1.json`) or mutate static JSON/preset data in place[cite: 17, 18].
  * Handle missing or malformed records explicitly with typed fallbacks—never empty `catch` blocks, silent skips, or type/lint bypasses[cite: 17].

---

## 4. Coding-Agent Rules (DO / DON'T)

* **DO**
  * Keep JSON schemas and TypeScript types strict (`strict: true`, `exactOptionalPropertyTypes: true`, `noUncheckedIndexedAccess: true`)[cite: 17].
  * Centralize SP numbering removal, objective formatting, Roman sub-item handling, and BM JSON parsing in `rphCurriculumParser.ts`[cite: 17].
  * Import step-specific presets (`perkembanganLangkah1Preset.ts`–`perkembanganLangkah4Preset.ts`) through `presets/index.ts` and keep static JSON/preset objects immutable[cite: 17, 18].
  * Route any rich HTML or external links through `SafeHtml` / `SafeLink` and run `lint` and `typecheck` after edits[cite: 17].
* **DON'T**
  * NEVER use `any`, `as any`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`, `eslint-disable`, or empty `catch` blocks[cite: 17].
  * NEVER use `localStorage`, `sessionStorage`, or `indexedDB`, or perform direct Supabase/DB calls outside `src/repositories/`[cite: 17].
  * NEVER reference removed files (`rpt/sekolah-rendah/year-1.json`, `rpt/sekolah-menengah/form-1.json`, `pdpcActivityPresets.ts`) or mutate static JSON/preset objects in place[cite: 17, 18].