# Combined Code Files

## Project Tree: `sip-main`

**Root Path:** `C:\Users\dxiau\sip-main`
**Total Files in Tree:** 198

```text
sip-main/
├── .clinerules/
│   └── file-creation-lock.md
├── dev-py/
│   ├── md-saved/
│   │   ├── combined-kelasCardCurrentWeekUtils-kelasCardKelasStorage-kelasCardMuatTurunExportBridge-and-more.md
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

**Total Combined Files:** 4

## Included Files

1. `src/features/dashboard/components/shared/rp/rph/form/top-helper/rphTopFields.ts` (`C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\top-helper\rphTopFields.ts`)
2. `src/features/dashboard/components/shared/rp/rph/form/top-helper/rphTopPull.ts` (`C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\top-helper\rphTopPull.ts`)
3. `src/features/dashboard/components/shared/rp/rph/form/top-helper/rphTopSchema.ts` (`C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\top-helper\rphTopSchema.ts`)
4. `src/features/dashboard/components/shared/rp/rph/form/top-helper/rphTopSupabasePull.ts` (`C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\top-helper\rphTopSupabasePull.ts`)

---

## 1. `src/features/dashboard/components/shared/rp/rph/form/top-helper/rphTopFields.ts`

**File Path:** `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\top-helper\rphTopFields.ts`

```ts
// src/features/dashboard/components/shared/rp/rph/form/rphTopFields.ts

export type RphTopFieldKey =
  | "nama"
  | "subjek"
  | "kelas"
  | "hari"
  | "tarikh"
  | "masa"
  | "hingga";

export interface RphTopFieldMeta {
  key: RphTopFieldKey;
  label: string;
  inputType: "text" | "date" | "time";
  placeholder: string;
}

export type RphTopValues = Record<RphTopFieldKey, string>;

export const RPH_TOP_FIELDS: readonly RphTopFieldMeta[] = [
  { key: "nama", label: "Nama", inputType: "text", placeholder: "Nama guru" },
  {
    key: "subjek",
    label: "Subjek",
    inputType: "text",
    placeholder: "Contoh: Bahasa Melayu",
  },
  {
    key: "kelas",
    label: "Kelas",
    inputType: "text",
    placeholder: "Contoh: 5 Bestari",
  },
  {
    key: "hari",
    label: "Hari",
    inputType: "text",
    placeholder: "Contoh: Isnin",
  },
  { key: "tarikh", label: "Tarikh", inputType: "date", placeholder: "" },
  { key: "masa", label: "Masa", inputType: "time", placeholder: "" },
  { key: "hingga", label: "Hingga", inputType: "time", placeholder: "" },
] as const;

export const INITIAL_RPH_TOP_VALUES: RphTopValues = {
  nama: "",
  subjek: "",
  kelas: "",
  hari: "",
  tarikh: "",
  masa: "",
  hingga: "",
};

export function normalizeRphTopValues(
  partial?: Partial<RphTopValues> | null,
): RphTopValues {
  return {
    nama: partial?.nama?.trim() ?? INITIAL_RPH_TOP_VALUES.nama,
    subjek: partial?.subjek?.trim() ?? INITIAL_RPH_TOP_VALUES.subjek,
    kelas: partial?.kelas?.trim() ?? INITIAL_RPH_TOP_VALUES.kelas,
    hari: partial?.hari?.trim() ?? INITIAL_RPH_TOP_VALUES.hari,
    tarikh: partial?.tarikh?.trim() ?? INITIAL_RPH_TOP_VALUES.tarikh,
    masa: partial?.masa?.trim() ?? INITIAL_RPH_TOP_VALUES.masa,
    hingga: partial?.hingga?.trim() ?? INITIAL_RPH_TOP_VALUES.hingga,
  };
}
```

## 2. `src/features/dashboard/components/shared/rp/rph/form/top-helper/rphTopPull.ts`

**File Path:** `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\top-helper\rphTopPull.ts`

```ts
// src/features/dashboard/components/shared/rp/rph/form/top-helper/rphTopPull.ts
import { getSupabaseBrowserClient } from "@/lib/supabase/client";
import {
  normalizeRphTopValues,
  type RphTopValues,
} from "./rphTopFields";

