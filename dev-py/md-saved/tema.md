# Combined Code Files

## Project Tree: `sip-main`

**Root Path:** `C:\Users\dxiau\sip-main`
**Total Files in Tree:** 200

```text
sip-main/
├── .clinerules/
│   └── file-creation-lock.md
├── dev-py/
│   ├── md-saved/
│   │   ├── combined-kelasCardCurrentWeekUtils-kelasCardKelasStorage-kelasCardMuatTurunExportBridge-and-more.md
│   │   ├── combined-related-src-features-dashboard-components-shared-kelas-KelasCardRpmSection.md
│   │   ├── combined-related-src-features-dashboard-components-shared-kelas-KelasMainContainer.md
│   │   ├── combined-related-src-features-dashboard-components-shared-rp-rph-form-RphForm.md
│   │   ├── combined-rphTopFields-rphTopPull-rphTopSchema-and-more.md
│   │   └── Supabase Snippet Untitled query (1).csv
│   ├── combine_related_files.py
│   ├── find_related_files.py
│   ├── get_project_tree.py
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
│   │           │   │   │   └── kelasCardKelasStorage.ts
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
│   │   │   ├── rptSync.ts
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

**Total Combined Files:** 7

## Included Files

1. `src/features/dashboard/components/shared/rp/rph/form/RphForm.tsx` (`C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\RphForm.tsx`)
2. `src/features/dashboard/components/shared/rp/rph/form/RphFormMainContain.tsx` (`C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\RphFormMainContain.tsx`)
3. `src/features/dashboard/components/shared/rp/rph/RphMainContainer.tsx` (`C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\RphMainContainer.tsx`)
4. `src/features/dashboard/components/shared/rp/rph/form/mid-helper/rphMidFields.ts` (`C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\mid-helper\rphMidFields.ts`)
5. `src/features/dashboard/components/shared/rp/rph/form/mid-helper/rphMidPull.ts` (`C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\mid-helper\rphMidPull.ts`)
6. `src/features/dashboard/components/shared/rp/rph/form/mid-helper/rphMidSchema.ts` (`C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\mid-helper\rphMidSchema.ts`)
7. `src/features/dashboard/components/shared/rp/rph/form/mid-helper/useRphMidTable.ts` (`C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\mid-helper\useRphMidTable.ts`)

---

## 1. `src/features/dashboard/components/shared/rp/rph/form/RphForm.tsx`

**File Path:** `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\RphForm.tsx`

```tsx
// src/features/dashboard/components/shared/rp/rph/form/RphForm.tsx
"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { RphFormHeader } from "./RphFormHeader";
import {
  RphFormMainContain,
  type RphFormMainContainProps,
} from "./RphFormMainContain";
import { RphFormFooter } from "./RphFormFooter";
import { formatIsoDateLocal, resolveRphMinggu } from "./rphWeekCalendar";
import type { RphDocxData } from "./RphFormExportDocx";
import type { RphPdfOptions } from "./RphFormExportPdf";

export interface RphFormProps {
  minggu?: number | string | undefined;
  data?: RphDocxData | undefined;
  pdfOptions?: RphPdfOptions | undefined;
  selectedClassId?: string | undefined;
  midTableName?: string | undefined;
  topFetcher?: RphFormMainContainProps["topFetcher"];
  midFetcher?: RphFormMainContainProps["midFetcher"];
  onDelete?: (() => void) | undefined;
  deleteDisabled?: boolean | undefined;
  downloadDisabled?: boolean | undefined;
  className?: string | undefined;
}

export function RphForm({
  minggu,
  data,
  pdfOptions,
  selectedClassId,
  topFetcher,
  midFetcher,
  onDelete,
  deleteDisabled = false,
  downloadDisabled = false,
  className = "",
}: RphFormProps) {
  const [headerColor, setHeaderColor] = useState("#dcfce7");
  const todayIso = useMemo(() => formatIsoDateLocal(new Date()), []);

  const externalTarikh =
    typeof data?.tarikh === "string" && data.tarikh.trim().length > 0
      ? data.tarikh.trim()
      : undefined;

  const [selectedTarikh, setSelectedTarikh] = useState<string>(
    () => externalTarikh ?? todayIso,
  );

  const prevExternalTarikhRef = useRef<string | undefined>(externalTarikh);
  useEffect(() => {
    if (
      externalTarikh !== undefined &&
      externalTarikh !== prevExternalTarikhRef.current
    ) {
      prevExternalTarikhRef.current = externalTarikh;
      setSelectedTarikh(externalTarikh);
    }
  }, [externalTarikh]);

  const activeTarikh = selectedTarikh || todayIso;
  const activeMinggu = useMemo(
    () => resolveRphMinggu(minggu, activeTarikh),
    [minggu, activeTarikh],
  );

  const syncedData: RphDocxData = {
    ...data,
    tarikh: activeTarikh,
    minggu: activeMinggu,
  };

  return (
    <section
      aria-label="Halaman A4 — Borang RPH"
      style={{ fontFamily: "var(--neu-font-family)" }}
      className={`uni-font-scope -mx-4 flex w-[calc(100%+2rem)] min-w-0 flex-col gap-2 rounded-none bg-white p-1.5 font-normal sm:mx-0 sm:min-h-[297mm] sm:w-[210mm] sm:max-w-full sm:shrink-0 sm:gap-4 sm:p-[1.5rem] ${className}`.trim()}
    >
      <RphFormHeader
        minggu={activeMinggu}
        data={syncedData}
        pdfOptions={pdfOptions}
        disabled={downloadDisabled}
        tableHeaderColor={headerColor}
        onTableHeaderColorChange={setHeaderColor}
      />

      <RphFormMainContain
        className="min-w-0 flex-1"
        headerColor={headerColor}
        minggu={activeMinggu}
        tarikh={activeTarikh}
        onTarikhChange={setSelectedTarikh}
        {...(selectedClassId !== undefined ? { selectedClassId } : {})}
        {...(topFetcher !== undefined ? { topFetcher } : {})}
        {...(midFetcher !== undefined ? { midFetcher } : {})}
      />

      <RphFormFooter
        data={syncedData}
        pdfOptions={pdfOptions}
        {...(onDelete !== undefined ? { onDelete } : {})}
        deleteDisabled={deleteDisabled}
        downloadDisabled={downloadDisabled}
      />
    </section>
  );
}

export default RphForm;
```

## 2. `src/features/dashboard/components/shared/rp/rph/form/RphFormMainContain.tsx`

**File Path:** `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\RphFormMainContain.tsx`

```tsx
// src/features/dashboard/components/shared/rp/rph/form/RphFormMainContain.tsx
"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";
import { formatIsoDateLocal, getMalayDayFromDate } from "./rphWeekCalendar";
import {
  RPH_TOP_FIELDS,
  type RphTopFieldKey,
  type RphTopFieldMeta,
  type RphTopValues,
} from "./top-helper/rphTopFields";
import {
  createRphTopSupabaseFetcher,
  type RphTopPullFetcher,
} from "./top-helper/rphTopPull";
import { useRphTopTable } from "./top-helper/useRphTopTable";
import {
  RPH_MID_FIELDS,
  type RphMidFieldKey,
  type RphMidFieldMeta,
  type RphMidValues,
} from "./mid-helper/rphMidFields";
import {
  createRphMidSupabaseFetcher,
  type RphMidPullFetcher,
} from "./mid-helper/rphMidPull";
import { useRphMidTable } from "./mid-helper/useRphMidTable";
import {
  RPH_BOT_FIELDS,
  type RphBotFieldKey,
  type RphBotFieldMeta,
  type RphBotValues,
} from "./bot-helper/rphBotFields";
import type { RphBotPullFetcher } from "./bot-helper/rphBotPull";
import { useRphBotTable } from "./bot-helper/useRphBotTable";

export const NO_LESSON_TODAY_MESSAGE =
  "Tiada pengajaran dijumpai pada hari ini";

const MANUAL_ENTRY_SENTINEL = "__MANUAL_ENTRY__";
const AUTO_FETCHED_TOP_KEYS = new Set<RphTopFieldKey>([
  "nama",
  "subjek",
  "hari",
  "masa",
  "hingga",
]);

export interface RphFieldInputProps<
  TField extends { key: string; label: string; placeholder: string },
> {
  field: TField;
  value?: string;
  error?: string;
  onChange?: (value: string) => void;
  className?: string;
  disabled?: boolean;
}

export type RphTopInputProps = RphFieldInputProps<RphTopFieldMeta>;
export type RphMidInputProps = RphFieldInputProps<RphMidFieldMeta>;
export type RphBotInputProps = RphFieldInputProps<RphBotFieldMeta>;

export interface RphTopSlotProps {
  field: RphTopFieldMeta;
  value: string;
  error?: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}

export interface RphMidSlotProps {
  field: RphMidFieldMeta;
  value: string;
  error?: string;
  onChange: (value: string) => void;
}

export interface RphBotSlotProps {
  field: RphBotFieldMeta;
  value: string;
  error?: string;
  onChange: (value: string) => void;
}

export type {
  RphTopFieldKey,
  RphTopFieldMeta,
  RphTopValues,
  RphMidFieldKey,
  RphMidFieldMeta,
  RphMidValues,
  RphBotFieldKey,
  RphBotFieldMeta,
  RphBotValues,
};

export { RPH_TOP_FIELDS, RPH_MID_FIELDS, RPH_BOT_FIELDS };

export type RphTableFieldKey =
  | RphTopFieldKey
  | RphMidFieldKey
  | RphBotFieldKey;

export type RphTableFieldMeta =
  | RphTopFieldMeta
  | RphMidFieldMeta
  | RphBotFieldMeta;

export interface RphTableSlotProps {
  field: RphTableFieldMeta;
  value: string;
  error?: string;
  onChange: (value: string) => void;
}

