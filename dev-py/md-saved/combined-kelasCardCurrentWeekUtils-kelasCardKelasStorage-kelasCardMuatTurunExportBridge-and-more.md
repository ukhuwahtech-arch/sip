# Combined Code Files

## Project Tree: `sip-main`

**Root Path:** `C:\Users\dxiau\sip-main`
**Total Files in Tree:** 201

```text
sip-main/
├── .clinerules/
│   └── file-creation-lock.md
├── dev-py/
│   ├── md-saved/
│   │   ├── combined-related-src-features-dashboard-components-shared-kelas-KelasCardRpmSection.md
│   │   ├── combined-related-src-features-dashboard-components-shared-kelas-KelasMainContainer.md
│   │   └── combined-related-src-features-dashboard-components-shared-rp-rph-form-RphForm.md
│   ├── combine_related_files.py
│   ├── find_related_files.py
│   ├── get_project_tree.py
│   ├── Supabase Snippet Untitled query.csv
│   ├── tree_and_related_files.py
│   └── tree_combine_files.py
├── md/
│   ├── APP_ROUTES_API_AND_SHARED_UI_SPEC.md
│   ├── AUTH_ARCHITECTURE_AND_RULES.md
│   ├── CURRICULUM_DATA_SPEC.md
│   ├── FEATURES_WORKFLOWS_SPEC.md
│   ├── MIDDLEWARE_AND_GUARD_SPEC.md
│   ├── NEU_THEME_SPEC.md
│   ├── REPOSITORIES_AND_SECURITY_SPEC.md
│   ├── RESPONSIVE_VIEW_SPEC.md
│   ├── ROOT_CONFIG_SPEC.md
│   └── tree-2.md
├── public/
│   ├── icons/
│   │   ├── aduan.svg
│   │   ├── arrow-down-up.svg
│   │   ├── circle-plus.svg
│   │   ├── circle-user.svg
│   │   ├── class.svg
│   │   ├── close.svg
│   │   ├── download.svg
│   │   ├── ellipsis-vertical.svg
│   │   ├── eye.svg
│   │   ├── jadual.svg
│   │   ├── languages.svg
│   │   ├── light-dark-theme.svg
│   │   ├── palette.svg
│   │   ├── power.svg
│   │   ├── printer.svg
│   │   ├── rp-icon.svg
│   │   ├── search.svg
│   │   ├── settings.svg
│   │   └── triangle-exclamation-point.svg
│   └── images/
│       ├── jata-kedah.png
│       └── jata-negara.png
├── src/
│   ├── actions/
│   │   └── getUserAction.ts
│   ├── app/
│   │   ├── (auth)/
│   │   │   ├── forgot-password/
│   │   │   │   └── page.tsx
│   │   │   ├── login/
│   │   │   │   └── page.tsx
│   │   │   ├── reset-password/
│   │   │   │   └── page.tsx
│   │   │   ├── signup/
│   │   │   │   └── page.tsx
│   │   │   └── verify-email/
│   │   │       └── page.tsx
│   │   ├── (dashboard)/
│   │   │   └── dashboard/
│   │   │       ├── layout.tsx
│   │   │       └── page.tsx
│   │   ├── (dev)/
│   │   │   └── styleguide/
│   │   │       ├── components/
│   │   │       │   ├── CalendarPickerShowcase.tsx
│   │   │       │   ├── ColorPaletteShowcase.tsx
│   │   │       │   ├── DropdownShowcase.tsx
│   │   │       │   ├── InputsAndPickersShowcase.tsx
│   │   │       │   ├── InteractiveControlsShowcase.tsx
│   │   │       │   ├── LayoutHierarchyShowcase.tsx
│   │   │       │   └── ThemeTokensShowcase.tsx
│   │   │       └── page.tsx
│   │   ├── auth/
│   │   │   └── callback/
│   │   │       └── route.ts
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   └── layout/
│   │       ├── AppMainContainer.tsx
│   │       ├── AppShell.tsx
│   │       ├── BotNavBar.tsx
│   │       ├── SettingsMenu.tsx
│   │       ├── SideNavBar.tsx
│   │       ├── SiteFooter.tsx
│   │       └── SiteHeader.tsx
│   ├── data/
│   │   └── curriculum/
│   │       ├── presets/
│   │       │   ├── index.ts
│   │       │   ├── induksiPresets.ts
│   │       │   ├── pdpc-template.json
│   │       │   ├── pdpcActivityPresets.ts
│   │       │   ├── penutupPresets.ts
│   │       │   └── refleksiPresets.ts
│   │       ├── rpt/
│   │       │   ├── sekolah-menengah/
│   │       │   │   └── bm/
│   │       │   │       └── sm-bm-year-2.json
│   │       │   └── sekolah-rendah/
│   │       │       └── bm/
│   │       │           ├── sr-bm-year-1.json
│   │       │           ├── sr-bm-year-2.json
│   │       │           ├── sr-bm-year-3.json
│   │       │           ├── sr-bm-year-4.json
│   │       │           ├── sr-bm-year-5.json
│   │       │           └── sr-bm-year-6.json
│   │       ├── seedLoader.ts
│   │       └── types.ts
│   ├── features/
│   │   ├── authentication/
│   │   │   ├── actions/
│   │   │   │   ├── authenticationOAuthActions.ts
│   │   │   │   ├── authenticationPasswordActions.ts
│   │   │   │   ├── authenticationSessionActions.ts
│   │   │   │   ├── authenticationVerificationActions.ts
│   │   │   │   └── resendVerificationEmail.ts
│   │   │   ├── components/
│   │   │   │   ├── AccountNotFoundRefreshRedirect.tsx
│   │   │   │   ├── DashboardAuthGuard.tsx
│   │   │   │   ├── ForgotPasswordForm.tsx
│   │   │   │   ├── LoginForm.tsx
│   │   │   │   ├── LogoutButton.tsx
│   │   │   │   ├── ResendVerificationButton.tsx
│   │   │   │   ├── ResendVerifyButton.tsx
│   │   │   │   ├── ResetPasswordForm.tsx
│   │   │   │   ├── SignupForm.tsx
│   │   │   │   └── VerifyEmailBox.tsx
│   │   │   ├── helpers/
│   │   │   │   ├── authenticationErrors.ts
│   │   │   │   ├── authenticationMaskEmail.ts
│   │   │   │   ├── authenticationRedirect.ts
│   │   │   │   └── authenticationTokens.ts
│   │   │   ├── authenticationTypes.ts
│   │   │   └── index.ts
│   │   └── dashboard/
│   │       ├── actions/
│   │       │   └── teacherDashboardActions.ts
│   │       └── components/
│   │           ├── shared/
│   │           │   ├── jadual/
│   │           │   │   ├── JadualCard.tsx
│   │           │   │   ├── JadualKeseluruhan.tsx
│   │           │   │   └── JadualMainContainer.tsx
│   │           │   ├── kelas/
│   │           │   │   ├── helpers/
│   │           │   │   │   ├── kelasCardCurrentWeekUtils.ts
│   │           │   │   │   ├── kelasCardKelasStorage.ts
│   │           │   │   │   ├── kelasCardMuatTurunExportBridge.ts
│   │           │   │   │   ├── kelasCardRptProgressStorage.ts
│   │           │   │   │   └── kelasCardRptResolver.ts
│   │           │   │   ├── CreateClassCard.tsx
│   │           │   │   ├── CreateClassColorPick.tsx
│   │           │   │   ├── CreateClassJadual.tsx
│   │           │   │   ├── JadualSubjek.tsx
│   │           │   │   ├── KelasCard.tsx
│   │           │   │   ├── KelasCardEdit.tsx
│   │           │   │   ├── KelasCardMuridSection.tsx
│   │           │   │   ├── KelasCardRpmSection.tsx
│   │           │   │   ├── KelasMainContainer.tsx
│   │           │   │   └── kelasStorage.ts
│   │           │   ├── murid/
│   │           │   │   ├── MuridCard.tsx
│   │           │   │   ├── MuridMainContainer.tsx
│   │           │   │   └── MuridTable.tsx
│   │           │   └── rp/
│   │           │       ├── dskp/
│   │           │       │   ├── bm/
│   │           │       │   │   ├── bm_tahun1_dskp.json
│   │           │       │   │   ├── bm_tahun2_dskp.json
│   │           │       │   │   ├── bm_tahun3_dskp.json
│   │           │       │   │   ├── bm_tahun4_dskp.json
│   │           │       │   │   ├── bm_tahun5_dskp.json
│   │           │       │   │   └── bm_tahun6_dskp.json
│   │           │       │   └── DskpMainContainer.tsx
│   │           │       ├── element/
│   │           │       │   ├── ElementMainContainer.tsx
│   │           │       │   ├── emk-all-elements.json
│   │           │       │   ├── kbat-all-methods.json
│   │           │       │   └── pak21-all-activities.json
│   │           │       ├── rph/
│   │           │       │   ├── form/
│   │           │       │   │   ├── bot-helper/
│   │           │       │   │   │   ├── rphBotFields.ts
│   │           │       │   │   │   ├── rphBotPull.ts
│   │           │       │   │   │   ├── rphBotSchema.ts
│   │           │       │   │   │   └── useRphBotTable.ts
│   │           │       │   │   ├── mid-helper/
│   │           │       │   │   │   ├── rphMidFields.ts
│   │           │       │   │   │   ├── rphMidPull.ts
│   │           │       │   │   │   ├── rphMidSchema.ts
│   │           │       │   │   │   └── useRphMidTable.ts
│   │           │       │   │   ├── top-helper/
│   │           │       │   │   │   ├── rphTopFields.ts
│   │           │       │   │   │   ├── rphTopPull.ts
│   │           │       │   │   │   ├── rphTopSchema.ts
│   │           │       │   │   │   ├── rphTopSupabasePull.ts
│   │           │       │   │   │   └── useRphTopTable.ts
│   │           │       │   │   ├── RphForm.tsx
│   │           │       │   │   ├── RphFormDelete.tsx
│   │           │       │   │   ├── RphFormExport.tsx
│   │           │       │   │   ├── RphFormExportDocx.tsx
│   │           │       │   │   ├── RphFormExportPdf.tsx
│   │           │       │   │   ├── RphFormFooter.tsx
│   │           │       │   │   ├── RphFormHeader.tsx
│   │           │       │   │   ├── RphFormMainContain.tsx
│   │           │       │   │   └── rphWeekCalendar.ts
│   │           │       │   └── RphMainContainer.tsx
│   │           │       ├── rpm/
│   │           │       │   └── RpmMainContainer.tsx
│   │           │       ├── rpt/
│   │           │       │   └── RptMainContainer.tsx
│   │           │       └── RpMainContainer.tsx
│   │           ├── teacher/
│   │           │   └── TeacherDashboard.tsx
│   │           └── ui/
│   │               └── PaletteUi.tsx
│   ├── lib/
│   │   ├── authz/
│   │   │   ├── permissions.ts
│   │   │   └── roles.ts
│   │   ├── mail/
│   │   │   └── resend.ts
│   │   ├── security/
│   │   │   ├── argonHash.ts
│   │   │   ├── createProtectedAction.ts
│   │   │   ├── cryptoOtp.ts
│   │   │   ├── errorNormalization.ts
│   │   │   ├── rateLimit.ts
│   │   │   └── secureQuery.ts
│   │   ├── supabase/
│   │   │   ├── client.ts
│   │   │   ├── jadualRepository.ts
│   │   │   ├── kelasRepository.ts
│   │   │   ├── queryLimits.ts
│   │   │   ├── server.ts
│   │   │   └── types.ts
│   │   └── env.ts
│   ├── repositories/
│   │   ├── interfaces.ts
│   │   ├── supabaseRptRepository.ts
│   │   └── supabaseUserRepository.ts
│   ├── types/
│   │   └── css.d.ts
│   └── middleware.ts
├── .env.example
├── .env.local
├── .gitattributes
├── .gitignore
├── .npmrc
├── eslint.config.mjs
├── next-env.d.ts
├── package-lock.json
├── package.json
├── pnpm-lock.yaml
├── pnpm-workspace.yaml
├── postcss.config.js
├── tailwind.config.js
├── tsconfig.json
└── tsconfig.tsbuildinfo
```

---

**Total Combined Files:** 15

## Included Files

1. `src/features/dashboard/components/shared/kelas/helpers/kelasCardCurrentWeekUtils.ts` (`C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\helpers\kelasCardCurrentWeekUtils.ts`)
2. `src/features/dashboard/components/shared/kelas/helpers/kelasCardKelasStorage.ts` (`C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\helpers\kelasCardKelasStorage.ts`)
3. `src/features/dashboard/components/shared/kelas/helpers/kelasCardMuatTurunExportBridge.ts` (`C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\helpers\kelasCardMuatTurunExportBridge.ts`)
4. `src/features/dashboard/components/shared/kelas/helpers/kelasCardRptProgressStorage.ts` (`C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\helpers\kelasCardRptProgressStorage.ts`)
5. `src/features/dashboard/components/shared/kelas/helpers/kelasCardRptResolver.ts` (`C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\helpers\kelasCardRptResolver.ts`)
6. `src/features/dashboard/components/shared/kelas/CreateClassCard.tsx` (`C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\CreateClassCard.tsx`)
7. `src/features/dashboard/components/shared/kelas/CreateClassColorPick.tsx` (`C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\CreateClassColorPick.tsx`)
8. `src/features/dashboard/components/shared/kelas/CreateClassJadual.tsx` (`C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\CreateClassJadual.tsx`)
9. `src/features/dashboard/components/shared/kelas/JadualSubjek.tsx` (`C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\JadualSubjek.tsx`)
10. `src/features/dashboard/components/shared/kelas/KelasCard.tsx` (`C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\KelasCard.tsx`)
11. `src/features/dashboard/components/shared/kelas/KelasCardEdit.tsx` (`C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\KelasCardEdit.tsx`)
12. `src/features/dashboard/components/shared/kelas/KelasCardMuridSection.tsx` (`C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\KelasCardMuridSection.tsx`)
13. `src/features/dashboard/components/shared/kelas/KelasCardRpmSection.tsx` (`C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\KelasCardRpmSection.tsx`)
14. `src/features/dashboard/components/shared/kelas/KelasMainContainer.tsx` (`C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\KelasMainContainer.tsx`)
15. `src/features/dashboard/components/shared/kelas/kelasStorage.ts` (`C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\kelasStorage.ts`)

---

## 1. `src/features/dashboard/components/shared/kelas/helpers/kelasCardCurrentWeekUtils.ts`

**File Path:** `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\helpers\kelasCardCurrentWeekUtils.ts`

```ts
// src/features/dashboard/components/shared/kelas/helpers/kelasCardCurrentWeekUtils.ts

export const DEFAULT_TOTAL_SCHOOL_WEEKS = 42;

/**
 * Resolves the ISO-style week number (1..53) for a given date.
 * Defaults to today's date (`new Date()`).
 */
export function getIsoWeekNumber(date: Date = new Date()): number {
  const target = new Date(
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()),
  );
  const dayNumber = target.getUTCDay() || 7;
  target.setUTCDate(target.getUTCDate() + 4 - dayNumber);
  const yearStart = new Date(Date.UTC(target.getUTCFullYear(), 0, 1));
  const diffDays = Math.floor(
    (target.getTime() - yearStart.getTime()) / 86_400_000,
  );
  return Math.ceil((diffDays + 1) / 7);
}

/**
 * Resolves the current academic week number (clamped to 1..maxWeeks)
 * based on today's date (or an optional reference school start date).
 */
export function getCurrentSchoolWeekNumber(
  date: Date = new Date(),
  schoolStartDate?: Date,
  maxWeeks: number = DEFAULT_TOTAL_SCHOOL_WEEKS,
): number {
  if (schoolStartDate instanceof Date && !Number.isNaN(schoolStartDate.getTime())) {
    const startUtc = Date.UTC(
      schoolStartDate.getFullYear(),
      schoolStartDate.getMonth(),
      schoolStartDate.getDate(),
    );
    const currentUtc = Date.UTC(
      date.getFullYear(),
      date.getMonth(),
      date.getDate(),
    );
    const diffWeeks = Math.floor((currentUtc - startUtc) / (7 * 86_400_000)) + 1;
    return Math.min(Math.max(diffWeeks, 1), maxWeeks);
  }

  const isoWeek = getIsoWeekNumber(date);
  return Math.min(Math.max(isoWeek, 1), maxWeeks);
}

/**
 * Extracts a numeric week index from strings like "Minggu 12", "M12", or "12".
 */
export function parseWeekNumber(weekValue: string | number): number | null {
  if (typeof weekValue === 'number') {
    return Number.isFinite(weekValue) && weekValue > 0
      ? Math.floor(weekValue)
      : null;
  }

  const trimmed = weekValue.trim();
  if (!trimmed) {
    return null;
  }

  const match = trimmed.match(/\d+/);
  if (!match?.[0]) {
    return null;
  }

  const parsed = Number.parseInt(match[0], 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
}

/**
 * Formats a week number or raw label into canonical "Minggu X" format.
 */
export function formatMingguLabel(weekValue: string | number): string {
  const num = parseWeekNumber(weekValue);
  if (num !== null) {
    return `Minggu ${num}`;
  }
  const raw = String(weekValue).trim();
  return raw || 'Minggu 1';
}

/**
 * Compares two week representations (e.g. "Minggu 5" vs 5 vs "M5") for equality.
 */
export function isSameWeek(
  a: string | number,
  b: string | number,
): boolean {
  const numA = parseWeekNumber(a);
  const numB = parseWeekNumber(b);
  if (numA !== null && numB !== null) {
    return numA === numB;
  }
  return (
    String(a).trim().toLowerCase() === String(b).trim().toLowerCase()
  );
}
```

## 2. `src/features/dashboard/components/shared/kelas/helpers/kelasCardKelasStorage.ts`

**File Path:** `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\helpers\kelasCardKelasStorage.ts`

```ts
// src/features/dashboard/components/shared/kelas/helpers/kelasCardKelasStorage.ts
import type { KelasCardData } from '../KelasCard';

export const KELAS_STORAGE_KEY = 'erph:kelas:list:v1';

export function loadKelasFromStorage(
  fallback: readonly KelasCardData[] = [],
): KelasCardData[] {
  if (typeof window === 'undefined') {
    return [...fallback];
  }
  try {
    const raw = window.localStorage.getItem(KELAS_STORAGE_KEY);
    if (!raw) {
      return [...fallback];
    }
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [...fallback];
    }
    return parsed as KelasCardData[];
  } catch {
    return [...fallback];
  }
}

export function saveKelasToStorage(list: readonly KelasCardData[]): void {
  if (typeof window === 'undefined') {
    return;
  }
  try {
    window.localStorage.setItem(KELAS_STORAGE_KEY, JSON.stringify(list));
  } catch {
    // Ignore storage quota or private mode errors cleanly
  }
}
```

## 3. `src/features/dashboard/components/shared/kelas/helpers/kelasCardMuatTurunExportBridge.ts`

**File Path:** `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\helpers\kelasCardMuatTurunExportBridge.ts`

```ts
// src/features/dashboard/components/shared/kelas/helpers/kelasCardMuatTurunExportBridge.ts
import {
  markRptItemsDone,
  type RptClassScope,
  type RptDownloadChannel,
  type RptProgressStoreMap,
} from './kelasCardRptProgressStorage';

export interface MuatTurunSyncPayload extends RptClassScope {
  /**
   * Specific RP / RPT row IDs included in the downloaded PDF or DOCX.
   * Example: if a week has 5 rows and the user downloads 3 of them,
   * pass those 3 row IDs so only those 3 get the done icon.
   */
  downloadedItemIds: readonly string[];
  channel: RptDownloadChannel;
}

/**
 * Call this inside `RpmMainContainer` / `Muat Turun` right after a PDF or DOCX
 * download succeeds so `KelasCard`, `RPM`, and `RPT` sync immediately.
 */
export function syncMuatTurunDownloadProgress(
  payload: MuatTurunSyncPayload,
): RptProgressStoreMap {
  const validIds = payload.downloadedItemIds
    .map((id) => id.trim())
    .filter(Boolean);

  if (validIds.length === 0) {
    return {};
  }

  return markRptItemsDone(
    {
      tahun: payload.tahun,
      namaKelas: payload.namaKelas,
      subjek: payload.subjek,
      minggu: payload.minggu,
    },
    validIds,
    payload.channel,
  );
}
```

## 4. `src/features/dashboard/components/shared/kelas/helpers/kelasCardRptProgressStorage.ts`

**File Path:** `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\helpers\kelasCardRptProgressStorage.ts`

