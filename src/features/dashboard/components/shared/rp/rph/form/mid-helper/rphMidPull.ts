// src/features/dashboard/components/shared/rp/rph/form/mid-helper/rphMidPull.ts
import { normalizeRphMidValues, type RphMidValues } from "./rphMidFields";

export interface RphMidPullSource {
  themeOrTopic?: string | null;
  contentStandard?: string | null;
  learningStandard?: string | null;
}

export type RphMidPullFetcher = () => Promise<
  Partial<RphMidValues> | RphMidPullSource
>;

function isMidPullSource(
  payload: Partial<RphMidValues> | RphMidPullSource,
): payload is RphMidPullSource {
  return (
    "themeOrTopic" in payload ||
    "contentStandard" in payload ||
    "learningStandard" in payload
  );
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