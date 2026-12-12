// src/features/dashboard/components/shared/rp/rph/form/useRphTopTable.ts
"use client";

import { useCallback, useState } from "react";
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

  const setFieldValue = useCallback((key: RphTopFieldKey, nextValue: string) => {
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

  const setAllValues = useCallback((partial: Partial<RphTopValues>) => {
    setValues((prev) =>
      normalizeRphTopValues({
        ...prev,
        ...partial,
      }),
    );
    setErrors({});
  }, []);

  const resetValues = useCallback(() => {
    setValues(
      normalizeRphTopValues({
        ...INITIAL_RPH_TOP_VALUES,
        ...options?.initialValues,
      }),
    );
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
        const nextValues = await pullRphTopValues(values, activeFetcher);
        setValues(nextValues);
        const validation = parseRphTopValues(nextValues);
        setErrors(validation.errors);
        return nextValues;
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
    [options?.defaultFetcher, values],
  );

  const validateTopData = useCallback(() => {
    const result = parseRphTopValues(values);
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
    pullTopData,
    validateTopData,
  };
}