// src/features/dashboard/components/shared/rp/rph/form/rphFormHelperTemaTrace.ts
import { getSupabaseBrowserClient } from "@/lib/supabase/client";
import { formatIsoDateLocal, getMalayDayFromDate } from "./rphWeekCalendar";

export const TRACE_MISSING_CLASS_MESSAGE = "Sila pilih kelas untuk jejak";

export type RptRowStatus = "done" | "progress" | "unknown";

export interface TraceRptItemRow {
  id: string;
  week: number | null;
  theme: string;
  topic: string;
  content_standard: string;
  learning_standard: string;
  status: RptRowStatus;
}

type RphCandidateTable = {
  table: string;
  ownerCol: string;
  classCol?: string;
};

const SUB_ITEM_INDENT = "    ";
const ROMAN_NUMERAL_CORE = "(?:x|ix|iv|v?i{1,3})";
const SUB_ITEM_MARKER_TOKEN = `\\(?${ROMAN_NUMERAL_CORE}\\)`;
const ROMAN_SUB_ITEM_PATTERN = new RegExp(
  `\\s+(?=${SUB_ITEM_MARKER_TOKEN})\\s*`,
  "gi",
);
const LEADING_SUB_ITEM_PATTERN = new RegExp(
  `^(${SUB_ITEM_MARKER_TOKEN})\\s*(.+)$`,
  "i",
);

function toText(value: unknown): string {
  if (typeof value === "string") {
    return value;
  }
  if (typeof value === "number" || typeof value === "boolean") {
    return String(value);
  }
  return "";
}

export function parsePositiveWeek(raw: unknown): number | null {
  if (typeof raw === "number") {
    return Number.isFinite(raw) && raw > 0 ? Math.floor(raw) : null;
  }
  if (typeof raw === "string") {
    const match = raw.match(/\d+/);
    if (!match?.[0]) return null;
    const parsed = Number(match[0]);
    return Number.isFinite(parsed) && parsed > 0 ? Math.floor(parsed) : null;
  }
  return null;
}

export function addDaysToIsoDate(isoDate: string, deltaDays: number): string {
  const match = isoDate.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match?.[1] || !match[2] || !match[3]) {
    return isoDate;
  }
  const year = Number(match[1]);
  const month = Number(match[2]) - 1;
  const day = Number(match[3]);
  const dt = new Date(year, month, day + deltaDays);
  if (Number.isNaN(dt.getTime())) {
    return isoDate;
  }
  return formatIsoDateLocal(dt);
}

export function formatNumberedSubItems(raw: string): string {
  if (!raw) return "";

  const normalizedNewlines = raw.replace(/\r\n/g, "\n");
  const lines = normalizedNewlines.split("\n");

  const formattedLines = lines.map((line) => {
    const trimmedLine = line.trim();
    if (!trimmedLine) return "";

    const leadingMarkerMatch = trimmedLine.match(LEADING_SUB_ITEM_PATTERN);
    if (leadingMarkerMatch?.[1] && leadingMarkerMatch[2]) {
      const marker = leadingMarkerMatch[1].toLowerCase();
      const rest = leadingMarkerMatch[2].trim();
      return `${SUB_ITEM_INDENT}${marker} ${rest}`;
    }

    return trimmedLine.replace(ROMAN_SUB_ITEM_PATTERN, (match) => {
      const marker = match.trim().toLowerCase();
      return `\n${SUB_ITEM_INDENT}${marker} `;
    });
  });

  return formattedLines.join("\n").trim();
}

export function formatTemaLabel(theme: string, topic: string): string {
  const cleanTema = theme.trim();
  const cleanUnit = topic.trim();
  const lines: string[] = [];
  if (cleanTema) {
    lines.push(cleanTema);
  }
  if (cleanUnit && cleanUnit.toLowerCase() !== cleanTema.toLowerCase()) {
    lines.push(cleanUnit);
  }
  return lines.join("\n");
}

