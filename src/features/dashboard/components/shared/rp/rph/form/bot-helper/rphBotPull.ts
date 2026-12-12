// src/features/dashboard/components/shared/rp/rph/form/bot-helper/rphBotPull.ts
import { normalizeRphBotValues, type RphBotValues } from "./rphBotFields";

export interface RphBotPullSource {
  learningObjectives?: string | null;
  activities?: string | null;
  reflection?: string | null;
}

export type RphBotPullFetcher = () => Promise<
  Partial<RphBotValues> | RphBotPullSource
>;

function isBotPullSource(
  payload: Partial<RphBotValues> | RphBotPullSource,
): payload is RphBotPullSource {
  return (
    "learningObjectives" in payload ||
    "activities" in payload ||
    "reflection" in payload
  );
}

export function mapSourceToBotValues(
  payload: Partial<RphBotValues> | RphBotPullSource,
): Partial<RphBotValues> {
  if (!isBotPullSource(payload)) {
    return payload;
  }

  const mapped: Partial<RphBotValues> = {};
  if (typeof payload.learningObjectives === "string") {
    mapped.objektifPembelajaran = payload.learningObjectives;
  }
  if (typeof payload.activities === "string") {
    mapped.aktivitiPdpc = payload.activities;
  }
  if (typeof payload.reflection === "string") {
    mapped.refleksi = payload.reflection;
  }
  return mapped;
}

export async function pullRphBotValues(
  currentValues: RphBotValues,
  fetcher?: RphBotPullFetcher,
): Promise<RphBotValues> {
  if (!fetcher) {
    return normalizeRphBotValues(currentValues);
  }

  const rawResult = await fetcher();
  const mappedPartial = mapSourceToBotValues(rawResult);

  return normalizeRphBotValues({
    ...currentValues,
    ...mappedPartial,
  });
}