export interface RphFormMainContainProps {
  className?: string;
  headerColor?: string;
  showErrors?: boolean;
  selectedClassId?: string;
  minggu?: number | string;
  tarikh?: string;
  onTarikhChange?: (nextTarikh: string) => void;
  midTableName?: string;
  autoPullTopOnMount?: boolean;
  autoPullMidOnMount?: boolean;
  initialTopValues?: Partial<RphTopValues>;
  initialMidValues?: Partial<RphMidValues>;
  initialBotValues?: Partial<RphBotValues>;
  topFetcher?: RphTopPullFetcher;
  midFetcher?: RphMidPullFetcher;
  botFetcher?: RphBotPullFetcher;
  renderFieldSlot?: (props: RphTableSlotProps) => React.ReactNode;
  renderTopSlot?: (props: RphTopSlotProps) => React.ReactNode;
  renderMidSlot?: (props: RphMidSlotProps) => React.ReactNode;
  renderBotSlot?: (props: RphBotSlotProps) => React.ReactNode;
}

export const RPH_TABLE_FIELDS: readonly RphTableFieldMeta[] = [
  ...RPH_TOP_FIELDS,
  ...RPH_MID_FIELDS,
  ...RPH_BOT_FIELDS,
] as const;

interface TeacherClassOption {
  id: string;
  class_name: string;
  subject: string;
}

interface JadualTimeSlot {
  masa: string;
  hingga: string;
  subjek: string;
}

interface ClassRptItemRow {
  id: string;
  theme: string;
  topic: string;
  content_standard: string;
  learning_standard: string;
}

interface DropdownOptionItem {
  value: string;
  label: string;
  meta?: string;
}

function formatMinutesToHhMm(mins: unknown): string {
  if (typeof mins !== "number" || !Number.isFinite(mins) || mins < 0) {
    return "";
  }
  const total = Math.floor(mins);
  const hh = String(Math.floor(total / 60) % 24).padStart(2, "0");
  const mm = String(total % 60).padStart(2, "0");
  return `${hh}:${mm}`;
}

function normalizeTimeValue(raw: unknown): string {
  if (typeof raw !== "string") return "";
  const trimmed = raw.trim();
  if (!trimmed) return "";

  const hhmmss = trimmed.match(/^([01]?\d|2[0-3]):([0-5]\d)(?::[0-5]\d)?$/);
  if (hhmmss?.[1] && hhmmss[2]) {
    return `${hhmmss[1].padStart(2, "0")}:${hhmmss[2]}`;
  }

  const compact = trimmed.replace(/:/g, "");
  const hhmm = compact.match(/^([01]?\d|2[0-3])([0-5]\d)$/);
  if (hhmm?.[1] && hhmm[2]) {
    return `${hhmm[1].padStart(2, "0")}:${hhmm[2]}`;
  }

  return trimmed;
}

function formatCompactMasa(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return "";

  const hhmmss = trimmed.match(/^([01]?\d|2[0-3]):([0-5]\d)(?::[0-5]\d)?$/);
  if (hhmmss?.[1] && hhmmss[2]) {
    return `${hhmmss[1].padStart(2, "0")}${hhmmss[2]}`;
  }

  const digitsOnly = trimmed.replace(/\D/g, "");
  if (digitsOnly.length === 3 || digitsOnly.length === 4) {
    return digitsOnly.padStart(4, "0");
  }

  return trimmed;
}

function formatInputValueForField(
  field: RphTopFieldMeta,
  rawValue: string,
): string {
  if (!rawValue) return "";
  if (field.inputType === "time") {
    const normalized = normalizeTimeValue(rawValue);
    return /^([01]\d|2[0-3]):([0-5]\d)$/.test(normalized) ? normalized : "";
  }
  if (field.key === "masa") {
    return formatCompactMasa(rawValue);
  }
  return rawValue;
}

function parseMasaAndHingga(row: {
  masa?: unknown;
  hingga?: unknown;
  start_minutes?: unknown;
  end_minutes?: unknown;
}): { masa: string; hingga: string } {
  const rawMasa = typeof row.masa === "string" ? row.masa.trim() : "";

  const colonRangeMatch = rawMasa.match(
    /(\d{1,2}:\d{2})(?::\d{2})?\s*(?:-|–|—|hingga|to|sampai)\s*(\d{1,2}:\d{2})(?::\d{2})?/i,
  );

  const compactRangeMatch = rawMasa.match(
    /(\d{3,4})\s*(?:-|–|—|hingga|to|sampai)\s*(\d{3,4})/i,
  );

  const fromMinutesStart = formatMinutesToHhMm(row.start_minutes);
  const fromMinutesEnd = formatMinutesToHhMm(row.end_minutes);
  const explicitHingga = normalizeTimeValue(row.hingga);

  const startRaw =
    colonRangeMatch?.[1] ?? compactRangeMatch?.[1] ?? rawMasa;
  const endRaw = colonRangeMatch?.[2] ?? compactRangeMatch?.[2] ?? "";

  const rawStartNormalized = normalizeTimeValue(startRaw) || fromMinutesStart;
  const masa = formatCompactMasa(rawStartNormalized);
  const hingga = explicitHingga || normalizeTimeValue(endRaw) || fromMinutesEnd;

  return { masa, hingga };
}

async function fetchTeacherClassesList(): Promise<TeacherClassOption[]> {
  const supabase = getSupabaseBrowserClient();
  const { data: authData, error: authError } = await supabase.auth.getUser();
  if (authError || !authData.user) {
    return [];
  }

  const { data, error } = await supabase
    .from("teacher_classes")
    .select("id, class_name, subject")
    .eq("teacher_id", authData.user.id)
    .order("class_name", { ascending: true });

  if (error || !Array.isArray(data)) {
    return [];
  }

  return (data as Array<Record<string, unknown>>)
    .map((row) => ({
      id: String(row.id ?? ""),
      class_name: String(row.class_name ?? "").trim(),
      subject: String(row.subject ?? "").trim(),
    }))
    .filter((item) => item.id && item.class_name);
}

async function fetchKelasJadualSlotsForDay(params: {
  kelasId?: string | undefined;
  subjek?: string | undefined;
  hari: string;
}): Promise<JadualTimeSlot[]> {
  if (!params.kelasId || params.kelasId.trim().length === 0) {
    return [];
  }

  const supabase = getSupabaseBrowserClient();
  const { data: authData, error: authError } = await supabase.auth.getUser();
  if (authError || !authData.user) {
    return [];
  }

  const { data, error } = await supabase
    .from("kelas_jadual")
    .select("hari, masa, hingga, start_minutes, end_minutes, subjek, sort_order")
    .eq("kelas_id", params.kelasId.trim())
    .eq("user_id", authData.user.id)
    .order("sort_order", { ascending: true });

  if (error || !Array.isArray(data)) {
    return [];
  }

  const targetDayLower = params.hari.trim().toLowerCase();
  const rows = data as Array<Record<string, unknown>>;
  const dayMatchedRows = rows.filter(
    (row) =>
      String(row.hari ?? "")
        .trim()
        .toLowerCase() === targetDayLower,
  );

  if (dayMatchedRows.length === 0) {
    return [];
  }

  const cleanSubject = params.subjek?.trim().toLowerCase() ?? "";
  const subjectMatched = cleanSubject
    ? dayMatchedRows.filter((row) =>
        String(row.subjek ?? "")
          .toLowerCase()
          .includes(cleanSubject),
      )
    : [];

  const candidateRows =
    subjectMatched.length > 0 ? subjectMatched : dayMatchedRows;

  const slots: JadualTimeSlot[] = [];
  for (const row of candidateRows) {
    const { masa, hingga } = parseMasaAndHingga(row);
    const subjek = String(row.subjek ?? "").trim();
    if (masa || hingga || subjek) {
      slots.push({ masa, hingga, subjek });
    }
  }

  return slots;
}

async function fetchClassRptItemsForWeek(params: {
  classId?: string | undefined;
  week?: number | string | undefined;
  subject?: string | undefined;
}): Promise<ClassRptItemRow[]> {
  if (!params.classId || params.classId.trim().length === 0) {
    return [];
  }

  const supabase = getSupabaseBrowserClient();
  const { data: authData, error: authError } = await supabase.auth.getUser();
  if (authError || !authData.user) {
    return [];
  }

  let query = supabase
    .from("class_rpt_items")
    .select(
      "id, theme, topic, content_standard, learning_standard, subject, week, sort_order",
    )
    .eq("class_id", params.classId.trim())
    .eq("teacher_id", authData.user.id)
    .order("sort_order", { ascending: true });

  const numericWeek = Number(params.week);
  if (Number.isFinite(numericWeek) && numericWeek > 0) {
    query = query.eq("week", Math.floor(numericWeek));
  }

  const { data, error } = await query;
  if (error || !Array.isArray(data)) {
    return [];
  }

  const cleanSubject = params.subject?.trim().toLowerCase() ?? "";
  const rows = data as Array<Record<string, unknown>>;
  const filteredRows = cleanSubject
    ? rows.filter((row) => {
        const rowSub = String(row.subject ?? "").toLowerCase();
        return !rowSub || rowSub.includes(cleanSubject);
      })
    : rows;

  return filteredRows.map((row) => ({
    id: String(row.id ?? ""),
    theme: String(row.theme ?? "").trim(),
    topic: String(row.topic ?? "").trim(),
    content_standard: String(row.content_standard ?? "").trim(),
    learning_standard: String(row.learning_standard ?? "").trim(),
  }));
}

function useRowSyncedTextareaHeight(
  ref: React.RefObject<HTMLTextAreaElement | null>,
  value?: string,
) {
  const syncWithRowHeight = useCallback(() => {
    const el = ref.current;
    if (!el) return;

    el.style.height = "";
    if (el.scrollHeight > el.clientHeight) {
      el.style.height = `${el.scrollHeight}px`;
    }
  }, [ref]);

  useEffect(() => {
    syncWithRowHeight();
  }, [syncWithRowHeight, value]);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof ResizeObserver === "undefined") return;

    const rowEl = el.closest("tr") ?? el.parentElement;
    if (!rowEl) return;

    const observer = new ResizeObserver(() => {
      syncWithRowHeight();
    });
    observer.observe(rowEl);

    return () => {
      observer.disconnect();
    };
  }, [ref, syncWithRowHeight]);

  return syncWithRowHeight;
}