export function normalizeTemaComparable(raw: string): string {
  const uniqueLines: string[] = [];
  const seen = new Set<string>();
  for (const rawLine of raw.replace(/\r\n/g, "\n").split("\n")) {
    const line = rawLine.trim().toLowerCase();
    if (!line || seen.has(line)) continue;
    seen.add(line);
    uniqueLines.push(line);
  }
  return uniqueLines.join("\n");
}

export function getUniqueNonEmpty(values: readonly string[]): string[] {
  const seen = new Set<string>();
  const result: string[] = [];
  for (const raw of values) {
    const trimmed = raw.trim();
    if (!trimmed) continue;
    const key = normalizeTemaComparable(trimmed);
    if (!key || seen.has(key)) continue;
    seen.add(key);
    result.push(trimmed);
  }
  return result;
}

function parseRptRowStatus(rawRow: Record<string, unknown>): RptRowStatus {
  const boolCandidates = [
    rawRow.is_done,
    rawRow.isDone,
    rawRow.completed,
    rawRow.is_completed,
  ];
  if (boolCandidates.some((v) => v === true)) {
    return "done";
  }

  const rawStatus = toText(
    rawRow.status ??
      rawRow.progress_status ??
      rawRow.progressStatus ??
      rawRow.state ??
      rawRow.item_status,
  )
    .trim()
    .toLowerCase();

  if (
    rawStatus === "done" ||
    rawStatus === "selesai" ||
    rawStatus === "completed" ||
    rawStatus === "complete" ||
    rawStatus === "finished" ||
    rawStatus === "tamat"
  ) {
    return "done";
  }

  if (
    rawStatus === "progress" ||
    rawStatus === "in_progress" ||
    rawStatus === "in-progress" ||
    rawStatus === "dalam_proses" ||
    rawStatus === "dalam proses" ||
    rawStatus === "ongoing" ||
    rawStatus === "active" ||
    rawStatus === "pending" ||
    rawStatus === "belum_selesai" ||
    rawStatus === "belum selesai"
  ) {
    return "progress";
  }

  return "unknown";
}

function pickFirstProgressRptRow(
  rows: readonly TraceRptItemRow[],
  recordedKeys?: ReadonlySet<string>,
): TraceRptItemRow | undefined {
  const explicitProgress = rows.find((row) => {
    if (row.status === "done") return false;
    return row.status === "progress";
  });
  if (explicitProgress) {
    return explicitProgress;
  }

  return rows.find((row) => {
    if (row.status === "done") return false;
    const label = formatTemaLabel(row.theme, row.topic);
    const norm = normalizeTemaComparable(label);
    return !norm || !recordedKeys?.has(norm);
  });
}

function extractTemaKeysFromRows(
  rows: readonly Record<string, unknown>[],
  cleanSubject: string,
): Set<string> {
  const keys = new Set<string>();
  for (const rawRow of rows) {
    if (cleanSubject) {
      const rowSub = toText(rawRow.subjek ?? rawRow.subject).toLowerCase();
      if (rowSub && !rowSub.includes(cleanSubject)) {
        continue;
      }
    }

    const combined = formatTemaLabel(
      toText(rawRow.theme ?? rawRow.tema),
      toText(rawRow.topic ?? rawRow.tajuk),
    );
    const fallbackSingle = toText(
      rawRow.tema_bidang_tajuk ??
        rawRow.temaBidangTajuk ??
        rawRow.tema ??
        rawRow.theme,
    );
    const norm = normalizeTemaComparable(combined || fallbackSingle);
    if (norm) {
      keys.add(norm);
    }
  }
  return keys;
}

