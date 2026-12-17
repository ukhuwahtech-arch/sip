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

      const profile = profileRow as {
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

      jadualSlots = jadualRows ?? [];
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