function renderFieldError(error?: string, showErrors = true): React.ReactNode {
  if (!showErrors || !error) {
    return null;
  }
  return (
    <span
      role="alert"
      className="mt-0.5 block max-w-full break-words px-[0.25rem] font-normal leading-tight text-red-600"
    >
      {error}
    </span>
  );
}

interface SelectableOrManualFieldProps {
  name: string;
  label: string;
  placeholder: string;
  value: string;
  error?: string;
  options: DropdownOptionItem[];
  emptyPlaceholder: string;
  allowManual?: boolean;
  disabled?: boolean;
  onChange: (value: string) => void;
  onSelectOption?: (option: DropdownOptionItem) => void;
  minHeightClass?: string;
  className?: string;
}

function SelectableOrManualField({
  name,
  label,
  placeholder,
  value,
  error,
  options,
  emptyPlaceholder,
  allowManual = true,
  disabled = false,
  onChange,
  onSelectOption,
  minHeightClass = "min-h-[2em]",
  className = "",
}: SelectableOrManualFieldProps) {
  const hasMatchInOptions = useMemo(
    () =>
      Boolean(value.trim()) &&
      options.some((opt) => opt.value === value || opt.label === value),
    [options, value],
  );

  const [forceManual, setForceManual] = useState(false);
  const showManualInput =
    allowManual &&
    (forceManual ||
      (Boolean(value.trim()) && !hasMatchInOptions) ||
      options.length === 0);

  const borderStateClass = error
    ? "border border-red-600 focus:border-red-600"
    : "border border-slate-200 focus:border-slate-400";
  const stateSurfaceClass = disabled
    ? "cursor-not-allowed bg-slate-50 text-slate-700"
    : "bg-white text-slate-900";

  return (
    <div className="flex w-full min-w-0 max-w-full flex-col gap-1 bg-white p-0.5">
      {options.length > 0 && (
        <select
          name={`${name}Select`}
          aria-label={label}
          aria-invalid={Boolean(error)}
          aria-disabled={disabled}
          disabled={disabled}
          value={showManualInput ? MANUAL_ENTRY_SENTINEL : value}
          onChange={(e) => {
            const next = e.target.value;
            if (allowManual && next === MANUAL_ENTRY_SENTINEL) {
              setForceManual(true);
              return;
            }
            setForceManual(false);
            onChange(next);
            const matched = options.find((opt) => opt.value === next);
            if (matched) {
              onSelectOption?.(matched);
            }
          }}
          style={{ fontFamily: "var(--neu-font-family)" }}
          className={`block ${minHeightClass} w-full min-w-0 max-w-full rounded-[0.25rem] ${borderStateClass} ${stateSurfaceClass} px-[0.25rem] py-[0.125rem] font-normal leading-tight focus:outline-none sm:px-[0.5rem] sm:py-[0.1875rem] ${className}`.trim()}
        >
          <option value="">{emptyPlaceholder}</option>
          {options.map((opt, idx) => (
            <option key={`${opt.value}-${idx}`} value={opt.value}>
              {opt.meta ? `${opt.label} (${opt.meta})` : opt.label}
            </option>
          ))}
          {allowManual && (
            <option value={MANUAL_ENTRY_SENTINEL}>Taip manual...</option>
          )}
        </select>
      )}

      {showManualInput && (
        <input
          type="text"
          name={name}
          aria-label={label}
          aria-invalid={Boolean(error)}
          aria-disabled={disabled}
          disabled={disabled}
          readOnly={disabled}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          style={{ fontFamily: "var(--neu-font-family)" }}
          className={`block min-h-[2em] w-full min-w-0 max-w-full rounded-[0.25rem] ${borderStateClass} ${stateSurfaceClass} px-[0.25rem] py-[0.125rem] font-normal leading-tight focus:outline-none sm:px-[0.5rem] sm:py-[0.1875rem] ${className}`.trim()}
        />
      )}
    </div>
  );
}

export function RphTopFieldInput({
  field,
  value,
  error,
  onChange,
  className = "",
  disabled = false,
}: RphTopInputProps) {
  const borderStateClass = error
    ? "border border-red-600 focus:border-red-600"
    : "border-0 focus:outline-none";
  const stateSurfaceClass = disabled
    ? "cursor-not-allowed bg-slate-50 text-slate-700"
    : "bg-white text-slate-900";
  const sharedClass = `block min-h-[2em] w-full min-w-0 max-w-full overflow-hidden rounded-[0.25rem] ${borderStateClass} ${stateSurfaceClass} px-[0.25rem] py-[0.125rem] font-normal leading-tight focus:outline-none sm:px-[0.5rem] sm:py-[0.1875rem] ${className}`.trim();

  if (value !== undefined || onChange !== undefined) {
    return (
      <input
        type={field.inputType}
        name={field.key}
        aria-label={field.label}
        aria-invalid={Boolean(error)}
        aria-disabled={disabled}
        disabled={disabled}
        readOnly={disabled}
        placeholder={field.placeholder}
        value={value ?? ""}
        onChange={(e) => onChange?.(e.target.value)}
        style={{ fontFamily: "var(--neu-font-family)" }}
        className={sharedClass}
      />
    );
  }

  return (
    <input
      type={field.inputType}
      name={field.key}
      aria-label={field.label}
      aria-disabled={disabled}
      disabled={disabled}
      readOnly={disabled}
      placeholder={field.placeholder}
      style={{ fontFamily: "var(--neu-font-family)" }}
      className={sharedClass}
    />
  );
}

export function RphMidFieldInput({
  field,
  value,
  error,
  onChange,
  className = "",
  disabled = false,
}: RphMidInputProps) {
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const syncHeight = useRowSyncedTextareaHeight(textareaRef, value);

  const borderStateClass = error
    ? "border border-red-600 focus:border-red-600"
    : "border-0 focus:outline-none";
  const stateSurfaceClass = disabled
    ? "cursor-not-allowed bg-slate-50 text-slate-700"
    : "bg-white text-slate-900";
  const sharedClass = `block min-h-[3.5em] w-full min-w-0 max-w-full resize-none overflow-hidden rounded-[0.25rem] ${borderStateClass} ${stateSurfaceClass} px-[0.35rem] py-[0.25rem] text-left align-top font-normal leading-snug placeholder:text-left placeholder:align-top focus:outline-none sm:px-[0.5rem] sm:py-[0.3rem] ${className}`.trim();

  if (field.inputType === "textarea") {
    if (value !== undefined || onChange !== undefined) {
      return (
        <textarea
          ref={textareaRef}
          name={field.key}
          aria-label={field.label}
          aria-invalid={Boolean(error)}
          disabled={disabled}
          readOnly={disabled}
          placeholder={field.placeholder}
          rows={1}
          value={value ?? ""}
          onChange={(e) => {
            onChange?.(e.target.value);
            requestAnimationFrame(syncHeight);
          }}
          style={{ fontFamily: "var(--neu-font-family)" }}
          className={sharedClass}
        />
      );
    }

    return (
      <textarea
        ref={textareaRef}
        name={field.key}
        aria-label={field.label}
        disabled={disabled}
        readOnly={disabled}
        placeholder={field.placeholder}
        rows={1}
        onChange={() => {
          requestAnimationFrame(syncHeight);
        }}
        style={{ fontFamily: "var(--neu-font-family)" }}
        className={sharedClass}
      />
    );
  }

  if (value !== undefined || onChange !== undefined) {
    return (
      <input
        type="text"
        name={field.key}
        aria-label={field.label}
        aria-invalid={Boolean(error)}
        disabled={disabled}
        readOnly={disabled}
        placeholder={field.placeholder}
        value={value ?? ""}
        onChange={(e) => onChange?.(e.target.value)}
        style={{ fontFamily: "var(--neu-font-family)" }}
        className={sharedClass}
      />
    );
  }

  return (
    <input
      type="text"
      name={field.key}
      aria-label={field.label}
      disabled={disabled}
      readOnly={disabled}
      placeholder={field.placeholder}
      style={{ fontFamily: "var(--neu-font-family)" }}
      className={sharedClass}
    />
  );
}

export function RphBotFieldInput({
  field,
  value,
  error,
  onChange,
  className = "",
  disabled = false,
}: RphBotInputProps) {
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const syncHeight = useRowSyncedTextareaHeight(textareaRef, value);

  const defaultMinHeightClass =
    field.key === "aktivitiPdpc"
      ? "min-h-[8em]"
      : field.key === "refleksi"
        ? "min-h-[5em]"
        : "min-h-[3.5em]";

  const borderStateClass = error
    ? "border border-red-600 focus:border-red-600"
    : "border-0 focus:outline-none";
  const stateSurfaceClass = disabled
    ? "cursor-not-allowed bg-slate-50 text-slate-700"
    : "bg-white text-slate-900";
  const sharedClass = `block ${defaultMinHeightClass} w-full min-w-0 max-w-full resize-none overflow-hidden rounded-[0.25rem] ${borderStateClass} ${stateSurfaceClass} px-[0.35rem] py-[0.25rem] text-left align-top font-normal leading-snug placeholder:text-left placeholder:align-top focus:outline-none sm:px-[0.5rem] sm:py-[0.3rem] ${className}`.trim();

  if (value !== undefined || onChange !== undefined) {
    return (
      <textarea
        ref={textareaRef}
        name={field.key}
        aria-label={field.label}
        aria-invalid={Boolean(error)}
        disabled={disabled}
        readOnly={disabled}
        placeholder={field.placeholder}
        rows={1}
        value={value ?? ""}
        onChange={(e) => {
          onChange?.(e.target.value);
          requestAnimationFrame(syncHeight);
        }}
        style={{ fontFamily: "var(--neu-font-family)" }}
        className={sharedClass}
      />
    );
  }

  return (
    <textarea
      ref={textareaRef}
      name={field.key}
      aria-label={field.label}
      disabled={disabled}
      readOnly={disabled}
      placeholder={field.placeholder}
      rows={1}
      onChange={() => {
        requestAnimationFrame(syncHeight);
      }}
      style={{ fontFamily: "var(--neu-font-family)" }}
      className={sharedClass}
    />
  );
}