```ts
// src/features/dashboard/components/shared/kelas/helpers/kelasCardRptProgressStorage.ts
import { formatMingguLabel } from './kelasCardCurrentWeekUtils';

export type RptDownloadChannel = 'pdf' | 'docx' | 'ui';
export type RptStatusValue = 'Progress' | 'Done';

export interface RptItemProgressRecord {
  scopeKey: string;
  tahun: string;
  namaKelas: string;
  subjek: string;
  minggu: string;
  itemId: string;
  done: boolean;
  status: RptStatusValue;
  channel: RptDownloadChannel;
  updatedAt: string;
}

export interface RptClassScope {
  tahun: string | number;
  namaKelas: string;
  subjek: string;
  minggu: string | number;
}

export type RptProgressStoreMap = Record<string, RptItemProgressRecord>;

export const RPT_PROGRESS_STORAGE_KEY = 'erph:rpt:progress:v1';
export const RPT_PROGRESS_UPDATED_EVENT = 'erph:rpt-progress:updated';
export const RPT_STATUS_SYNC_EVENT = 'sip:rpm-sync';

function normalizeToken(value: string | number): string {
  return String(value ?? '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ');
}

function normalizeTahunToken(tahun: string | number): string {
  const raw = normalizeToken(tahun);
  const digits = raw.match(/\d+/)?.[0];
  return digits ? `tahun ${digits}` : raw;
}

function extractWeekToken(minggu: string | number): string {
  const formatted = formatMingguLabel(minggu);
  const digits = formatted.match(/\d+/)?.[0];
  return digits ? `minggu ${digits}` : normalizeToken(formatted);
}

export function buildRptClassPrefix(
  tahun: string | number,
  namaKelas: string,
  subjek: string,
): string {
  return [
    normalizeTahunToken(tahun),
    normalizeToken(namaKelas),
    normalizeToken(subjek),
  ].join('::');
}

export function buildRptItemScopeKey(
  scope: RptClassScope,
  itemId: string,
): string {
  const classPrefix = buildRptClassPrefix(
    scope.tahun,
    scope.namaKelas,
    scope.subjek,
  );
  const mingguToken = extractWeekToken(scope.minggu);
  const itemToken = normalizeToken(itemId);
  return `${classPrefix}::${mingguToken}::${itemToken}`;
}

export function loadRptProgressMap(): RptProgressStoreMap {
  if (typeof window === 'undefined') {
    return {};
  }
  try {
    const raw = window.localStorage.getItem(RPT_PROGRESS_STORAGE_KEY);
    if (!raw) {
      return {};
    }
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return {};
    }
    return parsed as RptProgressStoreMap;
  } catch {
    return {};
  }
}

export function saveRptProgressMap(map: RptProgressStoreMap): void {
  if (typeof window === 'undefined') {
    return;
  }
  try {
    window.localStorage.setItem(RPT_PROGRESS_STORAGE_KEY, JSON.stringify(map));
    window.dispatchEvent(new Event(RPT_PROGRESS_UPDATED_EVENT));
    window.dispatchEvent(new Event(RPT_STATUS_SYNC_EVENT));
  } catch {
    // Ignore storage quota or private mode errors cleanly
  }
}

export function getRptItemStatus(
  scope: RptClassScope,
  itemId: string,
  progressMap?: RptProgressStoreMap,
): RptStatusValue | undefined {
  const map = progressMap ?? loadRptProgressMap();
  const key = buildRptItemScopeKey(scope, itemId);
  const record = map[key];
  if (record) {
    return record.done || record.status === 'Done' ? 'Done' : 'Progress';
  }

  const targetItem = normalizeToken(itemId);
  const targetWeek = extractWeekToken(scope.minggu);
  const targetPrefix = buildRptClassPrefix(
    scope.tahun,
    scope.namaKelas,
    scope.subjek,
  );

  for (const entry of Object.values(map)) {
    if (!entry || typeof entry !== 'object') {
      continue;
    }
    const entryItem = normalizeToken(entry.itemId ?? '');
    if (entryItem !== targetItem) {
      continue;
    }
    const entryWeek = extractWeekToken(entry.minggu ?? '');
    if (targetWeek && entryWeek && targetWeek !== entryWeek) {
      continue;
    }
    const entryPrefix = buildRptClassPrefix(
      entry.tahun ?? '',
      entry.namaKelas ?? '',
      entry.subjek ?? '',
    );
    const sameClass =
      !normalizeToken(scope.namaKelas) ||
      !normalizeToken(entry.namaKelas) ||
      entryPrefix === targetPrefix;
    if (sameClass) {
      return entry.done || entry.status === 'Done' ? 'Done' : 'Progress';
    }
  }

  return undefined;
}

export function isRptItemDone(
  scope: RptClassScope,
  itemId: string,
  progressMap?: RptProgressStoreMap,
): boolean {
  return getRptItemStatus(scope, itemId, progressMap) === 'Done';
}

export function setRptItemStatus(
  scope: RptClassScope,
  itemId: string,
  nextStatus: RptStatusValue,
  channel: RptDownloadChannel = 'ui',
): RptProgressStoreMap {
  const cleanId = itemId.trim();
  if (!cleanId) {
    return loadRptProgressMap();
  }

  const current = loadRptProgressMap();
  const next: RptProgressStoreMap = { ...current };
  const key = buildRptItemScopeKey(scope, cleanId);
  const isDone = nextStatus === 'Done';

  next[key] = {
    scopeKey: key,
    tahun: normalizeTahunToken(scope.tahun),
    namaKelas: scope.namaKelas.trim(),
    subjek: scope.subjek.trim(),
    minggu: formatMingguLabel(scope.minggu),
    itemId: cleanId,
    done: isDone,
    status: nextStatus,
    channel,
    updatedAt: new Date().toISOString(),
  };

  saveRptProgressMap(next);
  return next;
}

export function markRptItemsDone(
  scope: RptClassScope,
  itemIds: readonly string[],
  channel: RptDownloadChannel,
): RptProgressStoreMap {
  const current = loadRptProgressMap();
  const next: RptProgressStoreMap = { ...current };
  const nowIso = new Date().toISOString();
  const normalizedMinggu = formatMingguLabel(scope.minggu);

  for (const rawId of itemIds) {
    const itemId = rawId.trim();
    if (!itemId) {
      continue;
    }
    const key = buildRptItemScopeKey(scope, itemId);
    next[key] = {
      scopeKey: key,
      tahun: normalizeTahunToken(scope.tahun),
      namaKelas: scope.namaKelas.trim(),
      subjek: scope.subjek.trim(),
      minggu: normalizedMinggu,
      itemId,
      done: true,
      status: 'Done',
      channel,
      updatedAt: nowIso,
    };
  }

  saveRptProgressMap(next);
  return next;
}

export function toggleRptItemDone(
  scope: RptClassScope,
  itemId: string,
  channel: RptDownloadChannel = 'pdf',
): RptProgressStoreMap {
  const currentlyDone = isRptItemDone(scope, itemId);
  return setRptItemStatus(
    scope,
    itemId,
    currentlyDone ? 'Progress' : 'Done',
    channel,
  );
}
```

## 5. `src/features/dashboard/components/shared/kelas/helpers/kelasCardRptResolver.ts`

**File Path:** `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\helpers\kelasCardRptResolver.ts`

```ts
// src/features/dashboard/components/shared/kelas/helpers/kelasCardRptResolver.ts
import { loadDefaultRptDatasets } from '@/data/curriculum/seedLoader';
import type { KelasRpmEntry } from '../KelasCard';
import {
  formatMingguLabel,
  isSameWeek,
  parseWeekNumber,
} from './kelasCardCurrentWeekUtils';

export interface RawRptSourceItem {
  id?: string | undefined;
  rptId?: string | undefined;
  minggu?: string | number | undefined;
  week?: string | number | undefined;
  m?: string | number | undefined;
  tema?: string | undefined;
  theme?: string | undefined;
  tajuk?: string | undefined;
  tajukAktiviti?: string | undefined;
  tajuk_aktiviti?: string | undefined;
  aktiviti?: string | undefined;
  topic?: string | undefined;
  title?: string | undefined;
  unit?: string | undefined;
  standardKandungan?: string | undefined;
  standard_kandungan?: string | undefined;
  contentStandard?: string | undefined;
  sk?: string | undefined;
  standardPembelajaran?: string | undefined;
  standard_pembelajaran?: string | undefined;
  learningStandard?: string | undefined;
  sp?: string | undefined;
  rujukan?: string | undefined;
  reference?: string | undefined;
  fokus?: string | undefined;
  kemahiran?: string | undefined;
  status?: string | undefined;
  tahun?: string | number | undefined;
  tingkatan?: string | number | undefined;
  cohortLabel?: string | undefined;
  year?: string | number | undefined;
  subjek?: string | undefined;
  subject?: string | undefined;
  items?: readonly RawRptSourceItem[] | undefined;
  entries?: readonly RawRptSourceItem[] | undefined;
  weeks?: readonly RawRptSourceItem[] | undefined;
}

interface InheritedRptContext {
  tahun?: string | number | undefined;
  subjek?: string | undefined;
  minggu?: string | number | undefined;
  rptId?: string | undefined;
}

function toSafeString(value: unknown): string {
  if (
    typeof value === 'string' ||
    typeof value === 'number' ||
    typeof value === 'boolean'
  ) {
    return String(value);
  }
  return '';
}

function normalizeText(value: unknown): string {
  return toSafeString(value)
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ');
}

function extractTahunNumber(item: RawRptSourceItem): string {
  const raw =
    item.tahun ?? item.tingkatan ?? item.cohortLabel ?? item.year;
  const digits = toSafeString(raw).match(/\d+/)?.[0];
  return digits ? digits : normalizeText(raw);
}

function normalizeSubjekName(subjek: string | undefined): string {
  const raw = normalizeText(subjek);
  if (!raw) return '';
  if (raw === 'bm' || raw.includes('bahasa melayu')) return 'bahasa melayu';
  if (
    raw === 'bi' ||
    raw.includes('bahasa inggeris') ||
    raw.includes('english')
  ) {
    return 'bahasa inggeris';
  }
  if (raw === 'mat' || raw === 'mt' || raw.includes('matematik')) {
    return 'matematik';
  }
  if (raw === 'sn' || raw.includes('sains')) return 'sains';
  if (raw === 'sej' || raw === 'sj' || raw.includes('sejarah')) {
    return 'sejarah';
  }
  return raw;
}

function loadSeededRptRows(): RawRptSourceItem[] {
  try {
    const datasets = loadDefaultRptDatasets();
    const rows: RawRptSourceItem[] = [];

    for (const dataset of datasets) {
      const datasetRptId = `${dataset.level}:${dataset.subject}:${dataset.cohortLabel}`
        .toLowerCase()
        .replace(/\s+/g, '-');

      dataset.items.forEach((unit, idx) => {
        rows.push({
          id: `${datasetRptId}-w${unit.week}-${idx + 1}`,
          rptId: datasetRptId,
          week: unit.week,
          theme: unit.theme,
          topic: unit.topic,
          contentStandard: unit.contentStandard,
          learningStandard: unit.learningStandard,
          cohortLabel: dataset.cohortLabel,
          subject: dataset.subject,
        });
      });
    }

    return rows;
  } catch {
    return [];
  }
}

/**
 * Flattens nested RPT JSON structures (e.g. week wrappers with `items` / `entries`)
 * into flat row items while preserving week/tahun/subjek/rptId context.
 */
function flattenRptJsonRecords(
  records: readonly RawRptSourceItem[],
  inherited: InheritedRptContext = {},
): RawRptSourceItem[] {
  const output: RawRptSourceItem[] = [];

  for (const record of records) {
    if (!record || typeof record !== 'object') continue;

    const nextTahun =
      record.tahun ??
      record.tingkatan ??
      record.cohortLabel ??
      record.year ??
      inherited.tahun;
    const nextSubjek = record.subjek ?? record.subject ?? inherited.subjek;
    const nextMinggu =
      record.minggu ?? record.week ?? record.m ?? inherited.minggu;
    const nextRptId = record.rptId ?? inherited.rptId;

    const nextContext: InheritedRptContext = {
      tahun: nextTahun,
      subjek: nextSubjek,
      minggu: nextMinggu,
      rptId: nextRptId,
    };

    const nestedList =
      record.items ?? record.entries ?? record.weeks ?? undefined;

    if (Array.isArray(nestedList) && nestedList.length > 0) {
      const childRows = flattenRptJsonRecords(nestedList, nextContext);
      output.push(...childRows);
    } else {
      output.push({
        ...record,
        ...(nextTahun !== undefined && record.tahun === undefined
          ? { tahun: nextTahun }
          : {}),
        ...(nextSubjek !== undefined && record.subjek === undefined
          ? { subjek: nextSubjek }
          : {}),
        ...(nextMinggu !== undefined && record.minggu === undefined
          ? { minggu: nextMinggu }
          : {}),
        ...(nextRptId !== undefined && record.rptId === undefined
          ? { rptId: nextRptId }
          : {}),
      });
    }
  }

  return output;
}

/**
 * Loads RPT items from explicit props, browser storage cache, or default
 * curriculum datasets.
 */
export function loadExternalRptItems(
  explicitItems?: readonly RawRptSourceItem[],
): RawRptSourceItem[] {
  if (Array.isArray(explicitItems) && explicitItems.length > 0) {
    return flattenRptJsonRecords(explicitItems);
  }

  if (typeof window !== 'undefined') {
    const candidateKeys = [
      'erph:rpt:items:v1',
      'erph:rpt:data:v1',
      'erph_rpt_items',
    ];

    for (const key of candidateKeys) {
      try {
        const raw = window.localStorage.getItem(key);
        if (!raw) continue;
        const parsed: unknown = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          const flattened = flattenRptJsonRecords(parsed as RawRptSourceItem[]);
          if (flattened.length > 0) return flattened;
        }
        if (parsed && typeof parsed === 'object') {
          const record = parsed as RawRptSourceItem;
          const nested = record.items ?? record.entries ?? record.weeks;
          if (Array.isArray(nested)) {
            const flattened = flattenRptJsonRecords(nested);
            if (flattened.length > 0) return flattened;
          }
        }
      } catch {
        // Ignore malformed storage entries
      }
    }
  }

  return loadSeededRptRows();
}

function mapRawRptToRpmEntry(
  item: RawRptSourceItem,
  fallbackMinggu: string,
  index: number,
  rptId?: string,
): KelasRpmEntry {
  const weekSource = item.minggu ?? item.week ?? item.m ?? fallbackMinggu;
  const mingguLabel = formatMingguLabel(weekSource);
  const weekNum = parseWeekNumber(mingguLabel) ?? 1;

  const tema = item.tema?.trim() || item.theme?.trim() || undefined;
  const tajuk =
    item.tajuk?.trim() ||
    item.tajukAktiviti?.trim() ||
    item.tajuk_aktiviti?.trim() ||
    item.aktiviti?.trim() ||
    item.topic?.trim() ||
    item.title?.trim() ||
    item.unit?.trim() ||
    `Unit ${index + 1}`;

  const standardKandungan =
    item.standardKandungan?.trim() ||
    item.standard_kandungan?.trim() ||
    item.contentStandard?.trim() ||
    item.sk?.trim() ||
    undefined;

  const standardPembelajaran =
    item.standardPembelajaran?.trim() ||
    item.standard_pembelajaran?.trim() ||
    item.learningStandard?.trim() ||
    item.sp?.trim() ||
    undefined;

  const rujukan = item.rujukan?.trim() || item.reference?.trim() || undefined;

  const fokus =
    item.fokus?.trim() ||
    item.kemahiran?.trim() ||
    standardPembelajaran ||
    standardKandungan ||
    `Pengajaran & pembelajaran ${mingguLabel}`;

  const resolvedRptId = item.rptId?.trim() || rptId?.trim() || undefined;
  const id = item.id?.trim() || `rpt-w${weekNum}-row-${index + 1}`;

  return {
    id,
    ...(resolvedRptId ? { rptId: resolvedRptId } : {}),
    minggu: mingguLabel,
    ...(tema ? { tema } : {}),
    tajuk,
    ...(standardKandungan ? { standardKandungan } : {}),
    ...(standardPembelajaran ? { standardPembelajaran } : {}),
    ...(rujukan ? { rujukan } : {}),
    fokus,
    ...(item.status ? { status: item.status } : {}),
  };
}

function deduplicateRpmEntries(entries: readonly KelasRpmEntry[]): KelasRpmEntry[] {
  const seenContentKeys = new Set<string>();
  const seenIds = new Set<string>();
  const unique: KelasRpmEntry[] = [];

  for (const entry of entries) {
    const contentKey = [
      normalizeText(formatMingguLabel(entry.minggu)),
      normalizeText(entry.tema ?? ''),
      normalizeText(entry.tajuk),
      normalizeText(entry.standardKandungan ?? ''),
      normalizeText(entry.standardPembelajaran ?? entry.fokus ?? ''),
      normalizeText(entry.rujukan ?? ''),
    ].join('||');

    if (seenContentKeys.has(contentKey)) {
      continue;
    }
    seenContentKeys.add(contentKey);

    let uniqueId = entry.id;
    if (!uniqueId || seenIds.has(uniqueId)) {
      let suffix = 2;
      const baseId = uniqueId || 'rpm-row';
      while (seenIds.has(`${baseId}-${suffix}`)) {
        suffix += 1;
      }
      uniqueId = `${baseId}-${suffix}`;
    }
    seenIds.add(uniqueId);

    unique.push({
      ...entry,
      id: uniqueId,
    });
  }

  return unique;
}

/**
 * Resolves real RPT rows matching `rptId` (when present), `tahun`, `subjek`,
 * and `selectedWeek` (or all weeks when `isAllWeeks` is true).
 */
export function resolveKelasRpmEntriesForWeek(params: {
  rptId?: string;
  tahun: string | number;
  subjek: string;
  selectedWeek: string;
  isAllWeeks: boolean;
  kelasRpmEntries?: readonly KelasRpmEntry[];
  externalRptItems?: readonly RawRptSourceItem[];
}): KelasRpmEntry[] {
  const {
    rptId,
    tahun,
    subjek,
    selectedWeek,
    isAllWeeks,
    kelasRpmEntries = [],
    externalRptItems,
  } = params;

  const normalizedRptId = normalizeText(rptId);
  const targetTahun =
    toSafeString(tahun).match(/\d+/)?.[0] ?? normalizeText(tahun);
  const targetSubjek = normalizeSubjekName(subjek);

  if (kelasRpmEntries.length > 0) {
    const scopedEntries = kelasRpmEntries.filter((entry) => {
      if (normalizedRptId && entry.rptId) {
        return normalizeText(entry.rptId) === normalizedRptId;
      }
      return true;
    });

    const filtered = isAllWeeks
      ? [...scopedEntries]
      : scopedEntries.filter((entry) =>
          isSameWeek(entry.minggu, selectedWeek),
        );

    return deduplicateRpmEntries(filtered).sort((a, b) => {
      const wA = parseWeekNumber(a.minggu) ?? Number.MAX_SAFE_INTEGER;
      const wB = parseWeekNumber(b.minggu) ?? Number.MAX_SAFE_INTEGER;
      return wA - wB;
    });
  }

  const allRptRows = loadExternalRptItems(externalRptItems);

  const matchingRpt = allRptRows
    .filter((item) => {
      const itemRptId = normalizeText(item.rptId);
      if (normalizedRptId) {
        if (itemRptId) {
          return itemRptId === normalizedRptId;
        }
        return false;
      }

      const itemTahun = extractTahunNumber(item);
      const itemSubjek = normalizeSubjekName(item.subjek ?? item.subject);

      const tahunMatches = !targetTahun || itemTahun === targetTahun;
      const subjekMatches = !targetSubjek || itemSubjek === targetSubjek;
      return tahunMatches && subjekMatches;
    })
    .filter((item) => {
      if (isAllWeeks) return true;
      const itemWeek = item.minggu ?? item.week ?? item.m;
      return itemWeek !== undefined && isSameWeek(itemWeek, selectedWeek);
    });

  const mapped = matchingRpt.map((item, idx) =>
    mapRawRptToRpmEntry(
      item,
      isAllWeeks ? 'Minggu 1' : selectedWeek,
      idx,
      rptId,
    ),
  );

  return deduplicateRpmEntries(mapped).sort((a, b) => {
    const wA = parseWeekNumber(a.minggu) ?? Number.MAX_SAFE_INTEGER;
    const wB = parseWeekNumber(b.minggu) ?? Number.MAX_SAFE_INTEGER;
    return wA - wB;
  });
}
```

## 6. `src/features/dashboard/components/shared/kelas/CreateClassCard.tsx`

**File Path:** `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\CreateClassCard.tsx`