export interface RphTopPullSource {
  teacherName?: string | null;
  subject?: string | null;
  className?: string | null;
  day?: string | null;
  date?: string | null;
  startTime?: string | null;
  endTime?: string | null;
}

export type RphTopPullFetcher = () => Promise<Partial<RphTopValues> | RphTopPullSource>;

export interface PullRphTopContext {
  classId?: string | undefined;
  hari?: string | undefined;
  tarikh?: string | undefined;
}

const MALAY_DAYS_BY_JS_DAY: Record<number, string> = {
  0: "Ahad",
  1: "Isnin",
  2: "Selasa",
  3: "Rabu",
  4: "Khamis",
  5: "Jumaat",
  6: "Sabtu",
};

function getTodayIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function resolveMalayDay(tarikh?: string): string {
  if (tarikh && /^\d{4}-\d{2}-\d{2}$/.test(tarikh)) {
    const [y, m, d] = tarikh.split("-").map(Number);
    if (y && m && d) {
      const dateObj = new Date(y, m - 1, d);
      if (!Number.isNaN(dateObj.getTime())) {
        return MALAY_DAYS_BY_JS_DAY[dateObj.getDay()] ?? "Isnin";
      }
    }
  }
  return MALAY_DAYS_BY_JS_DAY[new Date().getDay()] ?? "Isnin";
}

function normalizeTimeToHhMm(raw?: string | null): string {
  if (!raw) {
    return "";
  }
  const match = raw.trim().match(/^([01]?\d|2[0-3]):([0-5]\d)(?::[0-5]\d)?$/);
  if (!match?.[1] || !match[2]) {
    return "";
  }
  return `${match[1].padStart(2, "0")}:${match[2]}`;
}

function minutesToHhMm(totalMinutes?: number | null): string {
  if (
    typeof totalMinutes !== "number" ||
    !Number.isFinite(totalMinutes) ||
    totalMinutes < 0 ||
    totalMinutes >= 24 * 60
  ) {
    return "";
  }
  const hours = String(Math.floor(totalMinutes / 60)).padStart(2, "0");
  const mins = String(Math.floor(totalMinutes % 60)).padStart(2, "0");
  return `${hours}:${mins}`;
}

function extractTimeRangeFromMasa(masa?: string | null): {
  startTime: string;
  endTime: string;
} {
  if (!masa) {
    return { startTime: "", endTime: "" };
  }
  const matches = masa.match(/([01]?\d|2[0-3]):([0-5]\d)/g) ?? [];
  return {
    startTime: matches[0] ? normalizeTimeToHhMm(matches[0]) : "",
    endTime: matches[1] ? normalizeTimeToHhMm(matches[1]) : "",
  };
}

function isPullSource(
  payload: Partial<RphTopValues> | RphTopPullSource,
): payload is RphTopPullSource {
  return (
    "teacherName" in payload ||
    "subject" in payload ||
    "className" in payload ||
    "day" in payload ||
    "date" in payload ||
    "startTime" in payload ||
    "endTime" in payload
  );
}

export function mapSourceToTopValues(
  payload: Partial<RphTopValues> | RphTopPullSource,
): Partial<RphTopValues> {
  if (!isPullSource(payload)) {
    return payload;
  }

  const mapped: Partial<RphTopValues> = {};

  if (typeof payload.teacherName === "string") {
    mapped.nama = payload.teacherName;
  }
  if (typeof payload.subject === "string") {
    mapped.subjek = payload.subject;
  }
  if (typeof payload.className === "string") {
    mapped.kelas = payload.className;
  }
  if (typeof payload.day === "string") {
    mapped.hari = payload.day;
  }
  if (typeof payload.date === "string") {
    mapped.tarikh = payload.date;
  }
  if (typeof payload.startTime === "string") {
    mapped.masa = payload.startTime;
  }
  if (typeof payload.endTime === "string") {
    mapped.hingga = payload.endTime;
  }

  return mapped;
}

