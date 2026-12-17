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
const NUMBERED_LIST_BOUNDARY_PATTERN = new RegExp(
  `(?:^|\\s+)(?:\\(?${ROMAN_NUMERAL_CORE}[.)\\]]|\\d+[.)\\]])\\s*`,
  "gi",
);
const STRIP_LEADING_NUMBER_PATTERN = new RegExp(
  `^(?:\\(?${ROMAN_NUMERAL_CORE}[.)\\]]|\\d+[.)\\]])\\s*`,
  "i",
);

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
  onMingguChange?: (nextMinggu: number) => void;
  onWeekDateJump?: (payload: {
    week: number;
    date: string;
    day: string;
  }) => void;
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
  cohort_label: string;
  subject: string;
}

interface JadualTimeSlot {
  masa: string;
  hingga: string;
  subjek: string;
}

type RptRowStatus = "done" | "progress" | "unknown";

interface ClassRptItemRow {
  id: string;
  week: number | null;
  theme: string;
  topic: string;
  content_standard: string;
  learning_standard: string;
  status: RptRowStatus;
}

interface DropdownOptionItem {
  value: string;
  label: string;
  subLabel?: string;
}

function toText(value: unknown): string {
  if (typeof value === "string") {
    return value;
  }
  if (typeof value === "number" || typeof value === "boolean") {
    return String(value);
  }
  return "";
}