```tsx
// src/features/dashboard/components/shared/kelas/CreateClassCard.tsx
'use client';

import React, { useMemo, useState } from 'react';
import { type KelasCardData, type KelasMuridEntry } from './KelasCard';
import { type JADUAL_HARI_LIST } from './JadualSubjek';
import {
  buildJadualSlotsFromSelection,
  buildOccupiedSlotMap,
  CREATE_CLASS_PERIOD_SLOTS,
  CreateClassJadual,
} from './CreateClassJadual';
import {
  type ColorToneSet,
  CreateClassColorPick,
  DEFAULT_GREEN_COLOR_INDEX,
  resolveColorToneSet,
} from './CreateClassColorPick';

export interface CreateClassCardProps {
  className?: string | undefined;
  existingKelas?: readonly KelasCardData[] | undefined;
  onCreateKelas: (newKelas: KelasCardData) => void;
  onCancel?: (() => void) | undefined;
}

const TAHUN_OPTIONS = [
  'Tahun 1',
  'Tahun 2',
  'Tahun 3',
  'Tahun 4',
  'Tahun 5',
  'Tahun 6',
] as const;

const SUBJECT_OPTIONS = [
  'Bahasa Melayu',
  'Bahasa Inggeris',
  'Matematik',
  'Sejarah',
  'Sains',
] as const;

const KUMPULAN_DEFAULT = 'Kumpulan 2';
const KUMPULAN_ALT = 'Kumpulan 1';

const FOOTER_MATCHED_BASE_BUTTON =
  '!h-auto !min-h-0 w-fit whitespace-nowrap !rounded-[var(--neu-border-radius-sm)] !px-[0.75em] !py-[0.45em] font-normal leading-none sm:!px-[1.25em] sm:!py-[0.65em]';

function getSubjectCode(subjek: string): string {
  switch (subjek) {
    case 'Bahasa Melayu':
      return 'BM';
    case 'Bahasa Inggeris':
      return 'BI';
    case 'Matematik':
      return 'MT';
    case 'Sejarah':
      return 'SJ';
    case 'Sains':
      return 'SN';
    default:
      return subjek.slice(0, 2).toUpperCase() || 'SUB';
  }
}

export function CreateClassCard({
  className = '',
  existingKelas = [],
  onCreateKelas,
  onCancel,
}: CreateClassCardProps) {
  const [tahun, setTahun] = useState<string>('');
  const [namaKelas, setNamaKelas] = useState<string>('');
  const [subjek, setSubjek] = useState<string>('');
  const [jumlahMurid, setJumlahMurid] = useState<string>('');
  const [kumpulan, setKumpulan] = useState<string>(KUMPULAN_DEFAULT);
  const [selectedColorIndex, setSelectedColorIndex] = useState<number>(
    DEFAULT_GREEN_COLOR_INDEX,
  );
  const [customHex, setCustomHex] = useState<string>('#22c55e');
  const [isCustomColor, setIsCustomColor] = useState<boolean>(false);
  const [hasPickedColor, setHasPickedColor] = useState<boolean>(false);
  const [selectedPeriods, setSelectedPeriods] = useState<Record<string, boolean>>(
    {},
  );
  const [formError, setFormError] = useState<string>('');

  const occupiedSlotsByKey = useMemo(
    () => buildOccupiedSlotMap(existingKelas),
    [existingKelas],
  );

  const toneSet: ColorToneSet = useMemo(
    () => resolveColorToneSet(isCustomColor, customHex, selectedColorIndex),
    [isCustomColor, customHex, selectedColorIndex],
  );

  const subjectBadgeCode = useMemo(
    () => getSubjectCode(subjek),
    [subjek],
  );

  const handleToggleKumpulan = (): void => {
    setKumpulan((prev) =>
      prev === KUMPULAN_DEFAULT ? KUMPULAN_ALT : KUMPULAN_DEFAULT,
    );
    if (formError) {
      setFormError('');
    }
  };

  const handleTogglePeriod = (
    hari: (typeof JADUAL_HARI_LIST)[number],
    periodId: string,
  ): void => {
    const key = `${hari}__${periodId}`;
    const occupiedSlot = occupiedSlotsByKey[key];
    if (occupiedSlot) {
      setFormError(
        `Slot ${hari} (${periodId}) sudah digunakan oleh kelas ${occupiedSlot.namaKelas}.`,
      );
      return;
    }
    setSelectedPeriods((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
    if (formError) {
      setFormError('');
    }
  };

  const handleToggleMergedSegment = (
    hari: (typeof JADUAL_HARI_LIST)[number],
    startIndex: number,
    endIndex: number,
  ): void => {
    setSelectedPeriods((prev) => {
      const next = { ...prev };
      for (let i = startIndex; i <= endIndex; i += 1) {
        const slot = CREATE_CLASS_PERIOD_SLOTS[i];
        if (slot) {
          next[`${hari}__${slot.id}`] = false;
        }
      }
      return next;
    });
    if (formError) {
      setFormError('');
    }
  };

  const resetForm = (): void => {
    setTahun('');
    setNamaKelas('');
    setSubjek('');
    setJumlahMurid('');
    setKumpulan(KUMPULAN_DEFAULT);
    setSelectedColorIndex(DEFAULT_GREEN_COLOR_INDEX);
    setCustomHex('#22c55e');
    setIsCustomColor(false);
    setHasPickedColor(false);
    setSelectedPeriods({});
    setFormError('');
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();

    if (!tahun.trim()) {
      setFormError('Sila pilih Tahun.');
      return;
    }

    const trimmedNamaKelas = namaKelas.trim();
    if (!trimmedNamaKelas) {
      setFormError('Sila isi Nama Kelas.');
      return;
    }

    if (!subjek.trim()) {
      setFormError('Sila pilih Subjek.');
      return;
    }

    if (!hasPickedColor) {
      setFormError('Sila pilih Warna kelas pada palet.');
      return;
    }

    const parsedCount = Number.parseInt(jumlahMurid, 10);
    if (!Number.isFinite(parsedCount) || parsedCount < 1) {
      setFormError('Sila isi Jumlah Murid (sekurang-kurangnya 1).');
      return;
    }

    const hasClash = Object.entries(selectedPeriods).some(
      ([key, isPicked]) => isPicked && Boolean(occupiedSlotsByKey[key]),
    );
    if (hasClash) {
      setFormError(
        'Terdapat pertindihan masa dengan kelas sedia ada. Sila pilih slot kosong.',
      );
      return;
    }

    const resolvedKumpulan = kumpulan.trim() || KUMPULAN_DEFAULT;

    const jadualSlots = buildJadualSlotsFromSelection(
      selectedPeriods,
      subjek,
      resolvedKumpulan,
      occupiedSlotsByKey,
    );
    if (jadualSlots.length === 0) {
      setFormError('Sila pilih sekurang-kurangnya satu slot masa pada jadual.');
      return;
    }

    const studentCount = Math.min(parsedCount, 200);
    const muridList: KelasMuridEntry[] = Array.from(
      { length: studentCount },
      (_, idx) => ({
        id: `murid-${Date.now()}-${idx + 1}`,
        nama: `Murid ${idx + 1}`,
        tahapPenguasaan: resolvedKumpulan,
      }),
    );

    const newKelas: KelasCardData = {
      id: `kelas-${Date.now()}`,
      namaKelas: trimmedNamaKelas,
      tahun,
      subjek,
      jadual: jadualSlots,
      muridList,
      rpmList: [],
      theme: toneSet.cardTheme,
    };

    setFormError('');
    onCreateKelas(newKelas);
    resetForm();
  };

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      style={{
        fontFamily: 'var(--neu-font-family)',
        backgroundColor: toneSet.cardLightHex,
      }}
      className={`uni-font-scope neu-card -ml-4 -mr-4 flex w-[calc(100%+2rem)] min-w-0 flex-col justify-between gap-2 overflow-visible rounded-[var(--neu-border-radius-md)] border border-slate-300 p-1.5 font-normal text-slate-900 sm:mx-0 sm:w-full sm:max-w-full sm:gap-4 sm:p-[1.5rem] ${className}`.trim()}
    >
      <style>{`
        .no-spinner::-webkit-outer-spin-button,
        .no-spinner::-webkit-inner-spin-button {
          -webkit-appearance: none;
          margin: 0;
        }
        .no-spinner {
          -moz-appearance: textfield;
        }
      `}</style>

      <div className="grid w-full min-w-0 grid-cols-[minmax(0,0.8fr)_minmax(0,1.15fr)_minmax(0,1.1fr)_auto_minmax(0,0.7fr)_minmax(0,1.05fr)] items-end gap-1 sm:grid-cols-[minmax(3.6rem,0.65fr)_minmax(5.5rem,1.25fr)_minmax(5.5rem,1.1fr)_auto_minmax(3.8rem,0.7fr)_minmax(4.8rem,0.9fr)] sm:gap-2">
        <label className="flex min-w-0 flex-col gap-1">
          <span className="truncate font-normal text-slate-800">Tahun*</span>
          <select
            value={tahun}
            onChange={(e) => {
              setTahun(e.target.value);
              if (formError) setFormError('');
            }}
            className="h-7 w-full min-w-0 rounded-[var(--neu-border-radius-sm)] border border-slate-300 bg-white px-0.5 py-0.5 font-normal text-slate-900 focus:border-slate-500 focus:outline-none sm:h-auto sm:px-2 sm:py-1.5"
          >
            <option value="">Pilih</option>
            {TAHUN_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </label>

        <label className="flex min-w-0 flex-col gap-1">
          <span className="truncate font-normal text-slate-800">
            Nama Kelas*
          </span>
          <input
            type="text"
            value={namaKelas}
            onChange={(e) => {
              setNamaKelas(e.target.value);
              if (formError) setFormError('');
            }}
            placeholder="Bestari"
            className="h-7 w-full min-w-0 rounded-[var(--neu-border-radius-sm)] border border-slate-300 bg-white px-1 py-0.5 font-normal text-slate-900 focus:border-slate-500 focus:outline-none sm:h-auto sm:px-2.5 sm:py-1.5"
          />
        </label>

        <label className="flex min-w-0 flex-col gap-1">
          <span className="truncate font-normal text-slate-800">Subjek*</span>
          <select
            value={subjek}
            onChange={(e) => {
              setSubjek(e.target.value);
              if (formError) setFormError('');
            }}
            className="h-7 w-full min-w-0 rounded-[var(--neu-border-radius-sm)] border border-slate-300 bg-white px-0.5 py-0.5 font-normal text-slate-900 focus:border-slate-500 focus:outline-none sm:h-auto sm:px-2 sm:py-1.5"
          >
            <option value="">Pilih</option>
            {SUBJECT_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </label>

        <CreateClassColorPick
          selectedColorIndex={selectedColorIndex}
          customHex={customHex}
          isCustomColor={isCustomColor}
          pickedExactHex={toneSet.pickedExactHex}
          onSelectPresetColor={(idx) => {
            setIsCustomColor(false);
            setSelectedColorIndex(idx);
            setHasPickedColor(true);
            if (formError) setFormError('');
          }}
          onSelectCustomColor={(hex) => {
            setCustomHex(hex);
            setIsCustomColor(true);
            setHasPickedColor(true);
            if (formError) setFormError('');
          }}
        />

        <label className="flex min-w-0 flex-col gap-1">
          <span className="truncate font-normal text-slate-800">
            Jumlah Murid*
          </span>
          <input
            type="number"
            min={1}
            max={200}
            value={jumlahMurid}
            onChange={(e) => {
              setJumlahMurid(e.target.value);
              if (formError) setFormError('');
            }}
            className="no-spinner h-7 w-full min-w-0 appearance-none rounded-[var(--neu-border-radius-sm)] border border-slate-300 bg-white px-0.5 py-0.5 font-normal text-slate-900 tabular-nums focus:border-slate-500 focus:outline-none sm:h-auto sm:px-2 sm:py-1.5"
          />
        </label>

        <div className="flex min-w-0 flex-col gap-1">
          <span className="truncate font-normal text-slate-800">Kumpulan</span>
          <button
            type="button"
            onClick={handleToggleKumpulan}
            aria-label="Tukar Kumpulan"
            className="h-7 w-full min-w-0 truncate rounded-[var(--neu-border-radius-sm)] border border-slate-300 bg-white/90 px-0.5 py-0.5 text-center font-normal text-slate-900 hover:bg-white focus:border-slate-500 focus:outline-none sm:h-auto sm:px-2 sm:py-1.5"
          >
            {kumpulan}
          </button>
        </div>
      </div>

      <CreateClassJadual
        selectedPeriods={selectedPeriods}
        occupiedSlotsByKey={occupiedSlotsByKey}
        onTogglePeriod={handleTogglePeriod}
        onToggleMergedSegment={handleToggleMergedSegment}
        subjectBadgeCode={subjectBadgeCode}
        dayHeaderDarkHex={toneSet.dayHeaderDarkHex}
        emptyCellLightHex={toneSet.emptyCellLightHex}
        pickedExactHex={toneSet.pickedExactHex}
      />

      {formError ? (
        <p className="m-0 font-normal text-red-600">{formError}</p>
      ) : null}

      <div className="flex items-center justify-end gap-[0.75rem] pt-1 sm:gap-[1rem]">
        {onCancel ? (
          <button
            type="button"
            onClick={() => {
              resetForm();
              onCancel();
            }}
            className={`neu-button neu-button-secondary ${FOOTER_MATCHED_BASE_BUTTON}`}
          >
            Batal
          </button>
        ) : null}
        <button
          type="submit"
          className={`neu-button neu-button-primary ${FOOTER_MATCHED_BASE_BUTTON}`}
        >
          Simpan
        </button>
      </div>
    </form>
  );
}

export default CreateClassCard;
```

## 7. `src/features/dashboard/components/shared/kelas/CreateClassColorPick.tsx`

**File Path:** `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\CreateClassColorPick.tsx`

```tsx
// src/features/dashboard/components/shared/kelas/CreateClassColorPick.tsx
'use client';

import React, { useRef, useState } from 'react';
import {
  KELAS_CARD_THEMES,
  type KelasCardTheme,
} from './KelasCard';

export interface ColorToneSet {
  cardLightHex: string;
  emptyCellLightHex: string;
  dayHeaderDarkHex: string;
  pickedExactHex: string;
  cardTheme: KelasCardTheme;
}

export interface CreateClassColorPickProps {
  className?: string | undefined;
  selectedColorIndex: number;
  customHex: string;
  isCustomColor: boolean;
  pickedExactHex: string;
  onSelectPresetColor: (index: number) => void;
  onSelectCustomColor: (hex: string) => void;
}

export const PRESET_TONE_HEXES: readonly string[] = [
  '#3b82f6',
  '#22c55e',
  '#f59e0b',
  '#ec4899',
  '#8b5cf6',
  '#06b6d4',
] as const;

export const DEFAULT_GREEN_COLOR_INDEX = 1;

const RAINBOW_GRADIENT =
  'conic-gradient(from 0deg, #ef4444, #f59e0b, #eab308, #22c55e, #06b6d4, #3b82f6, #8b5cf6, #ec4899, #ef4444)';

function normalizeHex(hex: string): string {
  const clean = hex.trim().replace('#', '');
  if (/^[0-9a-fA-F]{6}$/.test(clean)) {
    return `#${clean.toLowerCase()}`;
  }
  return '#22c55e';
}

function parseRgb(hex: string): { r: number; g: number; b: number } {
  const clean = normalizeHex(hex).slice(1);
  return {
    r: Number.parseInt(clean.slice(0, 2), 16),
    g: Number.parseInt(clean.slice(2, 4), 16),
    b: Number.parseInt(clean.slice(4, 6), 16),
  };
}

function toHexChannel(val: number): string {
  return Math.round(Math.min(Math.max(val, 0), 255))
    .toString(16)
    .padStart(2, '0');
}

function mixHexWithWhite(hex: string, whiteRatio: number): string {
  const { r, g, b } = parseRgb(hex);
  const clamped = Math.min(Math.max(whiteRatio, 0), 1);
  return `#${toHexChannel(r + (255 - r) * clamped)}${toHexChannel(g + (255 - g) * clamped)}${toHexChannel(b + (255 - b) * clamped)}`;
}

function mixHexWithBlack(hex: string, blackRatio: number): string {
  const { r, g, b } = parseRgb(hex);
  const clamped = Math.min(Math.max(blackRatio, 0), 1);
  return `#${toHexChannel(r * (1 - clamped))}${toHexChannel(g * (1 - clamped))}${toHexChannel(b * (1 - clamped))}`;
}

export function buildColorToneSet(
  rawHex: string,
  fallbackTheme?: KelasCardTheme,
): ColorToneSet {
  const pickedExactHex = normalizeHex(rawHex);
  const cardLightHex = mixHexWithWhite(pickedExactHex, 0.9);
  const emptyCellLightHex = mixHexWithWhite(pickedExactHex, 0.94);
  const dayHeaderDarkHex = mixHexWithBlack(pickedExactHex, 0.28);

  return {
    cardLightHex,
    emptyCellLightHex,
    dayHeaderDarkHex,
    pickedExactHex,
    cardTheme: {
      surfaceHex: cardLightHex,
      headerHex: pickedExactHex,
      badgeClass:
        fallbackTheme?.badgeClass ?? 'border-slate-300 bg-white/85 text-slate-900',
    },
  };
}

export function resolveColorToneSet(
  isCustomColor: boolean,
  customHex: string,
  selectedColorIndex: number,
): ColorToneSet {
  if (isCustomColor) {
    return buildColorToneSet(customHex);
  }
  const safeIdx = Math.abs(selectedColorIndex) % PRESET_TONE_HEXES.length;
  const presetHex =
    PRESET_TONE_HEXES[safeIdx] ??
    PRESET_TONE_HEXES[DEFAULT_GREEN_COLOR_INDEX]!;
  const fallbackTheme =
    KELAS_CARD_THEMES[safeIdx % KELAS_CARD_THEMES.length] ??
    KELAS_CARD_THEMES[DEFAULT_GREEN_COLOR_INDEX]!;
  return buildColorToneSet(presetHex, fallbackTheme);
}

export function CreateClassColorPick({
  className = '',
  selectedColorIndex,
  customHex,
  isCustomColor,
  pickedExactHex,
  onSelectPresetColor,
  onSelectCustomColor,
}: CreateClassColorPickProps) {
  const [isPaletteOpen, setIsPaletteOpen] = useState<boolean>(false);
  const customColorInputRef = useRef<HTMLInputElement | null>(null);

  return (
    <div className={`relative flex shrink-0 flex-col ${className}`.trim()}>
      <div className="flex h-7 items-center rounded-[var(--neu-border-radius-sm)] border border-slate-300 bg-white/90 px-1 sm:h-[34px] sm:px-2">
        <button
          type="button"
          onClick={() => setIsPaletteOpen((prev) => !prev)}
          aria-expanded={isPaletteOpen}
          aria-label="Pilih warna kelas"
          style={
            isCustomColor
              ? {
                  backgroundImage: RAINBOW_GRADIENT,
                  borderColor: '#0f172a',
                }
              : {
                  backgroundColor: pickedExactHex,
                  borderColor: '#0f172a',
                }
          }
          className="h-3.5 w-3.5 shrink-0 cursor-pointer rounded-full border border-slate-700 sm:h-4 sm:w-4"
        />
      </div>

      {isPaletteOpen ? (
        <div
          role="radiogroup"
          aria-label="Pilihan warna kelas"
          className="absolute top-full right-0 z-20 mt-1 flex w-max items-center gap-1.5 rounded-[var(--neu-border-radius-sm)] border border-slate-300 bg-white p-1.5 shadow-md"
        >
          {PRESET_TONE_HEXES.map((presetHex, idx) => {
            const isSelected = !isCustomColor && idx === selectedColorIndex;
            return (
              <button
                key={presetHex}
                type="button"
                role="radio"
                aria-checked={isSelected}
                aria-label={`Warna ${idx + 1}`}
                onClick={() => {
                  onSelectPresetColor(idx);
                  setIsPaletteOpen(false);
                }}
                style={{
                  backgroundColor: presetHex,
                  borderColor: isSelected ? '#0f172a' : '#94a3b8',
                }}
                className={`h-4 w-4 shrink-0 cursor-pointer rounded-full border transition-transform ${
                  isSelected
                    ? 'scale-110 ring-1 ring-slate-900/30'
                    : 'opacity-85 hover:opacity-100'
                }`}
              />
            );
          })}

          <button
            type="button"
            role="radio"
            aria-checked={isCustomColor}
            aria-label="Warna kustom pelangi"
            onClick={() => {
              onSelectCustomColor(customHex);
              customColorInputRef.current?.click();
            }}
            style={{
              backgroundImage: RAINBOW_GRADIENT,
              borderColor: isCustomColor ? '#0f172a' : '#94a3b8',
            }}
            className={`h-4 w-4 shrink-0 cursor-pointer rounded-full border transition-transform ${
              isCustomColor
                ? 'scale-110 ring-1 ring-slate-900/30'
                : 'opacity-90 hover:opacity-100'
            }`}
          />

          <input
            ref={customColorInputRef}
            type="color"
            value={customHex}
            aria-label="Pilih warna kustom"
            onChange={(e) => {
              onSelectCustomColor(e.target.value);
            }}
            className="sr-only"
          />
        </div>
      ) : null}
    </div>
  );
}