export function renderTopFieldInput(
  field: RphTopFieldMeta,
  options?: {
    value?: string;
    error?: string;
    onChange?: (value: string) => void;
    renderSlot?: (props: RphTopSlotProps) => React.ReactNode;
    disabled?: boolean;
  },
): React.ReactNode {
  const safeValue = options?.value ?? "";
  const safeOnChange = options?.onChange ?? (() => {});
  const isDisabled = Boolean(options?.disabled);

  if (options?.renderSlot) {
    return options.renderSlot({
      field,
      value: safeValue,
      ...(options.error !== undefined ? { error: options.error } : {}),
      onChange: safeOnChange,
      disabled: isDisabled,
    });
  }

  return (
    <RphTopFieldInput
      field={field}
      value={safeValue}
      {...(options?.error !== undefined ? { error: options.error } : {})}
      onChange={safeOnChange}
      disabled={isDisabled}
    />
  );
}

export function renderMidFieldInput(
  field: RphMidFieldMeta,
  options?: {
    value?: string;
    error?: string;
    onChange?: (value: string) => void;
    renderSlot?: (props: RphMidSlotProps) => React.ReactNode;
  },
): React.ReactNode {
  const safeValue = options?.value ?? "";
  const safeOnChange = options?.onChange ?? (() => {});

  if (options?.renderSlot) {
    return options.renderSlot({
      field,
      value: safeValue,
      ...(options.error !== undefined ? { error: options.error } : {}),
      onChange: safeOnChange,
    });
  }

  return (
    <RphMidFieldInput
      field={field}
      value={safeValue}
      {...(options?.error !== undefined ? { error: options.error } : {})}
      onChange={safeOnChange}
    />
  );
}

export function renderBotFieldInput(
  field: RphBotFieldMeta,
  options?: {
    value?: string;
    error?: string;
    onChange?: (value: string) => void;
    renderSlot?: (props: RphBotSlotProps) => React.ReactNode;
  },
): React.ReactNode {
  const safeValue = options?.value ?? "";
  const safeOnChange = options?.onChange ?? (() => {});

  if (options?.renderSlot) {
    return options.renderSlot({
      field,
      value: safeValue,
      ...(options.error !== undefined ? { error: options.error } : {}),
      onChange: safeOnChange,
    });
  }

  return (
    <RphBotFieldInput
      field={field}
      value={safeValue}
      {...(options?.error !== undefined ? { error: options.error } : {})}
      onChange={safeOnChange}
    />
  );
}

