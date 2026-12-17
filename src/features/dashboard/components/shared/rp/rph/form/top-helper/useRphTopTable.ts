// src/features/dashboard/components/shared/rp/rph/form/top-helper/useRphTopTable.ts
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  INITIAL_RPH_TOP_VALUES,
  normalizeRphTopValues,
  type RphTopFieldKey,
  type RphTopValues,
} from "./rphTopFields";
import { pullRphTopValues, type RphTopPullFetcher } from "./rphTopPull";
import { parseRphTopValues } from "./rphTopSchema";

export interface UseRphTopTableOptions {
  initialValues?: Partial<RphTopValues>;
  defaultFetcher?: RphTopPullFetcher;
}

export function useRphTopTable(options?: UseRphTopTableOptions) {
  const [values, setValues] = useState<RphTopValues>(() =>
    normalizeRphTopValues({
      ...INITIAL_RPH_TOP_VALUES,
      ...options?.initialValues,
    }),
  );
  const [errors, setErrors] = useState<Partial<Record<RphTopFieldKey, string>>>({});
  const [isPulling, setIsPulling] = useState(false);
  const [pullError, setPullError] = useState<string | null>(null);

  const valuesRef = useRef<RphTopValues>(values);
  useEffect(() => {
    valuesRef.current = values;
  }, [values]);

  const setFieldValue = useCallback((key: RphTopFieldKey, nextValue: string) => {
    setValues((prev) => {
      const updated = {
        ...prev,
        [key]: nextValue,
      };
      valuesRef.current = updated;
      return updated;
    });
    setErrors((prev) => {
      if (!prev[key]) {
        return prev;
      }
      const next = { ...prev };
      delete next[key];
      return next;
    });
  }, []);

  const setAllValues = useCallback((partial: Partial<RphTopValues>) => {
    setValues((prev) => {
      const updated = normalizeRphTopValues({
        ...prev,
        ...partial,
      });
      valuesRef.current = updated;
      return updated;
    });
    setErrors({});
  }, []);

  const resetValues = useCallback(() => {
    const reset = normalizeRphTopValues({
      ...INITIAL_RPH_TOP_VALUES,
      ...options?.initialValues,
    });
    valuesRef.current = reset;
    setValues(reset);
    setErrors({});
    setPullError(null);
  }, [options?.initialValues]);

  const pullTopData = useCallback(
    async (overrideFetcher?: RphTopPullFetcher) => {
      const activeFetcher = overrideFetcher ?? options?.defaultFetcher;
      if (!activeFetcher) {
        return null;
      }

      setIsPulling(true);
      setPullError(null);

      try {
        const snapshotBeforePull = valuesRef.current;
        const pulled = await pullRphTopValues(snapshotBeforePull, activeFetcher);
        const latestAfterPull = valuesRef.current;

        // Preserve any field the user/effect changed while the async fetch was in flight
        const merged: RphTopValues = normalizeRphTopValues({
          ...pulled,
          ...(latestAfterPull.kelas !== snapshotBeforePull.kelas
            ? { kelas: latestAfterPull.kelas }
            : {}),
          ...(latestAfterPull.subjek !== snapshotBeforePull.subjek
            ? { subjek: latestAfterPull.subjek }
            : {}),
          ...(latestAfterPull.hari !== snapshotBeforePull.hari
            ? { hari: latestAfterPull.hari }
            : {}),
          ...(latestAfterPull.tarikh !== snapshotBeforePull.tarikh
            ? { tarikh: latestAfterPull.tarikh }
            : {}),
          ...(latestAfterPull.masa !== snapshotBeforePull.masa
            ? { masa: latestAfterPull.masa }
            : {}),
          ...(latestAfterPull.hingga !== snapshotBeforePull.hingga
            ? { hingga: latestAfterPull.hingga }
            : {}),
        });

        valuesRef.current = merged;
        setValues(merged);
        const validation = parseRphTopValues(merged);
        setErrors(validation.errors);
        return merged;
      } catch (err) {
        const message =
          err instanceof Error
            ? err.message
            : "Gagal menarik maklumat jadual.";
        setPullError(message);
        return null;
      } finally {
        setIsPulling(false);
      }
    },
    [options?.defaultFetcher],
  );

  const validateTopData = useCallback(() => {
    const result = parseRphTopValues(valuesRef.current);
    setErrors(result.errors);
    return result;
  }, []);

  return {
    values,
    errors,
    isPulling,
    pullError,
    setFieldValue,
    setAllValues,
    resetValues,
    pullTopData,
    validateTopData,
  };
}