export async function fetchRecordedTemaKeysForClass(params: {
  classId?: string | undefined;
  subject?: string | undefined;
}): Promise<Set<string>> {
  const supabase = getSupabaseBrowserClient();
  const { data: authData, error: authError } = await supabase.auth.getUser();
  if (authError || !authData.user) {
    return new Set<string>();
  }

  const userId = authData.user.id;
  const cleanSubject = params.subject?.trim().toLowerCase() ?? "";
  const cleanClassId = params.classId?.trim() ?? "";

  const candidateTables: RphCandidateTable[] = cleanClassId
    ? [
        { table: "rph_records", classCol: "class_id", ownerCol: "user_id" },
        { table: "rph_items", classCol: "class_id", ownerCol: "user_id" },
        { table: "rph", classCol: "class_id", ownerCol: "user_id" },
      ]
    : [
        { table: "rph_records", ownerCol: "user_id" },
        { table: "rph_items", ownerCol: "user_id" },
        { table: "rph", ownerCol: "user_id" },
      ];

  const results = await Promise.all(
    candidateTables.map(async (entry) => {
      let query = supabase
        .from(entry.table)
        .select("*")
        .eq(entry.ownerCol, userId);

      if (entry.classCol && cleanClassId) {
        query = query.eq(entry.classCol, cleanClassId);
      }

      const { data, error } = await query;
      if (error || !Array.isArray(data) || data.length === 0) {
        return new Set<string>();
      }
      return extractTemaKeysFromRows(data, cleanSubject);
    }),
  );

  for (const keys of results) {
    if (keys.size > 0) {
      return keys;
    }
  }

  return new Set<string>();
}

export async function fetchClassRptItemsForWeek(params: {
  classId?: string | undefined;
  week?: number | string | undefined;
  subject?: string | undefined;
  ignoreWeek?: boolean | undefined;
  strictWeek?: boolean | undefined;
}): Promise<TraceRptItemRow[]> {
  const supabase = getSupabaseBrowserClient();
  const { data: authData, error: authError } = await supabase.auth.getUser();
  if (authError || !authData.user) {
    return [];
  }

  const userId = authData.user.id;
  const hasClass = Boolean(params.classId && params.classId.trim().length > 0);
  const numericWeek = parsePositiveWeek(params.week);
  const hasWeek = !params.ignoreWeek && numericWeek !== null;

  if (params.strictWeek && !hasWeek) {
    return [];
  }

  const rawAttempts: Array<{ useClassId: boolean; useWeek: boolean }> =
    params.ignoreWeek
      ? [
          { useClassId: hasClass, useWeek: false },
          { useClassId: false, useWeek: false },
        ]
      : params.strictWeek
        ? [{ useClassId: hasClass, useWeek: true }]
        : [
            { useClassId: hasClass, useWeek: hasWeek },
            { useClassId: hasClass, useWeek: false },
            { useClassId: false, useWeek: hasWeek },
            { useClassId: false, useWeek: false },
          ];

  const seenAttempts = new Set<string>();
  const uniqueAttempts = rawAttempts.filter((attempt) => {
    const key = `${attempt.useClassId}-${attempt.useWeek}`;
    if (seenAttempts.has(key)) return false;
    seenAttempts.add(key);
    return true;
  });

  const attemptResults = await Promise.all(
    uniqueAttempts.map(async (attempt) => {
      let query = supabase
        .from("class_rpt_items")
        .select("*")
        .eq("teacher_id", userId)
        .order("week", { ascending: true })
        .order("sort_order", { ascending: true });

      if (attempt.useClassId && hasClass) {
        query = query.eq("class_id", params.classId!.trim());
      }

      if (attempt.useWeek && numericWeek !== null) {
        query = query.eq("week", numericWeek);
      }

      const { data, error } = await query;
      if (error || !Array.isArray(data) || data.length === 0) {
        return [] as Array<Record<string, unknown>>;
      }
      return data;
    }),
  );

  const rows =
    attemptResults.find((res) => res.length > 0) ??
    ([] as Array<Record<string, unknown>>);

  const cleanSubject = params.subject?.trim().toLowerCase() ?? "";
  const subjectFiltered = cleanSubject
    ? rows.filter((row) => {
        const rowSub = toText(row.subject).toLowerCase();
        return !rowSub || rowSub.includes(cleanSubject);
      })
    : rows;

  const finalRows = params.strictWeek
    ? subjectFiltered
    : subjectFiltered.length > 0
      ? subjectFiltered
      : rows;

  return finalRows.map((row) => ({
    id: toText(row.id),
    week: parsePositiveWeek(row.week),
    theme: toText(row.theme).trim(),
    topic: toText(row.topic).trim(),
    content_standard: formatNumberedSubItems(toText(row.content_standard).trim()),
    learning_standard: formatNumberedSubItems(
      toText(row.learning_standard).trim(),
    ),
    status: parseRptRowStatus(row),
  }));
}