export default CreateClassColorPick;
```

## 8. `src/features/dashboard/components/shared/kelas/CreateClassJadual.tsx`

**File Path:** `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\CreateClassJadual.tsx`

```tsx
// src/features/dashboard/components/shared/kelas/CreateClassJadual.tsx
'use client';

import React from 'react';
import {
  formatSubjekShort,
  JADUAL_HARI_LIST,
  type JadualSubjekSlot,
} from './JadualSubjek';
import {
  KELAS_CARD_THEMES,
  type KelasCardTheme,
} from './KelasCard';

export interface OccupiedSlotInfo {
  kelasId: string;
  namaKelas: string;
  tahunLabel: string;
  subjek: string;
  masa: string;
  colorHex: string;
  surfaceHex: string;
}

export interface CreateClassJadualProps {
  className?: string | undefined;
  selectedPeriods: Record<string, boolean>;
  occupiedSlotsByKey?: Record<string, OccupiedSlotInfo> | undefined;
  onTogglePeriod: (
    hari: (typeof JADUAL_HARI_LIST)[number],
    periodId: string,
  ) => void;
  onToggleMergedSegment: (
    hari: (typeof JADUAL_HARI_LIST)[number],
    startIndex: number,
    endIndex: number,
  ) => void;
  subjectBadgeCode: string;
  dayHeaderDarkHex: string;
  emptyCellLightHex: string;
  pickedExactHex: string;
}

interface PeriodSlotDef {
  id: string;
  startLabel: string;
  endLabel: string;
  formattedRange: string;
}

export interface MergedPeriodSegment {
  key: string;
  startIndex: number;
  endIndex: number;
  span: number;
  startLabel: string;
  endLabel: string;
  formattedMasa: string;
}

interface OccupiedMergedSegment {
  key: string;
  startIndex: number;
  endIndex: number;
  span: number;
  info: OccupiedSlotInfo;
}

export const CREATE_CLASS_PERIOD_SLOTS: readonly PeriodSlotDef[] = [
  { id: '0730-0800', startLabel: '0730', endLabel: '0800', formattedRange: '07:30 - 08:00' },
  { id: '0800-0830', startLabel: '0800', endLabel: '0830', formattedRange: '08:00 - 08:30' },
  { id: '0830-0900', startLabel: '0830', endLabel: '0900', formattedRange: '08:30 - 09:00' },
  { id: '0900-0930', startLabel: '0900', endLabel: '0930', formattedRange: '09:00 - 09:30' },
  { id: '0930-1000', startLabel: '0930', endLabel: '1000', formattedRange: '09:30 - 10:00' },
  { id: '1000-1030', startLabel: '1000', endLabel: '1030', formattedRange: '10:00 - 10:30' },
  { id: '1030-1100', startLabel: '1030', endLabel: '1100', formattedRange: '10:30 - 11:00' },
  { id: '1100-1130', startLabel: '1100', endLabel: '1130', formattedRange: '11:00 - 11:30' },
  { id: '1130-1200', startLabel: '1130', endLabel: '1200', formattedRange: '11:30 - 12:00' },
  { id: '1200-1230', startLabel: '1200', endLabel: '1230', formattedRange: '12:00 - 12:30' },
  { id: '1230-1300', startLabel: '1230', endLabel: '1300', formattedRange: '12:30 - 13:00' },
  { id: '1300-1330', startLabel: '1300', endLabel: '1330', formattedRange: '13:00 - 13:30' },
] as const;

function compactTime(value: string): string {
  return value.replace(/\s+/g, '').replace(/[–—]/g, '-').replace(/:/g, '');
}

function parseMinutes(hhmm: string): number | null {
  const padded = hhmm.padStart(4, '0');
  if (!/^\d{4}$/.test(padded)) {
    return null;
  }
  const h = Number.parseInt(padded.slice(0, 2), 10);
  const m = Number.parseInt(padded.slice(2, 4), 10);
  if (Number.isNaN(h) || Number.isNaN(m)) {
    return null;
  }
  return h * 60 + m;
}

function formatTahunShort(tahun: string | number): string {
  const raw = String(tahun).trim();
  if (!raw) {
    return '';
  }
  const match = raw.match(/\d+/);
  return match ? match[0] : raw;
}

function splitClassNameLines(namaKelas: string): string[] {
  const words = namaKelas.trim().split(/\s+/).filter(Boolean);
  if (words.length <= 1) {
    return words;
  }
  const [firstWord, ...restWords] = words;
  return [firstWord!, restWords.join(' ')];
}

export function buildOccupiedSlotMap(
  classes: readonly {
    id: string;
    namaKelas: string;
    tahun?: string | number | undefined;
    subjek: string;
    jadual?: readonly JadualSubjekSlot[] | undefined;
    theme?: KelasCardTheme | undefined;
  }[],
): Record<string, OccupiedSlotInfo> {
  const occupied: Record<string, OccupiedSlotInfo> = {};

  classes.forEach((kelas, classIdx) => {
    const fallbackTheme =
      KELAS_CARD_THEMES[classIdx % KELAS_CARD_THEMES.length] ??
      KELAS_CARD_THEMES[0]!;
    const colorHex = kelas.theme?.headerHex || fallbackTheme.headerHex;
    const surfaceHex = kelas.theme?.surfaceHex || fallbackTheme.surfaceHex;
    const tahunLabel = formatTahunShort(kelas.tahun ?? '');

    for (const slot of kelas.jadual ?? []) {
      const matchingHari = JADUAL_HARI_LIST.find(
        (h) => h.toLowerCase() === slot.hari.trim().toLowerCase(),
      );
      if (!matchingHari) {
        continue;
      }

      const normalizedMasa = compactTime(slot.masa);
      const [rawStart, rawEnd] = normalizedMasa.split('-');
      const slotStart = rawStart ? parseMinutes(rawStart) : null;
      const slotEnd = rawEnd ? parseMinutes(rawEnd) : null;

      for (const period of CREATE_CLASS_PERIOD_SLOTS) {
        const [pStartStr, pEndStr] = period.id.split('-');
        const pStart = pStartStr ? parseMinutes(pStartStr) : null;
        const pEnd = pEndStr ? parseMinutes(pEndStr) : null;

        const isMatch =
          normalizedMasa === period.id ||
          (slotStart !== null &&
            slotEnd !== null &&
            pStart !== null &&
            pEnd !== null &&
            slotStart <= pStart &&
            slotEnd >= pEnd);

        if (isMatch) {
          occupied[`${matchingHari}__${period.id}`] = {
            kelasId: kelas.id,
            namaKelas: kelas.namaKelas,
            tahunLabel,
            subjek: slot.subjek || kelas.subjek,
            masa: slot.masa,
            colorHex,
            surfaceHex,
          };
        }
      }
    }
  });

  return occupied;
}

export function buildOccupiedMergedSegments(
  hari: (typeof JADUAL_HARI_LIST)[number],
  occupiedMap: Record<string, OccupiedSlotInfo>,
): OccupiedMergedSegment[] {
  const segments: OccupiedMergedSegment[] = [];
  let runStartIndex: number | null = null;
  let runEndIndex: number | null = null;
  let activeInfo: OccupiedSlotInfo | null = null;

  const flushRun = () => {
    if (runStartIndex === null || runEndIndex === null || !activeInfo) {
      return;
    }
    const startSlot = CREATE_CLASS_PERIOD_SLOTS[runStartIndex]!;
    const endSlot = CREATE_CLASS_PERIOD_SLOTS[runEndIndex]!;
    segments.push({
      key: `occ__${hari}__${startSlot.id}__${endSlot.id}`,
      startIndex: runStartIndex,
      endIndex: runEndIndex,
      span: runEndIndex - runStartIndex + 1,
      info: activeInfo,
    });
    runStartIndex = null;
    runEndIndex = null;
    activeInfo = null;
  };

  CREATE_CLASS_PERIOD_SLOTS.forEach((slot, idx) => {
    const info = occupiedMap[`${hari}__${slot.id}`] ?? null;
    if (
      info &&
      activeInfo &&
      info.kelasId === activeInfo.kelasId &&
      runEndIndex === idx - 1
    ) {
      runEndIndex = idx;
    } else {
      flushRun();
      if (info) {
        runStartIndex = idx;
        runEndIndex = idx;
        activeInfo = info;
      }
    }
  });

  flushRun();
  return segments;
}

export function buildDayMergedSegments(
  hari: (typeof JADUAL_HARI_LIST)[number],
  selectedMap: Record<string, boolean>,
  occupiedMap: Record<string, OccupiedSlotInfo> = {},
): MergedPeriodSegment[] {
  const segments: MergedPeriodSegment[] = [];
  let runStartIndex: number | null = null;
  let runEndIndex: number | null = null;

  const flushRun = () => {
    if (runStartIndex === null || runEndIndex === null) {
      return;
    }
    const startSlot = CREATE_CLASS_PERIOD_SLOTS[runStartIndex]!;
    const endSlot = CREATE_CLASS_PERIOD_SLOTS[runEndIndex]!;
    const startFormatted = `${startSlot.startLabel.slice(0, 2)}:${startSlot.startLabel.slice(2)}`;
    const endFormatted = `${endSlot.endLabel.slice(0, 2)}:${endSlot.endLabel.slice(2)}`;

    segments.push({
      key: `${hari}__${startSlot.id}__${endSlot.id}`,
      startIndex: runStartIndex,
      endIndex: runEndIndex,
      span: runEndIndex - runStartIndex + 1,
      startLabel: startSlot.startLabel,
      endLabel: endSlot.endLabel,
      formattedMasa: `${startFormatted} - ${endFormatted}`,
    });

    runStartIndex = null;
    runEndIndex = null;
  };

  CREATE_CLASS_PERIOD_SLOTS.forEach((slot, idx) => {
    const key = `${hari}__${slot.id}`;
    const isSelected = Boolean(selectedMap[key]) && !occupiedMap[key];
    if (isSelected) {
      if (runStartIndex === null) {
        runStartIndex = idx;
      }
      runEndIndex = idx;
    } else if (runStartIndex !== null) {
      flushRun();
    }
  });

  if (runStartIndex !== null) {
    flushRun();
  }

  return segments;
}

export function buildJadualSlotsFromSelection(
  selectedMap: Record<string, boolean>,
  subjek: string,
  kumpulan: string,
  occupiedMap: Record<string, OccupiedSlotInfo> = {},
): JadualSubjekSlot[] {
  const slots: JadualSubjekSlot[] = [];

  for (const hari of JADUAL_HARI_LIST) {
    const mergedSegments = buildDayMergedSegments(
      hari,
      selectedMap,
      occupiedMap,
    );
    mergedSegments.forEach((seg, segIdx) => {
      slots.push({
        id: `slot-${hari.toLowerCase()}-${segIdx}-${Date.now()}`,
        hari,
        masa: seg.formattedMasa,
        subjek,
        ...(kumpulan ? { catatan: kumpulan } : {}),
      });
    });
  }

  return slots;
}