export function buildTopPullSourceFromRecords(params: {
  teacherName?: string | null;
  classes?: readonly {
    id: string;
    class_name: string;
    subject: string;
  }[];
  jadualSlots?: readonly {
    kelas_id: string;
    hari: string;
    masa: string;
    start_minutes?: number | null;
    end_minutes?: number | null;
    subjek?: string | null;
  }[];
  context?: PullRphTopContext;
}): RphTopPullSource {
  const classes = params.classes ?? [];
  const slots = params.jadualSlots ?? [];
  const ctx = params.context;

  const targetClass =
    (ctx?.classId ? classes.find((c) => c.id === ctx.classId) : undefined) ??
    classes[0];

  const targetDate =
    ctx?.tarikh && /^\d{4}-\d{2}-\d{2}$/.test(ctx.tarikh)
      ? ctx.tarikh
      : getTodayIsoDate();

  const targetDay = ctx?.hari?.trim() || resolveMalayDay(targetDate);

  const classSlots = targetClass
    ? slots.filter((s) => s.kelas_id === targetClass.id)
    : slots;

  const matchingSlot =
    classSlots.find(
      (s) => s.hari.trim().toLowerCase() === targetDay.toLowerCase(),
    ) ?? classSlots[0];

  let subject = targetClass?.subject?.trim() ?? "";
  let startTime = "";
  let endTime = "";

  if (matchingSlot) {
    if (matchingSlot.subjek?.trim()) {
      subject = matchingSlot.subjek.trim();
    }
    const fromMinutesStart = minutesToHhMm(matchingSlot.start_minutes);
    const fromMinutesEnd = minutesToHhMm(matchingSlot.end_minutes);
    const fromMasa = extractTimeRangeFromMasa(matchingSlot.masa);
    startTime = fromMinutesStart || fromMasa.startTime;
    endTime = fromMinutesEnd || fromMasa.endTime;
  }

  return {
    teacherName: params.teacherName?.trim() ?? "",
    subject,
    className: targetClass?.class_name?.trim() ?? "",
    day: targetDay,
    date: targetDate,
    startTime,
    endTime,
  };
}

export function createRphTopSupabaseFetcher(
  context?: PullRphTopContext,
): RphTopPullFetcher {
  return async (): Promise<RphTopPullSource> => {
    const supabase = getSupabaseBrowserClient();
    const { data: authData, error: authError } = await supabase.auth.getUser();
    if (authError || !authData.user) {
      throw new Error("Sila log masuk untuk menarik maklumat guru dan jadual.");
    }

    const user = authData.user;
    const meta = (user.user_metadata ?? {}) as Record<string, unknown>;
    let teacherName =
      (typeof meta.full_name === "string" && meta.full_name.trim()) ||
      (typeof meta.name === "string" && meta.name.trim()) ||
      (user.email ? (user.email.split("@")[0] ?? "") : "");

    try {
      const { data: profileRow } = await supabase
        .from("profiles")
        .select("full_name, name, nama")
        .eq("id", user.id)
        .maybeSingle();

      const profile = (profileRow ?? null) as {
        full_name?: string | null;
        name?: string | null;
        nama?: string | null;
      } | null;

      const dbName =
        profile?.full_name?.trim() ||
        profile?.name?.trim() ||
        profile?.nama?.trim() ||
        "";
      if (dbName) {
        teacherName = dbName;
      }
    } catch {
      // Fall back to metadata/email if profiles row is absent
    }

    const { data: classRows, error: classError } = await supabase
      .from("teacher_classes")
      .select("id, class_name, subject, created_at")
      .eq("teacher_id", user.id)
      .order("created_at", { ascending: true })
      .limit(100);

    if (classError) {
      throw new Error(`Gagal menarik senarai kelas: ${classError.message}`);
    }

    const classes = (classRows ?? []) as Array<{
      id: string;
      class_name: string;
      subject: string;
    }>;

    const classIds = classes.map((c) => c.id);
    let jadualSlots: Array<{
      kelas_id: string;
      hari: string;
      masa: string;
      start_minutes?: number | null;
      end_minutes?: number | null;
      subjek?: string | null;
    }> = [];

    if (classIds.length > 0) {
      const { data: jadualRows, error: jadualError } = await supabase
        .from("kelas_jadual")
        .select("kelas_id, hari, masa, start_minutes, end_minutes, subjek, sort_order")
        .eq("user_id", user.id)
        .in("kelas_id", classIds)
        .order("sort_order", { ascending: true })
        .limit(300);

      if (jadualError) {
        throw new Error(`Gagal menarik jadual kelas: ${jadualError.message}`);
      }

      jadualSlots = (jadualRows ?? []) as typeof jadualSlots;
    }

    return buildTopPullSourceFromRecords({
      teacherName,
      classes,
      jadualSlots,
      ...(context !== undefined ? { context } : {}),
    });
  };
}