export interface RunTemaTraceParams {
  classId?: string | undefined;
  kelasText: string;
  subject?: string | undefined;
  currentTema: string;
  minggu?: number | string | undefined;
  currentTarikh: string;
  effectiveRptSource: readonly TraceRptItemRow[];
  onAllRptItemsLoaded: (rows: TraceRptItemRow[]) => void;
  onJumpWeekDate: (jump: {
    week: number;
    date: string;
    day: string;
  }) => void;
  onSelectTema: (targetLabel: string) => void;
}

export type RunTemaTraceResult =
  | { ok: true }
  | { ok: false; errorMessage: string };

export async function runTemaTraceFromRpt(
  params: RunTemaTraceParams,
): Promise<RunTemaTraceResult> {
  const hasSelectedClass = Boolean(
    (params.classId && params.classId.trim().length > 0) ||
      params.kelasText.trim().length > 0,
  );

  if (!hasSelectedClass) {
    return {
      ok: false,
      errorMessage: TRACE_MISSING_CLASS_MESSAGE,
    };
  }

  let sourceRpt: TraceRptItemRow[] = [...params.effectiveRptSource];
  if (sourceRpt.length === 0) {
    sourceRpt = await fetchClassRptItemsForWeek({
      classId: params.classId,
      subject: params.subject,
      ignoreWeek: true,
    });
    if (sourceRpt.length > 0) {
      params.onAllRptItemsLoaded(sourceRpt);
    }
  }

  if (sourceRpt.length === 0) {
    return { ok: true };
  }

  const recordedKeys = await fetchRecordedTemaKeysForClass({
    classId: params.classId,
    subject: params.subject,
  });

  const progressRow = pickFirstProgressRptRow(sourceRpt, recordedKeys);
  let targetLabel = progressRow
    ? formatTemaLabel(progressRow.theme, progressRow.topic)
    : "";
  let targetWeek = progressRow?.week ?? null;

  if (!targetLabel) {
    const uniqueTemaLabels = getUniqueNonEmpty(
      sourceRpt.map((row) => formatTemaLabel(row.theme, row.topic)),
    );
    if (uniqueTemaLabels.length === 0) {
      return { ok: true };
    }
    const currentNorm = normalizeTemaComparable(params.currentTema);
    const currentIdx = uniqueTemaLabels.findIndex(
      (label) => normalizeTemaComparable(label) === currentNorm,
    );
    const nextIdx =
      currentIdx >= 0 ? (currentIdx + 1) % uniqueTemaLabels.length : 0;
    targetLabel = uniqueTemaLabels[nextIdx] ?? uniqueTemaLabels[0]!;
    const matchedFallbackRow = sourceRpt.find(
      (row) =>
        normalizeTemaComparable(formatTemaLabel(row.theme, row.topic)) ===
        normalizeTemaComparable(targetLabel),
    );
    targetWeek = matchedFallbackRow?.week ?? null;
  }

  const activeWeekNum = parsePositiveWeek(params.minggu);
  if (
    targetWeek !== null &&
    activeWeekNum !== null &&
    targetWeek !== activeWeekNum
  ) {
    const deltaWeeks = targetWeek - activeWeekNum;
    const jumpedDate = addDaysToIsoDate(params.currentTarikh, deltaWeeks * 7);
    const jumpedDay = getMalayDayFromDate(jumpedDate);

    params.onJumpWeekDate({
      week: targetWeek,
      date: jumpedDate,
      day: jumpedDay,
    });
  }

  params.onSelectTema(targetLabel);
  return { ok: true };
}