export function RphFormMainContain({
  className = "",
  headerColor = "#dcfce7",
  showErrors = true,
  selectedClassId,
  minggu,
  tarikh,
  onTarikhChange,
  autoPullTopOnMount = true,
  autoPullMidOnMount = true,
  initialTopValues,
  initialMidValues,
  initialBotValues,
  topFetcher,
  midFetcher,
  botFetcher,
  renderFieldSlot,
  renderTopSlot,
  renderMidSlot,
  renderBotSlot,
}: RphFormMainContainProps) {
  const todayIso = useMemo(() => formatIsoDateLocal(new Date()), []);
  const [classOptions, setClassOptions] = useState<TeacherClassOption[]>([]);
  const [hasLoadedClasses, setHasLoadedClasses] = useState<boolean>(false);
  const [resolvedClassId, setResolvedClassId] = useState<string | undefined>(
    selectedClassId,
  );
  const [daySlots, setDaySlots] = useState<JadualTimeSlot[]>([]);
  const [rptItems, setRptItems] = useState<ClassRptItemRow[]>([]);

  useEffect(() => {
    if (selectedClassId !== undefined) {
      setResolvedClassId(selectedClassId);
    }
  }, [selectedClassId]);

  useEffect(() => {
    let active = true;
    void fetchTeacherClassesList().then((list) => {
      if (!active) return;
      setClassOptions(list);
      setHasLoadedClasses(true);
    });
    return () => {
      active = false;
    };
  }, []);

  const effectiveInitialTopValues = useMemo<Partial<RphTopValues>>(
    () => ({
      tarikh: tarikh ?? initialTopValues?.tarikh ?? todayIso,
      hari: getMalayDayFromDate(tarikh ?? initialTopValues?.tarikh ?? todayIso),
      ...initialTopValues,
      kelas: initialTopValues?.kelas ?? "",
    }),
    [tarikh, initialTopValues, todayIso],
  );

  const activeClassId = resolvedClassId ?? selectedClassId;

  const activeTarikh = useMemo(() => {
    const raw =
      initialTopValues?.tarikh !== undefined && initialTopValues.tarikh !== ""
        ? initialTopValues.tarikh
        : tarikh;
    return raw || todayIso;
  }, [initialTopValues?.tarikh, tarikh, todayIso]);

  const derivedHari = useMemo(
    () => getMalayDayFromDate(activeTarikh),
    [activeTarikh],
  );

  const effectiveTopFetcher = useMemo<RphTopPullFetcher>(
    () =>
      topFetcher ??
      createRphTopSupabaseFetcher({
        ...(activeClassId !== undefined ? { classId: activeClassId } : {}),
        hari: derivedHari,
        tarikh: activeTarikh,
      }),
    [topFetcher, activeClassId, derivedHari, activeTarikh],
  );

  const topTable = useRphTopTable({
    initialValues: effectiveInitialTopValues,
    defaultFetcher: effectiveTopFetcher,
  });

  const currentTarikh = topTable.values.tarikh || activeTarikh;
  const currentHari = useMemo(
    () => getMalayDayFromDate(currentTarikh),
    [currentTarikh],
  );

  const setTopFieldRef = useRef(topTable.setFieldValue);
  setTopFieldRef.current = topTable.setFieldValue;

  const pullTopDataRef = useRef(topTable.pullTopData);
  pullTopDataRef.current = topTable.pullTopData;

  const currentSubjekRef = useRef(topTable.values.subjek);
  currentSubjekRef.current = topTable.values.subjek;

  const setMidFieldRef = useRef<((key: RphMidFieldKey, nextValue: string) => void) | null>(null);
  const currentTemaRef = useRef<string>("");

  const didAutoPullTopRef = useRef(false);
  const lastClassPullIdRef = useRef<string | undefined>(selectedClassId);
  const lastJadualSyncKeyRef = useRef<string | null>(null);
  const jadualRequestSeqRef = useRef(0);
  const lastMidSyncKeyRef = useRef<string | null>(null);
  const midRequestSeqRef = useRef(0);
  const rptRequestSeqRef = useRef(0);

  const syncMasaAndHinggaFromSlots = useCallback(
    (slots: JadualTimeSlot[], preferredMasa?: string) => {
      if (slots.length === 0) {
        setTopFieldRef.current("masa", "");
        setTopFieldRef.current("hingga", "");
        return;
      }

      const targetMasa = preferredMasa ? formatCompactMasa(preferredMasa) : "";
      const matchedSlot =
        (targetMasa
          ? slots.find((s) => formatCompactMasa(s.masa) === targetMasa)
          : undefined) ?? slots[0]!;

      setTopFieldRef.current("masa", formatCompactMasa(matchedSlot.masa));
      setTopFieldRef.current("hingga", matchedSlot.hingga);
    },
    [],
  );

  const handleSelectClassOption = useCallback((cls: TeacherClassOption) => {
    setResolvedClassId(cls.id);
    lastJadualSyncKeyRef.current = null;
    setTopFieldRef.current("kelas", cls.class_name);
    if (cls.subject) {
      setTopFieldRef.current("subjek", cls.subject);
    }
  }, []);

  const handleTopFieldChange = useCallback(
    (key: RphTopFieldKey, nextVal: string) => {
      if (AUTO_FETCHED_TOP_KEYS.has(key)) {
        return;
      }

      setTopFieldRef.current(key, nextVal);
      if (key === "tarikh") {
        onTarikhChange?.(nextVal);
        setTopFieldRef.current("hari", getMalayDayFromDate(nextVal));
      } else if (key === "kelas") {
        const matched = classOptions.find(
          (c) => c.class_name.toLowerCase() === nextVal.trim().toLowerCase(),
        );
        setResolvedClassId(matched ? matched.id : undefined);
        lastJadualSyncKeyRef.current = null;
        if (matched?.subject) {
          setTopFieldRef.current("subjek", matched.subject);
        } else {
          setTopFieldRef.current("subjek", "");
          setTopFieldRef.current("masa", "");
          setTopFieldRef.current("hingga", "");
        }
      }
    },
    [onTarikhChange, classOptions],
  );

  useEffect(() => {
    setTopFieldRef.current("hari", currentHari);
  }, [currentHari]);

  const effectiveMidFetcher = useMemo<RphMidPullFetcher>(
    () =>
      midFetcher ??
      createRphMidSupabaseFetcher({
        ...(activeClassId !== undefined ? { classId: activeClassId } : {}),
        ...(topTable.values.subjek ? { subject: topTable.values.subjek } : {}),
        ...(minggu !== undefined ? { week: minggu } : {}),
        date: currentTarikh,
      }),
    [
      midFetcher,
      activeClassId,
      topTable.values.subjek,
      minggu,
      currentTarikh,
    ],
  );

  const midTable = useRphMidTable({
    ...(initialMidValues !== undefined ? { initialValues: initialMidValues } : {}),
    defaultFetcher: effectiveMidFetcher,
  });

  setMidFieldRef.current = midTable.setFieldValue;
  currentTemaRef.current = midTable.values.temaBidangTajuk;

  const pullMidDataRef = useRef(midTable.pullMidData);
  pullMidDataRef.current = midTable.pullMidData;

  const botTable = useRphBotTable({
    ...(initialBotValues !== undefined ? { initialValues: initialBotValues } : {}),
    ...(botFetcher !== undefined ? { defaultFetcher: botFetcher } : {}),
  });

  useEffect(() => {
    if (!autoPullTopOnMount || didAutoPullTopRef.current) {
      return;
    }
    didAutoPullTopRef.current = true;
    void pullTopDataRef.current(effectiveTopFetcher).then(() => {
      if (!selectedClassId && !(initialTopValues?.kelas ?? "").trim()) {
        setTopFieldRef.current("kelas", "");
        setTopFieldRef.current("subjek", "");
        setTopFieldRef.current("masa", "");
        setTopFieldRef.current("hingga", "");
      }
      setTopFieldRef.current("hari", getMalayDayFromDate(currentTarikh));
    });
  }, [
    autoPullTopOnMount,
    effectiveTopFetcher,
    currentTarikh,
    selectedClassId,
    initialTopValues?.kelas,
  ]);

  useEffect(() => {
    if (
      activeClassId &&
      activeClassId !== lastClassPullIdRef.current &&
      didAutoPullTopRef.current
    ) {
      lastClassPullIdRef.current = activeClassId;
      void pullTopDataRef.current(effectiveTopFetcher).then(() => {
        setTopFieldRef.current("hari", getMalayDayFromDate(currentTarikh));
      });
    }
  }, [activeClassId, effectiveTopFetcher, currentTarikh]);

  useEffect(() => {
    const jadualKey = `${activeClassId ?? ""}::${currentHari}::${currentTarikh}`;
    if (lastJadualSyncKeyRef.current === jadualKey) {
      return;
    }
    lastJadualSyncKeyRef.current = jadualKey;

    const seq = ++jadualRequestSeqRef.current;
    void fetchKelasJadualSlotsForDay({
      kelasId: activeClassId,
      subjek: currentSubjekRef.current,
      hari: currentHari,
    }).then((slots) => {
      if (jadualRequestSeqRef.current !== seq) {
        return;
      }

      setDaySlots(slots);

      if (slots.length > 0) {
        const firstSlot = slots[0]!;
        syncMasaAndHinggaFromSlots(slots, firstSlot.masa);
        if (firstSlot.subjek && !currentSubjekRef.current.trim()) {
          setTopFieldRef.current("subjek", firstSlot.subjek);
        }
        if (currentTemaRef.current === NO_LESSON_TODAY_MESSAGE) {
          setMidFieldRef.current?.("temaBidangTajuk", "");
        }
      } else if (activeClassId) {
        setTopFieldRef.current("masa", "");
        setTopFieldRef.current("hingga", "");
        setMidFieldRef.current?.("temaBidangTajuk", NO_LESSON_TODAY_MESSAGE);
      } else {
        setTopFieldRef.current("masa", "");
        setTopFieldRef.current("hingga", "");
      }
    });
  }, [activeClassId, currentHari, currentTarikh, syncMasaAndHinggaFromSlots]);

  useEffect(() => {
    const seq = ++rptRequestSeqRef.current;
    void fetchClassRptItemsForWeek({
      classId: activeClassId,
      week: minggu,
      subject: topTable.values.subjek,
    }).then((items) => {
      if (rptRequestSeqRef.current !== seq) return;
      setRptItems(items);
    });
  }, [activeClassId, minggu, topTable.values.subjek]);

  const temaDropdownOptions = useMemo<DropdownOptionItem[]>(() => {
    const seen = new Set<string>();
    const list: DropdownOptionItem[] = [];
    for (const row of rptItems) {
      const displayValue = row.topic ? `${row.theme} — ${row.topic}` : row.theme;
      if (!displayValue || seen.has(displayValue)) continue;
      seen.add(displayValue);
      list.push({
        value: displayValue,
        label: displayValue,
        ...(row.theme ? { meta: row.theme } : {}),
      });
    }
    return list;
  }, [rptItems]);

  const selectedThemeKey = useMemo(() => {
    const current = midTable.values.temaBidangTajuk.trim().toLowerCase();
    if (!current || current === NO_LESSON_TODAY_MESSAGE.toLowerCase()) {
      return "";
    }
    const exactMatch = rptItems.find((row) => {
      const combined = (
        row.topic ? `${row.theme} — ${row.topic}` : row.theme
      ).toLowerCase();
      return combined === current || row.theme.toLowerCase() === current;
    });
    if (exactMatch) {
      return exactMatch.theme.toLowerCase();
    }
    return current.split("—")[0]?.trim() ?? current;
  }, [rptItems, midTable.values.temaBidangTajuk]);

  const skDropdownOptions = useMemo<DropdownOptionItem[]>(() => {
    const sourceRows = selectedThemeKey
      ? rptItems.filter(
          (row) =>
            row.theme.toLowerCase() === selectedThemeKey ||
            (row.topic ? `${row.theme} — ${row.topic}` : row.theme)
              .toLowerCase()
              .includes(selectedThemeKey),
        )
      : rptItems;

    const seen = new Set<string>();
    const list: DropdownOptionItem[] = [];
    for (const row of sourceRows) {
      if (!row.content_standard || seen.has(row.content_standard)) continue;
      seen.add(row.content_standard);
      list.push({
        value: row.content_standard,
        label: row.content_standard,
      });
    }
    return list;
  }, [rptItems, selectedThemeKey]);

  const spDropdownOptions = useMemo<DropdownOptionItem[]>(() => {
    const currentSk = midTable.values.standardKandungan.trim().toLowerCase();
    const sourceRows = rptItems.filter((row) => {
      const themeOk =
        !selectedThemeKey ||
        row.theme.toLowerCase() === selectedThemeKey ||
        (row.topic ? `${row.theme} — ${row.topic}` : row.theme)
          .toLowerCase()
          .includes(selectedThemeKey);
      const skOk =
        !currentSk || row.content_standard.toLowerCase() === currentSk;
      return themeOk && skOk;
    });

    const seen = new Set<string>();
    const list: DropdownOptionItem[] = [];
    for (const row of sourceRows) {
      if (!row.learning_standard || seen.has(row.learning_standard)) continue;
      seen.add(row.learning_standard);
      list.push({
        value: row.learning_standard,
        label: row.learning_standard,
      });
    }
    return list;
  }, [rptItems, selectedThemeKey, midTable.values.standardKandungan]);

  const handleMidFieldChange = useCallback(
    (key: RphMidFieldKey, nextVal: string) => {
      const prevVal = midTable.values[key];
      midTable.setFieldValue(key, nextVal);
      if (key === "temaBidangTajuk" && nextVal !== prevVal) {
        midTable.setFieldValue("standardKandungan", "");
        midTable.setFieldValue("standardPembelajaran", "");
      } else if (key === "standardKandungan" && nextVal !== prevVal) {
        midTable.setFieldValue("standardPembelajaran", "");
      }
    },
    [midTable],
  );

  useEffect(() => {
    if (!autoPullMidOnMount) {
      return;
    }

    const syncKey = `${activeClassId ?? ""}::${topTable.values.subjek}::${minggu ?? ""}::${currentTarikh}::${currentHari}`;
    if (lastMidSyncKeyRef.current === syncKey) {
      return;
    }
    lastMidSyncKeyRef.current = syncKey;

    const seq = ++midRequestSeqRef.current;
    void pullMidDataRef.current(effectiveMidFetcher).then((nextVals) => {
      if (midRequestSeqRef.current !== seq || !nextVals) {
        return;
      }
      if (
        currentTemaRef.current === NO_LESSON_TODAY_MESSAGE &&
        nextVals.temaBidangTajuk
      ) {
        setMidFieldRef.current?.("temaBidangTajuk", nextVals.temaBidangTajuk);
      }
    });
  }, [
    autoPullMidOnMount,
    effectiveMidFetcher,
    activeClassId,
    topTable.values.subjek,
    minggu,
    currentTarikh,
    currentHari,
  ]);

  const namaField = RPH_TOP_FIELDS[0]!;
  const subjekField = RPH_TOP_FIELDS[1]!;
  const kelasField = RPH_TOP_FIELDS[2]!;
  const hariField = RPH_TOP_FIELDS[3]!;
  const tarikhField = RPH_TOP_FIELDS[4]!;
  const masaField = RPH_TOP_FIELDS[5]!;
  const hinggaField = RPH_TOP_FIELDS[6]!;

  const temaBidangTajukField = RPH_MID_FIELDS[0]!;
  const standardKandunganField = RPH_MID_FIELDS[1]!;
  const standardPembelajaranField = RPH_MID_FIELDS[2]!;

  const objektifPembelajaranField = RPH_BOT_FIELDS[0]!;
  const aktivitiPdpcField = RPH_BOT_FIELDS[1]!;
  const refleksiField = RPH_BOT_FIELDS[2]!;

  const resolveTopSlot: ((props: RphTopSlotProps) => React.ReactNode) | undefined =
    renderTopSlot ??
    (renderFieldSlot
      ? ({ field, value, error, onChange, disabled }) =>
          renderFieldSlot({
            field,
            value,
            ...(error !== undefined ? { error } : {}),
            onChange,
            ...(disabled !== undefined ? { disabled } : {}),
          })
      : undefined);

  const resolveMidSlot: ((props: RphMidSlotProps) => React.ReactNode) | undefined =
    renderMidSlot ??
    (renderFieldSlot
      ? ({ field, value, error, onChange }) =>
          renderFieldSlot({
            field,
            value,
            ...(error !== undefined ? { error } : {}),
            onChange,
          })
      : undefined);

  const resolveBotSlot: ((props: RphBotSlotProps) => React.ReactNode) | undefined =
    renderBotSlot ??
    (renderFieldSlot
      ? ({ field, value, error, onChange }) =>
          renderFieldSlot({
            field,
            value,
            ...(error !== undefined ? { error } : {}),
            onChange,
          })
      : undefined);

  const rowClass = "h-auto";

  const buildLabelCellClass = (minHeightClass = ""): string =>
    `w-[8.1em] min-w-0 max-w-full overflow-hidden border border-slate-300 p-0 text-left align-top font-normal text-slate-900 transition-colors duration-150 ${minHeightClass}`.trim();

  const buildValueCellClass = (minHeightClass = ""): string =>
    `min-w-0 max-w-full border border-slate-300 bg-white p-0 align-top font-normal text-slate-900 ${minHeightClass}`.trim();

  const topLabelClass = buildLabelCellClass("min-h-[2em]");
  const topValueClass = buildValueCellClass("min-h-[2em]");
  const midLabelClass = buildLabelCellClass("min-h-[3.5em]");
  const midValueClass = buildValueCellClass("min-h-[3.5em]");
  const objLabelClass = buildLabelCellClass("min-h-[3.5em]");
  const objValueClass = buildValueCellClass("min-h-[3.5em]");
  const aktivitiLabelClass = buildLabelCellClass("min-h-[8em]");
  const aktivitiValueClass = buildValueCellClass("min-h-[8em]");
  const refleksiLabelClass = buildLabelCellClass("min-h-[5em]");
  const refleksiValueClass = buildValueCellClass("min-h-[5em]");

  const labelInnerClass =
    "flex w-full min-w-0 max-w-full items-start justify-start whitespace-pre-line break-words px-[0.35rem] py-[0.25rem] text-left font-normal leading-snug sm:px-[0.5rem] sm:py-[0.3rem]";
  const valueInnerClass =
    "flex w-full min-w-0 max-w-full flex-col items-stretch justify-start p-[0.125rem] sm:p-0 [&>*:first-child]:w-full [&>*:first-child]:min-w-0 [&>*:first-child]:max-w-full";
  const headerCellStyle: React.CSSProperties = {
    backgroundColor: headerColor,
    fontFamily: "var(--neu-font-family)",
  };

  const classDropdownItems = useMemo<DropdownOptionItem[]>(
    () =>
      classOptions.map((c) => ({
        value: c.class_name,
        label: c.class_name,
      })),
    [classOptions],
  );

  const renderTopCell = (field: RphTopFieldMeta) => {
    const isAutoFetchedDisabled = AUTO_FETCHED_TOP_KEYS.has(field.key);
    const rawFieldValue =
      field.key === "tarikh"
        ? topTable.values.tarikh || tarikh || todayIso
        : field.key === "hari"
          ? topTable.values.hari || currentHari
          : topTable.values[field.key];
    const fieldValue = formatInputValueForField(field, rawFieldValue);

    if (field.key === "kelas" && !resolveTopSlot) {
      const hasNoRegisteredClasses =
        hasLoadedClasses && classDropdownItems.length === 0;

      return (
        <div className={valueInnerClass}>
          <SelectableOrManualField
            name={field.key}
            label={field.label}
            placeholder={field.placeholder}
            value={fieldValue}
            allowManual={false}
            {...(topTable.errors[field.key] !== undefined
              ? { error: topTable.errors[field.key] }
              : {})}
            options={classDropdownItems}
            emptyPlaceholder="Pilih Kelas"
            onChange={(nextVal) => handleTopFieldChange(field.key, nextVal)}
            onSelectOption={(opt) => {
              const matched = classOptions.find(
                (c) => c.class_name === opt.value,
              );
              if (matched) handleSelectClassOption(matched);
            }}
          />
          {hasNoRegisteredClasses && (
            <span
              role="status"
              className="mt-0.5 block max-w-full break-words px-[0.25rem] font-normal leading-tight text-red-600"
            >
              Tiada kelas didaftarkan
            </span>
          )}
          {renderFieldError(topTable.errors[field.key], showErrors)}
        </div>
      );
    }

    return (
      <div className={valueInnerClass}>
        {renderTopFieldInput(field, {
          value: fieldValue,
          disabled: isAutoFetchedDisabled,
          ...(topTable.errors[field.key] !== undefined
            ? { error: topTable.errors[field.key] }
            : {}),
          onChange: (nextVal) => handleTopFieldChange(field.key, nextVal),
          ...(resolveTopSlot !== undefined ? { renderSlot: resolveTopSlot } : {}),
        })}
        {renderFieldError(topTable.errors[field.key], showErrors)}
      </div>
    );
  };

  const renderMidCell = (field: RphMidFieldMeta) => {
    const midValue = midTable.values[field.key];

    if (!resolveMidSlot) {
      if (field.key === "temaBidangTajuk") {
        return (
          <div className={valueInnerClass}>
            <SelectableOrManualField
              name={field.key}
              label={field.label}
              placeholder={field.placeholder}
              value={midValue}
              {...(midTable.errors[field.key] !== undefined
                ? { error: midTable.errors[field.key] }
                : {})}
              options={temaDropdownOptions}
              emptyPlaceholder="-- Pilih Tema / Tajuk --"
              minHeightClass="min-h-[2.25em]"
              onChange={(nextVal) => handleMidFieldChange(field.key, nextVal)}
            />
            {renderFieldError(midTable.errors[field.key], showErrors)}
          </div>
        );
      }

      if (field.key === "standardKandungan") {
        return (
          <div className={valueInnerClass}>
            <SelectableOrManualField
              name={field.key}
              label={field.label}
              placeholder={field.placeholder}
              value={midValue}
              {...(midTable.errors[field.key] !== undefined
                ? { error: midTable.errors[field.key] }
                : {})}
              options={skDropdownOptions}
              emptyPlaceholder="-- Pilih Standard Kandungan --"
              minHeightClass="min-h-[2.25em]"
              onChange={(nextVal) => handleMidFieldChange(field.key, nextVal)}
            />
            {renderFieldError(midTable.errors[field.key], showErrors)}
          </div>
        );
      }

      if (field.key === "standardPembelajaran") {
        return (
          <div className={valueInnerClass}>
            <SelectableOrManualField
              name={field.key}
              label={field.label}
              placeholder={field.placeholder}
              value={midValue}
              {...(midTable.errors[field.key] !== undefined
                ? { error: midTable.errors[field.key] }
                : {})}
              options={spDropdownOptions}
              emptyPlaceholder="-- Pilih Standard Pembelajaran --"
              minHeightClass="min-h-[2.25em]"
              onChange={(nextVal) => handleMidFieldChange(field.key, nextVal)}
            />
            {renderFieldError(midTable.errors[field.key], showErrors)}
          </div>
        );
      }
    }

    return (
      <div className={valueInnerClass}>
        {renderMidFieldInput(field, {
          value: midValue,
          ...(midTable.errors[field.key] !== undefined
            ? { error: midTable.errors[field.key] }
            : {}),
          onChange: (nextVal) => handleMidFieldChange(field.key, nextVal),
          ...(resolveMidSlot !== undefined ? { renderSlot: resolveMidSlot } : {}),
        })}
        {renderFieldError(midTable.errors[field.key], showErrors)}
      </div>
    );
  };

  const renderBotCell = (field: RphBotFieldMeta) => (
    <div className={valueInnerClass}>
      {renderBotFieldInput(field, {
        value: botTable.values[field.key],
        ...(botTable.errors[field.key] !== undefined
          ? { error: botTable.errors[field.key] }
          : {}),
        onChange: (nextVal) => botTable.setFieldValue(field.key, nextVal),
        ...(resolveBotSlot !== undefined ? { renderSlot: resolveBotSlot } : {}),
      })}
      {renderFieldError(botTable.errors[field.key], showErrors)}
    </div>
  );

  const pullErrors = [
    topTable.pullError,
    midTable.pullError,
    botTable.pullError,
  ].filter((msg): msg is string => Boolean(msg));

  const isAnyPulling =
    topTable.isPulling || midTable.isPulling || botTable.isPulling;

  const handlePullAll = async () => {
    await Promise.all([
      topTable.pullTopData(),
      midTable.pullMidData(),
      botTable.pullBotData(),
    ]);
  };

  const handleValidateAll = () => {
    const topRes = topTable.validateTopData();
    const midRes = midTable.validateMidData();
    const botRes = botTable.validateBotData();
    return {
      ok: topRes.ok && midRes.ok && botRes.ok,
      top: topRes.data,
      mid: midRes.data,
      bot: botRes.data,
    };
  };

  const handleResetAll = () => {
    topTable.resetValues();
    midTable.resetValues();
    botTable.resetValues();
  };

  return (
    <div
      data-pulling={isAnyPulling ? "true" : "false"}
      data-pull-count={String(pullErrors.length)}
      style={{ fontFamily: "var(--neu-font-family)" }}
      className={`uni-font-scope w-full min-w-0 max-w-full overflow-hidden font-normal ${className}`.trim()}
    >
      {showErrors && pullErrors.length > 0 && (
        <div
          role="status"
          aria-live="polite"
          className="border-b border-red-300 bg-red-50 px-[0.5rem] py-[0.25rem] font-normal text-red-700"
        >
          {pullErrors.map((msg, idx) => (
            <div key={`${msg}-${idx}`}>{msg}</div>
          ))}
        </div>
      )}

      <div className="w-full min-w-0 max-w-full overflow-x-auto">
        <table
          aria-label="Jadual Rancangan Pengajaran Harian"
          data-has-pull-handler={Boolean(handlePullAll)}
          data-has-validate-handler={Boolean(handleValidateAll)}
          data-has-reset-handler={Boolean(handleResetAll)}
          className="w-full min-w-0 max-w-full table-fixed border-collapse border border-slate-300 bg-white font-normal text-slate-900"
        >
          <colgroup>
            <col className="w-[8.1em]" />
            <col className="min-w-0" />
            <col className="w-[3.75rem] sm:w-[8rem]" />
            <col className="min-w-0" />
          </colgroup>
          <tbody>
            <tr className={rowClass}>
              <th scope="row" style={headerCellStyle} className={topLabelClass}>
                <div className={labelInnerClass}>{namaField.label}</div>
              </th>
              <td colSpan={3} className={topValueClass}>
                {renderTopCell(namaField)}
              </td>
            </tr>
            <tr className={rowClass}>
              <th scope="row" style={headerCellStyle} className={topLabelClass}>
                <div className={labelInnerClass}>{subjekField.label}</div>
              </th>
              <td className={topValueClass}>{renderTopCell(subjekField)}</td>
              <th scope="row" style={headerCellStyle} className={topLabelClass}>
                <div className={labelInnerClass}>{kelasField.label}</div>
              </th>
              <td className={topValueClass}>{renderTopCell(kelasField)}</td>
            </tr>
            <tr className={rowClass}>
              <th scope="row" style={headerCellStyle} className={topLabelClass}>
                <div className={labelInnerClass}>{hariField.label}</div>
              </th>
              <td className={topValueClass}>{renderTopCell(hariField)}</td>
              <th scope="row" style={headerCellStyle} className={topLabelClass}>
                <div className={labelInnerClass}>{tarikhField.label}</div>
              </th>
              <td className={topValueClass}>{renderTopCell(tarikhField)}</td>
            </tr>
            <tr className={rowClass}>
              <th scope="row" style={headerCellStyle} className={topLabelClass}>
                <div className={labelInnerClass}>{masaField.label}</div>
              </th>
              <td className={topValueClass}>{renderTopCell(masaField)}</td>
              <th scope="row" style={headerCellStyle} className={topLabelClass}>
                <div className={labelInnerClass}>{hinggaField.label}</div>
              </th>
              <td className={topValueClass}>{renderTopCell(hinggaField)}</td>
            </tr>
            <tr className={rowClass}>
              <th scope="row" style={headerCellStyle} className={midLabelClass}>
                <div className={labelInnerClass}>
                  {temaBidangTajukField.label}
                </div>
              </th>
              <td colSpan={3} className={midValueClass}>
                {renderMidCell(temaBidangTajukField)}
              </td>
            </tr>
            <tr className={rowClass}>
              <th scope="row" style={headerCellStyle} className={midLabelClass}>
                <div className={labelInnerClass}>
                  {standardKandunganField.label}
                </div>
              </th>
              <td colSpan={3} className={midValueClass}>
                {renderMidCell(standardKandunganField)}
              </td>
            </tr>
            <tr className={rowClass}>
              <th scope="row" style={headerCellStyle} className={midLabelClass}>
                <div className={labelInnerClass}>
                  {standardPembelajaranField.label}
                </div>
              </th>
              <td colSpan={3} className={midValueClass}>
                {renderMidCell(standardPembelajaranField)}
              </td>
            </tr>
            <tr className={rowClass}>
              <th scope="row" style={headerCellStyle} className={objLabelClass}>
                <div className={labelInnerClass}>
                  {objektifPembelajaranField.label}
                </div>
              </th>
              <td colSpan={3} className={objValueClass}>
                {renderBotCell(objektifPembelajaranField)}
              </td>
            </tr>
            <tr className={rowClass}>
              <th scope="row" style={headerCellStyle} className={aktivitiLabelClass}>
                <div className={labelInnerClass}>
                  {aktivitiPdpcField.label}
                </div>
              </th>
              <td colSpan={3} className={aktivitiValueClass}>
                {renderBotCell(aktivitiPdpcField)}
              </td>
            </tr>
            <tr className={rowClass}>
              <th scope="row" style={headerCellStyle} className={refleksiLabelClass}>
                <div className={labelInnerClass}>{refleksiField.label}</div>
              </th>
              <td colSpan={3} className={refleksiValueClass}>
                {renderBotCell(refleksiField)}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default RphFormMainContain;
```

## 3. `src/features/dashboard/components/shared/rp/rph/RphMainContainer.tsx`

**File Path:** `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\RphMainContainer.tsx`

```tsx
// src/features/dashboard/components/shared/rp/rph/RphMainContainer.tsx
'use client';

import React from 'react';
import {
  RphForm,
  type RphFormProps,
} from '@/features/dashboard/components/shared/rp/rph/form/RphForm';

export interface RphMainContainerProps {
  className?: string | undefined;
  minggu?: RphFormProps['minggu'];
  data?: RphFormProps['data'];
  pdfOptions?: RphFormProps['pdfOptions'];
  onDelete?: RphFormProps['onDelete'];
  deleteDisabled?: RphFormProps['deleteDisabled'];
  downloadDisabled?: RphFormProps['downloadDisabled'];
}

export function RphMainContainer({
  className = '',
  minggu,
  data,
  pdfOptions,
  onDelete,
  deleteDisabled,
  downloadDisabled,
}: RphMainContainerProps) {
  return (
    <div
      style={{ fontFamily: 'var(--neu-font-family)' }}
      className={`uni-font-scope m-0 w-full min-w-0 p-0 font-normal sm:flex sm:min-w-full sm:justify-center ${className}`.trim()}
    >
      <RphForm
        {...(minggu !== undefined ? { minggu } : {})}
        {...(data !== undefined ? { data } : {})}
        {...(pdfOptions !== undefined ? { pdfOptions } : {})}
        {...(onDelete !== undefined ? { onDelete } : {})}
        {...(deleteDisabled !== undefined ? { deleteDisabled } : {})}
        {...(downloadDisabled !== undefined ? { downloadDisabled } : {})}
      />
    </div>
  );
}

export default RphMainContainer;
```

## 4. `src/features/dashboard/components/shared/rp/rph/form/mid-helper/rphMidFields.ts`

**File Path:** `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\mid-helper\rphMidFields.ts`

```ts
// src/features/dashboard/components/shared/rp/rph/form/mid-helper/rphMidFields.ts

export type RphMidFieldKey =
  | "temaBidangTajuk"
  | "standardKandungan"
  | "standardPembelajaran";

export interface RphMidFieldMeta {
  key: RphMidFieldKey;
  label: string;
  inputType: "text" | "textarea";
  placeholder: string;
}

export type RphMidValues = Record<RphMidFieldKey, string>;

export const RPH_MID_FIELDS: readonly RphMidFieldMeta[] = [
  {
    key: "temaBidangTajuk",
    label: "Tema/Bidang/\nTajuk",
    inputType: "text",
    placeholder: "Contoh: Tema 1 — Kekeluargaan",
  },
  {
    key: "standardKandungan",
    label: "Standard\nKandungan",
    inputType: "textarea",
    placeholder: "Masukkan Standard Kandungan",
  },
  {
    key: "standardPembelajaran",
    label: "Standard\nPembelajaran",
    inputType: "textarea",
    placeholder: "Masukkan Standard Pembelajaran",
  },
] as const;

export const INITIAL_RPH_MID_VALUES: RphMidValues = {
  temaBidangTajuk: "",
  standardKandungan: "",
  standardPembelajaran: "",
};

export function normalizeRphMidValues(
  partial?: Partial<RphMidValues> | null,
): RphMidValues {
  return {
    temaBidangTajuk:
      partial?.temaBidangTajuk?.trim() ?? INITIAL_RPH_MID_VALUES.temaBidangTajuk,
    standardKandungan:
      partial?.standardKandungan?.trim() ??
      INITIAL_RPH_MID_VALUES.standardKandungan,
    standardPembelajaran:
      partial?.standardPembelajaran?.trim() ??
      INITIAL_RPH_MID_VALUES.standardPembelajaran,
  };
}
```

## 5. `src/features/dashboard/components/shared/rp/rph/form/mid-helper/rphMidPull.ts`

**File Path:** `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\mid-helper\rphMidPull.ts`

```ts
// src/features/dashboard/components/shared/rp/rph/form/mid-helper/rphMidPull.ts
import { getSupabaseBrowserClient } from "@/lib/supabase/client";
import { getCalendarWeekNumber } from "./../rphWeekCalendar";
import { normalizeRphMidValues, type RphMidValues } from "./rphMidFields";

export interface RphMidPullSource {
  themeOrTopic?: string | null;
  contentStandard?: string | null;
  learningStandard?: string | null;
}

export type RphMidPullFetcher = () => Promise<
  Partial<RphMidValues> | RphMidPullSource
>;

export interface PullRphMidContext {
  classId?: string | undefined;
  subject?: string | undefined;
  week?: number | string | undefined;
  date?: string | undefined;
  recordId?: string | undefined;
}

export interface ClassRptItemRow {
  id: string;
  class_id: string;
  teacher_id: string;
  subject: string;
  cohort_label: string;
  week: number;
  theme: string;
  topic: string;
  content_standard: string;
  learning_standard: string;
  rujukan: string;
  status: string;
  sort_order: number;
}

function isMidPullSource(
  payload: Partial<RphMidValues> | RphMidPullSource,
): payload is RphMidPullSource {
  return (
    "themeOrTopic" in payload ||
    "contentStandard" in payload ||
    "learningStandard" in payload
  );
}

export function formatTemaBidangTajuk(
  theme?: string | null,
  topic?: string | null,
): string {
  const cleanTheme = theme?.trim() ?? "";
  const cleanTopic = topic?.trim() ?? "";

  if (cleanTheme && cleanTopic) {
    return `${cleanTheme} — ${cleanTopic}`;
  }
  return cleanTheme || cleanTopic;
}

export function buildMidPullSourceFromRptItem(
  row?: Partial<ClassRptItemRow> | null,
): RphMidPullSource {
  if (!row) {
    return {
      themeOrTopic: "",
      contentStandard: "",
      learningStandard: "",
    };
  }

  return {
    themeOrTopic: formatTemaBidangTajuk(row.theme, row.topic),
    contentStandard: row.content_standard?.trim() ?? "",
    learningStandard: row.learning_standard?.trim() ?? "",
  };
}

function parseValidWeek(
  week?: number | string,
  date?: string,
): number | null {
  if (week !== undefined && week !== null) {
    const raw = String(week).trim();
    if (/^\d+$/.test(raw)) {
      const num = Number(raw);
      if (Number.isSafeInteger(num) && num > 0) {
        return num;
      }
    }
  }

  if (date && date.trim().length > 0) {
    return getCalendarWeekNumber(date);
  }

  return null;
}

export function createRphMidSupabaseFetcher(
  context?: PullRphMidContext,
): RphMidPullFetcher {
  return async (): Promise<RphMidPullSource> => {
    const supabase = getSupabaseBrowserClient();
    const { data: authData, error: authError } = await supabase.auth.getUser();
    if (authError || !authData.user) {
      throw new Error(
        "Sila log masuk untuk menarik data RPT (Tema/Tajuk, Standard Kandungan, Standard Pembelajaran).",
      );
    }

    const userId = authData.user.id;
    const selectCols =
      "id, class_id, teacher_id, subject, cohort_label, week, theme, topic, content_standard, learning_standard, rujukan, status, sort_order";

    if (context?.recordId) {
      const { data, error } = await supabase
        .from("class_rpt_items")
        .select(selectCols)
        .eq("id", context.recordId)
        .limit(1);

      if (error) {
        throw new Error(`Gagal menarik data RPT: ${error.message}`);
      }
      const rows = (data ?? []) as ClassRptItemRow[];
      return buildMidPullSourceFromRptItem(rows[0] ?? null);
    }

    const validWeek = parseValidWeek(context?.week, context?.date);
    const cleanSubject = context?.subject?.trim() ?? "";
    const cleanClassId = context?.classId?.trim() ?? "";

    // Build progressive filter attempts from most specific to broadest
    const attempts: Array<{
      useClassId: boolean;
      useSubject: boolean;
      useWeek: boolean;
    }> = [
      {
        useClassId: Boolean(cleanClassId),
        useSubject: Boolean(cleanSubject),
        useWeek: validWeek !== null,
      },
      {
        useClassId: Boolean(cleanClassId),
        useSubject: Boolean(cleanSubject),
        useWeek: false,
      },
      {
        useClassId: Boolean(cleanClassId),
        useSubject: false,
        useWeek: false,
      },
      {
        useClassId: false,
        useSubject: Boolean(cleanSubject),
        useWeek: false,
      },
      { useClassId: false, useSubject: false, useWeek: false },
    ];

    // Deduplicate attempts
    const seenKeys = new Set<string>();
    const uniqueAttempts = attempts.filter((a) => {
      const k = `${a.useClassId}-${a.useSubject}-${a.useWeek}`;
      if (seenKeys.has(k)) return false;
      seenKeys.add(k);
      return true;
    });

    let lastErrorMessage = "";

    for (const attempt of uniqueAttempts) {
      let query = supabase
        .from("class_rpt_items")
        .select(selectCols)
        .eq("teacher_id", userId)
        .order("week", { ascending: true })
        .order("sort_order", { ascending: true })
        .limit(10);

      if (attempt.useClassId && cleanClassId) {
        query = query.eq("class_id", cleanClassId);
      }
      if (attempt.useSubject && cleanSubject) {
        query = query.ilike("subject", `%${cleanSubject}%`);
      }
      if (attempt.useWeek && validWeek !== null) {
        query = query.eq("week", validWeek);
      }

      const { data, error } = await query;

      if (error) {
        lastErrorMessage = error.message;
        continue;
      }

      const rows = (data ?? []) as ClassRptItemRow[];
      const matchWithContent = rows.find(
        (r) =>
          r.theme?.trim() ||
          r.topic?.trim() ||
          r.content_standard?.trim() ||
          r.learning_standard?.trim(),
      );

      if (matchWithContent) {
        return buildMidPullSourceFromRptItem(matchWithContent);
      }
    }

    if (lastErrorMessage) {
      throw new Error(`Gagal menarik data RPT: ${lastErrorMessage}`);
    }

    return {
      themeOrTopic: "",
      contentStandard: "",
      learningStandard: "",
    };
  };
}

export function mapSourceToMidValues(
  payload: Partial<RphMidValues> | RphMidPullSource,
): Partial<RphMidValues> {
  if (!isMidPullSource(payload)) {
    return payload;
  }

  const mapped: Partial<RphMidValues> = {};
  if (typeof payload.themeOrTopic === "string") {
    mapped.temaBidangTajuk = payload.themeOrTopic;
  }
  if (typeof payload.contentStandard === "string") {
    mapped.standardKandungan = payload.contentStandard;
  }
  if (typeof payload.learningStandard === "string") {
    mapped.standardPembelajaran = payload.learningStandard;
  }
  return mapped;
}

export async function pullRphMidValues(
  currentValues: RphMidValues,
  fetcher?: RphMidPullFetcher,
): Promise<RphMidValues> {
  if (!fetcher) {
    return normalizeRphMidValues(currentValues);
  }

  const rawResult = await fetcher();
  const mappedPartial = mapSourceToMidValues(rawResult);

  return normalizeRphMidValues({
    ...currentValues,
    ...mappedPartial,
  });
}
```

## 6. `src/features/dashboard/components/shared/rp/rph/form/mid-helper/rphMidSchema.ts`

**File Path:** `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\mid-helper\rphMidSchema.ts`

```ts
// src/features/dashboard/components/shared/rp/rph/form/mid-helper/rphMidSchema.ts
import { z } from "zod";
import { normalizeRphMidValues, type RphMidValues } from "./rphMidFields";

export const rphMidValuesSchema = z.object({
  temaBidangTajuk: z.string().trim().max(300, "Tema/Bidang/Tajuk terlalu panjang"),
  standardKandungan: z
    .string()
    .trim()
    .max(2000, "Standard Kandungan terlalu panjang"),
  standardPembelajaran: z
    .string()
    .trim()
    .max(2000, "Standard Pembelajaran terlalu panjang"),
});

export type RphMidValidatedValues = z.infer<typeof rphMidValuesSchema>;

export function parseRphMidValues(input?: Partial<RphMidValues> | null): {
  ok: boolean;
  data: RphMidValues;
  errors: Partial<Record<keyof RphMidValues, string>>;
} {
  const normalized = normalizeRphMidValues(input);
  const parsed = rphMidValuesSchema.safeParse(normalized);

  if (parsed.success) {
    return {
      ok: true,
      data: parsed.data,
      errors: {},
    };
  }

  const errors: Partial<Record<keyof RphMidValues, string>> = {};
  for (const issue of parsed.error.issues) {
    const fieldKey = issue.path[0];
    if (
      fieldKey === "temaBidangTajuk" ||
      fieldKey === "standardKandungan" ||
      fieldKey === "standardPembelajaran"
    ) {
      if (!errors[fieldKey]) {
        errors[fieldKey] = issue.message;
      }
    }
  }

  return {
    ok: false,
    data: normalized,
    errors,
  };
}
```

## 7. `src/features/dashboard/components/shared/rp/rph/form/mid-helper/useRphMidTable.ts`

**File Path:** `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\mid-helper\useRphMidTable.ts`

```ts
// src/features/dashboard/components/shared/rp/rph/form/mid-helper/useRphMidTable.ts
"use client";

import { useCallback, useState } from "react";
import {
  INITIAL_RPH_MID_VALUES,
  normalizeRphMidValues,
  type RphMidFieldKey,
  type RphMidValues,
} from "./rphMidFields";
import { pullRphMidValues, type RphMidPullFetcher } from "./rphMidPull";
import { parseRphMidValues } from "./rphMidSchema";

export interface UseRphMidTableOptions {
  initialValues?: Partial<RphMidValues>;
  defaultFetcher?: RphMidPullFetcher;
}

export function useRphMidTable(options?: UseRphMidTableOptions) {
  const [values, setValues] = useState<RphMidValues>(() =>
    normalizeRphMidValues({
      ...INITIAL_RPH_MID_VALUES,
      ...options?.initialValues,
    }),
  );
  const [errors, setErrors] = useState<Partial<Record<RphMidFieldKey, string>>>({});
  const [isPulling, setIsPulling] = useState(false);
  const [pullError, setPullError] = useState<string | null>(null);

  const setFieldValue = useCallback((key: RphMidFieldKey, nextValue: string) => {
    setValues((prev) => ({
      ...prev,
      [key]: nextValue,
    }));
    setErrors((prev) => {
      if (!prev[key]) {
        return prev;
      }
      const next = { ...prev };
      delete next[key];
      return next;
    });
  }, []);

  const setAllValues = useCallback((partial: Partial<RphMidValues>) => {
    setValues((prev) =>
      normalizeRphMidValues({
        ...prev,
        ...partial,
      }),
    );
    setErrors({});
  }, []);

  const resetValues = useCallback(() => {
    setValues(
      normalizeRphMidValues({
        ...INITIAL_RPH_MID_VALUES,
        ...options?.initialValues,
      }),
    );
    setErrors({});
    setPullError(null);
  }, [options?.initialValues]);

  const pullMidData = useCallback(
    async (overrideFetcher?: RphMidPullFetcher) => {
      const activeFetcher = overrideFetcher ?? options?.defaultFetcher;
      if (!activeFetcher) {
        return null;
      }

      setIsPulling(true);
      setPullError(null);

      try {
        const nextValues = await pullRphMidValues(values, activeFetcher);
        setValues(nextValues);
        const validation = parseRphMidValues(nextValues);
        setErrors(validation.errors);
        return nextValues;
      } catch (err) {
        const message =
          err instanceof Error
            ? err.message
            : "Gagal menarik maklumat DSKP/RPT.";
        setPullError(message);
        return null;
      } finally {
        setIsPulling(false);
      }
    },
    [options?.defaultFetcher, values],
  );

  const validateMidData = useCallback(() => {
    const result = parseRphMidValues(values);
    setErrors(result.errors);
    return result;
  }, [values]);

  return {
    values,
    errors,
    isPulling,
    pullError,
    setFieldValue,
    setAllValues,
    resetValues,
    pullMidData,
    validateMidData,
  };
}
```
