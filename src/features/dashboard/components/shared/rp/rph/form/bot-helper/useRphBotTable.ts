// src/features/dashboard/components/shared/rp/rph/form/bot-helper/useRphBotTable.ts
"use client";

import { useCallback, useState } from "react";
import {
  INITIAL_RPH_BOT_VALUES,
  normalizeRphBotValues,
  type RphBotFieldKey,
  type RphBotValues,
} from "./rphBotFields";
import { pullRphBotValues, type RphBotPullFetcher } from "./rphBotPull";
import { parseRphBotValues } from "./rphBotSchema";

export interface UseRphBotTableOptions {
  initialValues?: Partial<RphBotValues>;
  defaultFetcher?: RphBotPullFetcher;
}

export function useRphBotTable(options?: UseRphBotTableOptions) {
  const [values, setValues] = useState<RphBotValues>(() =>
    normalizeRphBotValues({
      ...INITIAL_RPH_BOT_VALUES,
      ...options?.initialValues,
    }),
  );
  const [errors, setErrors] = useState<Partial<Record<RphBotFieldKey, string>>>({});
  const [isPulling, setIsPulling] = useState(false);
  const [pullError, setPullError] = useState<string | null>(null);

  const setFieldValue = useCallback((key: RphBotFieldKey, nextValue: string) => {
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

  const setAllValues = useCallback((partial: Partial<RphBotValues>) => {
    setValues((prev) =>
      normalizeRphBotValues({
        ...prev,
        ...partial,
      }),
    );
    setErrors({});
  }, []);

  const resetValues = useCallback(() => {
    setValues(
      normalizeRphBotValues({
        ...INITIAL_RPH_BOT_VALUES,
        ...options?.initialValues,
      }),
    );
    setErrors({});
    setPullError(null);
  }, [options?.initialValues]);

  const pullBotData = useCallback(
    async (overrideFetcher?: RphBotPullFetcher) => {
      const activeFetcher = overrideFetcher ?? options?.defaultFetcher;
      if (!activeFetcher) {
        return null;
      }

      setIsPulling(true);
      setPullError(null);

      try {
        const nextValues = await pullRphBotValues(values, activeFetcher);
        setValues(nextValues);
        const validation = parseRphBotValues(nextValues);
        setErrors(validation.errors);
        return nextValues;
      } catch (err) {
        const message =
          err instanceof Error
            ? err.message
            : "Gagal menarik maklumat objektif/aktiviti/refleksi.";
        setPullError(message);
        return null;
      } finally {
        setIsPulling(false);
      }
    },
    [options?.defaultFetcher, values],
  );

  const validateBotData = useCallback(() => {
    const result = parseRphBotValues(values);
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
    pullBotData,
    validateBotData,
  };
}