function parsePositiveWeek(raw: unknown): number | null {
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

function addDaysToIsoDate(isoDate: string, deltaDays: number): string {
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

function normalizeCohortNumber(rawCohort: string): string {
  const trimmed = rawCohort.trim();
  if (!trimmed) return "";
  const cleaned = trimmed
    .replace(/^(tahun|darjah|tingkatan|year)\s*/i, "")
    .trim();
  const numMatch = cleaned.match(/\d+/);
  return numMatch?.[0] ?? cleaned;
}

function formatClassDisplayLabel(cls: TeacherClassOption): string {
  const cohort = normalizeCohortNumber(cls.cohort_label);
  const name = cls.class_name.trim();
  if (!cohort) return name;
  if (name.toLowerCase().startsWith(cohort.toLowerCase())) {
    return name;
  }
  return `${cohort} ${name}`.trim();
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

function formatNumberedSubItems(raw: string): string {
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

    const withBreaks = trimmedLine.replace(
      ROMAN_SUB_ITEM_PATTERN,
      (match) => {
        const marker = match.trim().toLowerCase();
        return `\n${SUB_ITEM_INDENT}${marker} `;
      },
    );

    return withBreaks;
  });

  return formattedLines.join("\n").trim();
}

function stripSpCodePrefix(rawSp: string): string {
  const formatted = formatNumberedSubItems(rawSp).trim();
  if (!formatted) return "";

  const lines = formatted.split("\n");
  const firstLine = (lines[0] ?? "")
    .replace(/^\d+(?:\.\d+)+\s*/, "")
    .trim();

  const lowerFirst = firstLine.toLowerCase();
  const lowercaseBody =
    lowerFirst.length > 0
      ? lowerFirst.charAt(0).toLowerCase() + firstLine.slice(1)
      : "";

  const restLines = lines.slice(1);
  return [lowercaseBody, ...restLines].filter(Boolean).join("\n").trim();
}

function joinMalayItemsWithDan(items: readonly string[]): string {
  const cleaned = items
    .map((item) =>
      item
        .replace(STRIP_LEADING_NUMBER_PATTERN, "")
        .replace(/^[-•*]\s*/, "")
        .replace(/\s+/g, " ")
        .trim(),
    )
    .filter(Boolean);

  if (cleaned.length === 0) return "";
  if (cleaned.length === 1) return cleaned[0]!;
  if (cleaned.length === 2) return `${cleaned[0]} dan ${cleaned[1]}`;

  const allExceptLast = cleaned.slice(0, -1).join(", ");
  const lastItem = cleaned[cleaned.length - 1]!;
  return `${allExceptLast} dan ${lastItem}`;
}

function formatNumberedPhraseList(rawText: string): string {
  const normalizedSingleLine = rawText
    .replace(/\r\n/g, "\n")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .join(" ");

  if (!normalizedSingleLine) return "";

  const regex = new RegExp(
    NUMBERED_LIST_BOUNDARY_PATTERN.source,
    NUMBERED_LIST_BOUNDARY_PATTERN.flags,
  );
  const markerPositions: Array<{ start: number; end: number }> = [];
  let match: RegExpExecArray | null = null;

  while ((match = regex.exec(normalizedSingleLine)) !== null) {
    markerPositions.push({
      start: match.index,
      end: match.index + match[0].length,
    });
  }

  if (markerPositions.length > 0) {
    const firstMarkerStart = markerPositions[0]!.start;
    const prefixStem = normalizedSingleLine
      .slice(0, firstMarkerStart)
      .replace(/[;:,]+$/g, "")
      .replace(/\s+/g, " ")
      .trim();

    const segments: string[] = [];
    for (let i = 0; i < markerPositions.length; i++) {
      const contentStart = markerPositions[i]!.end;
      const contentEnd =
        i + 1 < markerPositions.length
          ? markerPositions[i + 1]!.start
          : normalizedSingleLine.length;
      const segment = normalizedSingleLine
        .slice(contentStart, contentEnd)
        .replace(/[;]+$/g, "")
        .trim();
      if (segment) {
        segments.push(segment);
      }
    }

    const joinedItems = joinMalayItemsWithDan(segments);
    if (prefixStem && joinedItems) {
      return `${prefixStem} ${joinedItems}`.replace(/\s+/g, " ").trim();
    }
    return joinedItems;
  }

  return joinMalayItemsWithDan([normalizedSingleLine]);
}

function buildObjektifFromStandardPembelajaran(rawSp: string): string {
  const cleanedBody = stripSpCodePrefix(rawSp);
  if (!cleanedBody) return "";

  const formattedBody = formatNumberedPhraseList(cleanedBody);
  if (!formattedBody) return "";
  return `Pada akhir PdPc, murid dapat ${formattedBody}`;
}

function extractObjektifPhrase(rawObjektif: string, fallbackSp: string): string {
  const trimmedObj = rawObjektif.trim();
  const withoutPreamble = trimmedObj
    .replace(/^pada\s+akhir\s+pdpc,\s*murid\s+dapat\s*/i, "")
    .trim();

  const candidate = withoutPreamble || stripSpCodePrefix(fallbackSp);
  if (!candidate) return "";

  return formatNumberedPhraseList(candidate);
}

function buildAktivitiPdpcFromContext(params: {
  rawSp: string;
  rawTema?: string | undefined;
}): string {
  const spBody = stripSpCodePrefix(params.rawSp);
  if (!spBody) return "";

  const temaLines = (params.rawTema ?? "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
  const focusLabel = temaLines[temaLines.length - 1] ?? "tajuk pembelajaran";

  const formattedSpBody = formatNumberedSubItems(spBody);

  return [
    `1. Set Induksi: Guru bersoal jawab dengan murid mengenai "${focusLabel}" dan mengaitkannya dengan isi pelajaran.`,
    `2. Perkembangan (PAK-21 / KBAT):`,
    `   - Murid dibimbing untuk ${formattedSpBody}.`,
    `   - Secara berkumpulan / berpasangan, murid berbincang, menjana idea KBAT dan membentangkan hasil tugasan.`,
    `3. Penutup: Guru dan murid merumuskan isi pelajaran serta membuat penilaian ringkas terhadap pencapaian objektif.`,
  ].join("\n");
}

function buildRefleksiFromContext(params: {
  rawSp: string;
  rawObjektif?: string | undefined;
  studentCount?: number | null | undefined;
}): string {
  const objektifPhrase = extractObjektifPhrase(
    params.rawObjektif ?? "",
    params.rawSp,
  );
  if (!objektifPhrase) return "";

  const totalLabel =
    typeof params.studentCount === "number" &&
    Number.isFinite(params.studentCount) &&
    params.studentCount > 0
      ? String(Math.floor(params.studentCount))
      : "...";

  return [
    `... / ${totalLabel} orang murid dapat menguasai objektif pembelajaran berkaitan ${objektifPhrase} dengan baik.`,
    `... / ${totalLabel} orang murid yang belum menguasai akan diberikan bimbingan dan latihan susulan oleh guru.`,
  ].join("\n");
}

function formatTemaLabel(theme: string, topic: string): string {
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

function normalizeTemaComparable(raw: string): string {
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

function getUniqueNonEmpty(values: readonly string[]): string[] {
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
  rows: readonly ClassRptItemRow[],
  recordedKeys?: ReadonlySet<string>,
): ClassRptItemRow | undefined {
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

type RphCandidateTable = {
  table: string;
  ownerCol: string;
  classCol?: string;
};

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

async function fetchRecordedTemaKeysForClass(params: {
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

async function fetchClassStudentCount(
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

async function fetchTeacherClassesList(): Promise<TeacherClassOption[]> {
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

async function fetchClassRptItemsForWeek(params: {
  classId?: string | undefined;
  week?: number | string | undefined;
  subject?: string | undefined;
  ignoreWeek?: boolean | undefined;
}): Promise<ClassRptItemRow[]> {
  const supabase = getSupabaseBrowserClient();
  const { data: authData, error: authError } = await supabase.auth.getUser();
  if (authError || !authData.user) {
    return [];
  }

  const userId = authData.user.id;
  const hasClass = Boolean(params.classId && params.classId.trim().length > 0);
  const numericWeek = parsePositiveWeek(params.week);
  const hasWeek = !params.ignoreWeek && numericWeek !== null;

  const rawAttempts: Array<{ useClassId: boolean; useWeek: boolean }> =
    params.ignoreWeek
      ? [
          { useClassId: hasClass, useWeek: false },
          { useClassId: false, useWeek: false },
        ]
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

  const finalRows = subjectFiltered.length > 0 ? subjectFiltered : rows;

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

function TraceIconSvg({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M4 15.5V4.5" />
      <path d="M4 6.5h7.5l2 2-2 2H4" />
      <path d="M9.5 13.5H16" />
      <circle cx="15" cy="13.5" r="1.5" />
    </svg>
  );
}

interface MultiLineDropdownFieldProps {
  name: string;
  label: string;
  placeholder: string;
  value: string;
  error?: string;
  options: DropdownOptionItem[];
  emptyPlaceholder: string;
  disabled?: boolean;
  onChange: (value: string) => void;
  onTrace?: () => void | Promise<void>;
  isTracing?: boolean;
  className?: string;
}

function MultiLineDropdownField({
  name,
  label,
  placeholder,
  value,
  error,
  options,
  emptyPlaceholder,
  disabled = false,
  onChange,
  onTrace,
  isTracing = false,
  className = "",
}: MultiLineDropdownFieldProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [isOpen]);

  const borderStateClass = error
    ? "border border-red-600 focus-within:border-red-600"
    : "border border-slate-200 focus-within:border-slate-400";
  const stateSurfaceClass = disabled
    ? "cursor-not-allowed bg-slate-50 text-slate-700"
    : "bg-white text-slate-900";

  return (
    <div
      ref={containerRef}
      className="relative flex w-full min-w-0 max-w-full flex-col bg-white p-0.5"
    >
      <div className="flex w-full min-w-0 max-w-full items-stretch gap-2">
        <div
          className={`flex min-h-[2.25em] min-w-0 flex-1 items-center rounded-[0.25rem] ${borderStateClass} ${stateSurfaceClass} px-[0.25rem] py-[0.125rem] sm:px-[0.5rem] sm:py-[0.1875rem]`}
        >
          <input
            type="text"
            name={name}
            aria-label={label}
            aria-invalid={Boolean(error)}
            aria-disabled={disabled}
            disabled={disabled}
            readOnly={disabled}
            placeholder={placeholder || emptyPlaceholder}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            style={{ fontFamily: "var(--neu-font-family)" }}
            className={`min-h-[1.85em] min-w-0 flex-1 bg-transparent font-normal leading-tight text-slate-900 focus:outline-none ${className}`.trim()}
          />

          {options.length > 0 && (
            <button
              type="button"
              name={`${name}Select`}
              aria-label={`${label} pilihan`}
              aria-expanded={isOpen}
              disabled={disabled}
              onClick={() => {
                if (!disabled) {
                  setIsOpen((prev) => !prev);
                }
              }}
              className="ml-1 shrink-0 px-1 py-0.5 text-xs text-slate-500 transition-colors hover:text-slate-800 focus:outline-none disabled:cursor-not-allowed"
            >
              ▼
            </button>
          )}
        </div>

        {onTrace && (
          <button
            type="button"
            name={`${name}Trace`}
            aria-label="Trace kemajuan tema dari RPT"
            title="Trace kemajuan tema berdasarkan RPT"
            disabled={disabled || isTracing}
            onClick={() => {
              setIsOpen(false);
              void onTrace();
            }}
            style={{ fontFamily: "var(--neu-font-family)" }}
            className="ml-auto inline-flex min-h-[2.25em] shrink-0 items-center gap-1 rounded-[0.25rem] border border-slate-300 bg-slate-50 px-2.5 py-1 font-normal text-slate-800 transition-colors hover:bg-slate-100 focus:outline-none disabled:cursor-not-allowed disabled:opacity-60"
          >
            <TraceIconSvg className="h-3.5 w-3.5 shrink-0 text-emerald-700" />
            <span className="whitespace-nowrap">
              {isTracing ? "Tracing..." : "Trace"}
            </span>
          </button>
        )}
      </div>

      {isOpen && options.length > 0 && (
        <div
          role="listbox"
          aria-label={`${label} pilihan`}
          className="absolute left-0 top-full z-30 mt-0.5 max-h-72 w-full min-w-[16rem] overflow-y-auto rounded-[0.25rem] border border-slate-300 bg-white shadow-lg"
        >
          <button
            type="button"
            onClick={() => {
              onChange("");
              setIsOpen(false);
            }}
            className="block w-full border-b border-slate-100 px-3 py-2 text-left text-slate-500 hover:bg-slate-50"
          >
            {emptyPlaceholder}
          </button>

          {options.map((opt, idx) => {
            const isSelected =
              normalizeTemaComparable(opt.value) ===
              normalizeTemaComparable(value);
            return (
              <button
                key={`${opt.value}-${idx}`}
                type="button"
                onClick={() => {
                  onChange(opt.value);
                  setIsOpen(false);
                }}
                className={`block w-full border-b border-slate-100 px-3 py-2 text-left transition-colors ${
                  isSelected
                    ? "bg-blue-50 text-slate-900"
                    : "bg-white text-slate-900 hover:bg-slate-50"
                }`}
              >
                <div className="whitespace-pre-line break-words font-normal leading-snug text-slate-900">
                  {opt.label}
                </div>
                {opt.subLabel && (
                  <div className="mt-0.5 whitespace-pre-line break-words font-normal leading-snug text-slate-700">
                    {opt.subLabel}
                  </div>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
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
              {opt.subLabel ? `${opt.label} (${opt.subLabel})` : opt.label}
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
  const sharedClass = `block min-h-[3.5em] w-full min-w-0 max-w-full resize-none overflow-hidden whitespace-pre-line rounded-[0.25rem] ${borderStateClass} ${stateSurfaceClass} px-[0.35rem] py-[0.25rem] text-left align-top font-normal leading-snug placeholder:text-left placeholder:align-top focus:outline-none sm:px-[0.5rem] sm:py-[0.3rem] ${className}`.trim();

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
          onBlur={(e) => {
            const formatted = formatNumberedSubItems(e.target.value);
            if (formatted !== e.target.value) {
              onChange?.(formatted);
            }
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
  const sharedClass = `block ${defaultMinHeightClass} w-full min-w-0 max-w-full resize-none overflow-hidden whitespace-pre-line rounded-[0.25rem] ${borderStateClass} ${stateSurfaceClass} px-[0.35rem] py-[0.25rem] text-left align-top font-normal leading-snug placeholder:text-left placeholder:align-top focus:outline-none sm:px-[0.5rem] sm:py-[0.3rem] ${className}`.trim();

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
        onBlur={(e) => {
          const formatted = formatNumberedSubItems(e.target.value);
          if (formatted !== e.target.value) {
            onChange?.(formatted);
          }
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
  onMingguChange,
  onWeekDateJump,
  tarikh,
  onTarikhChange,
  autoPullTopOnMount = true,
  autoPullMidOnMount = false,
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
  const [, setDaySlots] = useState<JadualTimeSlot[]>([]);
  const [rptItems, setRptItems] = useState<ClassRptItemRow[]>([]);
  const [allRptItems, setAllRptItems] = useState<ClassRptItemRow[]>([]);
  const [studentCount, setStudentCount] = useState<number | null>(null);
  const [isTracingTema, setIsTracingTema] = useState<boolean>(false);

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

  const effectiveInitialMidValues = useMemo<Partial<RphMidValues>>(
    () => ({
      temaBidangTajuk: "",
      standardKandungan: "",
      standardPembelajaran: "",
      ...initialMidValues,
    }),
    [initialMidValues],
  );

  const activeClassId = resolvedClassId ?? selectedClassId;

  useEffect(() => {
    let active = true;
    void fetchClassStudentCount(activeClassId).then((count) => {
      if (!active) return;
      setStudentCount(count);
    });
    return () => {
      active = false;
    };
  }, [activeClassId]);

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

  const selectedKelasRef = useRef<string>(initialTopValues?.kelas ?? "");
  const selectedSubjekRef = useRef<string>(initialTopValues?.subjek ?? "");

  const currentSubjekRef = useRef(topTable.values.subjek);
  currentSubjekRef.current = topTable.values.subjek;

  const setMidFieldRef = useRef<
    ((key: RphMidFieldKey, nextValue: string) => void) | null
  >(null);
  const currentTemaRef = useRef<string>("");

  const didAutoPullTopRef = useRef(false);
  const lastClassPullIdRef = useRef<string | undefined>(selectedClassId);
  const lastJadualSyncKeyRef = useRef<string | null>(null);
  const jadualRequestSeqRef = useRef(0);
  const lastMidSyncKeyRef = useRef<string | null>(null);
  const midRequestSeqRef = useRef(0);
  const rptRequestSeqRef = useRef(0);
  const jumpingToWeekRef = useRef<boolean>(false);

  useEffect(() => {
    if (tarikh && tarikh !== topTable.values.tarikh) {
      setTopFieldRef.current("tarikh", tarikh);
      setTopFieldRef.current("hari", getMalayDayFromDate(tarikh));
    }
  }, [tarikh, topTable.values.tarikh]);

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
    const label = formatClassDisplayLabel(cls);
    selectedKelasRef.current = label;
    selectedSubjekRef.current = cls.subject ?? "";
    setResolvedClassId(cls.id);
    lastJadualSyncKeyRef.current = null;
    setTopFieldRef.current("kelas", label);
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
        setTopFieldRef.current("hari", getMalayDayFromDate(nextVal));
        if (!jumpingToWeekRef.current) {
          onTarikhChange?.(nextVal);
        }
      } else if (key === "kelas") {
        selectedKelasRef.current = nextVal;
        const lower = nextVal.trim().toLowerCase();
        const matched = classOptions.find(
          (c) =>
            formatClassDisplayLabel(c).toLowerCase() === lower ||
            c.class_name.toLowerCase() === lower,
        );
        setResolvedClassId(matched ? matched.id : undefined);
        lastJadualSyncKeyRef.current = null;
        if (matched?.subject) {
          selectedSubjekRef.current = matched.subject;
          setTopFieldRef.current("subjek", matched.subject);
        } else {
          selectedSubjekRef.current = "";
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
    initialValues: effectiveInitialMidValues,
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

  const setBotFieldRef = useRef(botTable.setFieldValue);
  setBotFieldRef.current = botTable.setFieldValue;

  const currentObjektifRef = useRef(botTable.values.objektifPembelajaran);
  currentObjektifRef.current = botTable.values.objektifPembelajaran;

  const currentAktivitiRef = useRef(botTable.values.aktivitiPdpc);
  currentAktivitiRef.current = botTable.values.aktivitiPdpc;

  const currentRefleksiRef = useRef(botTable.values.refleksi);
  currentRefleksiRef.current = botTable.values.refleksi;

  const lastAutoDraftObjektifRef = useRef<string>("");
  const lastAutoDraftAktivitiRef = useRef<string>("");
  const lastAutoDraftRefleksiRef = useRef<string>("");

  const syncBotFromSp = useCallback(
    (
      nextSp: string,
      temaOverride?: string,
      countOverride?: number | null,
      objektifOverride?: string,
    ) => {
      const effectiveTema = temaOverride ?? currentTemaRef.current;
      const effectiveCount =
        countOverride !== undefined ? countOverride : studentCount;

      let effectiveObjektif =
        objektifOverride !== undefined
          ? objektifOverride
          : currentObjektifRef.current;

      const draftedObj = buildObjektifFromStandardPembelajaran(nextSp);
      if (draftedObj) {
        const currentObj = currentObjektifRef.current.trim();
        const isEmpty = currentObj.length === 0;
        const isPlaceholder =
          currentObj.toLowerCase() === "pada akhir pdpc, murid dapat..." ||
          currentObj.toLowerCase() === "pada akhir pdpc, murid dapat..";
        const matchesPreviousAutoDraft =
          lastAutoDraftObjektifRef.current.length > 0 &&
          currentObj === lastAutoDraftObjektifRef.current.trim();

        if (isEmpty || isPlaceholder || matchesPreviousAutoDraft) {
          lastAutoDraftObjektifRef.current = draftedObj;
          effectiveObjektif = draftedObj;
          setBotFieldRef.current("objektifPembelajaran", draftedObj);
        }
      }

      const draftedAkt = buildAktivitiPdpcFromContext({
        rawSp: nextSp,
        rawTema: effectiveTema,
      });
      if (draftedAkt) {
        const currentAkt = currentAktivitiRef.current.trim();
        const isEmpty = currentAkt.length === 0;
        const isPlaceholder =
          currentAkt.toLowerCase() === "langkah-langkah pdpc / pak-21 / kbat";
        const matchesPreviousAutoDraft =
          lastAutoDraftAktivitiRef.current.length > 0 &&
          currentAkt === lastAutoDraftAktivitiRef.current.trim();

        if (isEmpty || isPlaceholder || matchesPreviousAutoDraft) {
          lastAutoDraftAktivitiRef.current = draftedAkt;
          setBotFieldRef.current("aktivitiPdpc", draftedAkt);
        }
      }

      const draftedRef = buildRefleksiFromContext({
        rawSp: nextSp,
        rawObjektif: effectiveObjektif,
        studentCount: effectiveCount,
      });
      if (draftedRef) {
        const currentRef = currentRefleksiRef.current.trim();
        const isEmpty = currentRef.length === 0;
        const matchesPreviousAutoDraft =
          lastAutoDraftRefleksiRef.current.length > 0 &&
          currentRef === lastAutoDraftRefleksiRef.current.trim();

        if (isEmpty || matchesPreviousAutoDraft) {
          lastAutoDraftRefleksiRef.current = draftedRef;
          setBotFieldRef.current("refleksi", draftedRef);
        }
      }
    },
    [studentCount],
  );

  useEffect(() => {
    if (
      midTable.values.standardPembelajaran.trim() ||
      botTable.values.objektifPembelajaran.trim()
    ) {
      syncBotFromSp(
        midTable.values.standardPembelajaran,
        midTable.values.temaBidangTajuk,
        studentCount,
        botTable.values.objektifPembelajaran,
      );
    }
  }, [
    midTable.values.standardPembelajaran,
    midTable.values.temaBidangTajuk,
    botTable.values.objektifPembelajaran,
    studentCount,
    syncBotFromSp,
  ]);

  useEffect(() => {
    if (!autoPullTopOnMount || didAutoPullTopRef.current) {
      return;
    }
    didAutoPullTopRef.current = true;
    void pullTopDataRef.current(effectiveTopFetcher).then(() => {
      if (!selectedClassId && !(initialTopValues?.kelas ?? "").trim()) {
        setTopFieldRef.current("kelas", selectedKelasRef.current || "");
        setTopFieldRef.current("subjek", selectedSubjekRef.current || "");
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
      const preservedKelas = selectedKelasRef.current;
      const preservedSubjek = selectedSubjekRef.current;
      void pullTopDataRef.current(effectiveTopFetcher).then(() => {
        if (preservedKelas) {
          setTopFieldRef.current("kelas", preservedKelas);
        }
        if (preservedSubjek) {
          setTopFieldRef.current("subjek", preservedSubjek);
        }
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
      } else {
        setTopFieldRef.current("masa", "");
        setTopFieldRef.current("hingga", "");
      }
    });
  }, [activeClassId, currentHari, currentTarikh, syncMasaAndHinggaFromSlots]);

  useEffect(() => {
    const seq = ++rptRequestSeqRef.current;
    void Promise.all([
      fetchClassRptItemsForWeek({
        classId: activeClassId,
        week: minggu,
        subject: topTable.values.subjek,
      }),
      fetchClassRptItemsForWeek({
        classId: activeClassId,
        subject: topTable.values.subjek,
        ignoreWeek: true,
      }),
    ]).then(([weekItems, fullItems]) => {
      if (rptRequestSeqRef.current !== seq) return;
      setRptItems(weekItems);
      setAllRptItems(fullItems.length > 0 ? fullItems : weekItems);
    });
  }, [activeClassId, minggu, topTable.values.subjek]);

  const effectiveRptSource = useMemo<ClassRptItemRow[]>(
    () => (allRptItems.length > 0 ? allRptItems : rptItems),
    [allRptItems, rptItems],
  );

  const temaDropdownOptions = useMemo<DropdownOptionItem[]>(() => {
    const seen = new Set<string>();
    const list: DropdownOptionItem[] = [];
    for (const row of effectiveRptSource) {
      const valueStr = formatTemaLabel(row.theme, row.topic);
      const cleanTema = row.theme.trim();
      const cleanUnit =
        row.topic.trim().toLowerCase() !== cleanTema.toLowerCase()
          ? row.topic.trim()
          : "";
      const normKey = normalizeTemaComparable(valueStr);
      if (!valueStr || !normKey || seen.has(normKey)) continue;
      seen.add(normKey);
      list.push({
        value: valueStr,
        label: cleanTema || cleanUnit,
        ...(cleanTema && cleanUnit ? { subLabel: cleanUnit } : {}),
      });
    }
    return list;
  }, [effectiveRptSource]);

  const matchingRowsForSelectedTema = useMemo<ClassRptItemRow[]>(() => {
    const pickedNorm = normalizeTemaComparable(midTable.values.temaBidangTajuk);
    if (
      !pickedNorm ||
      pickedNorm === NO_LESSON_TODAY_MESSAGE.toLowerCase()
    ) {
      return [];
    }

    const exactLabelMatches = effectiveRptSource.filter(
      (row) =>
        normalizeTemaComparable(formatTemaLabel(row.theme, row.topic)) ===
        pickedNorm,
    );
    if (exactLabelMatches.length > 0) {
      return exactLabelMatches;
    }

    return effectiveRptSource.filter(
      (row) => row.theme.trim().toLowerCase() === pickedNorm,
    );
  }, [effectiveRptSource, midTable.values.temaBidangTajuk]);

  const uniqueSkForSelectedTema = useMemo<string[]>(
    () =>
      getUniqueNonEmpty(
        matchingRowsForSelectedTema.map((r) =>
          formatNumberedSubItems(r.content_standard),
        ),
      ),
    [matchingRowsForSelectedTema],
  );

  const skDropdownOptions = useMemo<DropdownOptionItem[]>(() => {
    if (matchingRowsForSelectedTema.length <= 1) {
      return [];
    }
    if (uniqueSkForSelectedTema.length <= 1) {
      return [];
    }
    return uniqueSkForSelectedTema.map((sk) => ({
      value: sk,
      label: sk,
    }));
  }, [matchingRowsForSelectedTema.length, uniqueSkForSelectedTema]);

  const matchingRowsForSelectedSk = useMemo<ClassRptItemRow[]>(() => {
    const currentSk = formatNumberedSubItems(midTable.values.standardKandungan)
      .trim()
      .toLowerCase();
    if (!currentSk) {
      return matchingRowsForSelectedTema;
    }
    return matchingRowsForSelectedTema.filter(
      (row) =>
        formatNumberedSubItems(row.content_standard).trim().toLowerCase() ===
        currentSk,
    );
  }, [matchingRowsForSelectedTema, midTable.values.standardKandungan]);

  const uniqueSpForSelectedSk = useMemo<string[]>(
    () =>
      getUniqueNonEmpty(
        matchingRowsForSelectedSk.map((r) =>
          formatNumberedSubItems(r.learning_standard),
        ),
      ),
    [matchingRowsForSelectedSk],
  );

  const spDropdownOptions = useMemo<DropdownOptionItem[]>(() => {
    if (matchingRowsForSelectedTema.length <= 1) {
      return [];
    }
    if (uniqueSpForSelectedSk.length <= 1) {
      return [];
    }
    return uniqueSpForSelectedSk.map((sp) => ({
      value: sp,
      label: sp,
    }));
  }, [matchingRowsForSelectedTema.length, uniqueSpForSelectedSk]);

  const handleMidFieldChange = useCallback(
    (key: RphMidFieldKey, nextVal: string) => {
      const prevVal = midTable.values[key];
      const normalizedNextVal =
        key === "standardKandungan" || key === "standardPembelajaran"
          ? formatNumberedSubItems(nextVal)
          : nextVal;

      midTable.setFieldValue(key, normalizedNextVal);

      if (key === "temaBidangTajuk" && nextVal !== prevVal) {
        const cleanPicked = normalizeTemaComparable(nextVal);
        if (!cleanPicked) {
          midTable.setFieldValue("standardKandungan", "");
          midTable.setFieldValue("standardPembelajaran", "");
          return;
        }

        const exactMatches = effectiveRptSource.filter(
          (row) =>
            normalizeTemaComparable(formatTemaLabel(row.theme, row.topic)) ===
            cleanPicked,
        );
        const matchedRows =
          exactMatches.length > 0
            ? exactMatches
            : effectiveRptSource.filter(
                (row) => row.theme.trim().toLowerCase() === cleanPicked,
              );

        if (matchedRows.length === 1) {
          const singleRow = matchedRows[0]!;
          midTable.setFieldValue(
            "standardKandungan",
            formatNumberedSubItems(singleRow.content_standard.trim()),
          );
          const nextSp = formatNumberedSubItems(
            singleRow.learning_standard.trim(),
          );
          midTable.setFieldValue("standardPembelajaran", nextSp);
          syncBotFromSp(nextSp, nextVal, studentCount);
          return;
        }

        if (matchedRows.length > 1) {
          const distinctSk = getUniqueNonEmpty(
            matchedRows.map((r) => formatNumberedSubItems(r.content_standard)),
          );
          const nextSk = distinctSk.length === 1 ? (distinctSk[0] ?? "") : "";
          midTable.setFieldValue("standardKandungan", nextSk);

          const spRows = nextSk
            ? matchedRows.filter(
                (r) => formatNumberedSubItems(r.content_standard).trim() === nextSk,
              )
            : matchedRows;
          const distinctSp = getUniqueNonEmpty(
            spRows.map((r) => formatNumberedSubItems(r.learning_standard)),
          );
          const nextSp = distinctSp.length === 1 ? (distinctSp[0] ?? "") : "";
          midTable.setFieldValue("standardPembelajaran", nextSp);
          syncBotFromSp(nextSp, nextVal, studentCount);
          return;
        }

        midTable.setFieldValue("standardKandungan", "");
        midTable.setFieldValue("standardPembelajaran", "");
      } else if (key === "standardKandungan" && normalizedNextVal !== prevVal) {
        const cleanSk = formatNumberedSubItems(normalizedNextVal)
          .trim()
          .toLowerCase();
        if (!cleanSk) {
          midTable.setFieldValue("standardPembelajaran", "");
          return;
        }

        const skRows = matchingRowsForSelectedTema.filter(
          (r) =>
            formatNumberedSubItems(r.content_standard).trim().toLowerCase() ===
            cleanSk,
        );
        const distinctSp = getUniqueNonEmpty(
          skRows.map((r) => formatNumberedSubItems(r.learning_standard)),
        );
        const nextSp = distinctSp.length === 1 ? (distinctSp[0] ?? "") : "";
        midTable.setFieldValue("standardPembelajaran", nextSp);
        syncBotFromSp(nextSp, midTable.values.temaBidangTajuk, studentCount);
      } else if (key === "standardPembelajaran" && normalizedNextVal !== prevVal) {
        syncBotFromSp(
          normalizedNextVal,
          midTable.values.temaBidangTajuk,
          studentCount,
        );
      }
    },
    [
      midTable,
      effectiveRptSource,
      matchingRowsForSelectedTema,
      syncBotFromSp,
      studentCount,
    ],
  );

  const handleTraceTemaFromRpt = useCallback(async () => {
    if (isTracingTema) return;
    setIsTracingTema(true);

    try {
      let sourceRpt = effectiveRptSource;
      if (sourceRpt.length === 0) {
        sourceRpt = await fetchClassRptItemsForWeek({
          classId: activeClassId,
          subject: topTable.values.subjek,
          ignoreWeek: true,
        });
        if (sourceRpt.length > 0) {
          setAllRptItems(sourceRpt);
        }
      }

      if (sourceRpt.length === 0) return;

      const recordedKeys = await fetchRecordedTemaKeysForClass({
        classId: activeClassId,
        subject: topTable.values.subjek,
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
        if (uniqueTemaLabels.length === 0) return;
        const currentNorm = normalizeTemaComparable(
          midTable.values.temaBidangTajuk,
        );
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

      const activeWeekNum = parsePositiveWeek(minggu);
      if (
        targetWeek !== null &&
        activeWeekNum !== null &&
        targetWeek !== activeWeekNum
      ) {
        const deltaWeeks = targetWeek - activeWeekNum;
        const jumpedDate = addDaysToIsoDate(currentTarikh, deltaWeeks * 7);
        const jumpedDay = getMalayDayFromDate(jumpedDate);

        jumpingToWeekRef.current = true;
        setTopFieldRef.current("tarikh", jumpedDate);
        setTopFieldRef.current("hari", jumpedDay);
        onMingguChange?.(targetWeek);
        onTarikhChange?.(jumpedDate);
        onWeekDateJump?.({
          week: targetWeek,
          date: jumpedDate,
          day: jumpedDay,
        });

        requestAnimationFrame(() => {
          jumpingToWeekRef.current = false;
        });
      }

      handleMidFieldChange("temaBidangTajuk", targetLabel);
    } finally {
      setIsTracingTema(false);
    }
  }, [
    isTracingTema,
    effectiveRptSource,
    activeClassId,
    topTable.values.subjek,
    midTable.values.temaBidangTajuk,
    minggu,
    currentTarikh,
    onMingguChange,
    onTarikhChange,
    onWeekDateJump,
    handleMidFieldChange,
  ]);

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
      classOptions.map((c) => {
        const displayLabel = formatClassDisplayLabel(c);
        return {
          value: displayLabel,
          label: displayLabel,
        };
      }),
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
                (c) => formatClassDisplayLabel(c) === opt.value,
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
    const midValue =
      field.key === "standardKandungan" || field.key === "standardPembelajaran"
        ? formatNumberedSubItems(midTable.values[field.key])
        : midTable.values[field.key];

    if (!resolveMidSlot) {
      if (field.key === "temaBidangTajuk") {
        return (
          <div className={valueInnerClass}>
            <MultiLineDropdownField
              name={field.key}
              label={field.label}
              placeholder={field.placeholder}
              value={midValue}
              {...(midTable.errors[field.key] !== undefined
                ? { error: midTable.errors[field.key] }
                : {})}
              options={temaDropdownOptions}
              emptyPlaceholder="-- Pilih Tema / Tajuk --"
              onChange={(nextVal) => handleMidFieldChange(field.key, nextVal)}
              onTrace={handleTraceTemaFromRpt}
              isTracing={isTracingTema}
            />
            {renderFieldError(midTable.errors[field.key], showErrors)}
          </div>
        );
      }

      if (field.key === "standardKandungan" && skDropdownOptions.length > 0) {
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

      if (
        field.key === "standardPembelajaran" &&
        spDropdownOptions.length > 0
      ) {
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