export async function pullRphTopValues(
  currentValues: RphTopValues,
  fetcher?: RphTopPullFetcher,
): Promise<RphTopValues> {
  if (!fetcher) {
    return normalizeRphTopValues(currentValues);
  }

  const rawResult = await fetcher();
  const mappedPartial = mapSourceToTopValues(rawResult);

  return normalizeRphTopValues({
    ...currentValues,
    ...mappedPartial,
  });
}
```

## 3. `src/features/dashboard/components/shared/rp/rph/form/top-helper/rphTopSchema.ts`

**File Path:** `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\top-helper\rphTopSchema.ts`

```ts
// src/features/dashboard/components/shared/rp/rph/form/rphTopSchema.ts
import { z } from "zod";
import { normalizeRphTopValues, type RphTopValues } from "./rphTopFields";

export const rphTopValuesSchema = z.object({
  nama: z.string().trim().max(120, "Nama terlalu panjang"),
  subjek: z.string().trim().max(120, "Subjek terlalu panjang"),
  kelas: z.string().trim().max(80, "Kelas terlalu panjang"),
  hari: z.string().trim().max(30, "Hari terlalu panjang"),
  tarikh: z
    .string()
    .trim()
    .refine(
      (val) => val === "" || /^\d{4}-\d{2}-\d{2}$/.test(val),
      "Format tarikh tidak sah (YYYY-MM-DD)",
    ),
  masa: z
    .string()
    .trim()
    .refine(
      (val) => val === "" || /^([01]\d|2[0-3]):[0-5]\d$/.test(val),
      "Format masa tidak sah (HH:MM)",
    ),
  hingga: z
    .string()
    .trim()
    .refine(
      (val) => val === "" || /^([01]\d|2[0-3]):[0-5]\d$/.test(val),
      "Format masa tamat tidak sah (HH:MM)",
    ),
});

export type RphTopValidatedValues = z.infer<typeof rphTopValuesSchema>;

export function parseRphTopValues(input?: Partial<RphTopValues> | null): {
  ok: boolean;
  data: RphTopValues;
  errors: Partial<Record<keyof RphTopValues, string>>;
} {
  const normalized = normalizeRphTopValues(input);
  const parsed = rphTopValuesSchema.safeParse(normalized);

  if (parsed.success) {
    return {
      ok: true,
      data: parsed.data,
      errors: {},
    };
  }

  const errors: Partial<Record<keyof RphTopValues, string>> = {};
  for (const issue of parsed.error.issues) {
    const fieldKey = issue.path[0];
    if (
      fieldKey === "nama" ||
      fieldKey === "subjek" ||
      fieldKey === "kelas" ||
      fieldKey === "hari" ||
      fieldKey === "tarikh" ||
      fieldKey === "masa" ||
      fieldKey === "hingga"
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

## 4. `src/features/dashboard/components/shared/rp/rph/form/top-helper/rphTopSupabasePull.ts`

**File Path:** `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\top-helper\rphTopSupabasePull.ts`

```ts

```
