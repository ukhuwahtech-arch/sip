// src/features/dashboard/components/shared/rp/rph/form/rphFormHelperTimeAndClass.ts
import { getSupabaseBrowserClient } from "@/lib/supabase/client";
import type { RphTopFieldMeta } from "./top-helper/rphTopFields";

export interface TeacherClassOption {
  id: string;
  class_name: string;
  cohort_label: string;
  subject: string;
}

export interface JadualTimeSlot {
  masa: string;
  hingga: string;
  subjek: string;
}

export interface DropdownOptionItem {
  value: string;
  label: string;
  subLabel?: string;
}

export function toText(value: unknown): string {
  if (typeof value === "string") {
    return value;
  }
  if (typeof value === "number" || typeof value === "boolean") {
    return String(value);
  }
  return "";
}

export function normalizeCohortNumber(rawCohort: string): string {
  const trimmed = rawCohort.trim();
  if (!trimmed) return "";
  const cleaned = trimmed
    .replace(/^(tahun|darjah|tingkatan|year)\s*/i, "")
    .trim();
  const numMatch = cleaned.match(/\d+/);
  return numMatch?.[0] ?? cleaned;
}

export function formatClassDisplayLabel(cls: TeacherClassOption): string {
  const cohort = normalizeCohortNumber(cls.cohort_label);
  const name = cls.class_name.trim();
  if (!cohort) return name;
  if (name.toLowerCase().startsWith(cohort.toLowerCase())) {
    return name;
  }
  return `${cohort} ${name}`.trim();
}

export function formatMinutesToHhMm(mins: unknown): string {
  if (typeof mins !== "number" || !Number.isFinite(mins) || mins < 0) {
    return "";
  }
  const total = Math.floor(mins);
  const hh = String(Math.floor(total / 60) % 24).padStart(2, "0");
  const mm = String(total % 60).padStart(2, "0");
  return `${hh}:${mm}`;
}

export function normalizeTimeValue(raw: unknown): string {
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

export function formatCompactMasa(raw: string): string {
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

export function formatInputValueForField(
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

export function parseMasaAndHingga(row: {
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

export async function fetchTeacherFullNameFromSupabase(): Promise<string> {
  const supabase = getSupabaseBrowserClient();
  const { data: authData, error: authError } = await supabase.auth.getUser();
  if (authError || !authData.user) {
    return "";
  }

  const user = authData.user;
  const metadataName =
    toText(user.user_metadata?.full_name).trim() ||
    toText(user.user_metadata?.name).trim();

  const { data: byId, error: byIdError } = await supabase
    .from("profiles")
    .select("full_name")
    .eq("id", user.id)
    .maybeSingle();

  if (!byIdError && byId) {
    const profileName = toText((byId as Record<string, unknown>).full_name).trim();
    if (profileName) {
      return profileName;
    }
  }

  const { data: byUserId, error: byUserIdError } = await supabase
    .from("profiles")
    .select("full_name")
    .eq("user_id", user.id)
    .maybeSingle();

  if (!byUserIdError && byUserId) {
    const profileName = toText(
      (byUserId as Record<string, unknown>).full_name,
    ).trim();
    if (profileName) {
      return profileName;
    }
  }

  return metadataName;
}

export async function fetchClassStudentCount(
  classId: string | undefined,
): Promise<number | null> {
  if (!classId || classId.trim().length === 0) {
    return null;
  }

  const supabase = getSupabaseBrowserClient();
  const { data: authData, error: authError } = await supabase.auth.getUser();
  if (authError || !authData.user) {
    return null;
  }

  const { count, error } = await supabase
    .from("murid")
    .select("id", { count: "exact", head: true })
    .eq("kelas_id", classId.trim())
    .eq("user_id", authData.user.id);

  if (error || typeof count !== "number" || !Number.isFinite(count)) {
    return null;
  }

  return Math.max(0, Math.floor(count));
}

export async function fetchTeacherClassesList(): Promise<TeacherClassOption[]> {
  const supabase = getSupabaseBrowserClient();
  const { data: authData, error: authError } = await supabase.auth.getUser();
  if (authError || !authData.user) {
    return [];
  }

  const { data, error } = await supabase
    .from("teacher_classes")
    .select("id, class_name, cohort_label, subject")
    .eq("teacher_id", authData.user.id)
    .order("cohort_label", { ascending: true })
    .order("class_name", { ascending: true });

  if (error || !Array.isArray(data)) {
    return [];
  }

  const rows = data as Array<Record<string, unknown>>;
  return rows
    .map((row) => ({
      id: toText(row.id),
      class_name: toText(row.class_name).trim(),
      cohort_label: toText(row.cohort_label).trim(),
      subject: toText(row.subject).trim(),
    }))
    .filter((item) => item.id && item.class_name);
}

export async function fetchKelasJadualSlotsForDay(params: {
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
    (row) => toText(row.hari).trim().toLowerCase() === targetDayLower,
  );

  if (dayMatchedRows.length === 0) {
    return [];
  }

  const cleanSubject = params.subjek?.trim().toLowerCase() ?? "";
  const subjectMatched = cleanSubject
    ? dayMatchedRows.filter((row) =>
        toText(row.subjek).toLowerCase().includes(cleanSubject),
      )
    : [];

  const candidateRows =
    subjectMatched.length > 0 ? subjectMatched : dayMatchedRows;

  const slots: JadualTimeSlot[] = [];
  for (const row of candidateRows) {
    const { masa, hingga } = parseMasaAndHingga(row);
    const subjek = toText(row.subjek).trim();
    if (masa || hingga || subjek) {
      slots.push({ masa, hingga, subjek });
    }
  }

  return slots;
}