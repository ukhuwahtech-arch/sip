// src/features/dashboard/components/shared/rp/rph/form/rphTopPull.ts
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