export function CreateClassJadual({
  className = '',
  selectedPeriods,
  occupiedSlotsByKey = {},
  onTogglePeriod,
  onToggleMergedSegment,
  subjectBadgeCode,
  dayHeaderDarkHex,
  emptyCellLightHex,
  pickedExactHex,
}: CreateClassJadualProps) {
  return (
    <div
      style={{ fontFamily: 'var(--neu-font-family)' }}
      className={`uni-font-scope w-full min-w-0 overflow-hidden rounded-[var(--neu-border-radius-md)] border border-slate-300 bg-white font-normal ${className}`.trim()}
    >
      <table
        aria-label="Jadual Slot Kelas Baru"
        className="max-sm:uni-font-tiny w-full table-fixed border-collapse bg-white text-center font-normal leading-tight text-slate-900"
      >
        <colgroup>
          <col className="w-12 sm:w-14" />
          {CREATE_CLASS_PERIOD_SLOTS.map((slot) => (
            <col key={slot.id} />
          ))}
        </colgroup>
        <thead>
          <tr
            style={{ backgroundColor: dayHeaderDarkHex }}
            className="text-white"
          >
            <th className="max-sm:h-8 max-sm:py-0.5 whitespace-nowrap border border-slate-300 px-0.5 py-1 font-normal leading-tight sm:px-0.5 sm:py-1.5">
              <span className="block">Hari/</span>
              <span className="block">Masa</span>
            </th>
            {CREATE_CLASS_PERIOD_SLOTS.map((slot) => (
              <th
                key={slot.id}
                className="max-sm:h-8 max-sm:py-0.5 break-words border border-slate-300 px-0.5 py-1 font-normal leading-tight tabular-nums sm:py-1.5"
              >
                <div>{slot.startLabel}</div>
                <div>{slot.endLabel}</div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {JADUAL_HARI_LIST.map((hari) => {
            const mergedSegments = buildDayMergedSegments(
              hari,
              selectedPeriods,
              occupiedSlotsByKey,
            );
            const occupiedSegments = buildOccupiedMergedSegments(
              hari,
              occupiedSlotsByKey,
            );
            const cells: React.ReactNode[] = [];
            let cursor = 0;

            while (cursor < CREATE_CLASS_PERIOD_SLOTS.length) {
              const matchingSelected = mergedSegments.find(
                (seg) => seg.startIndex === cursor,
              );
              const matchingOccupied = occupiedSegments.find(
                (seg) => seg.startIndex === cursor,
              );

              if (matchingOccupied) {
                const shortCode =
                  formatSubjekShort(matchingOccupied.info.subjek) || 'TERISI';
                const classNameLines = splitClassNameLines(
                  matchingOccupied.info.namaKelas,
                );
                cells.push(
                  <td
                    key={matchingOccupied.key}
                    colSpan={matchingOccupied.span}
                    aria-disabled="true"
                    title={`Slot telah diambil oleh ${matchingOccupied.info.namaKelas}${
                      matchingOccupied.info.tahunLabel
                        ? ` (Tahun ${matchingOccupied.info.tahunLabel})`
                        : ''
                    } · ${matchingOccupied.info.subjek} · ${matchingOccupied.info.masa}`}
                    style={{ backgroundColor: matchingOccupied.info.colorHex }}
                    className="max-sm:h-11 min-w-0 cursor-not-allowed select-none break-words border border-slate-300 p-0 text-center align-middle text-slate-950 sm:h-16 sm:p-0.5"
                  >
                    <div className="flex h-full w-full flex-col items-center justify-center overflow-hidden text-center leading-[1.15]">
                      <span className="max-w-full truncate font-normal">
                        {shortCode}
                      </span>
                      {matchingOccupied.info.tahunLabel ? (
                        <span className="max-sm:uni-font-tiny mt-0.5 max-w-full truncate font-normal tabular-nums text-slate-900 sm:text-[0.6rem]">
                          {matchingOccupied.info.tahunLabel}
                        </span>
                      ) : null}
                      {classNameLines.map((line, lineIdx) => (
                        <span
                          key={`${matchingOccupied.key}-line-${lineIdx}`}
                          className="max-sm:uni-font-tiny mt-0.5 max-w-full truncate font-normal text-slate-900/90 sm:text-[0.6rem]"
                        >
                          {line}
                        </span>
                      ))}
                    </div>
                  </td>,
                );
                cursor = matchingOccupied.endIndex + 1;
              } else if (matchingSelected) {
                cells.push(
                  <td
                    key={matchingSelected.key}
                    colSpan={matchingSelected.span}
                    onClick={() =>
                      onToggleMergedSegment(
                        hari,
                        matchingSelected.startIndex,
                        matchingSelected.endIndex,
                      )
                    }
                    role="button"
                    tabIndex={0}
                    aria-pressed={true}
                    aria-label={`${hari} ${matchingSelected.startLabel}-${matchingSelected.endLabel}`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onToggleMergedSegment(
                          hari,
                          matchingSelected.startIndex,
                          matchingSelected.endIndex,
                        );
                      }
                    }}
                    style={{ backgroundColor: pickedExactHex }}
                    className="max-sm:h-11 min-w-0 cursor-pointer break-words border border-slate-300 p-0 text-center align-middle hover:brightness-95 focus:outline-none sm:h-16 sm:p-0.5"
                  >
                    <div className="flex h-full w-full items-center justify-center text-center leading-tight text-slate-950">
                      <span className="font-normal">{subjectBadgeCode}</span>
                    </div>
                  </td>,
                );
                cursor = matchingSelected.endIndex + 1;
              } else {
                const slot = CREATE_CLASS_PERIOD_SLOTS[cursor]!;
                const cellKey = `${hari}__${slot.id}`;
                cells.push(
                  <td
                    key={cellKey}
                    onClick={() => onTogglePeriod(hari, slot.id)}
                    role="button"
                    tabIndex={0}
                    aria-pressed={false}
                    aria-label={`${hari} ${slot.startLabel}-${slot.endLabel}`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onTogglePeriod(hari, slot.id);
                      }
                    }}
                    style={{ backgroundColor: emptyCellLightHex }}
                    className="max-sm:h-11 min-w-0 cursor-pointer break-words border border-slate-300 p-0 text-center align-middle hover:brightness-95 focus:outline-none sm:h-16 sm:p-0.5"
                  >
                    <div className="h-full w-full" />
                  </td>,
                );
                cursor += 1;
              }
            }

            return (
              <tr key={hari}>
                <td
                  style={{ backgroundColor: dayHeaderDarkHex }}
                  className="max-sm:h-11 max-sm:py-0.5 whitespace-nowrap border border-slate-300 px-1 py-2 text-left font-normal leading-tight text-white sm:h-16 sm:px-1.5 sm:py-2.5"
                >
                  {hari}
                </td>
                {cells}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default CreateClassJadual;
```

## 9. `src/features/dashboard/components/shared/kelas/JadualSubjek.tsx`

**File Path:** `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\JadualSubjek.tsx`

```tsx
// src/features/dashboard/components/shared/kelas/JadualSubjek.tsx
'use client';

import React, { useMemo } from 'react';

export interface JadualSubjekSlot {
  id: string;
  hari: string;
  masa: string;
  subjek: string;
  catatan?: string | undefined;
}

export interface JadualSubjekProps {
  className?: string | undefined;
  slots?: readonly JadualSubjekSlot[] | undefined;
  timeBlocks?: readonly string[] | undefined;
  headerBgColor?: string | undefined;
  slotBgColor?: string | undefined;
  emptySlotBgColor?: string | undefined;
  emptyText?: string | undefined;
}

export const JADUAL_HARI_LIST = [
  'Ahad',
  'Isnin',
  'Selasa',
  'Rabu',
  'Khamis',
] as const;

/**
 * 30-minute school timetable blocks from 0730-0800 up to 1300-1330 (0130).
 */
export const DEFAULT_30MIN_TIME_BLOCKS = [
  '0730-0800',
  '0800-0830',
  '0830-0900',
  '0900-0930',
  '0930-1000',
  '1000-1030',
  '1030-1100',
  '1100-1130',
  '1130-1200',
  '1200-1230',
  '1230-1300',
  '1300-1330',
] as const;

const SUBJEK_SHORT_MAP: Record<string, string> = {
  'bahasa melayu': 'BM',
  bm: 'BM',
  'bahasa inggeris': 'BI',
  bi: 'BI',
  matematik: 'MAT',
  mat: 'MAT',
  sejarah: 'SEJ',
  sej: 'SEJ',
  sains: 'SN',
  sn: 'SN',
};

export function formatSubjekShort(subjek: string): string {
  const trimmed = subjek.trim();
  if (!trimmed) {
    return '';
  }
  const mapped = SUBJEK_SHORT_MAP[trimmed.toLowerCase()];
  return mapped ?? trimmed;
}

function normalizeTimeRange(value: string): string {
  const cleaned = value
    .replace(/\s+/g, '')
    .replace(/[–—]/g, '-')
    .replace(/:/g, '');

  const match = cleaned.match(/^(\d{3,4})-(\d{3,4})$/);
  if (!match) {
    return cleaned;
  }

  const start = match[1]!.padStart(4, '0');
  const end = match[2]!.padStart(4, '0');
  return `${start}-${end}`;
}

function splitTimeBlock(block: string): [string, string] {
  const normalized = normalizeTimeRange(block);
  const parts = normalized.split('-');
  if (parts.length === 2 && parts[0] && parts[1]) {
    return [parts[0], parts[1]];
  }
  return [block, ''];
}

function parseStartMinutes(block: string): number | null {
  const normalized = normalizeTimeRange(block);
  const startPart = normalized.split('-')[0];
  if (!startPart || !/^\d{4}$/.test(startPart)) {
    return null;
  }

  const hours = Number.parseInt(startPart.slice(0, 2), 10);
  const minutes = Number.parseInt(startPart.slice(2, 4), 10);
  if (Number.isNaN(hours) || Number.isNaN(minutes)) {
    return null;
  }

  return hours * 60 + minutes;
}

function parseEndMinutes(block: string): number | null {
  const normalized = normalizeTimeRange(block);
  const endPart = normalized.split('-')[1];
  if (!endPart || !/^\d{4}$/.test(endPart)) {
    return null;
  }

  const hours = Number.parseInt(endPart.slice(0, 2), 10);
  const minutes = Number.parseInt(endPart.slice(2, 4), 10);
  if (Number.isNaN(hours) || Number.isNaN(minutes)) {
    return null;
  }

  return hours * 60 + minutes;
}

function slotMatchesBlock(slotMasa: string, block: string): boolean {
  const normalizedSlot = normalizeTimeRange(slotMasa);
  const normalizedBlock = normalizeTimeRange(block);

  if (normalizedSlot === normalizedBlock) {
    return true;
  }

  const blockStart = parseStartMinutes(normalizedBlock);
  const blockEnd = parseEndMinutes(normalizedBlock);
  const slotStart = parseStartMinutes(normalizedSlot);
  const slotEnd = parseEndMinutes(normalizedSlot);

  if (
    blockStart !== null &&
    blockEnd !== null &&
    slotStart !== null &&
    slotEnd !== null
  ) {
    return slotStart <= blockStart && slotEnd >= blockEnd;
  }

  return false;
}

interface RawBlockCell {
  block: string;
  matchedSlots: JadualSubjekSlot[];
  mergeKey: string;
}

interface MergedBlockCell {
  key: string;
  colSpan: number;
  matchedSlots: JadualSubjekSlot[];
}

function buildMergeKey(matchedSlots: readonly JadualSubjekSlot[]): string {
  if (matchedSlots.length === 0) {
    return '';
  }
  return matchedSlots
    .map((slot) => {
      const shortCode = formatSubjekShort(slot.subjek).toLowerCase();
      return shortCode || slot.subjek.trim().toLowerCase();
    })
    .filter(Boolean)
    .sort()
    .join('|');
}

function mergeAdjacentCells(cells: readonly RawBlockCell[]): MergedBlockCell[] {
  const merged: MergedBlockCell[] = [];
  let i = 0;

  while (i < cells.length) {
    const current = cells[i]!;
    if (current.matchedSlots.length === 0) {
      merged.push({
        key: current.block,
        colSpan: 1,
        matchedSlots: [],
      });
      i += 1;
      continue;
    }

    let span = 1;
    while (
      i + span < cells.length &&
      cells[i + span]!.matchedSlots.length > 0 &&
      cells[i + span]!.mergeKey === current.mergeKey
    ) {
      span += 1;
    }

    const dedupedSlots: JadualSubjekSlot[] = [];
    const seenKeys = new Set<string>();
    for (let offset = 0; offset < span; offset += 1) {
      for (const slot of cells[i + offset]!.matchedSlots) {
        const key = `${formatSubjekShort(slot.subjek).toLowerCase()}::${slot.catatan ?? ''}`;
        if (!seenKeys.has(key)) {
          seenKeys.add(key);
          dedupedSlots.push(slot);
        }
      }
    }

    merged.push({
      key: `${current.block}-span-${span}`,
      colSpan: span,
      matchedSlots: dedupedSlots.length > 0 ? dedupedSlots : current.matchedSlots,
    });

    i += span;
  }

  return merged;
}

export function JadualSubjek({
  className = '',
  slots = [],
  timeBlocks = DEFAULT_30MIN_TIME_BLOCKS,
  headerBgColor = '#f1f5f9',
  slotBgColor,
  emptySlotBgColor = '#ffffff',
}: JadualSubjekProps) {
  const blocks = useMemo(
    () => (timeBlocks.length > 0 ? timeBlocks : DEFAULT_30MIN_TIME_BLOCKS),
    [timeBlocks],
  );

  const activeSlotBg = slotBgColor ?? headerBgColor;

  return (
    <div
      style={{ fontFamily: 'var(--neu-font-family)' }}
      className={`uni-font-scope w-full min-w-0 overflow-hidden rounded-[var(--neu-border-radius-md)] border border-slate-300 bg-white font-normal ${className}`.trim()}
    >
      <table
        aria-label="Jadual Subjek Kelas"
        className="max-sm:uni-font-tiny w-full table-fixed border-collapse bg-white text-center font-normal leading-tight text-slate-900"
      >
        <colgroup>
          <col className="w-12 sm:w-14" />
          {blocks.map((block) => (
            <col key={block} />
          ))}
        </colgroup>
        <thead>
          <tr style={{ backgroundColor: headerBgColor }}>
            <th className="max-sm:h-8 max-sm:py-0.5 whitespace-nowrap border border-slate-300 px-0.5 py-1 font-normal leading-tight sm:px-0.5 sm:py-1.5">
              <span className="block">Hari/</span>
              <span className="block">Masa</span>
            </th>
            {blocks.map((block) => {
              const [startTime, endTime] = splitTimeBlock(block);
              return (
                <th
                  key={block}
                  className="max-sm:h-8 max-sm:py-0.5 break-words border border-slate-300 px-0.5 py-1 font-normal leading-tight tabular-nums sm:py-1.5"
                >
                  <span className="block">{startTime}</span>
                  {endTime ? <span className="block">{endTime}</span> : null}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {JADUAL_HARI_LIST.map((hari) => {
            const daySlots = slots.filter(
              (slot) => slot.hari.trim().toLowerCase() === hari.toLowerCase(),
            );

            const rawCells: RawBlockCell[] = blocks.map((block) => {
              const matchedSlots = daySlots.filter((slot) =>
                slotMatchesBlock(slot.masa, block),
              );
              return {
                block,
                matchedSlots,
                mergeKey: buildMergeKey(matchedSlots),
              };
            });

            const mergedCells = mergeAdjacentCells(rawCells);

            return (
              <tr key={hari}>
                <td
                  style={{ backgroundColor: emptySlotBgColor }}
                  className="max-sm:h-11 max-sm:py-0.5 whitespace-nowrap border border-slate-300 px-1 py-2 text-left font-normal leading-tight text-slate-900 sm:h-16 sm:px-1.5 sm:py-2.5"
                >
                  {hari}
                </td>
                {mergedCells.map((cell) => {
                  const hasMatchedSlot = cell.matchedSlots.length > 0;

                  return (
                    <td
                      key={`${hari}-${cell.key}`}
                      colSpan={cell.colSpan}
                      style={{
                        backgroundColor: hasMatchedSlot
                          ? activeSlotBg
                          : emptySlotBgColor,
                      }}
                      className="max-sm:h-11 min-w-0 break-words border border-slate-300 p-0 text-center align-middle sm:h-16 sm:p-0.5"
                    >
                      {hasMatchedSlot ? (
                        <div className="flex h-full w-full min-w-0 flex-col items-center justify-center gap-0.5 px-0.5 py-0.5">
                          {cell.matchedSlots.map((slot) => {
                            const shortSubjek = formatSubjekShort(slot.subjek);
                            const tooltipText = slot.catatan
                              ? `${slot.subjek} (${shortSubjek}) — ${slot.catatan}`
                              : `${slot.subjek} (${shortSubjek})`;

                            return (
                              <div
                                key={slot.id}
                                title={tooltipText}
                                className="w-full min-w-0 text-center leading-tight text-slate-950"
                              >
                                <div className="truncate font-normal">
                                  {shortSubjek}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      ) : null}
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default JadualSubjek;
```

## 10. `src/features/dashboard/components/shared/kelas/KelasCard.tsx`

**File Path:** `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\KelasCard.tsx`

```tsx
// src/features/dashboard/components/shared/kelas/KelasCard.tsx
'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  formatSubjekShort,
  JadualSubjek,
  type JadualSubjekSlot,
} from './JadualSubjek';
import {
  KELAS_CARD_THEMES,
  KelasCardEdit,
  type KelasCardTheme,
} from './KelasCardEdit';
import { KelasCardMuridSection } from './KelasCardMuridSection';
import { KelasCardRpmSection } from './KelasCardRpmSection';
import {
  loadKelasFromStorage,
  saveKelasToStorage,
} from './helpers/kelasCardKelasStorage';

export { KELAS_CARD_THEMES, type KelasCardTheme } from './KelasCardEdit';

export interface KelasRpmEntry {
  id: string;
  rptId?: string | undefined;
  minggu: string;
  tema?: string | undefined;
  tajuk: string;
  standardKandungan?: string | undefined;
  standardPembelajaran?: string | undefined;
  rujukan?: string | undefined;
  fokus: string;
  status?: string | undefined;
}

export interface KelasMuridEntry {
  id: string;
  nama: string;
  markah?: number | string | undefined;
  tahapPenguasaan?: string | undefined;
}

export interface KelasCardData {
  id: string;
  rptId?: string | undefined;
  namaKelas: string;
  tahun: number | string;
  subjek: string;
  jadual?: readonly JadualSubjekSlot[] | undefined;
  rpmList?: readonly KelasRpmEntry[] | undefined;
  muridList?: readonly KelasMuridEntry[] | undefined;
  theme?: KelasCardTheme | undefined;
}

export interface KelasCardProps {
  className?: string | undefined;
  kelas: KelasCardData;
  siblingKelas?: readonly KelasCardData[] | undefined;
  colorIndex?: number | undefined;
  defaultExpanded?: boolean | undefined;
  onSelectKelas?: ((kelas: KelasCardData) => void) | undefined;
  onEditKelas?: ((updatedKelas: KelasCardData) => void) | undefined;
  onDeleteKelas?: ((kelasId: string) => void) | undefined;
}

interface NormalizableJadualSlot {
  hari: string;
  masa: string;
  subjek?: string | undefined;
  kumpulan?: string | undefined;
}

const ELLIPSIS_ICON_SRC = '/icons/ellipsis-vertical.svg';
const KELAS_UPDATED_EVENT = 'erph:kelas:updated';

const FOOTER_MATCHED_BASE_BUTTON =
  '!h-auto !min-h-0 w-fit whitespace-nowrap !rounded-[var(--neu-border-radius-sm)] !px-[0.75em] !py-[0.45em] font-normal leading-none sm:!px-[1.25em] sm:!py-[0.65em]';

function formatKelasHeadingLabel(
  tahun: number | string | undefined,
  namaKelas: string,
): string {
  const trimmedName = namaKelas.trim();
  const rawTahun = String(tahun ?? '').trim();
  if (!rawTahun) {
    return trimmedName;
  }

  const tahunDigits = rawTahun.match(/\d+/)?.[0] ?? rawTahun;
  if (!trimmedName) {
    return tahunDigits;
  }

  const startsWithSameTahun = new RegExp(
    `^(?:tahun\\s*)?${tahunDigits}(?:\\s+|$)`,
    'i',
  ).test(trimmedName);

  if (startsWithSameTahun) {
    return trimmedName;
  }

  return `${tahunDigits} ${trimmedName}`;
}

function normalizeCompactRange(masa: string): {
  startStr: string;
  endStr: string;
  startMin: number;
  endMin: number;
} {
  const cleaned = masa
    .replace(/\s+/g, '')
    .replace(/[–—]/g, '-')
    .replace(/:/g, '');
  const match = cleaned.match(/^(\d{3,4})-(\d{3,4})$/);
  if (!match?.[1] || !match?.[2]) {
    return { startStr: '', endStr: '', startMin: -1, endMin: -1 };
  }

  const startStr = match[1].padStart(4, '0');
  const endStr = match[2].padStart(4, '0');

  const sh = Number.parseInt(startStr.slice(0, 2), 10);
  const sm = Number.parseInt(startStr.slice(2, 4), 10);
  const eh = Number.parseInt(endStr.slice(0, 2), 10);
  const em = Number.parseInt(endStr.slice(2, 4), 10);

  if (
    Number.isNaN(sh) ||
    Number.isNaN(sm) ||
    Number.isNaN(eh) ||
    Number.isNaN(em) ||
    sm >= 60 ||
    em >= 60
  ) {
    return { startStr, endStr, startMin: -1, endMin: -1 };
  }

  return {
    startStr,
    endStr,
    startMin: sh * 60 + sm,
    endMin: eh * 60 + em,
  };
}

function getSubjectCompareKey(
  subjek: string | undefined,
  fallback: string,
): string {
  const raw =
    typeof subjek === 'string' && subjek.trim().length > 0
      ? subjek.trim()
      : fallback.trim();
  const shortCode = formatSubjekShort(raw);
  return (shortCode || raw).toLowerCase();
}

export function mergeAdjacentSameSubjekSlots(
  slots: readonly JadualSubjekSlot[] | undefined,
  defaultSubjek: string,
): JadualSubjekSlot[] {
  const rawList: readonly unknown[] = Array.isArray(slots) ? slots : [];
  if (rawList.length === 0) {
    return [];
  }

  const validSlots: NormalizableJadualSlot[] = [];
  for (const item of rawList) {
    if (typeof item !== 'object' || item === null) {
      continue;
    }
    const rec = item as Record<string, unknown>;
    const rawHari = typeof rec.hari === 'string' ? rec.hari.trim() : '';
    const rawMasa = typeof rec.masa === 'string' ? rec.masa.trim() : '';
    if (!rawHari || !rawMasa) {
      continue;
    }
    const rawSubjek = typeof rec.subjek === 'string' ? rec.subjek : undefined;
    const rawKumpulan =
      typeof rec.kumpulan === 'string' ? rec.kumpulan : undefined;

    validSlots.push({
      hari: rawHari,
      masa: rawMasa,
      ...(rawSubjek !== undefined ? { subjek: rawSubjek } : {}),
      ...(rawKumpulan !== undefined ? { kumpulan: rawKumpulan } : {}),
    });
  }

  if (validSlots.length <= 1) {
    return validSlots as JadualSubjekSlot[];
  }

  const byDay = new Map<string, NormalizableJadualSlot[]>();
  for (const slot of validSlots) {
    const dayKey = slot.hari;
    const list = byDay.get(dayKey) ?? [];
    list.push(slot);
    byDay.set(dayKey, list);
  }

  const mergedResult: NormalizableJadualSlot[] = [];

  for (const daySlots of byDay.values()) {
    const sorted = [...daySlots].sort((a, b) => {
      const aRange = normalizeCompactRange(a.masa);
      const bRange = normalizeCompactRange(b.masa);
      if (
        aRange.startMin >= 0 &&
        bRange.startMin >= 0 &&
        aRange.startMin !== bRange.startMin
      ) {
        return aRange.startMin - bRange.startMin;
      }
      return a.masa.localeCompare(b.masa);
    });

    let current: NormalizableJadualSlot | null = null;
    let currentRange = { startStr: '', endStr: '', startMin: -1, endMin: -1 };

    for (const slot of sorted) {
      const slotRange = normalizeCompactRange(slot.masa);
      if (!current) {
        current = { ...slot };
        currentRange = slotRange;
        continue;
      }

      const sameSubject =
        getSubjectCompareKey(current.subjek, defaultSubjek) ===
        getSubjectCompareKey(slot.subjek, defaultSubjek);

      const isAdjacent =
        currentRange.endMin >= 0 &&
        slotRange.startMin >= 0 &&
        slotRange.startMin <= currentRange.endMin;

      if (sameSubject && isAdjacent) {
        const nextEndStr =
          slotRange.endMin > currentRange.endMin
            ? slotRange.endStr
            : currentRange.endStr;
        const nextEndMin = Math.max(currentRange.endMin, slotRange.endMin);
        const nextStartStr = currentRange.startStr || slotRange.startStr;

        current = {
          ...current,
          masa:
            nextStartStr && nextEndStr
              ? `${nextStartStr}-${nextEndStr}`
              : current.masa,
        };
        currentRange = {
          startStr: nextStartStr,
          endStr: nextEndStr,
          startMin: currentRange.startMin,
          endMin: nextEndMin,
        };
      } else {
        mergedResult.push(current);
        current = { ...slot };
        currentRange = slotRange;
      }
    }

    if (current) {
      mergedResult.push(current);
    }
  }

  return mergedResult as JadualSubjekSlot[];
}

function getSlotSurfaceHex(surfaceHex: string): string {
  const normalized = surfaceHex.trim().replace(/^#/, '');
  if (!/^[0-9a-fA-F]{6}$/.test(normalized)) {
    return '#ffffff';
  }
  const r = Number.parseInt(normalized.slice(0, 2), 16);
  const g = Number.parseInt(normalized.slice(2, 4), 16);
  const b = Number.parseInt(normalized.slice(4, 6), 16);
  const blend = (channel: number) => Math.round(channel * 0.45 + 255 * 0.55);
  return `rgb(${blend(r)}, ${blend(g)}, ${blend(b)})`;
}

function EllipsisVerticalIcon() {
  return (
    <span
      aria-hidden="true"
      style={{
        WebkitMaskImage: `url(${ELLIPSIS_ICON_SRC})`,
        maskImage: `url(${ELLIPSIS_ICON_SRC})`,
        WebkitMaskRepeat: 'no-repeat',
        maskRepeat: 'no-repeat',
        WebkitMaskPosition: 'center',
        maskPosition: 'center',
        WebkitMaskSize: 'contain',
        maskSize: 'contain',
      }}
      className="inline-block h-4 w-4 shrink-0 bg-current"
    />
  );
}

interface DeleteKelasConfirmPopupProps {
  namaKelas: string;
  subjek: string;
  onCancel: () => void;
  onConfirm: () => void;
}

function DeleteKelasConfirmPopup({
  namaKelas,
  subjek,
  onCancel,
  onConfirm,
}: DeleteKelasConfirmPopupProps) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-kelas-popup-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-[1px]"
      onClick={onCancel}
    >
      <div
        className="w-full max-w-sm rounded-xl border border-slate-200 bg-white p-5 text-left shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <h4
          id="delete-kelas-popup-title"
          className="m-0 text-base font-medium text-slate-900"
        >
          Are you sure you want to delete this data?
        </h4>
        <p className="mt-2 mb-0 text-xs text-slate-600">
          Kelas:{' '}
          <span className="font-medium text-slate-900">
            {namaKelas} ({subjek})
          </span>
        </p>

        <div className="mt-5 flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-50 focus:outline-none"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="rounded-lg border border-rose-600 bg-rose-600 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-rose-700 focus:outline-none"
          >
            Padam
          </button>
        </div>
      </div>
    </div>
  );
}

function persistEditedKelasToStorage(updatedKelas: KelasCardData): void {
  const existing = loadKelasFromStorage([]);
  const next = existing.map((item) =>
    item.id === updatedKelas.id ? { ...item, ...updatedKelas } : item,
  );
  saveKelasToStorage(next);
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(KELAS_UPDATED_EVENT));
  }
}

export function KelasCard({
  className = '',
  kelas,
  siblingKelas = [],
  colorIndex = 0,
  defaultExpanded = false,
  onSelectKelas,
  onEditKelas,
  onDeleteKelas,
}: KelasCardProps) {
  const [localKelas, setLocalKelas] = useState<KelasCardData>(kelas);
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const [isEditingCard, setIsEditingCard] = useState<boolean>(false);
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState<boolean>(false);

  const menuContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setLocalKelas(kelas);
  }, [kelas]);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        menuContainerRef.current &&
        !menuContainerRef.current.contains(event.target as Node)
      ) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, [menuOpen]);

  const fallbackTheme =
    KELAS_CARD_THEMES[Math.abs(colorIndex) % KELAS_CARD_THEMES.length] ??
    KELAS_CARD_THEMES[0]!;
  const activeTheme = localKelas.theme ?? fallbackTheme;
  const rpmEntries = localKelas.rpmList ?? [];
  const muridEntries = localKelas.muridList ?? [];

  const kelasHeadingLabel = useMemo(
    () => formatKelasHeadingLabel(localKelas.tahun, localKelas.namaKelas),
    [localKelas.tahun, localKelas.namaKelas],
  );

  const mergedJadualSlots = useMemo(
    () => mergeAdjacentSameSubjekSlots(localKelas.jadual, localKelas.subjek),
    [localKelas.jadual, localKelas.subjek],
  );

  const slotSurfaceHex = useMemo(
    () => getSlotSurfaceHex(activeTheme.surfaceHex),
    [activeTheme.surfaceHex],
  );

  const handleSaveEditedKelas = (updated: KelasCardData): void => {
    const normalizedUpdated: KelasCardData = {
      ...updated,
      jadual: mergeAdjacentSameSubjekSlots(updated.jadual, updated.subjek),
    };
    setLocalKelas(normalizedUpdated);
    setIsEditingCard(false);
    if (onEditKelas) {
      onEditKelas(normalizedUpdated);
    } else {
      persistEditedKelasToStorage(normalizedUpdated);
    }
  };

  const handleConfirmDelete = (): void => {
    setConfirmDeleteOpen(false);
    onDeleteKelas?.(localKelas.id);
  };

  if (isEditingCard) {
    return (
      <KelasCardEdit
        className={className}
        kelas={localKelas}
        siblingKelas={siblingKelas}
        initialTheme={activeTheme}
        onCancel={() => setIsEditingCard(false)}
        onSave={handleSaveEditedKelas}
      />
    );
  }

  return (
    <article
      aria-label={`Kelas ${kelasHeadingLabel}`}
      style={{
        fontFamily: 'var(--neu-font-family)',
        backgroundColor: activeTheme.surfaceHex,
      }}
      className={`uni-font-scope neu-card -ml-4 -mr-4 flex w-[calc(100%+2rem)] min-w-0 flex-col justify-between gap-2 rounded-[var(--neu-border-radius-md)] border border-slate-300 p-1.5 font-normal sm:mx-0 sm:w-full sm:max-w-full sm:gap-4 sm:p-[1.5rem] ${className}`.trim()}
    >
      <div className="min-w-0 space-y-4">
        {/* Top bar: Tahun + Nama Kelas on left, Subjek + 3-dot menu on top right */}
        <div className="flex min-w-0 items-center justify-between gap-2 border-b border-slate-300/70 pb-3">
          <h3 className="m-0 min-w-0 truncate font-normal text-slate-900">
            {kelasHeadingLabel}
          </h3>

          <div className="flex shrink-0 items-center gap-1.5">
            <span
              className={`rounded-[var(--neu-border-radius-sm)] border px-3 py-1 font-normal ${activeTheme.badgeClass}`}
            >
              {localKelas.subjek}
            </span>

            <div ref={menuContainerRef} className="relative">
              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-expanded={menuOpen}
                aria-haspopup="menu"
                aria-label={`Pilihan tindakan ${kelasHeadingLabel}`}
                title="Tindakan"
                className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-slate-300/90 bg-white/90 text-slate-700 transition hover:bg-white focus:outline-none"
              >
                <EllipsisVerticalIcon />
              </button>

              {menuOpen ? (
                <div
                  role="menu"
                  className="absolute right-0 z-30 mt-1.5 w-32 overflow-hidden rounded-lg border border-slate-200 bg-white py-1 text-left shadow-lg"
                >
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setMenuOpen(false);
                      setIsEditingCard(true);
                    }}
                    className="flex w-full items-center px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-50"
                  >
                    Edit
                  </button>

                  {onDeleteKelas ? (
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setMenuOpen(false);
                        setConfirmDeleteOpen(true);
                      }}
                      className="flex w-full items-center px-3 py-1.5 text-xs font-medium text-rose-600 transition hover:bg-rose-50"
                    >
                      Padam
                    </button>
                  ) : null}
                </div>
              ) : null}
            </div>
          </div>
        </div>

        {/* JadualSubjek shown directly without label or visibility toggle */}
        <JadualSubjek
          className="max-sm:uni-font-tiny"
          slots={mergedJadualSlots}
          headerBgColor={activeTheme.headerHex}
          slotBgColor={activeTheme.headerHex}
          emptySlotBgColor={slotSurfaceHex}
        />

        {/* Rancangan Pengajaran Mingguan section */}
        <KelasCardRpmSection
          rptId={localKelas.rptId}
          namaKelas={localKelas.namaKelas}
          tahun={localKelas.tahun}
          subjek={localKelas.subjek}
          rpmEntries={rpmEntries}
          defaultExpanded={defaultExpanded}
        />

        {/* Murid section */}
        <KelasCardMuridSection
          namaKelas={localKelas.namaKelas}
          muridEntries={muridEntries}
          defaultExpanded={defaultExpanded}
        />
      </div>

      {onSelectKelas ? (
        <div className="flex items-center justify-end gap-[0.75rem] pt-1 sm:gap-[1rem]">
          <button
            type="button"
            onClick={() => onSelectKelas(localKelas)}
            className={`neu-button neu-button-primary ${FOOTER_MATCHED_BASE_BUTTON}`}
          >
            Pilih Kelas
          </button>
        </div>
      ) : null}

      {confirmDeleteOpen ? (
        <DeleteKelasConfirmPopup
          namaKelas={kelasHeadingLabel}
          subjek={localKelas.subjek}
          onCancel={() => setConfirmDeleteOpen(false)}
          onConfirm={handleConfirmDelete}
        />
      ) : null}
    </article>
  );
}

export default KelasCard;
```

## 11. `src/features/dashboard/components/shared/kelas/KelasCardEdit.tsx`

**File Path:** `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\KelasCardEdit.tsx`

```tsx
// src/features/dashboard/components/shared/kelas/KelasCardEdit.tsx
'use client';

import React, { useEffect, useMemo, useState } from 'react';
import {
  mergeAdjacentSameSubjekSlots,
  type KelasCardData,
  type KelasMuridEntry,
} from './KelasCard';
import type { JADUAL_HARI_LIST, JadualSubjekSlot } from './JadualSubjek';
import {
  buildJadualSlotsFromSelection,
  buildOccupiedSlotMap,
  CREATE_CLASS_PERIOD_SLOTS,
  CreateClassJadual,
} from './CreateClassJadual';
import {
  type ColorToneSet,
  CreateClassColorPick,
  DEFAULT_GREEN_COLOR_INDEX,
  resolveColorToneSet,
} from './CreateClassColorPick';

export interface KelasCardTheme {
  surfaceHex: string;
  headerHex: string;
  badgeClass: string;
}

export const KELAS_CARD_THEMES: readonly KelasCardTheme[] = [
  {
    surfaceHex: '#eff6ff',
    headerHex: '#dbeafe',
    badgeClass: 'border-blue-300 bg-blue-100/80 text-blue-900',
  },
  {
    surfaceHex: '#ecfdf5',
    headerHex: '#d1fae5',
    badgeClass: 'border-emerald-300 bg-emerald-100/80 text-emerald-900',
  },
  {
    surfaceHex: '#fffbeb',
    headerHex: '#fef3c7',
    badgeClass: 'border-amber-300 bg-amber-100/80 text-amber-900',
  },
  {
    surfaceHex: '#fdf2f8',
    headerHex: '#fce7f3',
    badgeClass: 'border-pink-300 bg-pink-100/80 text-pink-900',
  },
  {
    surfaceHex: '#f5f3ff',
    headerHex: '#ede9fe',
    badgeClass: 'border-violet-300 bg-violet-100/80 text-violet-900',
  },
  {
    surfaceHex: '#ecfeff',
    headerHex: '#cffafe',
    badgeClass: 'border-cyan-300 bg-cyan-100/80 text-cyan-900',
  },
] as const;

export interface KelasCardEditProps {
  className?: string | undefined;
  kelas: KelasCardData;
  siblingKelas?: readonly KelasCardData[] | undefined;
  initialTheme: KelasCardTheme;
  onCancel: () => void;
  onSave: (updated: KelasCardData) => void;
}

const TAHUN_OPTIONS = [
  'Tahun 1',
  'Tahun 2',
  'Tahun 3',
  'Tahun 4',
  'Tahun 5',
  'Tahun 6',
] as const;

const SUBJECT_OPTIONS = [
  'Bahasa Melayu',
  'Bahasa Inggeris',
  'Matematik',
  'Sejarah',
  'Sains',
] as const;

const KUMPULAN_DEFAULT = 'Kumpulan 2';
const KUMPULAN_ALT = 'Kumpulan 1';

const FOOTER_MATCHED_BASE_BUTTON =
  '!h-auto !min-h-0 w-fit whitespace-nowrap !rounded-[var(--neu-border-radius-sm)] !px-[0.75em] !py-[0.45em] font-normal leading-none sm:!px-[1.25em] sm:!py-[0.65em]';

function getSubjectCode(subjek: string): string {
  switch (subjek) {
    case 'Bahasa Melayu':
      return 'BM';
    case 'Bahasa Inggeris':
      return 'BI';
    case 'Matematik':
      return 'MT';
    case 'Sejarah':
      return 'SJ';
    case 'Sains':
      return 'SN';
    default:
      return subjek.slice(0, 2).toUpperCase() || 'SUB';
  }
}

function asUnknownRecord(value: unknown): Record<string, unknown> {
  return typeof value === 'object' && value !== null
    ? (value as Record<string, unknown>)
    : {};
}

export function parseMinutesFromTime(value: unknown): number {
  if (typeof value !== 'string') {
    return -1;
  }
  const trimmed = value.trim();
  if (!trimmed) {
    return -1;
  }

  const colonMatch = trimmed.match(/^(\d{1,2})[:.](\d{2})$/);
  if (colonMatch?.[1] && colonMatch?.[2]) {
    const hours = Number.parseInt(colonMatch[1], 10);
    const mins = Number.parseInt(colonMatch[2], 10);
    if (Number.isFinite(hours) && Number.isFinite(mins) && mins < 60) {
      return hours * 60 + mins;
    }
  }

  const compactMatch = trimmed.match(/^(\d{3,4})$/);
  if (compactMatch?.[1]) {
    const padded = compactMatch[1].padStart(4, '0');
    const hours = Number.parseInt(padded.slice(0, 2), 10);
    const mins = Number.parseInt(padded.slice(2, 4), 10);
    if (Number.isFinite(hours) && Number.isFinite(mins) && mins < 60) {
      return hours * 60 + mins;
    }
  }

  return -1;
}

function parseTimeRangeString(value: unknown): {
  startMinutes: number;
  endMinutes: number;
} {
  if (typeof value !== 'string') {
    return { startMinutes: -1, endMinutes: -1 };
  }

  const rangeMatch = value
    .trim()
    .match(
      /(\d{1,2}[:.]?\d{2})\s*(?:-|–|—|\s+|to|hingga|sampai)\s*(\d{1,2}[:.]?\d{2})/i,
    );
  if (rangeMatch?.[1] && rangeMatch?.[2]) {
    const startMinutes = parseMinutesFromTime(rangeMatch[1]);
    const endMinutes = parseMinutesFromTime(rangeMatch[2]);
    if (startMinutes >= 0 && endMinutes > startMinutes) {
      return { startMinutes, endMinutes };
    }
  }

  return { startMinutes: -1, endMinutes: -1 };
}

function extractPeriodTimeRange(period: unknown): {
  startMinutes: number;
  endMinutes: number;
} {
  if (typeof period === 'string') {
    const parsedStr = parseTimeRangeString(period);
    if (
      parsedStr.startMinutes >= 0 &&
      parsedStr.endMinutes > parsedStr.startMinutes
    ) {
      return parsedStr;
    }
    const single = parseMinutesFromTime(period);
    if (single >= 0) {
      return { startMinutes: single, endMinutes: single + 30 };
    }
    return { startMinutes: -1, endMinutes: -1 };
  }

  const record = asUnknownRecord(period);
  if (Object.keys(record).length === 0) {
    return { startMinutes: -1, endMinutes: -1 };
  }

  const directStart =
    record.start ??
    record.mula ??
    record.dari ??
    record.jamMula ??
    record.startMinutes;
  const directEnd =
    record.end ??
    record.tamat ??
    record.hingga ??
    record.jamTamat ??
    record.endMinutes;

  const sMin =
    typeof directStart === 'number'
      ? directStart
      : parseMinutesFromTime(directStart);
  const eMin =
    typeof directEnd === 'number'
      ? directEnd
      : parseMinutesFromTime(directEnd);

  if (sMin >= 0 && eMin > sMin) {
    return { startMinutes: sMin, endMinutes: eMin };
  }

  for (const candidate of [
    record.masa,
    record.label,
    record.time,
    record.range,
    record.slot,
    record.id,
  ]) {
    const parsed = parseTimeRangeString(candidate);
    if (parsed.startMinutes >= 0 && parsed.endMinutes > parsed.startMinutes) {
      return parsed;
    }
  }

  for (const candidate of [record.label, record.id]) {
    const singleStart = parseMinutesFromTime(candidate);
    if (singleStart >= 0) {
      return { startMinutes: singleStart, endMinutes: singleStart + 30 };
    }
  }

  return { startMinutes: -1, endMinutes: -1 };
}

function extractSlotTimeRange(slot: JadualSubjekSlot): {
  startMinutes: number;
  endMinutes: number;
} {
  const record = asUnknownRecord(slot);
  const directStart = parseMinutesFromTime(
    record.mula ?? record.start ?? record.dari ?? record.jamMula,
  );
  const directEnd = parseMinutesFromTime(
    record.tamat ?? record.end ?? record.hingga ?? record.jamTamat,
  );

  if (directStart >= 0 && directEnd > directStart) {
    return { startMinutes: directStart, endMinutes: directEnd };
  }

  for (const candidate of [
    slot.masa,
    record.time,
    record.range,
    record.slot,
    record.id,
  ]) {
    const parsed = parseTimeRangeString(candidate);
    if (parsed.startMinutes >= 0 && parsed.endMinutes > parsed.startMinutes) {
      return parsed;
    }
  }

  if (directStart >= 0) {
    return { startMinutes: directStart, endMinutes: directStart + 30 };
  }

  return { startMinutes: -1, endMinutes: -1 };
}

export function buildInitialSelectedPeriods(
  jadual: readonly JadualSubjekSlot[] | undefined,
): Record<string, boolean> {
  const selected: Record<string, boolean> = {};
  if (!Array.isArray(jadual) || jadual.length === 0) {
    return selected;
  }

  const rawPeriods: readonly unknown[] = Array.isArray(CREATE_CLASS_PERIOD_SLOTS)
    ? CREATE_CLASS_PERIOD_SLOTS
    : [];

  const periodRanges = rawPeriods.map((period, idx) => {
    const rec = asUnknownRecord(period);
    const rawId = typeof rec.id === 'string' ? rec.id.trim() : '';
    const rawLabel = typeof rec.label === 'string' ? rec.label.trim() : '';
    const periodId = rawId || rawLabel || `period-${String(idx)}`;
    return {
      id: periodId,
      idx,
      ...extractPeriodTimeRange(period),
    };
  });

  for (const slot of jadual) {
    const slotRec = asUnknownRecord(slot);
    const rawHari = typeof slotRec.hari === 'string' ? slotRec.hari.trim() : '';
    if (!rawHari) {
      continue;
    }

    const typedSlot: JadualSubjekSlot = {
      ...(slot as JadualSubjekSlot),
      hari: rawHari,
      masa: typeof slotRec.masa === 'string' ? slotRec.masa : '',
    };

    const { startMinutes: slotStart, endMinutes: slotEnd } =
      extractSlotTimeRange(typedSlot);

    let matchedAny = false;

    if (slotStart >= 0 && slotEnd > slotStart) {
      for (const period of periodRanges) {
        if (
          period.startMinutes >= 0 &&
          period.endMinutes > period.startMinutes &&
          period.startMinutes >= slotStart &&
          period.endMinutes <= slotEnd
        ) {
          selected[`${rawHari}__${period.id}`] = true;
          matchedAny = true;
        }
      }

      if (!matchedAny) {
        for (const period of periodRanges) {
          if (
            period.startMinutes >= 0 &&
            period.endMinutes > period.startMinutes &&
            Math.max(slotStart, period.startMinutes) <
              Math.min(slotEnd, period.endMinutes)
          ) {
            selected[`${rawHari}__${period.id}`] = true;
            matchedAny = true;
          }
        }
      }
    }

    if (!matchedAny) {
      const explicitPeriodId =
        typeof slotRec.periodId === 'string' && slotRec.periodId.trim()
          ? slotRec.periodId.trim()
          : typeof slotRec.slotId === 'string' && slotRec.slotId.trim()
            ? slotRec.slotId.trim()
            : '';
      if (explicitPeriodId) {
        const idMatch = periodRanges.find(
          (p) => p.id === explicitPeriodId || String(p.idx) === explicitPeriodId,
        );
        if (idMatch) {
          selected[`${rawHari}__${idMatch.id}`] = true;
          matchedAny = true;
        }
      }
    }

    if (!matchedAny && slotStart < 0 && periodRanges[0]) {
      selected[`${rawHari}__${periodRanges[0].id}`] = true;
    }
  }

  return selected;
}

export function KelasCardEdit({
  className = '',
  kelas,
  siblingKelas = [],
  initialTheme,
  onCancel,
  onSave,
}: KelasCardEditProps) {
  const initialKumpulan =
    kelas.muridList?.[0]?.tahapPenguasaan || KUMPULAN_DEFAULT;

  const initialTahun = String(kelas.tahun ?? '');
  const initialNamaKelas = kelas.namaKelas ?? '';
  const initialSubjek = kelas.subjek ?? '';
  const initialJumlahMurid = String(kelas.muridList?.length ?? 0);

  const [tahun, setTahun] = useState<string>(initialTahun);
  const [namaKelas, setNamaKelas] = useState<string>(initialNamaKelas);
  const [subjek, setSubjek] = useState<string>(initialSubjek);
  const [jumlahMurid, setJumlahMurid] = useState<string>(initialJumlahMurid);
  const [kumpulan, setKumpulan] = useState<string>(initialKumpulan);

  const [selectedColorIndex, setSelectedColorIndex] = useState<number>(() => {
    const matchedIdx = KELAS_CARD_THEMES.findIndex(
      (t) =>
        t.surfaceHex.toLowerCase() === initialTheme.surfaceHex.toLowerCase(),
    );
    return matchedIdx >= 0 ? matchedIdx : DEFAULT_GREEN_COLOR_INDEX;
  });
  const [customHex, setCustomHex] = useState<string>(initialTheme.surfaceHex);
  const [isCustomColor, setIsCustomColor] = useState<boolean>(() => {
    return !KELAS_CARD_THEMES.some(
      (t) =>
        t.surfaceHex.toLowerCase() === initialTheme.surfaceHex.toLowerCase(),
    );
  });
  const [hasChangedColor, setHasChangedColor] = useState<boolean>(false);

  const [selectedPeriods, setSelectedPeriods] = useState<Record<string, boolean>>(
    () => buildInitialSelectedPeriods(kelas.jadual),
  );
  const [hasChangedSchedule, setHasChangedSchedule] = useState<boolean>(false);
  const [formError, setFormError] = useState<string>('');

  useEffect(() => {
    setTahun(String(kelas.tahun ?? ''));
    setNamaKelas(kelas.namaKelas ?? '');
    setSubjek(kelas.subjek ?? '');
    setJumlahMurid(String(kelas.muridList?.length ?? 0));
    setKumpulan(kelas.muridList?.[0]?.tahapPenguasaan || KUMPULAN_DEFAULT);
    setSelectedPeriods(buildInitialSelectedPeriods(kelas.jadual));
    setHasChangedSchedule(false);
    setHasChangedColor(false);
    setCustomHex(initialTheme.surfaceHex);
    const matchedIdx = KELAS_CARD_THEMES.findIndex(
      (t) =>
        t.surfaceHex.toLowerCase() === initialTheme.surfaceHex.toLowerCase(),
    );
    setSelectedColorIndex(matchedIdx >= 0 ? matchedIdx : DEFAULT_GREEN_COLOR_INDEX);
    setIsCustomColor(matchedIdx < 0);
    setFormError('');
  }, [kelas, initialTheme]);

  const occupiedSlotsByKey = useMemo(() => {
    const others = siblingKelas.filter((item) => item.id !== kelas.id);
    return buildOccupiedSlotMap(others);
  }, [siblingKelas, kelas.id]);

  const resolvedToneSet: ColorToneSet = useMemo(
    () => resolveColorToneSet(isCustomColor, customHex, selectedColorIndex),
    [isCustomColor, customHex, selectedColorIndex],
  );

  const activeBackgroundHex = hasChangedColor
    ? resolvedToneSet.cardLightHex
    : initialTheme.surfaceHex;
  const activeDayHeaderHex = hasChangedColor
    ? resolvedToneSet.dayHeaderDarkHex
    : initialTheme.headerHex;
  const activeEmptyCellHex = hasChangedColor
    ? resolvedToneSet.emptyCellLightHex
    : initialTheme.surfaceHex;

  const subjectBadgeCode = useMemo(() => getSubjectCode(subjek), [subjek]);

  const handleToggleKumpulan = (): void => {
    setKumpulan((prev) =>
      prev === KUMPULAN_DEFAULT ? KUMPULAN_ALT : KUMPULAN_DEFAULT,
    );
    if (formError) {
      setFormError('');
    }
  };

  const handleTogglePeriod = (
    hari: (typeof JADUAL_HARI_LIST)[number],
    periodId: string,
  ): void => {
    const key = `${hari}__${periodId}`;
    const clashEntry = occupiedSlotsByKey[key];
    if (clashEntry) {
      setFormError(
        `Slot ${hari} (${periodId}) sudah digunakan oleh kelas ${clashEntry.namaKelas}.`,
      );
      return;
    }
    setHasChangedSchedule(true);
    setSelectedPeriods((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
    if (formError) {
      setFormError('');
    }
  };

  const handleToggleMergedSegment = (
    hari: (typeof JADUAL_HARI_LIST)[number],
    startIndex: number,
    endIndex: number,
  ): void => {
    setHasChangedSchedule(true);
    setSelectedPeriods((prev) => {
      const next = { ...prev };
      for (let i = startIndex; i <= endIndex; i += 1) {
        const slot = CREATE_CLASS_PERIOD_SLOTS[i];
        if (slot) {
          next[`${hari}__${slot.id}`] = false;
        }
      }
      return next;
    });
    if (formError) {
      setFormError('');
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();

    const resolvedTahunRaw = tahun.trim() || String(kelas.tahun ?? '').trim();
    if (!resolvedTahunRaw) {
      setFormError('Sila pilih Tahun.');
      return;
    }

    const trimmedNamaKelas = namaKelas.trim() || kelas.namaKelas.trim();
    if (!trimmedNamaKelas) {
      setFormError('Sila isi Nama Kelas.');
      return;
    }

    const trimmedSubjek = subjek.trim() || kelas.subjek.trim();
    if (!trimmedSubjek) {
      setFormError('Sila pilih Subjek.');
      return;
    }

    const parsedCount = Number.parseInt(jumlahMurid, 10);
    const existingMurid = [...(kelas.muridList ?? [])];
    const targetCount =
      Number.isFinite(parsedCount) && parsedCount >= 0
        ? Math.min(parsedCount, 200)
        : existingMurid.length;

    const hasClash = Object.entries(selectedPeriods).some(
      ([key, isPicked]) => isPicked && Boolean(occupiedSlotsByKey[key]),
    );
    if (hasClash) {
      setFormError(
        'Terdapat pertindihan masa dengan kelas sedia ada. Sila pilih slot kosong.',
      );
      return;
    }

    const resolvedKumpulan = kumpulan.trim() || initialKumpulan;

    let nextJadual: readonly JadualSubjekSlot[] = kelas.jadual ?? [];
    if (hasChangedSchedule) {
      const rebuiltSlots = buildJadualSlotsFromSelection(
        selectedPeriods,
        trimmedSubjek,
        resolvedKumpulan,
        occupiedSlotsByKey,
      );
      nextJadual = mergeAdjacentSameSubjekSlots(rebuiltSlots, trimmedSubjek);
    } else if (
      (kelas.jadual?.length ?? 0) > 0 &&
      trimmedSubjek !== kelas.subjek.trim()
    ) {
      const updatedSubjectSlots = (kelas.jadual ?? []).map((slot) => ({
        ...slot,
        subjek: trimmedSubjek,
      }));
      nextJadual = mergeAdjacentSameSubjekSlots(
        updatedSubjectSlots,
        trimmedSubjek,
      );
    } else {
      nextJadual = mergeAdjacentSameSubjekSlots(nextJadual, trimmedSubjek);
    }

    let nextMuridList: KelasMuridEntry[] = existingMurid;
    if (targetCount < existingMurid.length) {
      nextMuridList = existingMurid.slice(0, targetCount);
    } else if (targetCount > existingMurid.length) {
      const additions: KelasMuridEntry[] = [];
      for (let idx = existingMurid.length; idx < targetCount; idx += 1) {
        additions.push({
          id: `murid-${kelas.id}-${Date.now()}-${idx + 1}`,
          nama: `Murid ${idx + 1}`,
          tahapPenguasaan: resolvedKumpulan,
        });
      }
      nextMuridList = [...existingMurid, ...additions];
    }

    const numericTahun = Number(resolvedTahunRaw);
    const resolvedTahun: number | string =
      /^\d+$/.test(resolvedTahunRaw) && Number.isFinite(numericTahun)
        ? numericTahun
        : resolvedTahunRaw;

    const nextTheme: KelasCardTheme = hasChangedColor
      ? resolvedToneSet.cardTheme
      : (kelas.theme ?? initialTheme);

    onSave({
      ...kelas,
      tahun: resolvedTahun,
      namaKelas: trimmedNamaKelas,
      subjek: trimmedSubjek,
      jadual: nextJadual,
      muridList: nextMuridList,
      rpmList: kelas.rpmList ?? [],
      theme: nextTheme,
    });
  };

  const isPresetTahun = TAHUN_OPTIONS.includes(
    tahun as (typeof TAHUN_OPTIONS)[number],
  );
  const isPresetSubject = SUBJECT_OPTIONS.includes(
    subjek as (typeof SUBJECT_OPTIONS)[number],
  );

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      style={{
        fontFamily: 'var(--neu-font-family)',
        backgroundColor: activeBackgroundHex,
      }}
      className={`uni-font-scope neu-card -ml-4 -mr-4 flex w-[calc(100%+2rem)] min-w-0 flex-col justify-between gap-2 overflow-visible rounded-[var(--neu-border-radius-md)] border border-slate-300 p-1.5 font-normal text-slate-900 sm:mx-0 sm:w-full sm:max-w-full sm:gap-4 sm:p-[1.5rem] ${className}`.trim()}
    >
      <style>{`
        .no-spinner::-webkit-outer-spin-button,
        .no-spinner::-webkit-inner-spin-button {
          -webkit-appearance: none;
          margin: 0;
        }
        .no-spinner {
          -moz-appearance: textfield;
        }
      `}</style>

      <div className="grid w-full min-w-0 grid-cols-[minmax(0,0.8fr)_minmax(0,1.15fr)_minmax(0,1.1fr)_auto_minmax(0,0.7fr)_minmax(0,1.05fr)] items-end gap-1 sm:grid-cols-[minmax(3.6rem,0.65fr)_minmax(5.5rem,1.25fr)_minmax(5.5rem,1.1fr)_auto_minmax(3.8rem,0.7fr)_minmax(4.8rem,0.9fr)] sm:gap-2">
        <label className="flex min-w-0 flex-col gap-1">
          <span className="truncate font-normal text-slate-800">Tahun*</span>
          <select
            value={isPresetTahun ? tahun : ''}
            onChange={(e) => {
              setTahun(e.target.value);
              if (formError) setFormError('');
            }}
            className="h-7 w-full min-w-0 rounded-[var(--neu-border-radius-sm)] border border-slate-300 bg-white px-0.5 py-0.5 font-normal text-slate-900 focus:border-slate-500 focus:outline-none sm:h-auto sm:px-2 sm:py-1.5"
          >
            <option value="">
              {!isPresetTahun && tahun.trim() ? tahun : 'Pilih'}
            </option>
            {TAHUN_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </label>

        <label className="flex min-w-0 flex-col gap-1">
          <span className="truncate font-normal text-slate-800">
            Nama Kelas*
          </span>
          <input
            type="text"
            value={namaKelas}
            onChange={(e) => {
              setNamaKelas(e.target.value);
              if (formError) setFormError('');
            }}
            placeholder="Bestari"
            className="h-7 w-full min-w-0 rounded-[var(--neu-border-radius-sm)] border border-slate-300 bg-white px-1 py-0.5 font-normal text-slate-900 focus:border-slate-500 focus:outline-none sm:h-auto sm:px-2.5 sm:py-1.5"
          />
        </label>

        <label className="flex min-w-0 flex-col gap-1">
          <span className="truncate font-normal text-slate-800">Subjek*</span>
          <select
            value={isPresetSubject ? subjek : ''}
            onChange={(e) => {
              setSubjek(e.target.value);
              if (formError) setFormError('');
            }}
            className="h-7 w-full min-w-0 rounded-[var(--neu-border-radius-sm)] border border-slate-300 bg-white px-0.5 py-0.5 font-normal text-slate-900 focus:border-slate-500 focus:outline-none sm:h-auto sm:px-2 sm:py-1.5"
          >
            <option value="">
              {!isPresetSubject && subjek.trim() ? subjek : 'Pilih'}
            </option>
            {SUBJECT_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </label>

        <CreateClassColorPick
          selectedColorIndex={selectedColorIndex}
          customHex={customHex}
          isCustomColor={isCustomColor}
          pickedExactHex={
            hasChangedColor
              ? resolvedToneSet.pickedExactHex
              : initialTheme.headerHex
          }
          onSelectPresetColor={(idx) => {
            setIsCustomColor(false);
            setSelectedColorIndex(idx);
            setHasChangedColor(true);
            if (formError) setFormError('');
          }}
          onSelectCustomColor={(hex) => {
            setCustomHex(hex);
            setIsCustomColor(true);
            setHasChangedColor(true);
            if (formError) setFormError('');
          }}
        />

        <label className="flex min-w-0 flex-col gap-1">
          <span className="truncate font-normal text-slate-800">
            Jumlah Murid*
          </span>
          <input
            type="number"
            min={0}
            max={200}
            value={jumlahMurid}
            onChange={(e) => {
              setJumlahMurid(e.target.value);
              if (formError) setFormError('');
            }}
            className="no-spinner h-7 w-full min-w-0 appearance-none rounded-[var(--neu-border-radius-sm)] border border-slate-300 bg-white px-0.5 py-0.5 font-normal text-slate-900 tabular-nums focus:border-slate-500 focus:outline-none sm:h-auto sm:px-2 sm:py-1.5"
          />
        </label>

        <div className="flex min-w-0 flex-col gap-1">
          <span className="truncate font-normal text-slate-800">Kumpulan</span>
          <button
            type="button"
            onClick={handleToggleKumpulan}
            aria-label="Tukar Kumpulan"
            className="h-7 w-full min-w-0 truncate rounded-[var(--neu-border-radius-sm)] border border-slate-300 bg-white/90 px-0.5 py-0.5 text-center font-normal text-slate-900 hover:bg-white focus:border-slate-500 focus:outline-none sm:h-auto sm:px-2 sm:py-1.5"
          >
            {kumpulan}
          </button>
        </div>
      </div>

      <CreateClassJadual
        selectedPeriods={selectedPeriods}
        occupiedSlotsByKey={occupiedSlotsByKey}
        onTogglePeriod={handleTogglePeriod}
        onToggleMergedSegment={handleToggleMergedSegment}
        subjectBadgeCode={subjectBadgeCode}
        dayHeaderDarkHex={activeDayHeaderHex}
        emptyCellLightHex={activeEmptyCellHex}
        pickedExactHex={activeDayHeaderHex}
      />

      {formError ? (
        <p className="m-0 font-normal text-red-600">{formError}</p>
      ) : null}

      <div className="flex items-center justify-end gap-[0.75rem] pt-1 sm:gap-[1rem]">
        <button
          type="button"
          onClick={onCancel}
          className={`neu-button neu-button-secondary ${FOOTER_MATCHED_BASE_BUTTON}`}
        >
          Batal
        </button>
        <button
          type="submit"
          className={`neu-button neu-button-primary ${FOOTER_MATCHED_BASE_BUTTON}`}
        >
          Simpan
        </button>
      </div>
    </form>
  );
}

export default KelasCardEdit;
```

## 12. `src/features/dashboard/components/shared/kelas/KelasCardMuridSection.tsx`

**File Path:** `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\KelasCardMuridSection.tsx`

```tsx
// src/features/dashboard/components/shared/kelas/KelasCardMuridSection.tsx
'use client';

import React, { useState } from 'react';
import type { KelasMuridEntry } from './KelasCard';

export interface KelasCardMuridSectionProps {
  namaKelas: string;
  muridEntries: readonly KelasMuridEntry[];
  defaultExpanded?: boolean | undefined;
}

function ShowIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      aria-hidden="true"
      className="h-4 w-4 shrink-0"
    >
      <path
        d="M2.25 10C3.95 6.65 6.75 4.75 10 4.75C13.25 4.75 16.05 6.65 17.75 10C16.05 13.35 13.25 15.25 10 15.25C6.75 15.25 3.95 13.35 2.25 10Z"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="10" cy="10" r="2.25" />
    </svg>
  );
}

function HideIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      aria-hidden="true"
      className="h-4 w-4 shrink-0"
    >
      <path
        d="M3 3L17 17M8.4 8.5A2.25 2.25 0 0 0 11.5 11.6M6.3 6.4C4.65 7.4 3.3 8.8 2.25 10C3.95 13.35 6.75 15.25 10 15.25C11.6 15.25 13.05 14.78 14.25 13.95M11.6 5.05C15.1 5.65 16.95 8.15 17.75 10C17.2 11.1 16.5 12.05 15.65 12.85"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function KelasCardMuridSection({
  namaKelas,
  muridEntries,
  defaultExpanded = false,
}: KelasCardMuridSectionProps) {
  const [showMurid, setShowMurid] = useState<boolean>(defaultExpanded);

  return (
    <div className="min-w-0 space-y-2 border-t border-slate-300/70 pt-3">
      <div className="flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <p className="m-0 truncate font-normal text-slate-800">Murid</p>
          <span className="shrink-0 font-normal text-slate-500">
            ({muridEntries.length})
          </span>
        </div>

        <button
          type="button"
          onClick={() => setShowMurid((prev) => !prev)}
          aria-expanded={showMurid}
          aria-pressed={showMurid}
          aria-label={`Togol Senarai Murid ${namaKelas}`}
          title={showMurid ? 'Hide' : 'Show'}
          className={`inline-flex h-7 w-7 items-center justify-center rounded-md border transition focus:outline-none ${
            showMurid
              ? 'border-emerald-600 bg-emerald-600 text-white hover:bg-emerald-700'
              : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
          }`}
        >
          {showMurid ? <ShowIcon /> : <HideIcon />}
        </button>
      </div>

      {showMurid && (
        <>
          {muridEntries.length > 0 ? (
            <div className="divide-y divide-slate-200 rounded-[var(--neu-border-radius-md)] border border-slate-300/80 bg-white/90 font-normal text-slate-900">
              {muridEntries.map((murid, index) => (
                <div
                  key={murid.id}
                  className="flex flex-wrap items-center justify-between gap-2 px-3 py-2"
                >
                  <div className="min-w-0">
                    <span className="mr-2 font-normal text-slate-500">
                      {index + 1}.
                    </span>
                    <span className="font-normal text-slate-900">
                      {murid.nama}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 font-normal text-slate-600">
                    {murid.markah !== undefined ? (
                      <span className="tabular-nums">
                        Markah: {murid.markah}
                      </span>
                    ) : null}
                    {murid.tahapPenguasaan ? (
                      <span className="rounded-[var(--neu-border-radius-sm)] border border-slate-300 bg-slate-100 px-2 py-0.5 font-normal text-slate-700">
                        {murid.tahapPenguasaan}
                      </span>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-[var(--neu-border-radius-md)] border border-slate-300/80 bg-white/80 px-3 py-3 text-center font-normal text-slate-500">
              Tiada rekod murid untuk kelas ini.
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default KelasCardMuridSection;
```

## 13. `src/features/dashboard/components/shared/kelas/KelasCardRpmSection.tsx`

**File Path:** `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\KelasCardRpmSection.tsx`

```tsx
// src/features/dashboard/components/shared/kelas/KelasCardRpmSection.tsx
'use client';

import React, { useEffect, useMemo, useState } from 'react';
import type { KelasRpmEntry } from './KelasCard';
import {
  formatMingguLabel,
  getCurrentSchoolWeekNumber,
  isSameWeek,
  parseWeekNumber,
} from './helpers/kelasCardCurrentWeekUtils';
import {
  getRptItemStatus,
  isRptItemDone,
  loadRptProgressMap,
  RPT_PROGRESS_STORAGE_KEY,
  RPT_PROGRESS_UPDATED_EVENT,
  RPT_STATUS_SYNC_EVENT,
  setRptItemStatus,
  type RptProgressStoreMap,
  type RptStatusValue,
} from './helpers/kelasCardRptProgressStorage';
import {
  resolveKelasRpmEntriesForWeek,
  type RawRptSourceItem,
} from './helpers/kelasCardRptResolver';

export interface KelasCardRpmSectionProps {
  rptId?: string | undefined;
  namaKelas: string;
  tahun: number | string;
  subjek: string;
  rpmEntries: readonly KelasRpmEntry[];
  rptSourceItems?: readonly RawRptSourceItem[] | undefined;
  defaultExpanded?: boolean | undefined;
  onToggleEntryStatus?:
    | ((entry: KelasRpmEntry, nextStatus: RptStatusValue) => Promise<void> | void)
    | undefined;
}

const ALL_WEEKS_VALUE = 'ALL_WEEKS';

function ShowIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      aria-hidden="true"
      className="h-4 w-4 shrink-0"
    >
      <path
        d="M2.25 10C3.95 6.65 6.75 4.75 10 4.75C13.25 4.75 16.05 6.65 17.75 10C16.05 13.35 13.25 15.25 10 15.25C6.75 15.25 3.95 13.35 2.25 10Z"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="10" cy="10" r="2.25" />
    </svg>
  );
}

function HideIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      aria-hidden="true"
      className="h-4 w-4 shrink-0"
    >
      <path
        d="M3 3L17 17M8.4 8.5A2.25 2.25 0 0 0 11.5 11.6M6.3 6.4C4.65 7.4 3.3 8.8 2.25 10C3.95 13.35 6.75 15.25 10 15.25C11.6 15.25 13.05 14.78 14.25 13.95M11.6 5.05C15.1 5.65 16.95 8.15 17.75 10C17.2 11.1 16.5 12.05 15.65 12.85"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function DoneCheckIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
      className="h-4 w-4 shrink-0 text-emerald-600"
    >
      <circle cx="10" cy="10" r="7.5" className="fill-emerald-50" />
      <path
        d="M6.75 10.25L8.9 12.4L13.4 7.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PendingCircleIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      aria-hidden="true"
      className="h-4 w-4 shrink-0 text-slate-400"
    >
      <circle cx="10" cy="10" r="7.5" />
    </svg>
  );
}

function formatShortMingguNumber(mingguValue: string): string {
  const num = parseWeekNumber(mingguValue);
  return num !== null ? String(num) : mingguValue;
}

function normalizeWeekOptionValue(rawWeek: string | number | undefined): string {
  if (rawWeek === undefined || rawWeek === null) {
    return '';
  }
  const str = String(rawWeek).trim();
  if (!str) {
    return '';
  }
  const num = parseWeekNumber(str);
  if (num !== null) {
    return `Minggu ${num}`;
  }
  return str.replace(/\s+/g, ' ');
}

function matchesSelectedWeekStrict(
  entryMinggu: string | number | undefined,
  selectedWeek: string,
): boolean {
  if (!selectedWeek) {
    return false;
  }
  const normalizedEntry = normalizeWeekOptionValue(entryMinggu);
  const normalizedSelected = normalizeWeekOptionValue(selectedWeek);
  if (!normalizedEntry || !normalizedSelected) {
    return false;
  }
  if (normalizedEntry.toLowerCase() === normalizedSelected.toLowerCase()) {
    return true;
  }
  const numEntry = parseWeekNumber(normalizedEntry);
  const numSelected = parseWeekNumber(normalizedSelected);
  if (numEntry !== null && numSelected !== null) {
    return numEntry === numSelected;
  }
  return false;
}

export function KelasCardRpmSection({
  rptId,
  namaKelas,
  tahun,
  subjek,
  rpmEntries,
  rptSourceItems,
  defaultExpanded = false,
  onToggleEntryStatus,
}: KelasCardRpmSectionProps) {
  const currentWeekNumber = useMemo(() => getCurrentSchoolWeekNumber(), []);
  const currentWeekLabel = useMemo(
    () => formatMingguLabel(currentWeekNumber),
    [currentWeekNumber],
  );

  const [showRpm, setShowRpm] = useState<boolean>(defaultExpanded);
  const [selectedWeek, setSelectedWeek] = useState<string>(currentWeekLabel);
  const [onlyDoneFilter, setOnlyDoneFilter] = useState<boolean>(false);
  const [progressMap, setProgressMap] = useState<RptProgressStoreMap>({});
  const [statusOverrides, setStatusOverrides] = useState<
    Record<string, RptStatusValue>
  >({});

  useEffect(() => {
    setProgressMap(loadRptProgressMap());

    const handleProgressSync = () => {
      setProgressMap(loadRptProgressMap());
      setStatusOverrides({});
    };

    const handleStorageEvent = (event: StorageEvent) => {
      if (event.key === null || event.key === RPT_PROGRESS_STORAGE_KEY) {
        setProgressMap(loadRptProgressMap());
        setStatusOverrides({});
      }
    };

    window.addEventListener(RPT_PROGRESS_UPDATED_EVENT, handleProgressSync);
    window.addEventListener(RPT_STATUS_SYNC_EVENT, handleProgressSync);
    window.addEventListener('storage', handleStorageEvent);
    return () => {
      window.removeEventListener(
        RPT_PROGRESS_UPDATED_EVENT,
        handleProgressSync,
      );
      window.removeEventListener(RPT_STATUS_SYNC_EVENT, handleProgressSync);
      window.removeEventListener('storage', handleStorageEvent);
    };
  }, []);

  const allScopedEntries = useMemo(() => {
    return resolveKelasRpmEntriesForWeek({
      ...(rptId ? { rptId } : {}),
      tahun,
      subjek,
      selectedWeek: currentWeekLabel,
      isAllWeeks: true,
      kelasRpmEntries: rpmEntries,
      ...(rptSourceItems !== undefined
        ? { externalRptItems: rptSourceItems }
        : {}),
    });
  }, [rptId, tahun, subjek, currentWeekLabel, rpmEntries, rptSourceItems]);

  const availableWeeks = useMemo(() => {
    const weekNumbers = new Set<number>();
    const nonNumericLabels = new Map<string, string>();

    for (const entry of allScopedEntries) {
      const normalized = normalizeWeekOptionValue(entry.minggu);
      if (!normalized) {
        continue;
      }

      const parsedNum = parseWeekNumber(normalized);
      if (parsedNum !== null) {
        weekNumbers.add(parsedNum);
      } else {
        const key = normalized.toLowerCase();
        if (!nonNumericLabels.has(key)) {
          nonNumericLabels.set(key, normalized);
        }
      }
    }

    const sortedNumericWeeks = Array.from(weekNumbers)
      .sort((a, b) => a - b)
      .map((weekNum) => `Minggu ${weekNum}`);

    return [...sortedNumericWeeks, ...Array.from(nonNumericLabels.values())];
  }, [allScopedEntries]);

  useEffect(() => {
    if (selectedWeek === ALL_WEEKS_VALUE) {
      return;
    }

    if (availableWeeks.length === 0) {
      if (selectedWeek !== '') {
        setSelectedWeek('');
      }
      return;
    }

    const exactMatch = availableWeeks.find(
      (w) => w.toLowerCase() === selectedWeek.toLowerCase(),
    );
    if (exactMatch) {
      if (exactMatch !== selectedWeek) {
        setSelectedWeek(exactMatch);
      }
      return;
    }

    const matchingCurrentWeek = availableWeeks.find((w) =>
      isSameWeek(w, currentWeekLabel),
    );
    setSelectedWeek(matchingCurrentWeek ?? availableWeeks[0]!);
  }, [availableWeeks, selectedWeek, currentWeekLabel]);

  const isAllWeeksSelected = selectedWeek === ALL_WEEKS_VALUE;

  const resolvedWeekEntries = useMemo(() => {
    if (isAllWeeksSelected) {
      return allScopedEntries;
    }
    if (!selectedWeek) {
      return [];
    }
    return allScopedEntries.filter((entry) =>
      matchesSelectedWeekStrict(entry.minggu, selectedWeek),
    );
  }, [allScopedEntries, isAllWeeksSelected, selectedWeek]);

  const rowsWithDoneState = useMemo(() => {
    return resolvedWeekEntries.map((rpm) => {
      const effectiveMinggu = normalizeWeekOptionValue(rpm.minggu) || selectedWeek;
      const scope = {
        tahun,
        namaKelas,
        subjek,
        minggu: effectiveMinggu,
      };
      const storedStatus = getRptItemStatus(scope, rpm.id, progressMap);
      const syncedDone = isRptItemDone(scope, rpm.id, progressMap);
      const overrideStatus = statusOverrides[rpm.id];
      const explicitStatus = rpm.status?.trim().toLowerCase();

      const isDone =
        overrideStatus !== undefined
          ? overrideStatus === 'Done'
          : storedStatus !== undefined
            ? storedStatus === 'Done'
            : explicitStatus === 'progress' || explicitStatus === 'pending'
              ? false
              : syncedDone ||
                explicitStatus === 'done' ||
                explicitStatus === 'selesai';

      const displayMinggu = effectiveMinggu || '-';
      const shortM = formatShortMingguNumber(displayMinggu);

      return {
        ...rpm,
        status: (isDone ? 'Done' : 'Progress') as RptStatusValue,
        displayMinggu,
        shortM,
        temaText: rpm.tema?.trim() || '-',
        tajukText: rpm.tajuk?.trim() || '-',
        skText: rpm.standardKandungan?.trim() || '-',
        spText: rpm.standardPembelajaran?.trim() || rpm.fokus?.trim() || '-',
        rujukanText: rpm.rujukan?.trim() || '-',
        isDone,
      };
    });
  }, [
    resolvedWeekEntries,
    tahun,
    namaKelas,
    subjek,
    selectedWeek,
    progressMap,
    statusOverrides,
  ]);

  const handleToggleRow = async (
    row: (typeof rowsWithDoneState)[number],
  ): Promise<void> => {
    const nextStatus: RptStatusValue = row.isDone ? 'Progress' : 'Done';
    setStatusOverrides((prev) => ({
      ...prev,
      [row.id]: nextStatus,
    }));

    setRptItemStatus(
      {
        tahun,
        namaKelas,
        subjek,
        minggu: row.displayMinggu,
      },
      row.id,
      nextStatus,
      'ui',
    );
    setProgressMap(loadRptProgressMap());

    if (onToggleEntryStatus) {
      try {
        await onToggleEntryStatus(
          {
            ...row,
            status: nextStatus,
          },
          nextStatus,
        );
      } catch {
        setStatusOverrides((prev) => ({
          ...prev,
          [row.id]: row.isDone ? 'Done' : 'Progress',
        }));
      }
    }
  };

  const doneCount = useMemo(
    () => rowsWithDoneState.filter((row) => row.isDone).length,
    [rowsWithDoneState],
  );

  const visibleRows = useMemo(() => {
    if (!onlyDoneFilter) {
      return rowsWithDoneState;
    }
    return rowsWithDoneState.filter((row) => row.isDone);
  }, [rowsWithDoneState, onlyDoneFilter]);

  const activeWeekLabel = isAllWeeksSelected
    ? 'Semua Minggu'
    : selectedWeek || 'Tiada Minggu';

  return (
    <div className="min-w-0 space-y-2 border-t border-slate-300/70 pt-3">
      <div className="flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <p className="m-0 truncate font-normal text-slate-800">
            Rancangan Pengajaran Mingguan
          </p>
          <span className="shrink-0 font-normal tabular-nums text-slate-500">
            ({doneCount}/{rowsWithDoneState.length})
          </span>
        </div>

        <button
          type="button"
          onClick={() => setShowRpm((prev) => !prev)}
          aria-expanded={showRpm}
          aria-pressed={showRpm}
          aria-label={`Togol Rancangan Pengajaran Mingguan ${namaKelas}`}
          title={showRpm ? 'Hide' : 'Show'}
          className={`inline-flex h-7 w-7 items-center justify-center rounded-md border transition focus:outline-none ${
            showRpm
              ? 'border-emerald-600 bg-emerald-600 text-white hover:bg-emerald-700'
              : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
          }`}
        >
          {showRpm ? <ShowIcon /> : <HideIcon />}
        </button>
      </div>

      {showRpm && (
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-[var(--neu-border-radius-sm)] border border-slate-300/80 bg-white/85 px-2.5 py-1.5">
            <span className="truncate font-normal text-slate-700">
              {isAllWeeksSelected
                ? 'Semua Minggu'
                : `${activeWeekLabel}${
                    selectedWeek && isSameWeek(selectedWeek, currentWeekLabel)
                      ? ' (Minggu Semasa)'
                      : ''
                  }`}
            </span>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setOnlyDoneFilter((prev) => !prev)}
                aria-pressed={onlyDoneFilter}
                className={`rounded-[var(--neu-border-radius-sm)] border px-2 py-0.5 font-normal transition focus:outline-none ${
                  onlyDoneFilter
                    ? 'border-emerald-600 bg-emerald-600 text-white hover:bg-emerald-700'
                    : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                Selesai ({doneCount})
              </button>

              <select
                aria-label={`Pilih Minggu RPM ${namaKelas}`}
                value={selectedWeek}
                onChange={(e) => setSelectedWeek(e.target.value)}
                disabled={availableWeeks.length === 0}
                className="rounded-[var(--neu-border-radius-sm)] border border-slate-300 bg-white px-2 py-0.5 font-normal text-slate-800 focus:border-slate-500 focus:outline-none disabled:cursor-not-allowed disabled:opacity-60"
              >
                {availableWeeks.length > 0 ? (
                  <>
                    <option value={ALL_WEEKS_VALUE}>Semua Minggu</option>
                    {availableWeeks.map((weekLabel) => (
                      <option key={weekLabel} value={weekLabel}>
                        {weekLabel}
                        {isSameWeek(weekLabel, currentWeekLabel)
                          ? ' (Semasa)'
                          : ''}
                      </option>
                    ))}
                  </>
                ) : (
                  <option value="">Tiada Minggu</option>
                )}
              </select>
            </div>
          </div>

          {visibleRows.length > 0 ? (
            <div className="w-full max-w-full overflow-x-auto rounded-[var(--neu-border-radius-md)] border border-slate-300/80 bg-white/95">
              <table className="w-full min-w-[760px] border-collapse text-left font-normal text-slate-900">
                <thead>
                  <tr className="border-b border-slate-300 bg-slate-100/90 text-slate-800">
                    <th className="px-2.5 py-2 font-normal">Status</th>
                    <th className="px-2.5 py-2 font-normal">M</th>
                    <th className="px-2.5 py-2 font-normal">Tema</th>
                    <th className="px-2.5 py-2 font-normal">Tajuk / Aktiviti</th>
                    <th className="px-2.5 py-2 font-normal">
                      Standard Kandungan
                    </th>
                    <th className="px-2.5 py-2 font-normal">
                      Standard Pembelajaran
                    </th>
                    <th className="px-2.5 py-2 font-normal">Rujukan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {visibleRows.map((rpm) => (
                    <tr
                      key={rpm.id}
                      className={
                        rpm.isDone ? 'bg-emerald-50/60' : 'bg-white/90'
                      }
                    >
                      <td className="px-2.5 py-2 align-top">
                        <button
                          type="button"
                          role="switch"
                          aria-checked={rpm.isDone}
                          onClick={() => void handleToggleRow(rpm)}
                          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-200 bg-white px-2 py-0.5 text-xs font-medium text-slate-800 transition hover:bg-slate-50 focus:outline-none"
                          title={
                            rpm.isDone
                              ? 'Klik untuk tukar kepada Progress'
                              : 'Klik untuk tukar kepada Done'
                          }
                        >
                          {rpm.isDone ? (
                            <DoneCheckIcon />
                          ) : (
                            <PendingCircleIcon />
                          )}
                          <span>{rpm.isDone ? 'Done' : 'Progress'}</span>
                        </button>
                      </td>
                      <td className="px-2.5 py-2 align-top tabular-nums">
                        {rpm.shortM}
                      </td>
                      <td className="px-2.5 py-2 align-top text-slate-800">
                        {rpm.temaText}
                      </td>
                      <td className="px-2.5 py-2 align-top text-slate-900">
                        {rpm.tajukText}
                      </td>
                      <td className="px-2.5 py-2 align-top text-slate-700">
                        {rpm.skText}
                      </td>
                      <td className="px-2.5 py-2 align-top text-slate-700">
                        {rpm.spText}
                      </td>
                      <td className="px-2.5 py-2 align-top text-slate-600">
                        {rpm.rujukanText}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="rounded-[var(--neu-border-radius-md)] border border-slate-300/80 bg-white/80 px-3 py-3 text-center font-normal text-slate-500">
              {onlyDoneFilter
                ? `Tiada rekod RPH selesai untuk ${activeWeekLabel}.`
                : `Tiada rekod RPM untuk ${activeWeekLabel}.`}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default KelasCardRpmSection;
```

## 14. `src/features/dashboard/components/shared/kelas/KelasMainContainer.tsx`

**File Path:** `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\KelasMainContainer.tsx`

```tsx
// src/features/dashboard/components/shared/kelas/KelasMainContainer.tsx
'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { getSupabaseBrowserClient } from '@/lib/supabase/client';
import {
  createUserKelas,
  deleteUserKelas,
  fetchUserKelasList,
  type KelasRecordView,
} from '@/lib/supabase/kelasRepository';
import { CreateClassCard } from './CreateClassCard';
import { KelasCard, type KelasCardData } from './KelasCard';

export interface KelasMainContainerProps {
  className?: string | undefined;
  kelasList?: readonly KelasCardData[] | undefined;
  onSelectKelas?: ((kelas: KelasCardData) => void) | undefined;
  onClassCreated?: ((createdKelas: KelasCardData) => Promise<void> | void) | undefined;
  onClassDeleted?: ((kelasId: string) => Promise<void> | void) | undefined;
  userId?: string | null | undefined;
}

const EMPTY_KELAS_LIST: readonly KelasCardData[] = [];

const FOOTER_MATCHED_PRIMARY_BUTTON =
  'neu-button neu-button-primary shrink-0 !h-auto !min-h-0 w-fit whitespace-nowrap !rounded-[var(--neu-border-radius-sm)] !px-[0.75em] !py-[0.45em] font-normal leading-none sm:!px-[1.25em] sm:!py-[0.65em]';

function mapRecordToCardData(record: KelasRecordView): KelasCardData {
  return {
    id: record.id,
    namaKelas: record.namaKelas,
    tahun: record.tahun,
    subjek: record.subjek,
    jadual: record.jadual.map((slot, idx) => ({
      id: slot.id ?? `${record.id}-jadual-${String(idx)}`,
      hari: slot.hari,
      masa: slot.masa,
      subjek: slot.subjek,
      ...(slot.catatan !== undefined ? { catatan: slot.catatan } : {}),
    })),
    muridList: record.muridList.map((student, idx) => ({
      id: student.id ?? `${record.id}-murid-${String(idx)}`,
      nama: student.nama,
      ...(typeof student.markah === 'number'
        ? { markah: student.markah }
        : {}),
      ...(student.tahapPenguasaan !== undefined
        ? { tahapPenguasaan: student.tahapPenguasaan }
        : {}),
    })),
    rpmList: [],
    theme: record.theme,
  };
}

export function KelasMainContainer({
  className = '',
  kelasList = EMPTY_KELAS_LIST,
  onSelectKelas,
  onClassCreated,
  onClassDeleted,
  userId,
}: KelasMainContainerProps) {
  const [items, setItems] = useState<KelasCardData[]>(() => [...kelasList]);
  const [resolvedUserId, setResolvedUserId] = useState<string | null>(
    userId ?? null,
  );
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isFormOpen, setIsFormOpen] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function resolveSessionAndLoad(): Promise<void> {
      setIsLoading(true);
      setErrorMessage(null);

      try {
        let activeUserId = userId ?? null;
        if (!activeUserId) {
          const supabase = getSupabaseBrowserClient();
          const { data, error } = await supabase.auth.getUser();
          if (error) {
            throw new Error(error.message);
          }
          activeUserId = data.user?.id ?? null;
        }

        if (!active) {
          return;
        }

        setResolvedUserId(activeUserId);

        if (!activeUserId) {
          setItems([...kelasList]);
          return;
        }

        const records = await fetchUserKelasList(activeUserId);
        if (!active) {
          return;
        }

        setItems(records.map(mapRecordToCardData));
      } catch (err) {
        if (!active) {
          return;
        }
        setErrorMessage(
          err instanceof Error ? err.message : 'Gagal memuatkan senarai kelas.',
        );
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    }

    void resolveSessionAndLoad();

    return () => {
      active = false;
    };
  }, [kelasList, userId]);

  const handleCreateKelas = useCallback(
    async (newKelas: KelasCardData): Promise<void> => {
      setErrorMessage(null);

      if (!resolvedUserId) {
        setItems((prev) => [...prev, newKelas]);
        setIsFormOpen(false);
        if (onClassCreated) {
          await onClassCreated(newKelas);
        }
        return;
      }

      try {
        const created = await createUserKelas({
          userId: resolvedUserId,
          namaKelas: newKelas.namaKelas,
          tahun: newKelas.tahun,
          subjek: newKelas.subjek,
          jadual: (newKelas.jadual ?? []).map((slot) => ({
            hari: slot.hari,
            masa: slot.masa,
            subjek: slot.subjek,
            ...(slot.catatan !== undefined ? { catatan: slot.catatan } : {}),
          })),
          muridList: (newKelas.muridList ?? []).map((student) => ({
            nama: student.nama,
            ...(student.markah !== undefined ? { markah: student.markah } : {}),
            ...(student.tahapPenguasaan !== undefined
              ? { tahapPenguasaan: student.tahapPenguasaan }
              : {}),
          })),
          ...(newKelas.theme !== undefined ? { theme: newKelas.theme } : {}),
        });

        const mapped = mapRecordToCardData(created);
        setItems((prev) => [...prev, mapped]);
        setIsFormOpen(false);
        if (onClassCreated) {
          await onClassCreated(mapped);
        }
      } catch (err) {
        setErrorMessage(
          err instanceof Error ? err.message : 'Gagal menyimpan kelas baharu.',
        );
      }
    },
    [resolvedUserId, onClassCreated],
  );

  const handleDeleteKelas = useCallback(
    async (kelasId: string): Promise<void> => {
      setErrorMessage(null);

      try {
        await deleteUserKelas(kelasId);
        setItems((prev) => prev.filter((item) => item.id !== kelasId));
        if (onClassDeleted) {
          await onClassDeleted(kelasId);
        }
      } catch (err) {
        setErrorMessage(
          err instanceof Error ? err.message : 'Gagal memadam kelas.',
        );
      }
    },
    [onClassDeleted],
  );

  return (
    <section
      aria-label="Senarai Kelas"
      style={{ fontFamily: 'var(--neu-font-family)' }}
      className={`uni-font-scope neu-card w-full min-w-0 overflow-x-clip font-normal !ml-0 !mr-0 !px-0 ${className}`.trim()}
    >
      <div className="mb-4 flex min-w-0 items-center justify-between gap-3 px-[1.5rem]">
        <h2 className="m-0 font-normal">Kelas</h2>

        <button
          type="button"
          onClick={() => setIsFormOpen((prev) => !prev)}
          className={FOOTER_MATCHED_PRIMARY_BUTTON}
        >
          + Kelas
        </button>
      </div>

      {errorMessage ? (
        <div
          role="alert"
          className="mb-4 px-[1.5rem] text-sm font-normal text-rose-700"
        >
          {errorMessage}
        </div>
      ) : null}

      {isFormOpen ? (
        <div className="mb-4 grid min-w-0 grid-cols-1 px-[1.5rem]">
          <CreateClassCard
            existingKelas={items}
            onCreateKelas={(newKelas) => {
              void handleCreateKelas(newKelas);
            }}
            onCancel={() => setIsFormOpen(false)}
          />
        </div>
      ) : null}

      <div className="grid min-w-0 grid-cols-1 gap-4 px-[1.5rem]">
        {isLoading ? (
          <div className="rounded-[var(--neu-border-radius-md)] border border-slate-300 bg-white px-4 py-8 text-center font-normal text-slate-500">
            Memuatkan senarai kelas...
          </div>
        ) : items.length > 0 ? (
          items.map((kelas, index) => (
            <KelasCard
              key={kelas.id}
              kelas={kelas}
              colorIndex={index}
              onDeleteKelas={(kelasId) => {
                void handleDeleteKelas(kelasId);
              }}
              {...(onSelectKelas !== undefined ? { onSelectKelas } : {})}
            />
          ))
        ) : (
          <div className="rounded-[var(--neu-border-radius-md)] border border-slate-300 bg-white px-4 py-8 text-center font-normal text-slate-500">
            Tiada kelas direkodkan.
          </div>
        )}
      </div>
    </section>
  );
}

export default KelasMainContainer;
```

## 15. `src/features/dashboard/components/shared/kelas/kelasStorage.ts`

**File Path:** `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\kelasStorage.ts`

```ts
// src/features/dashboard/components/shared/kelas/kelasStorage.ts
import type { KelasCardData } from './KelasCard';

export const KELAS_STORAGE_KEY = 'erph:kelas:v1';

interface StoredKelasPayload {
  version: 1;
  updatedAt: string;
  items: KelasCardData[];
}

function isValidKelasCardData(item: unknown): item is KelasCardData {
  if (!item || typeof item !== 'object') {
    return false;
  }
  const candidate = item as Record<string, unknown>;
  return (
    typeof candidate.id === 'string' &&
    typeof candidate.namaKelas === 'string' &&
    (typeof candidate.tahun === 'string' || typeof candidate.tahun === 'number') &&
    typeof candidate.subjek === 'string'
  );
}

export function loadKelasFromStorage(
  fallbackItems: readonly KelasCardData[],
): KelasCardData[] {
  if (typeof window === 'undefined') {
    return [...fallbackItems];
  }

  try {
    const raw = window.localStorage.getItem(KELAS_STORAGE_KEY);
    if (!raw) {
      return [...fallbackItems];
    }

    const parsed: unknown = JSON.parse(raw);

    // Support either versioned payload or raw array
    if (Array.isArray(parsed)) {
      const valid = parsed.filter(isValidKelasCardData);
      return valid;
    }

    if (parsed && typeof parsed === 'object') {
      const payload = parsed as Partial<StoredKelasPayload>;
      if (Array.isArray(payload.items)) {
        return payload.items.filter(isValidKelasCardData);
      }
    }

    return [...fallbackItems];
  } catch {
    return [...fallbackItems];
  }
}

export function saveKelasToStorage(items: readonly KelasCardData[]): void {
  if (typeof window === 'undefined') {
    return;
  }

  try {
    const payload: StoredKelasPayload = {
      version: 1,
      updatedAt: new Date().toISOString(),
      items: [...items],
    };
    window.localStorage.setItem(KELAS_STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore quota or private-browsing storage errors
  }
}

export function deleteKelasFromList(
  items: readonly KelasCardData[],
  kelasId: string,
): KelasCardData[] {
  return items.filter((item) => item.id !== kelasId);
}
```
