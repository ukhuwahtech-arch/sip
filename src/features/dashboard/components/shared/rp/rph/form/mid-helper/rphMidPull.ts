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

    const attemptOutcomes = await Promise.all(
      uniqueAttempts.map(async (attempt) => {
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
          return { errorMessage: error.message, match: undefined };
        }

        const rows = (data ?? []) as ClassRptItemRow[];
        const matchWithContent = rows.find(
          (r) =>
            r.theme?.trim() ||
            r.topic?.trim() ||
            r.content_standard?.trim() ||
            r.learning_standard?.trim(),
        );

        return { errorMessage: "", match: matchWithContent };
      }),
    );

    let lastErrorMessage = "";

    for (const outcome of attemptOutcomes) {
      if (outcome.errorMessage) {
        lastErrorMessage = outcome.errorMessage;
        continue;
      }
      if (outcome.match) {
        return buildMidPullSourceFromRptItem(outcome.match);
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