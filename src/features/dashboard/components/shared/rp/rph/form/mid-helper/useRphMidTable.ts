// src/features/dashboard/components/shared/rp/rph/form/mid-helper/useRphMidTable.ts
"use client";

import { useCallback, useState } from "react";
import {
  INITIAL_RPH_MID_VALUES,
  normalizeRphMidValues,
  type RphMidFieldKey,
  type RphMidValues,
} from "./rphMidFields";
import { pullRphMidValues, type RphMidPullFetcher } from "./rphMidPull";
import { parseRphMidValues } from "./rphMidSchema";

export interface UseRphMidTableOptions {
  initialValues?: Partial<RphMidValues>;
  defaultFetcher?: RphMidPullFetcher;
}

export function useRphMidTable(options?: UseRphMidTableOptions) {
  const [values, setValues] = useState<RphMidValues>(() =>
    normalizeRphMidValues({
      ...INITIAL_RPH_MID_VALUES,
      ...options?.initialValues,
    }),
  );
  const [errors, setErrors] = useState<Partial<Record<RphMidFieldKey, string>>>({});
  const [isPulling, setIsPulling] = useState(false);
  const [pullError, setPullError] = useState<string | null>(null);

  const setFieldValue = useCallback((key: RphMidFieldKey, nextValue: string) => {
    setValues((prev) => ({
      ...prev,
      [key]: nextValue,
    }));
    setErrors((prev) => {
      if (!prev[key]) {
        return prev;
      }
      const next = { ...prev };
      delete next[key];
      return next;
    });
  }, []);

  const setAllValues = useCallback((partial: Partial<RphMidValues>) => {
    setValues((prev) =>
      normalizeRphMidValues({
        ...prev,
        ...partial,
      }),
    );
    setErrors({});
  }, []);

  const resetValues = useCallback(() => {
    setValues(
      normalizeRphMidValues({
        ...INITIAL_RPH_MID_VALUES,
        ...options?.initialValues,
      }),
    );
    setErrors({});
    setPullError(null);
  }, [options?.initialValues]);

  const pullMidData = useCallback(
    async (overrideFetcher?: RphMidPullFetcher) => {
      const activeFetcher = overrideFetcher ?? options?.defaultFetcher;
      if (!activeFetcher) {
        return null;
      }

      setIsPulling(true);
      setPullError(null);

      try {
        const nextValues = await pullRphMidValues(values, activeFetcher);
        setValues(nextValues);
        const validation = parseRphMidValues(nextValues);
        setErrors(validation.errors);
        return nextValues;
      } catch (err) {
        const message =
          err instanceof Error
            ? err.message
            : "Gagal menarik maklumat DSKP/RPT.";
        setPullError(message);
        return null;
      } finally {
        setIsPulling(false);
      }
    },
    [options?.defaultFetcher, values],
  );

  const validateMidData = useCallback(() => {
    const result = parseRphMidValues(values);
    setErrors(result.errors);
    return result;
  }, [values]);

  return {
    values,
    errors,
    isPulling,
    pullError,
    setFieldValue,
    setAllValues,
    resetValues,
    pullMidData,
    validateMidData,
  };
}